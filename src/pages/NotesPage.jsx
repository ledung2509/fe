import { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { confidenceLevels, topics } from '../data/notes.js';
import { quizPages } from '../data/pages.js';
import { useQuizProgress } from '../hooks/useLocalStorage.js';
import { Hero, Pager } from './LessonPage.jsx';

const K = 'p5notes-';
const get = (k) => {
  try {
    return localStorage.getItem(K + k) ?? '';
  } catch {
    return '';
  }
};
const set = (k, v) => {
  try {
    localStorage.setItem(K + k, v);
  } catch {
    /* ignore */
  }
};

const ALL_IDS = [...topics.flatMap((t) => [...t.questions.map((q) => q.id), 'c' + t.code]), 'errlog'];

function AutoTextarea(props) {
  return <textarea {...props} onInput={(e) => {
    e.currentTarget.style.height = 'auto';
    e.currentTarget.style.height = e.currentTarget.scrollHeight + 2 + 'px';
  }} />;
}

export default function NotesPage({ page }) {
  const [values, setValues] = useState(() => Object.fromEntries(ALL_IDS.map((id) => [id, get(id)])));
  const [output, setOutput] = useState('');
  const [msg, setMsg] = useState('');
  const [armed, setArmed] = useState(false);
  const armTimer = useRef(null);
  const progress = useQuizProgress(quizPages.map((p) => p.slug));

  const update = (id, v) => {
    set(id, v);
    setValues((s) => ({ ...s, [id]: v }));
  };

  const quizSummary = useMemo(
    () =>
      quizPages
        .filter((p) => progress[p.slug]?.done)
        .map((p) => ({ page: p, ...progress[p.slug] })),
    [progress],
  );

  const buildExport = () => {
    let t = '=== GHI CHÚ TỰ KIỂM TRA TOEIC PART 5 ===\n';
    if (quizSummary.length)
      t += '\n[KẾT QUẢ QUIZ]\n' + quizSummary.map((r) => `${r.page.title}: đúng ${r.ok}/${r.done} (tổng ${r.tot})`).join('\n') + '\n';
    topics.forEach((tp) => {
      t += `\n### ${tp.code}. ${tp.name} (Tự tin: ${values['c' + tp.code] || 'chưa chấm'})\n`;
      tp.questions.forEach((q, i) => {
        t += `Q${i + 1}: ${q.q}\nA: ${values[q.id].trim() || '(bỏ trống)'}\n`;
      });
    });
    if (values.errlog.trim()) t += '\n### SỔ LỖI SAI\n' + values.errlog.trim() + '\n';
    t += '\n→ Nhờ Claude: chấm từng câu trả lời (đúng/sai/thiếu), chỉ ra hiểu nhầm, và gợi ý phần cần ôn lại.';
    return t;
  };

  const doExport = () => {
    setOutput(buildExport());
    setMsg('Đã tạo bản xuất.');
  };

  const doCopy = async () => {
    const text = output || buildExport();
    if (!output) setOutput(text);
    try {
      await navigator.clipboard.writeText(text);
      setMsg('Đã sao chép! Dán vào khung chat để gửi chấm.');
    } catch {
      setMsg('Không sao chép tự động được — hãy bôi đen khung bên dưới và nhấn Ctrl+C.');
    }
  };

  const doClear = () => {
    if (!armed) {
      setArmed(true);
      clearTimeout(armTimer.current);
      armTimer.current = setTimeout(() => setArmed(false), 3000);
      return;
    }
    ALL_IDS.forEach((id) => set(id, ''));
    setValues(Object.fromEntries(ALL_IDS.map((id) => [id, ''])));
    setOutput('');
    setArmed(false);
    setMsg('Đã xóa toàn bộ ghi chú.');
  };

  return (
    <div className="page">
      <Hero page={page} />
      <div className="page-body">
        <article className="prose">
          <div className="callout eli5">
            <div className="box-t">🧠 Cách dùng trang này (bước 2–3 của Feynman)</div>
            <ol>
              <li>
                <b>Không mở tài liệu.</b> Với mỗi chủ đề, trả lời các câu hỏi bằng lời của chính bạn, như đang giảng cho
                một người bạn chưa biết gì.
              </li>
              <li>
                Chỗ nào bạn viết ngập ngừng, phải đoán → đánh dấu "?" ngay trong câu trả lời. Đó là <b>lỗ hổng</b>.
              </li>
              <li>Chấm mức tự tin 1–5 cho từng chủ đề.</li>
              <li>
                Bấm <b>Xuất ghi chú</b> → <b>Sao chép</b> → dán gửi cho Claude. Claude sẽ chấm: đúng/sai, thiếu ý, hiểu
                nhầm, và gợi ý phần cần ôn lại.
              </li>
            </ol>
            <p className="small">
              Ghi chú được tự lưu trên trình duyệt của bạn (cùng thiết bị, cùng trình duyệt). Nên xuất ra và lưu riêng một
              bản cho chắc.
            </p>
          </div>

          <h2>📈 Kết quả quiz các trang</h2>
          {quizSummary.length ? (
            <div className="quiz-summary">
              {quizPages.map((p) => {
                const r = progress[p.slug];
                return (
                  <Link key={p.slug} to={p.path} className="quiz-summary-row" style={{ '--accent': p.accent }}>
                    <span className="quiz-summary-name">
                      <b>{p.number}</b> {p.navLabel}
                    </span>
                    <span className="bar">
                      <span style={{ width: r?.done ? (r.ok / p.quizCount) * 100 + '%' : 0 }} />
                    </span>
                    <span className="quiz-summary-val">{r?.done ? `${r.ok}/${p.quizCount}` : '—'}</span>
                  </Link>
                );
              })}
            </div>
          ) : (
            <div className="card small">Chưa có dữ liệu — hãy làm quiz cuối mỗi trang.</div>
          )}

          <h2>✍️ Ghi chú theo chủ đề</h2>
          {topics.map((tp) => {
            const written = tp.questions.filter((q) => values[q.id].trim()).length;
            const conf = values['c' + tp.code];
            return (
              <details key={tp.code} className="topic">
                <summary>
                  <span className="topic-code">{tp.code}</span>
                  <span className="topic-name">{tp.name}</span>
                  <span className="topic-meta">
                    <span className={'pill' + (written === tp.questions.length ? ' full' : '')}>
                      ✍ {written}/{tp.questions.length}
                    </span>
                    {conf && <span className="pill">tự tin {conf.charAt(0)}/5</span>}
                  </span>
                </summary>
                <div className="topic-body">
                  <p className="small">
                    Ôn lại: <Link to={tp.link}>{tp.name}</Link>
                  </p>
                  {tp.questions.map((q, i) => (
                    <div key={q.id} className="field">
                      <label htmlFor={q.id}>
                        <b>{i + 1}.</b> {q.q}
                      </label>
                      <AutoTextarea
                        id={q.id}
                        rows={4}
                        value={values[q.id]}
                        onChange={(e) => update(q.id, e.target.value)}
                        placeholder="Viết bằng lời của bạn, không nhìn tài liệu…"
                      />
                    </div>
                  ))}
                  <div className="field">
                    <label>
                      <b>Mức độ tự tin</b>
                    </label>
                    <div className="conf-scale" role="radiogroup">
                      {confidenceLevels.map((c) => (
                        <button
                          key={c}
                          type="button"
                          role="radio"
                          aria-checked={conf === c}
                          className={'conf' + (conf === c ? ' on' : '')}
                          onClick={() => update('c' + tp.code, conf === c ? '' : c)}
                          title={c}
                        >
                          <b>{c.charAt(0)}</b>
                          <span>{c.replace(/^\d\s*–\s*/, '')}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </details>
            );
          })}

          <h2>❌ Sổ lỗi sai của tôi</h2>
          <div className="card">
            <p className="small" style={{ marginTop: 0 }}>
              Mỗi khi làm đề Part 5 sai, chép lại: câu hỏi · đáp án mình chọn · đáp án đúng · vì sao mình sai (thiếu kiến
              thức / đọc ẩu / nhầm từ loại…).
            </p>
            <AutoTextarea
              rows={8}
              value={values.errlog}
              onChange={(e) => update('errlog', e.target.value)}
              placeholder="Ví dụ: Câu 113 — chọn 'during' thay vì 'while' vì không để ý sau chỗ trống là mệnh đề…"
            />
          </div>

          <h2>📤 Xuất ghi chú để gửi chấm</h2>
          <div className="card">
            <div className="btn-row">
              <button className="btn" type="button" onClick={doExport}>
                Xuất ghi chú
              </button>
              <button className="btn ghost" type="button" onClick={doCopy}>
                Sao chép
              </button>
              <button className={'btn ghost danger' + (armed ? ' armed' : '')} type="button" onClick={doClear}>
                {armed ? 'Bấm lần nữa để xóa' : 'Xóa hết'}
              </button>
              {msg && <span className="small msg">{msg}</span>}
            </div>
            <textarea className="export-out" rows={12} readOnly value={output} placeholder="Bản xuất sẽ hiện ở đây…" />
          </div>
          <Pager page={page} />
        </article>
      </div>
    </div>
  );
}
