import { useState } from 'react';
import { profile, skills, techStacks, currentEmployer, projects } from '../data/portfolio';

const skillIcons = ['🧠', '🗣️', '🤝', '🎓', '✅', '🛡️', '✨', '📖', '🤖'];

/* ---------------- About → Contacts ---------------- */
export function AboutWindow() {
  return (
    <div className="app contacts-app">
      <div className="app-toolbar">
        <span className="tb-title">Contacts</span>
      </div>
      <div className="app-main">
        <div className="app-sidebar contacts-list">
          <div className="side-section">Card</div>
          <div className="contact-row selected">
            <img className="avatar-sm" src={profile.photo} alt={profile.name} />
            <span>{profile.name}</span>
          </div>
        </div>
        <div className="app-content contact-card">
          <img className="contact-photo" src={profile.photo} alt={profile.name} />
          <h2>{profile.name}</h2>
          <div className="contact-sub">{profile.title}</div>

          <div className="card-field">
            <label>about</label>
            <p>{profile.about[0]}</p>
          </div>
          <div className="card-field">
            <label>note</label>
            <p>{profile.about[1]}</p>
          </div>
          <div className="card-field">
            <label>linkedin</label>
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer">in/jesusmarroquin</a>
          </div>
          <div className="card-field">
            <label>github</label>
            <a href={profile.links.github} target="_blank" rel="noreferrer">github.com/JesCvz</a>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Experience → Mail ---------------- */
export function ExperienceWindow({ openCV, mobile }: { openCV: () => void; mobile?: boolean }) {
  const [sel, setSel] = useState<number | null>(null);
  const [read, setRead] = useState<boolean[]>(() => projects.map(() => false));
  const [compose, setCompose] = useState(false);
  const p = sel !== null ? projects[sel] : null;
  const unread = read.filter((r) => !r).length;

  function openMsg(i: number) {
    setSel(i);
    if (!read[i]) setRead((prev) => prev.map((v, idx) => (idx === i ? true : v)));
  }

  return (
    <div className={`app mail-app${sel !== null ? ' show-detail' : ''}`}>
      <div className="app-toolbar">
        <span className="tb-title">Experience</span>
        <button className="tb-icon" title="Compose" onClick={() => setCompose(true)}>
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor"
            strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 5H9C7.11438 5 6.17157 5 5.58579 5.58579C5 6.17157 5 7.11438 5 9V15C5 16.8856 5 17.8284 5.58579 18.4142C6.17157 19 7.11438 19 9 19H15C16.8856 19 17.8284 19 18.4142 18.4142C19 17.8284 19 16.8856 19 15V12M9.31899 12.6911L15.2486 6.82803C15.7216 6.36041 16.4744 6.33462 16.9782 6.76876C17.5331 7.24688 17.5723 8.09299 17.064 8.62034L11.2329 14.6702L9 15L9.31899 12.6911Z" />
          </svg>
        </button>
        <span className="tb-spacer" />
        <span className="tb-count">{unread > 0 ? `${unread} unread` : 'All read'}</span>
      </div>
      <div className="app-main">
        <div className="app-sidebar mail-list">
          <div className="side-section">{currentEmployer.name} · Inbox</div>
          {projects.map((proj, i) => (
            <button
              key={proj.company}
              className={`mail-item${i === sel ? ' selected' : ''}${read[i] ? '' : ' unread'}`}
              onClick={() => openMsg(i)}
            >
              <span className="mail-dot" />
              <img className="mail-logo" src={proj.logo} alt={proj.company} />
              <div className="mail-meta">
                <div className="mail-from">{proj.company}</div>
                <div className="mail-subject">{proj.area}</div>
                <div className="mail-snippet">{proj.achievements[0]}</div>
              </div>
            </button>
          ))}
        </div>

        <div className="app-content mail-read">
          {p ? (
            <>
              <button className="ios-back" onClick={() => setSel(null)}>‹ Inbox</button>
              <div className="mail-read-head">
                <img src={p.logo} alt={p.company} />
                <h3>{p.area}</h3>
              </div>

              <div className="exp-stack">
                <div><span>Frontend</span>{p.techStack.Frontend}</div>
                <div><span>Backend</span>{p.techStack.Backend}</div>
                <div><span>Databases</span>{p.techStack.Databases}</div>
                <div><span>Cloud</span>{p.techStack.Cloud}</div>
              </div>

              <h4>Key Achievements</h4>
              <ul>
                {p.achievements.map((a, i) => <li key={i}>{a}</li>)}
              </ul>
            </>
          ) : (
            <div className="mail-empty">
              <p>No Message Selected</p>
            </div>
          )}
        </div>
      </div>

      {compose && (
        <div className="compose-overlay" onClick={() => setCompose(false)}>
          <div className="compose-sheet" onClick={(e) => e.stopPropagation()}>
            <div className="app-toolbar">
              <span className="tb-title">New Message</span>
              <span className="tb-spacer" />
              <button className="tb-btn ghost" onClick={() => setCompose(false)}>Cancel</button>
              <a className="tb-btn" href={profile.links.linkedin} target="_blank" rel="noreferrer">Send</a>
            </div>
            <div className="compose-head">
              <div className="compose-field">
                <label>To:</label>
                <a href={profile.links.linkedin} target="_blank" rel="noreferrer">Jesus Marroquin — LinkedIn</a>
              </div>
              <div className="compose-field">
                <label>Cc:</label>
                <a href={profile.links.github} target="_blank" rel="noreferrer">JesCvz — GitHub</a>
              </div>
              <div className="compose-field">
                <label>Subject:</label>
                <span>Let's connect</span>
              </div>
            </div>
            <div className="app-content compose-body">
              <p>{profile.tagline}</p>
              <p>Feel free to reach out through any of the channels above, or take a look at my CV.</p>
              <a className="cv-btn" href="#" onClick={(e) => { e.preventDefault(); setCompose(false); openCV(); }}>
                📄 View CV
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------------- Skills → Notes ---------------- */
export function SkillsWindow({ mobile }: { mobile?: boolean }) {
  const [sel, setSel] = useState<number | null>(mobile ? null : 0);
  const s = sel !== null ? skills[sel] : null;
  return (
    <div className={`app notes-app${sel !== null ? ' show-detail' : ''}`}>
      <div className="app-toolbar">
        <span className="tb-title">Skills</span>
        <span className="tb-spacer" />
        <span className="tb-count">{skills.length} notes</span>
      </div>
      <div className="app-main">
        <div className="app-sidebar notes-list">
          {skills.map((sk, i) => (
            <button
              key={sk.name}
              className={`note-item${i === sel ? ' selected' : ''}`}
              onClick={() => setSel(i)}
            >
              <div className="note-title">{sk.name}</div>
              <div className="note-snippet">{sk.description}</div>
            </button>
          ))}
        </div>
        <div className="app-content note-view">
          {s && (
            <>
              <button className="ios-back ios-back-icon" onClick={() => setSel(null)} aria-label="Back">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor"
                  strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="15 18 9 12 15 6" />
                </svg>
              </button>
              <h2 className="note-heading">{skillIcons[sel as number]} {s.name}</h2>
              <p className="note-body">{s.description}</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------------- Tech → Launchpad ---------------- */
export function TechWindow() {
  const [q, setQ] = useState('');
  const all = Object.values(techStacks).flat();
  const items = all.filter((t) => t.name.toLowerCase().includes(q.trim().toLowerCase()));
  return (
    <div className="app launchpad-app">
      <div className="launchpad">
        <div className="lp-search">
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <circle cx="11" cy="11" r="7" />
            <line x1="16.5" y1="16.5" x2="21" y2="21" />
          </svg>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search"
            spellCheck={false}
          />
        </div>

        <div className="lp-grid">
          {items.map((t) => (
            <div className="lp-app" key={t.name}>
              <div className="lp-icon"><img src={t.logo} alt={t.name} /></div>
              <div className="lp-label">{t.name}</div>
            </div>
          ))}
        </div>

        <div className="lp-dots">
          <span className="lp-dot active" />
          <span className="lp-dot" />
        </div>
      </div>
    </div>
  );
}

/* ---------------- CV → Preview ---------------- */
const CV_FILENAME = 'Jesus_Marroquin_CV.pdf';

export function CVWindow() {
  return (
    <div className="app preview-app">
      <div className="app-toolbar">
        <span className="tb-title">Preview</span>
        <span className="tb-spacer" />
        <a className="tb-btn ghost" href={profile.cv} target="_blank" rel="noreferrer">Open</a>
        <a className="tb-btn" href={profile.cv} download={CV_FILENAME}>⤓ Download</a>
      </div>
      <div className="preview-bar">
        <span className="preview-doc">
          <span className="preview-doc-icon">📄</span>
          {CV_FILENAME}
        </span>
        <span className="preview-doc-meta">PDF Document</span>
      </div>
      <object className="cv-frame" data={profile.cv} type="application/pdf" aria-label="Curriculum Vitae">
        <iframe className="cv-frame" src={profile.cv} title="Curriculum Vitae" />
        <div className="pdf-fallback">
          <p>Your browser can't show this PDF inline.</p>
          <a className="cv-btn" href={profile.cv} download={CV_FILENAME}>⤓ Download CV</a>
        </div>
      </object>
    </div>
  );
}
