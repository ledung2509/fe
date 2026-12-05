import { createContext, useContext, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { lessons } from '../data/pages.js';
import { PROGRESS_EVENT, readJSON, useLocalStorage, writeJSON } from '../hooks/useLocalStorage.js';

/* ------------------------------------------------------------------ */
/* Quiz                                                                */
/* ------------------------------------------------------------------ */

const QuizContext = createContext(null);

/**
 * Lưu đáp án đã chọn của từng câu (p5quiz-ans-<slug>) và bản tóm tắt
 * { ok, done, tot } (p5quiz-<slug>) để trang Ghi chú & thanh bên đọc.
 */
export function QuizProvider({ slug, answerKey, children }) {
  const [picked, setPicked] = useLocalStorage('p5quiz-ans-' + slug, {});

  useEffect(() => {
    const keys = Object.keys(picked).filter((i) => answerKey[i]);
    const ok = keys.filter((i) => picked[i] === answerKey[i]).length;
    const prev = readJSON('p5quiz-' + slug, null);
    const next = { ok, done: keys.length, tot: answerKey.length };
    if (!prev || prev.ok !== next.ok || prev.done !== next.done || prev.tot !== next.tot) {
      writeJSON('p5quiz-' + slug, next);
      window.dispatchEvent(new Event(PROGRESS_EVENT));
    }
  }, [picked, answerKey, slug]);

  const value = {
    picked,
    answerKey,
    choose: (i, k) => setPicked((p) => (p[i] ? p : { ...p, [i]: k })),
    reset: () => setPicked({}),
  };
  return <QuizContext.Provider value={value}>{children}</QuizContext.Provider>;
}

const LETTERS = ['A', 'B', 'C', 'D'];

export function Question({ index, answer, prompt, options, children }) {
  const quiz = useContext(QuizContext);
  const chosen = quiz?.picked[index];
  const done = Boolean(chosen);
  const correct = chosen === answer;

  const parts = prompt.split('___');

  return (
    <div className={'question' + (done ? (correct ? ' is-correct' : ' is-wrong') : '')}>
      <div className="question-head">
        <span className="question-num">Câu {index + 1}</span>
        {done && <span className={'question-tag ' + (correct ? 'ok' : 'no')}>{correct ? 'Chính xác' : 'Chưa đúng'}</span>}
      </div>
      <p className="question-prompt">
        {parts.map((t, i) => (
          <span key={i}>
            {t}
            {i < parts.length - 1 && (
              <span className={'blank' + (done ? ' filled' : '')}>{done ? options[answer] : ' '}</span>
            )}
          </span>
        ))}
      </p>
      <div className="options">
        {LETTERS.filter((k) => options[k] !== undefined).map((k) => {
          let cls = 'option';
          if (done && k === answer) cls += ' right';
          else if (done && k === chosen) cls += ' wrong';
          else if (done) cls += ' dim';
          return (
            <button key={k} type="button" className={cls} disabled={done} onClick={() => quiz?.choose(index, k)}>
              <span className="option-key">{k}</span>
              <span className="option-text">{options[k]}</span>
            </button>
          );
        })}
      </div>
      {done && <div className="explain">{children}</div>}
    </div>
  );
}

export function QuizScore() {
  const quiz = useContext(QuizContext);
  if (!quiz) return null;
  const total = quiz.answerKey.length;
  const keys = Object.keys(quiz.picked);
  const ok = keys.filter((i) => quiz.picked[i] === quiz.answerKey[i]).length;
  const pct = total ? (keys.length / total) * 100 : 0;
  const finished = keys.length === total;

  return (
    <div className="scorebar">
      <div className="scorebar-info">
        <div className="scorebar-label">
          {finished ? (ok === total ? '🎉 Xuất sắc! ' : '✔ Hoàn thành · ') : 'Đang làm · '}
          Đúng <b>{ok}</b>/{keys.length} · tổng {total} câu
        </div>
        <div className="bar">
          <span style={{ width: pct + '%' }} />
        </div>
      </div>
      <button className="btn ghost" type="button" onClick={quiz.reset} disabled={!keys.length}>
        Làm lại
      </button>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Công cụ dò chỗ trống (bài 01)                                        */
/* ------------------------------------------------------------------ */

const SLOTS = [
  ['a', 'HĐT (a/the/my/this/many…) ___ N', <>Cần <b>adj</b> (nếu sau là N): HĐT + adj + N. Ví dụ: a <u>reliable</u> supplier.</>],
  ['b', 'HĐT ___ (cuối cụm, sau là V/prep/conj)', <>Cần <b>N</b>: HĐT + (adj) + N. Ví dụ: the <u>approval</u> of the board.</>],
  ['c', 'Linking V (be/seem/look/become…) ___', <>Cần <b>adj</b> (ưu tiên) hoặc N: linking V + adj/N. Ví dụ: The plan seems <u>effective</u>.</>],
  ['d', 'Ngoại V ___ (cần tân ngữ)', <>Cần <b>N / đại từ tân ngữ</b>: ngoại V + O. Ví dụ: make a <u>decision</u>.</>],
  ['e', 'Giới từ ___', <>Cần <b>N / V-ing / đại từ tân ngữ</b>: prep + N/V-ing. Ví dụ: for <u>approval</u>, by <u>changing</u>.</>],
  ['f', 'S ___ V (giữa chủ ngữ và động từ)', <>Cần <b>adv</b>: S + adv + V. Ví dụ: She <u>quickly</u> responded.</>],
  ['g', 'S + V + O ___ (cuối câu, câu đã đủ)', <>Cần <b>adv</b>: câu đã đủ thành phần. Ví dụ: He finished the task <u>successfully</u>.</>],
  ['h', '___ adj (trước tính từ)', <>Cần <b>adv</b>: adv + adj. Ví dụ: <u>extremely</u> popular.</>],
  ['i', 'be ___ V-ed / have ___ V-ed', <>Cần <b>adv</b> chen giữa trợ động từ và V. Ví dụ: has been <u>successfully</u> completed.</>],
  ['j', 'find/make/keep/consider + O ___', <>Cần <b>adj</b>: find/make/keep/consider + O + adj. Ví dụ: keep the room <u>clean</u>.</>],
  ['k', 'Đầu câu ___ , (có dấu phẩy)', <>Cần <b>adv</b> bổ nghĩa cả câu (hoặc trạng từ liên kết). Ví dụ: <u>Unfortunately</u>, the event was cancelled.</>],
  ['l', 'N ___ (sau N, trước prep/V) — cụm N đặc biệt', <>Cần <b>N</b> tạo cụm N + N. Ví dụ: production <u>plant</u>, communication <u>skills</u>.</>],
];

export function SlotTool() {
  const [sel, setSel] = useState(null);
  const current = SLOTS.find((s) => s[0] === sel);
  return (
    <div className="card tool">
      <div className="tool-q">Ngay trước / sau chỗ trống là gì?</div>
      <div className="chips">
        {SLOTS.map(([k, label]) => (
          <button key={k} type="button" className={'chip' + (sel === k ? ' on' : '')} onClick={() => setSel(sel === k ? null : k)}>
            {label}
          </button>
        ))}
      </div>
      {current ? (
        <div className="callout tip tool-out">
          <div className="box-t">👉 {current[1]}</div>
          {current[2]}
        </div>
      ) : (
        <p className="small" style={{ margin: '10px 0 0' }}>
          Chọn một tình huống ở trên để xem chỗ trống cần từ loại gì.
        </p>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Checklist trước ngày thi (bài 00)                                    */
/* ------------------------------------------------------------------ */

export function Checklist({ items }) {
  const [state, setState] = useState(() =>
    Object.fromEntries(items.map((it) => [it.id, (() => { try { return localStorage.getItem('p5ck-' + it.id) === '1'; } catch { return false; } })()])),
  );
  const toggle = (id) =>
    setState((s) => {
      const v = !s[id];
      try {
        localStorage.setItem('p5ck-' + id, v ? '1' : '0');
      } catch {
        /* ignore */
      }
      return { ...s, [id]: v };
    });
  const count = Object.values(state).filter(Boolean).length;
  return (
    <div className="card checklist">
      <div className="checklist-head">
        <span>
          Đã sẵn sàng <b>{count}</b>/{items.length}
        </span>
        <div className="bar">
          <span style={{ width: (count / items.length) * 100 + '%' }} />
        </div>
      </div>
      {items.map((it) => (
        <label key={it.id} className={'check-item' + (state[it.id] ? ' checked' : '')}>
          <input type="checkbox" checked={!!state[it.id]} onChange={() => toggle(it.id)} />
          <span className="check-box" aria-hidden="true" />
          <span>{it.text}</span>
        </label>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Lưới bài học (trang Bản đồ) & 4 bước Feynman                         */
/* ------------------------------------------------------------------ */

export function LessonGrid() {
  return (
    <div className="lesson-grid">
      {lessons.map((p) => (
        <Link key={p.slug} to={p.path} className="lesson-card" style={{ '--accent': p.accent }}>
          <div className="lesson-card-top">
            <span className="lesson-num">{p.number}</span>
            <span className="lesson-icon" aria-hidden="true">
              {p.icon}
            </span>
          </div>
          <h4>{p.title}</h4>
          <p>{p.description}</p>
          <span className="lesson-go">
            Học bài này <span aria-hidden="true">→</span>
          </span>
        </Link>
      ))}
    </div>
  );
}

const FEYNMAN = [
  ['🧒', 'Hiểu như trẻ con', 'ví dụ đời thường'],
  ['📖', 'Lý thuyết gốc', 'từ tài liệu Zenlish'],
  ['⚠️', 'Bẫy & lỗ hổng', 'lỗi hay gặp trong đề'],
  ['🗣️', 'Tự giảng lại', 'trang 📝 Ghi chú'],
];

export function FeynmanSteps() {
  return (
    <ol className="feynman">
      {FEYNMAN.map(([icon, title, sub], i) => (
        <li key={title}>
          <span className="feynman-step">{i + 1}</span>
          <span className="feynman-icon" aria-hidden="true">
            {icon}
          </span>
          <b>{title}</b>
          <small>{sub}</small>
        </li>
      ))}
    </ol>
  );
}
