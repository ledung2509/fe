import { useEffect, useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { pages, quizPages } from '../data/pages.js';
import { useQuizProgress } from '../hooks/useLocalStorage.js';

const FONT_SIZES = [15, 16, 17, 18, 19, 20];

function useTheme() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'light');
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#1b1a17' : '#f5f1e8');
    try {
      localStorage.setItem('p5-theme', theme);
    } catch {
      /* ignore */
    }
  }, [theme]);
  return [theme, setTheme];
}

function useFontSize() {
  const [size, setSize] = useState(() => parseInt(document.documentElement.style.fontSize) || 17);
  useEffect(() => {
    document.documentElement.style.fontSize = size + 'px';
    try {
      localStorage.setItem('p5-font', String(size));
    } catch {
      /* ignore */
    }
  }, [size]);
  const step = (d) => {
    const i = FONT_SIZES.indexOf(size);
    const next = FONT_SIZES[Math.min(FONT_SIZES.length - 1, Math.max(0, (i < 0 ? 2 : i) + d))];
    setSize(next);
  };
  return [size, step];
}

function ReadingProgress() {
  const [pct, setPct] = useState(0);
  const { pathname } = useLocation();
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setPct(max > 0 ? (h.scrollTop / max) * 100 : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [pathname]);
  return <div className="reading-progress" style={{ width: pct + '%' }} aria-hidden="true" />;
}

function Sidebar({ open, onNavigate }) {
  const progress = useQuizProgress(quizPages.map((p) => p.slug));
  const totalQ = quizPages.reduce((s, p) => s + p.quizCount, 0);
  const doneQ = quizPages.reduce((s, p) => s + Math.min(progress[p.slug]?.done || 0, p.quizCount), 0);
  const okQ = quizPages.reduce((s, p) => s + (progress[p.slug]?.ok || 0), 0);

  return (
    <aside className={'sidebar' + (open ? ' open' : '')} aria-label="Danh sách bài học">
      <div className="brand">
        <span className="brand-logo" aria-hidden="true">
          P5
        </span>
        <div>
          <div className="brand-title">TOEIC Part 5</div>
          <div className="brand-sub">Lý thuyết · Feynman</div>
        </div>
      </div>

      <nav className="side-nav">
        {pages.map((p) => {
          const pr = progress[p.slug];
          const done = pr?.done && pr.done >= p.quizCount;
          return (
            <NavLink
              key={p.slug}
              to={p.path}
              end
              onClick={onNavigate}
              className={({ isActive }) => 'side-link' + (isActive ? ' active' : '')}
              style={{ '--accent': p.accent }}
            >
              <span className="side-num">{p.number ?? p.icon}</span>
              <span className="side-label">{p.navLabel}</span>
              {p.quizCount > 0 && pr?.done ? (
                <span className={'side-badge' + (done ? ' full' : '')} title="Số câu quiz đã đúng">
                  {pr.ok}/{p.quizCount}
                </span>
              ) : null}
            </NavLink>
          );
        })}
      </nav>

      <div className="side-progress">
        <div className="side-progress-row">
          <span>Tiến độ quiz</span>
          <b>
            {doneQ}/{totalQ}
          </b>
        </div>
        <div className="bar">
          <span style={{ width: (doneQ / totalQ) * 100 + '%' }} />
        </div>
        <div className="side-progress-note">
          {doneQ ? `Đúng ${okQ} câu · ${Math.round((okQ / Math.max(doneQ, 1)) * 100)}%` : 'Làm quiz cuối mỗi bài để theo dõi'}
        </div>
      </div>
    </aside>
  );
}

export default function Layout() {
  const [theme, setTheme] = useTheme();
  const [fontSize, stepFont] = useFontSize();
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const current = pages.find((p) => p.path === pathname) || pages[0];

  useEffect(() => {
    window.scrollTo(0, 0);
    setMenuOpen(false);
    document.title = `${current.title} · TOEIC Part 5`;
  }, [pathname, current.title]);

  return (
    <div className="app" style={{ '--accent': current.accent }}>
      <ReadingProgress />
      <Sidebar open={menuOpen} onNavigate={() => setMenuOpen(false)} />
      {menuOpen && <div className="scrim" onClick={() => setMenuOpen(false)} aria-hidden="true" />}

      <div className="main-col">
        <header className="topbar">
          <button className="icon-btn menu-btn" onClick={() => setMenuOpen((v) => !v)} aria-label="Mở danh sách bài">
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </button>
          <div className="topbar-title">
            <span className="topbar-icon">{current.icon}</span>
            {current.navLabel}
          </div>
          <div className="topbar-tools">
            <div className="font-tools" role="group" aria-label="Cỡ chữ">
              <button className="icon-btn" onClick={() => stepFont(-1)} disabled={fontSize <= FONT_SIZES[0]} aria-label="Giảm cỡ chữ">
                A<small>−</small>
              </button>
              <button
                className="icon-btn"
                onClick={() => stepFont(1)}
                disabled={fontSize >= FONT_SIZES[FONT_SIZES.length - 1]}
                aria-label="Tăng cỡ chữ"
              >
                A<small>+</small>
              </button>
            </div>
            <button
              className="icon-btn"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              aria-label={theme === 'dark' ? 'Chuyển sang nền sáng' : 'Chuyển sang nền tối'}
              title={theme === 'dark' ? 'Nền sáng' : 'Nền tối (dịu mắt ban đêm)'}
            >
              {theme === 'dark' ? (
                <svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true">
                  <circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" strokeWidth="1.8" />
                  <path
                    d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true">
                  <path
                    d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </button>
          </div>
        </header>

        <Outlet />
      </div>
    </div>
  );
}
