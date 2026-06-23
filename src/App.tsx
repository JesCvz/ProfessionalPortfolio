import { useEffect, useState, useRef, ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { Window, Origin } from './components/Window';
import { Background } from './components/Background';
import { MobileShell } from './components/MobileShell';
import {
  AboutWindow, SkillsWindow, TechWindow, ExperienceWindow, CVWindow,
} from './components/windows';

function useIsMobile(breakpoint = 768) {
  const [mobile, setMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth <= breakpoint : false
  );
  useEffect(() => {
    const onResize = () => setMobile(window.innerWidth <= breakpoint);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [breakpoint]);
  return mobile;
}

type AppId = 'about' | 'skills' | 'tech' | 'experience' | 'cv';

interface AppDef {
  id: AppId;
  title: string;
  icon: string;
  img?: string;
  x: number; y: number; w: number; h: number;
}

const APPS: AppDef[] = [
  { id: 'about',      title: 'Contacts',     icon: '👤', img: './assets/contacts.png',  x: 70,  y: 64,  w: 820, h: 620 },
  { id: 'experience', title: 'Mail',         icon: '💼', img: './assets/mail.png',      x: 470, y: 80,  w: 720, h: 540 },
  { id: 'skills',     title: 'Skills',       icon: '⭐', img: './assets/notes.webp',    x: 150, y: 150, w: 600, h: 450 },
  { id: 'tech',       title: 'Technologies', icon: '🧰', img: './assets/launchpad.webp', x: 260, y: 110, w: 600, h: 600 },
  { id: 'cv',         title: 'Preview',      icon: '📄', img: './assets/preview.png',   x: 300, y: 90,  w: 680, h: 640 },
];

interface WinState { open: boolean; minimized: boolean; z: number; origin: Origin | null; }

function centerOf(el: HTMLElement | null): Origin | null {
  if (!el) return null;
  const r = el.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
}

export function App() {
  const dockRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const isMobile = useIsMobile();

  const [wins, setWins] = useState<Record<AppId, WinState>>(() => {
    const init = {} as Record<AppId, WinState>;
    APPS.forEach((a) => { init[a.id] = { open: false, minimized: false, z: 1, origin: null }; });
    init.about.open = true;
    init.experience.open = true;
    return init;
  });
  const [topZ, setTopZ] = useState(10);
  const [clock, setClock] = useState('');

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = typeof localStorage !== 'undefined' ? localStorage.getItem('theme') : null;
    if (saved === 'light' || saved === 'dark') return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });
  const userSet = useRef(
    typeof localStorage !== 'undefined' && !!localStorage.getItem('theme')
  );

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    if (userSet.current) localStorage.setItem('theme', theme);
  }, [theme]);

  // Follow the OS setting until the user makes an explicit choice.
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (e: MediaQueryListEvent) => {
      if (!userSet.current) setTheme(e.matches ? 'dark' : 'light');
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  function toggleTheme() {
    userSet.current = true;
    const next = theme === 'dark' ? 'light' : 'dark';
    const start = (document as Document & {
      startViewTransition?: (cb: () => void) => void;
    }).startViewTransition;
    if (start) {
      start.call(document, () => flushSync(() => setTheme(next)));
    } else {
      setTheme(next);
    }
  }

  useEffect(() => {
    const tick = () => {
      const d = new Date();
      setClock(
        d.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' }) +
        '  ' + d.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' })
      );
    };
    tick();
    const t = setInterval(tick, 1000 * 30);
    return () => clearInterval(t);
  }, []);

  function focus(id: AppId) {
    setTopZ((z) => {
      const nz = z + 1;
      setWins((w) => ({ ...w, [id]: { ...w[id], z: nz } }));
      return nz;
    });
  }

  // origin = the button the user clicked (falls back to the app's dock icon).
  function open(id: AppId, e?: React.MouseEvent) {
    const origin = centerOf((e?.currentTarget as HTMLElement) ?? null) ?? centerOf(dockRefs.current[id]);
    setTopZ((z) => {
      const nz = z + 1;
      setWins((w) => ({ ...w, [id]: { open: true, minimized: false, z: nz, origin } }));
      return nz;
    });
  }

  function close(id: AppId) {
    setWins((w) => ({ ...w, [id]: { ...w[id], open: false } }));
  }

  // Minimize animates back into the app's dock icon.
  function minimize(id: AppId) {
    const origin = centerOf(dockRefs.current[id]);
    setWins((w) => ({ ...w, [id]: { ...w[id], minimized: true, origin } }));
  }

  const content: Record<AppId, ReactNode> = {
    about: <AboutWindow />,
    skills: <SkillsWindow />,
    tech: <TechWindow />,
    experience: <ExperienceWindow openCV={() => open('cv')} />,
    cv: <CVWindow />,
  };

  if (isMobile) {
    return <MobileShell apps={APPS} theme={theme} onToggleTheme={toggleTheme} />;
  }

  return (
    <div className="desktop">
      <Background />
      <div className="menubar">
        <span className="apple"></span>
        <span className="mb-title">Jesus Marroquin</span>
        <span className="mb-item">File</span>
        <span className="mb-item">Edit</span>
        <span className="mb-item">View</span>
        <span className="mb-item">Window</span>
        <span className="spacer" />
        <button
          className="theme-toggle"
          onClick={toggleTheme}
          title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          aria-label="Toggle appearance"
        >
          {theme === 'dark' ? '☀' : '☾'}
        </button>
        <span className="clock">{clock}</span>
      </div>

      <div className="desktop-icons">
        {APPS.map((a) => (
          <button key={a.id} className="desktop-icon" onClick={(e) => open(a.id, e)}>
            <span className={`glyph${a.img ? ' has-img' : ''}`}>
              {a.img ? <img className="icon-img" src={a.img} alt="" /> : a.icon}
            </span>
            <span>{a.title}</span>
          </button>
        ))}
      </div>

      {APPS.map((a) =>
        wins[a.id].open ? (
          <Window
            key={a.id}
            id={a.id}
            title={a.title}
            x={a.x} y={a.y} width={a.w} height={a.h}
            zIndex={wins[a.id].z}
            minimized={wins[a.id].minimized}
            origin={wins[a.id].origin}
            bodyClassName={a.id === 'cv' ? 'cv-window' : undefined}
            onClose={() => close(a.id)}
            onMinimize={() => minimize(a.id)}
            onFocus={() => focus(a.id)}
          >
            {content[a.id]}
          </Window>
        ) : null
      )}

      <div className="dock">
        {APPS.map((a) => (
          <div
            key={a.id}
            className={`dock-item${a.img ? ' has-img' : ''}`}
            ref={(el) => { dockRefs.current[a.id] = el; }}
            onClick={(e) => open(a.id, e)}
          >
            {a.img ? <img className="icon-img" src={a.img} alt={a.title} /> : a.icon}
            <span className="dock-label">{a.title}</span>
            {wins[a.id].open && <span className="dock-dot" />}
          </div>
        ))}
      </div>
    </div>
  );
}
