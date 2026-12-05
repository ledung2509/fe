import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { pages } from '../data/pages.js';
import { QuizProvider } from '../components/content.jsx';

// Mỗi bài là một component riêng trong src/content, tải theo nhu cầu
const modules = import.meta.glob('../content/*.jsx');
const contentCache = {};
function getContent(slug) {
  if (!contentCache[slug]) contentCache[slug] = lazy(modules[`../content/${slug}.jsx`]);
  return contentCache[slug];
}

const slugify = (s) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/gi, 'd')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

/** Mục lục tự sinh từ các thẻ h2 trong bài + đánh dấu mục đang đọc. */
function useToc(ref, key) {
  const [items, setItems] = useState([]);
  const [active, setActive] = useState(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    let observer;
    const build = () => {
      const hs = [...root.querySelectorAll('h2')];
      hs.forEach((h, i) => {
        if (!h.id) h.id = slugify(h.textContent) || 'muc-' + i;
      });
      setItems(hs.map((h) => ({ id: h.id, text: h.textContent.replace(/^[^\p{L}\d]+/u, '') })));
      observer?.disconnect();
      observer = new IntersectionObserver(
        (entries) => {
          const vis = entries.filter((e) => e.isIntersecting);
          if (vis.length) setActive(vis[0].target.id);
        },
        { rootMargin: '-15% 0px -70% 0px' },
      );
      hs.forEach((h) => observer.observe(h));
    };
    build();
    const mo = new MutationObserver(build);
    mo.observe(root, { childList: true });
    return () => {
      mo.disconnect();
      observer?.disconnect();
    };
  }, [ref, key]);
  return [items, active];
}

export function Hero({ page }) {
  return (
    <header className="hero">
      <div className="hero-inner">
        <div className="hero-kicker">{page.kicker}</div>
        <h1>{page.title}</h1>
        <p>{page.subtitle}</p>
      </div>
      <div className="hero-art" aria-hidden="true">
        {page.icon}
      </div>
    </header>
  );
}

export function Pager({ page }) {
  const i = pages.findIndex((p) => p.slug === page.slug);
  const prev = pages[i - 1];
  const next = pages[i + 1];
  return (
    <nav className="pager" aria-label="Chuyển bài">
      {prev ? (
        <Link to={prev.path} className="pager-link">
          <small>← Bài trước</small>
          <span>{prev.title}</span>
        </Link>
      ) : (
        <span />
      )}
      {next ? (
        <Link to={next.path} className="pager-link next">
          <small>Bài tiếp theo →</small>
          <span>{next.title}</span>
        </Link>
      ) : (
        <span />
      )}
    </nav>
  );
}

export default function LessonPage({ page }) {
  const Content = getContent(page.slug);
  const ref = useRef(null);
  const [toc, active] = useToc(ref, page.slug);

  const body = (
    <Suspense fallback={<div className="loading">Đang tải bài…</div>}>
      <Content />
    </Suspense>
  );

  return (
    <div className="page">
      <Hero page={page} />
      <div className="page-body">
        <article className="prose" ref={ref}>
          {page.answers ? (
            <QuizProvider key={page.slug} slug={page.slug} answerKey={page.answers}>
              {body}
            </QuizProvider>
          ) : (
            body
          )}
          <Pager page={page} />
        </article>
        {toc.length > 2 && (
          <aside className="toc" aria-label="Mục lục">
            <div className="toc-title">Trong bài này</div>
            {toc.map((t) => (
              <a key={t.id} href={'#' + t.id} className={active === t.id ? 'on' : ''} onClick={(e) => {
                e.preventDefault();
                document.getElementById(t.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}>
                {t.text}
              </a>
            ))}
          </aside>
        )}
      </div>
    </div>
  );
}
