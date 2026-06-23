import { useState, ReactNode } from 'react';
import {
  AboutWindow, SkillsWindow, TechWindow, ExperienceWindow, CVWindow,
} from './windows';

interface AppDef {
  id: string;
  title: string;
  icon: string;
  img?: string;
}

interface MobileShellProps {
  apps: AppDef[];
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export function MobileShell({ apps }: MobileShellProps) {
  const [openId, setOpenId] = useState<string | null>(null);

  const content: Record<string, ReactNode> = {
    about: <AboutWindow />,
    skills: <SkillsWindow mobile />,
    tech: <TechWindow />,
    experience: <ExperienceWindow mobile openCV={() => setOpenId('cv')} />,
    cv: <CVWindow />,
  };

  const openApp = apps.find((a) => a.id === openId);

  return (
    <div className="ios">
      <div className="ios-springboard">
        <div className="ios-grid">
          {apps.map((a) => (
            <button key={a.id} className="ios-app" onClick={() => setOpenId(a.id)}>
              <span className={`ios-icon${a.img ? ' has-img' : ''}`}>
                {a.img ? <img src={a.img} alt="" /> : a.icon}
              </span>
              <span className="ios-label">{a.title}</span>
            </button>
          ))}
        </div>
      </div>

      {openApp && (
        <div className="ios-appview" key={openId}>
          {content[openApp.id]}
        </div>
      )}

      <div className="ios-home" onClick={() => setOpenId(null)} title="Home" />
    </div>
  );
}
