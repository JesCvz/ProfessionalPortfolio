import { ReactNode, useRef, useState, useEffect, useCallback } from 'react';

export interface Origin { x: number; y: number; }

interface WindowProps {
  id: string;
  title: string;
  x: number;
  y: number;
  width: number;
  height: number;
  zIndex: number;
  minimized: boolean;
  origin?: Origin | null;
  bodyClassName?: string;
  onClose: () => void;
  onMinimize: () => void;
  onFocus: () => void;
  children: ReactNode;
}

const MENUBAR_H = 28;
const MIN_W = 260;
const MIN_H = 160;

type Dir = 'n' | 's' | 'e' | 'w' | 'ne' | 'nw' | 'se' | 'sw';
interface Rect { x: number; y: number; w: number; h: number; }

type Gesture =
  | { type: 'move'; startX: number; startY: number; orig: Rect }
  | { type: 'resize'; dir: Dir; startX: number; startY: number; orig: Rect }
  | null;

export function Window(props: WindowProps) {
  const {
    title, x, y, width, height, zIndex, minimized, origin,
    bodyClassName, onClose, onMinimize, onFocus, children,
  } = props;

  const [rect, setRect] = useState<Rect>({ x, y, w: width, h: height });
  const [maximized, setMaximized] = useState(false);
  const [active, setActive] = useState(false);
  const [opening, setOpening] = useState(true);
  const [restoring, setRestoring] = useState(false);
  const [closing, setClosing] = useState(false);
  const wasMin = useRef(minimized);
  const prev = useRef<Rect | null>(null);
  const gesture = useRef<Gesture>(null);

  // Opening animation on first mount.
  useEffect(() => {
    const t = setTimeout(() => setOpening(false), 360);
    return () => clearTimeout(t);
  }, []);

  // Restore animation when coming back from minimized.
  useEffect(() => {
    if (wasMin.current && !minimized) {
      setRestoring(true);
      const t = setTimeout(() => setRestoring(false), 360);
      wasMin.current = minimized;
      return () => clearTimeout(t);
    }
    wasMin.current = minimized;
  }, [minimized]);

  const onPointerMove = useCallback((e: MouseEvent) => {
    const g = gesture.current;
    if (!g) return;
    const dx = e.clientX - g.startX;
    const dy = e.clientY - g.startY;

    if (g.type === 'move') {
      setRect({ ...g.orig, x: Math.max(0, g.orig.x + dx), y: Math.max(MENUBAR_H, g.orig.y + dy) });
      return;
    }

    let nx = g.orig.x, ny = g.orig.y, nw = g.orig.w, nh = g.orig.h;
    const dir = g.dir;
    if (dir.includes('e')) nw = Math.max(MIN_W, g.orig.w + dx);
    if (dir.includes('s')) nh = Math.max(MIN_H, g.orig.h + dy);
    if (dir.includes('w')) { const w = Math.max(MIN_W, g.orig.w - dx); nx = g.orig.x + (g.orig.w - w); nw = w; }
    if (dir.includes('n')) { const h = Math.max(MIN_H, g.orig.h - dy); ny = Math.max(MENUBAR_H, g.orig.y + (g.orig.h - h)); nh = g.orig.y + g.orig.h - ny; }
    setRect({ x: nx, y: ny, w: nw, h: nh });
  }, []);

  const endGesture = useCallback(() => { gesture.current = null; setActive(false); }, []);

  useEffect(() => {
    window.addEventListener('mousemove', onPointerMove);
    window.addEventListener('mouseup', endGesture);
    return () => {
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('mouseup', endGesture);
    };
  }, [onPointerMove, endGesture]);

  function startMove(e: React.MouseEvent) {
    if (maximized) return;
    onFocus();
    setActive(true);
    gesture.current = { type: 'move', startX: e.clientX, startY: e.clientY, orig: rect };
  }

  function startResize(e: React.MouseEvent, dir: Dir) {
    e.stopPropagation();
    if (maximized) return;
    onFocus();
    setActive(true);
    gesture.current = { type: 'resize', dir, startX: e.clientX, startY: e.clientY, orig: rect };
  }

  function handleClose() {
    if (closing) return;
    setClosing(true);
    setTimeout(onClose, 260);
  }

  function toggleMaximize() {
    if (maximized) {
      if (prev.current) setRect(prev.current);
      setMaximized(false);
    } else {
      prev.current = rect;
      setRect({ x: 0, y: MENUBAR_H, w: window.innerWidth, h: window.innerHeight - MENUBAR_H });
      setMaximized(true);
    }
    onFocus();
  }

  // Transform-origin = the clicked button position, expressed relative to the window.
  const transformOrigin = origin
    ? `${origin.x - rect.x}px ${origin.y - rect.y}px`
    : 'center center';

  const dirs: Dir[] = ['n', 's', 'e', 'w', 'ne', 'nw', 'se', 'sw'];
  const animating = opening || restoring || minimized;

  return (
    <div
      className={`window${minimized ? ' minimized' : ''}${restoring ? ' restoring' : ''}${opening ? ' opening' : ''}${closing ? ' closing' : ''}${maximized ? ' maximized' : ''}${active ? ' dragging' : ''}${bodyClassName === 'cv-window' ? ' cv-window' : ''}`}
      style={{
        left: rect.x, top: rect.y, width: rect.w, height: rect.h, zIndex,
        transformOrigin: animating ? transformOrigin : undefined,
      }}
      onMouseDown={onFocus}
    >
      <div className="titlebar" onMouseDown={startMove} onDoubleClick={toggleMaximize}>
        <div className="traffic">
          <button className="light red" onClick={handleClose} aria-label="close"><span>×</span></button>
          <button className="light yellow" onClick={onMinimize} aria-label="minimize"><span>−</span></button>
          <button className="light green" onClick={toggleMaximize} aria-label="zoom"><span>+</span></button>
        </div>
        <div className="win-title">{title}</div>
      </div>
      <div className="window-body">{children}</div>
      {active && <div className="drag-shield" />}
      {!maximized && dirs.map((d) => (
        <div key={d} className={`resize-handle rh-${d}`} onMouseDown={(e) => startResize(e, d)} />
      ))}
    </div>
  );
}
