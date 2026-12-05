import { Link } from 'react-router-dom';
import { FeynmanSteps, Question, QuizScore } from '../components/content';

export default function Page06GioiTu() {
  return (
    <>
      <FeynmanSteps />

      <div className="card eli5">
        <div className="box-t">🧒 Hiểu như trẻ con</div> Giới từ là <b>chiếc GPS</b> gắn trước danh từ: cho
        biết <b>lúc nào</b> (at 7 o'clock), <b>ở đâu</b> (in the city), <b>đi hướng nào</b> (toward the
        beach), <b>vì sao</b> (because of the rain), <b>bằng cách nào</b> (by changing…).
        <br /> 🔑 <b>Quy tắc vàng: giới từ + N / V-ing — KHÔNG + mệnh đề (S+V).</b>
      </div>
      <div className="flow">
        <b className="c prep">prep</b>
        <b className="c n">N / V-ing</b>
        <span className="small">
          &nbsp;Dùng trong cụm cố định: interested in, connect to, look forward to + V-ing
        </span>
      </div>
      <h2>1. Giới từ chỉ thời gian</h2>
      <div className="card">
        <div className="box-t">Kim tự tháp IN – ON – AT (to → nhỏ)</div>
        <div className="pyr">
          <div style={{ width: '100%', background: 'var(--prep-strong)' }}>
            IN — năm, tháng, mùa, buổi: in 2004, in September, in autumn, in the morning
          </div>
          <div style={{ width: '75%', background: 'var(--prep)' }}>
            ON — thứ, ngày: on Monday, on September 1st
          </div>
          <div style={{ width: '50%', background: 'var(--prep-soft)' }}>AT — giờ, at noon, at night</div>
        </div>
      </div>
      <div className="card small">
        <b>Mốc thời gian (SINCE)</b>: 1 thời điểm cụ thể trong quá khứ/tương lai (1989, 2054).{' '}
        <b>Khoảng thời gian (FOR)</b>: đo được bằng con số (5 years, 3 weeks, 1 hour).
      </div>
      <div className="tw">
        <table>
          <thead>
            <tr>
              <th>Giới từ</th>
              <th>Đi với</th>
              <th>Ví dụ</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <b>by</b> (≈ before: trước, hạn chót) / <b>until, till</b> (cho tới khi)
              </td>
              <td>+ MỐC</td>
              <td>
                I have to finish the project <b>by</b> Thursday. / The shop is open <b>until</b> 11 o'clock.
              </td>
            </tr>
            <tr>
              <td>
                <b>from, since</b> (kể từ khi)
              </td>
              <td>+ MỐC</td>
              <td>
                effective <b>from</b> Monday · working here <b>since</b> last October
              </td>
            </tr>
            <tr>
              <td>
                <b>for, during</b> (trong suốt)
              </td>
              <td>+ KHOẢNG</td>
              <td>
                stay <b>for</b> three days · <b>during</b> the conference
              </td>
            </tr>
            <tr>
              <td>
                <b>in</b> (… nữa) / <b>within</b> (trong vòng)
              </td>
              <td>+ KHOẢNG</td>
              <td>
                finish <b>in</b> thirty minutes (30 phút nữa) · <b>within</b> thirty minutes
              </td>
            </tr>
            <tr>
              <td>
                <b>over</b> (… qua)
              </td>
              <td>+ KHOẢNG</td>
              <td>
                improved <b>over</b> the last three months
              </td>
            </tr>
            <tr>
              <td>
                <b>through</b> (cho tới hết)
              </td>
              <td>+ MỐC</td>
              <td>
                examine the survey <b>through</b> next Friday
              </td>
            </tr>
            <tr>
              <td>
                <b>throughout</b> + time / place
              </td>
              <td>suốt / khắp</td>
              <td>throughout the year · throughout the world (= all over the world)</td>
            </tr>
            <tr>
              <td>
                <b>around</b> + time / <b>by</b> + place
              </td>
              <td>khoảng / gần</td>
              <td>around 9 a.m. · by the window</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className="card trap">
        <div className="box-t">⚠️ Bẫy thời gian</div>
        <ul>
          <li>
            <b>by</b> = hành động phải xong <i>trước/đúng</i> mốc (submit, finish). <b>until</b> = hành động{' '}
            <i>kéo dài</i> tới mốc (stay, remain open).
          </li>
          <li>
            <span className="add">Bổ sung</span> <b>for</b> + con số (for two hours) · <b>during</b> + tên sự
            kiện/giai đoạn (during the meeting, during the holiday). Không nói "during 3 days".
          </li>
          <li>
            <span className="add">Bổ sung</span> <b>during</b> là giới từ (+ N); <b>while</b> là liên từ (+
            mệnh đề).
          </li>
        </ul>
      </div>
      <h2>2. Giới từ chỉ nơi chốn</h2>
      <div className="card">
        <svg
          viewBox="0 0 340 220"
          style={{ width: '100%', maxWidth: '420px', display: 'block', margin: 'auto' }}
          fontFamily="inherit"
          fontSize="12"
        >
          <rect x="70" y="100" width="200" height="16" rx="3" style={{ fill: 'var(--prep)' }}></rect>
          <text x="170" y="112" textAnchor="middle" fill="#fff" fontSize="10">
            bề mặt
          </text>
          <circle cx="105" cy="45" r="12" style={{ fill: 'var(--n)' }}></circle>
          <text x="105" y="20" textAnchor="middle" style={{ fill: 'var(--ink)' }}>
            above / over
          </text>
          <text x="105" y="70" textAnchor="middle" style={{ fill: 'var(--mute)' }} fontSize="10">
            không chạm
          </text>
          <circle cx="210" cy="88" r="12" style={{ fill: 'var(--adj)' }}></circle>
          <text x="250" y="80" style={{ fill: 'var(--ink)' }}>
            on (chạm)
          </text>
          <circle cx="150" cy="128" r="12" style={{ fill: 'var(--adv)' }}></circle>
          <text x="12" y="140" style={{ fill: 'var(--ink)' }}>
            beneath (chạm)
          </text>
          <circle cx="230" cy="185" r="12" style={{ fill: 'var(--v)' }}></circle>
          <text x="250" y="190" style={{ fill: 'var(--ink)' }}>
            below / under
          </text>
          <text x="230" y="212" textAnchor="middle" style={{ fill: 'var(--mute)' }} fontSize="10">
            không chạm
          </text>
        </svg>
        <p className="small">
          above vs below (không chạm) · on vs beneath (có chạm) · over vs under (ở trên / ở dưới)
          <br />A plane is flying <b>above</b> the clouds. · There is a book <b>on</b> the desk. · Something
          is <b>beneath</b> the carpet. · There is a bridge <b>over</b> the river. · A boy is resting{' '}
          <b>under</b> a tall tree.
        </p>
      </div>
      <div className="tw">
        <table>
          <thead>
            <tr>
              <th>Giới từ</th>
              <th>Nghĩa</th>
              <th>Ví dụ</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>at / in / on</td>
              <td>at: điểm cụ thể · in: trong (thành phố, khu vực) · on: bề mặt</td>
              <td>at the corner, at Yale University · in town, in the world</td>
            </tr>
            <tr>
              <td>between / among</td>
              <td>between A and B; between 2 + Ns · among + Ns (3 trở lên)</td>
              <td>between the telephone and the printer · among 3 students</td>
            </tr>
            <tr>
              <td>behind / in front of</td>
              <td>phía sau / phía trước</td>
              <td>The post office is behind the restaurant.</td>
            </tr>
            <tr>
              <td>beside, by, next to</td>
              <td>bên cạnh, gần</td>
              <td>The copy machine is next to the potted plant.</td>
            </tr>
            <tr>
              <td>against</td>
              <td>dựa vào, chống lại</td>
              <td>A guitar is leaning against the wall.</td>
            </tr>
            <tr>
              <td>around / near</td>
              <td>xung quanh / gần</td>
              <td>a flower shop around the corner · near the subway station</td>
            </tr>
          </tbody>
        </table>
      </div>
      <h2>3. Giới từ chỉ hướng (phải có V chuyển động phía trước)</h2>
      <div className="tw">
        <table>
          <thead>
            <tr>
              <th>Giới từ</th>
              <th>Nghĩa</th>
              <th>Ví dụ</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>for, toward, to</td>
              <td>hướng tới</td>
              <td>
                I'm leaving <b>for</b> Boston (đi ĐẾN Boston) ≠ I'm leaving Boston (RỜI KHỎI Boston). ·
                walking <b>toward</b> the beach
              </td>
            </tr>
            <tr>
              <td>into / out of</td>
              <td>vào trong / ra ngoài</td>
              <td>He went into the auditorium at 2 o'clock.</td>
            </tr>
            <tr>
              <td>through</td>
              <td>xuyên qua</td>
              <td>They passed through the park.</td>
            </tr>
            <tr>
              <td>across</td>
              <td>băng qua</td>
              <td>A pedestrian is walking across the street.</td>
            </tr>
            <tr>
              <td>along</td>
              <td>dọc theo (vật dài: road, river, street, beach)</td>
              <td>strolling along the river</td>
            </tr>
            <tr>
              <td>by + V-ing</td>
              <td>bằng cách</td>
              <td>increased sales by changing the color of the product</td>
            </tr>
          </tbody>
        </table>
      </div>
      <h2>4. Phương tiện, mục đích, nguyên nhân & giới từ khác</h2>
      <div className="tw">
        <table>
          <thead>
            <tr>
              <th>Nhóm</th>
              <th>Giới từ</th>
              <th>Ví dụ</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Phương tiện/mục đích</td>
              <td>for · with</td>
              <td>learning Chinese for pleasure · cut the apple with the knife</td>
            </tr>
            <tr>
              <td>Nguyên nhân/lý do</td>
              <td>at · for · from</td>
              <td>surprised at the news · cancelled for the lack of interest · sick from overwork</td>
            </tr>
            <tr>
              <td>Về (chủ đề)</td>
              <td>about, of, on</td>
              <td>think about/of the decision · a discussion on the renovation</td>
            </tr>
            <tr>
              <td>The A of B</td>
              <td>V chia theo A</td>
              <td>
                The students of this class <b>are</b> lazy.
              </td>
            </tr>
            <tr>
              <td>As</td>
              <td>As + phrase: với vai trò là · As + clause: bởi vì / khi</td>
              <td>as a team leader · as I studied hard</td>
            </tr>
            <tr>
              <td>Except (for)</td>
              <td>ngoại trừ</td>
              <td>All employees except the IT staff…</td>
            </tr>
            <tr>
              <td>Notwithstanding</td>
              <td>~ despite = in spite of (mặc dù)</td>
              <td>passed notwithstanding the mayor's opposition</td>
            </tr>
            <tr>
              <td>Concerning = regarding = relating to = about</td>
              <td>về, liên quan đến</td>
              <td>questions concerning the future of the company</td>
            </tr>
            <tr>
              <td>Considering</td>
              <td>khi xét về</td>
              <td>very active, considering her age</td>
            </tr>
          </tbody>
        </table>
      </div>
      <h2>5. Giới từ đặc biệt & cụm giới từ (+ N/V-ing)</h2>
      <div className="tw">
        <table>
          <thead>
            <tr>
              <th>Cụm</th>
              <th>Nghĩa</th>
              <th>Ví dụ</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>including &gt;&lt; excluding</td>
              <td>bao gồm &gt;&lt; không bao gồm</td>
              <td>open every day including/excluding holidays</td>
            </tr>
            <tr>
              <td>following</td>
              <td>theo sau, sau khi</td>
              <td>following the retirement of the director</td>
            </tr>
            <tr>
              <td>because of = due to = owing to = thanks to = in light of</td>
              <td>bởi vì, nhờ vào</td>
              <td>Because of the heavy rain, the game was canceled.</td>
            </tr>
            <tr>
              <td>in addition to = besides</td>
              <td>bên cạnh, ngoài ra</td>
              <td>in addition to regular working hours</td>
            </tr>
            <tr>
              <td>in spite of = despite</td>
              <td>mặc dù</td>
              <td>In spite of his hard work, he couldn't finish…</td>
            </tr>
            <tr>
              <td>instead of (= rather than)</td>
              <td>thay vì</td>
              <td>a small snack instead of a full meal</td>
            </tr>
            <tr>
              <td>prior to = before</td>
              <td>trước khi</td>
              <td>two hours prior to departure</td>
            </tr>
            <tr>
              <td>according to</td>
              <td>theo như</td>
              <td>according to company policy</td>
            </tr>
            <tr>
              <td>such as</td>
              <td>như là</td>
              <td>such as hiking and camping</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className="card trap">
        <div className="box-t">⚠️ Bẫy giới từ</div>
        <ul>
          <li>
            <s>despite of</s> ✗ → <b>despite</b> hoặc <b>in spite of</b>.
          </li>
          <li>
            Giới từ không đi với mệnh đề: <s>Because of it rained</s> → Because it rained / Because of the
            rain.
          </li>
          <li>
            <span className="add">Bổ sung</span> <b>look forward to / be committed to / be dedicated to</b>:
            "to" là giới từ → + V-ing.
          </li>
        </ul>
      </div>
      <h2>🎯 Luyện nhanh kiểu Part 5</h2>
      <p className="small">
        Bấm chọn đáp án — giải thích hiện ra ngay. Điểm được lưu để trang Ghi chú tổng hợp.
      </p>

      <Question
        index={0}
        answer="B"
        prompt="The store will remain closed ___ the renovation period."
        options={{ A: 'while', B: 'during', C: 'since', D: 'by' }}
      >
        ✅ <b>Đáp án B.</b> Sau chỗ trống là cụm N (giai đoạn) → giới từ <b>during</b>. While cần mệnh đề.
      </Question>

      <Question
        index={1}
        answer="B"
        prompt="All expense reports must be submitted ___ Friday at 5 P.M."
        options={{ A: 'until', B: 'by', C: 'for', D: 'since' }}
      >
        ✅ <b>Đáp án B.</b> Hạn chót, hành động nộp phải xong trước mốc → <b>by</b>.
      </Question>

      <Question
        index={2}
        answer="B"
        prompt="___ the heavy rain, the outdoor concert was postponed."
        options={{ A: 'Because', B: 'Due to', C: 'Although', D: 'Despite' }}
      >
        ✅ <b>Đáp án B.</b> Sau là cụm N + nghĩa nguyên nhân → <b>Due to</b>. Despite sai nghĩa.
      </Question>

      <Question
        index={3}
        answer="B"
        prompt="Ms. Nguyen has worked at the Hanoi office ___ 2019."
        options={{ A: 'for', B: 'since', C: 'during', D: 'within' }}
      >
        ✅ <b>Đáp án B.</b> Mốc thời gian + HTHT → <b>since</b>.
      </Question>

      <Question
        index={4}
        answer="B"
        prompt="The museum is located ___ the bank and the post office."
        options={{ A: 'among', B: 'between', C: 'through', D: 'along' }}
      >
        ✅ <b>Đáp án B.</b> between A and B.
      </Question>

      <Question
        index={5}
        answer="A"
        prompt="Please read the safety manual ___ operating the machine."
        options={{ A: 'prior to', B: 'before that', C: 'because', D: 'so that' }}
      >
        ✅ <b>Đáp án A.</b> prior to + V-ing (= before).
      </Question>

      <Question
        index={6}
        answer="A"
        prompt="Refunds are usually processed ___ five business days."
        options={{ A: 'within', B: 'since', C: 'until', D: 'at' }}
      >
        ✅ <b>Đáp án A.</b> within + khoảng thời gian (trong vòng).
      </Question>

      <QuizScore />

      <div className="card tip">
        <div className="box-t">🧠 Bước 4 Feynman — tự giảng lại</div>Đóng trang này lại, mở{' '}
        <Link to="/09-ghi-chu-tu-kiem-tra">📝 Ghi chú tự kiểm tra</Link> và viết lại bằng lời của bạn. Chỗ nào
        bạn viết bị ngập ngừng = chỗ đó là lỗ hổng, quay lại đọc đúng mục đó.
      </div>
    </>
  );
}
