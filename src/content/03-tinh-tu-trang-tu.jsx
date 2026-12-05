import { Link } from 'react-router-dom';
import { FeynmanSteps, Question, QuizScore } from '../components/content';

export default function Page03TinhTuTrangTu() {
  return (
    <>
      <FeynmanSteps />

      <div className="card eli5">
        <div className="box-t">🧒 Hiểu như trẻ con</div>
        <b>Tính từ = quần áo của danh từ.</b> Nó chỉ "mặc" lên danh từ (a <u>red</u> car) hoặc đứng sau động
        từ nối để mô tả chủ ngữ (The car is <u>red</u>).
        <br />
        <b>Trạng từ = gia vị.</b> Rắc lên <b>động từ</b> (run <u>quickly</u>), lên <b>tính từ</b> (<u>very</u>{' '}
        red), lên <b>trạng từ khác</b> (<u>very</u> quickly), hay cả <b>câu</b> (<u>Actually</u>, …). Chỉ có
        danh từ là không được rắc gia vị trạng từ.
        <br /> 👉 Câu thần chú: <b>"Gặp N thì adj, còn lại phần lớn là adv."</b>
      </div>
      <h2>A. TÍNH TỪ</h2>
      <h3>1. Vị trí, chức năng</h3>
      <div className="card">
        <div className="small">1. Đứng trước N</div>
        <div className="flow">
          <b className="c g">HĐT</b>
          <b className="c adj">adj</b>
          <b className="c n">N</b>
          <span className="small">my expensive car, an interesting speech</span>
        </div>
        <div className="small">2. Đứng sau adv</div>
        <div className="flow">
          <b className="c g">HĐT</b>
          <b className="c adv">adv</b>
          <b className="c adj">adj</b>
          <b className="c n">N</b>
          <span className="small">a very expensive car</span>
        </div>
        <div className="small">3. Sau linking verb (be, seem, look, become, feel, sound, remain…)</div>
        <div className="flow">
          <b className="c v">linking V</b>
          <b className="c adj">adj</b>
          <span className="small">This girl looks beautiful.</span>
        </div>
        <div className="small">
          4. find / make / keep / consider / call + O + adj (thấy ai/cái gì như thế nào)
        </div>
        <div className="flow">
          <b className="c v">find</b>
          <b className="c n">O</b>
          <b className="c adj">adj</b>
          <span className="small">I find this movie boring.</span>
        </div>
      </div>
      <h3>2. Đuôi tính từ</h3>
      <div className="tw">
        <table>
          <thead>
            <tr>
              <th>Đuôi</th>
              <th>Nghĩa gợi ý</th>
              <th>Ví dụ</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>-able / -ible</td>
              <td>có thể, dễ…</td>
              <td>comfortable, readable, possible, visible</td>
            </tr>
            <tr>
              <td>-al</td>
              <td>thuộc về…</td>
              <td>natural, cultural, personal, professional</td>
            </tr>
            <tr>
              <td>-ful</td>
              <td>đầy, nhiều…</td>
              <td>beautiful, careful, helpful, powerful</td>
            </tr>
            <tr>
              <td>-ic / -ical</td>
              <td>thuộc về…</td>
              <td>economic, electrical, historical, scientific</td>
            </tr>
            <tr>
              <td>-ive</td>
              <td>có tính chất…</td>
              <td>active, creative, attractive, sensitive</td>
            </tr>
            <tr>
              <td>-less</td>
              <td>không có…</td>
              <td>hopeless, careless, useless, powerless</td>
            </tr>
            <tr>
              <td>-ous / -ious</td>
              <td>nhiều, đầy…</td>
              <td>dangerous, famous, nervous, ambitious</td>
            </tr>
            <tr>
              <td>-ish</td>
              <td>hơi, có vẻ…</td>
              <td>childish, selfish, foolish, reddish</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className="card tip">
        <div className="box-t">💡 Mẹo đổi qua lại</div>
        <div className="flow">
          <b className="c adj">adj</b>
          <span className="arrow">+ ly →</span>
          <b className="c adv">adv</b>
        </div>
        <div className="flow">
          <b className="c adv">adv</b>
          <span className="arrow">bỏ ly →</span>
          <b className="c adj">adj</b>
          <span className="small">beautifully là adv → bỏ ly → beautiful là adj</span>
        </div>{' '}
        Danh từ "gốc" của tính từ: sense (cảm giác) → sensitive; fame (sự nổi tiếng) → famous; nerve (dây thần
        kinh) → nervous; ambition (khát vọng) → ambitious.
      </div>
      <div className="card trap">
        <div className="box-t">⚠️ Cặp dễ nhầm</div>
        <ul>
          <li>
            <b>economic</b> = thuộc về kinh tế (economic growth) ≠ <b>economical</b> = tiết kiệm, hiệu quả về
            mặt kinh tế (an economical car).
          </li>
          <li>
            <span className="add">Bổ sung</span> Từ đuôi <b>-ly nhưng là tính từ</b>: friendly, costly,
            likely, timely, lively, orderly, weekly/monthly (cũng là adv). → "a <u>timely</u> response".
          </li>
        </ul>
      </div>
      <h3>3. Tính động từ: V-ing vs V-ed/V3</h3>
      <div className="card">
        <div className="grid">
          <div className="mini" style={{ borderTop: '5px solid var(--adj)' }}>
            <h4>V-ing = CHỦ ĐỘNG</h4>Chủ ngữ <b>thực hiện / gây ra</b> hành động, cảm xúc.
            <br />
            The book was <b>boring</b>. → Quyển sách <i>gây</i> chán.
            <br />
            the <b>sleeping</b> child → đứa trẻ đang ngủ
          </div>
          <div className="mini" style={{ borderTop: '5px solid var(--v)' }}>
            <h4>V-ed/V3 = BỊ ĐỘNG</h4>Chủ ngữ <b>bị / được</b> thứ khác tác động, <b>cảm thấy</b>.<br />I was{' '}
            <b>bored</b> with the book. → Tôi <i>bị</i> làm cho chán.
            <br />a <b>broken</b> car → chiếc ô tô bị hỏng
          </div>
        </div>
        <div className="flow" style={{ marginTop: '8px' }}>
          <b className="c n">The book</b>
          <span className="arrow">— gây chán →</span>
          <b className="c pro">me</b>
          <span className="small">&nbsp;book = boring · me = bored</span>
        </div>
        <p className="small">
          📌 Khi đi thi: nếu có cả adj "thường" và V-ing/V-ed, <b>ưu tiên adj phổ biến</b> (ví dụ chọn{' '}
          <i>successful</i> hơn <i>succeeding</i> trước danh từ).
        </p>
      </div>
      <h2>B. TRẠNG TỪ</h2>
      <h3>1. Vị trí, chức năng</h3>
      <div className="tw">
        <table>
          <thead>
            <tr>
              <th>Vị trí</th>
              <th>Công thức</th>
              <th>Ví dụ</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>a. Trước/sau động từ</td>
              <td>adv + V / V + adv</td>
              <td>
                He runs <b>quickly</b>.
              </td>
            </tr>
            <tr>
              <td>b. Trước tính từ</td>
              <td>adv + adj</td>
              <td>
                She is a <b>very</b> beautiful girl.
              </td>
            </tr>
            <tr>
              <td>c. Trước trạng từ khác (adv đầu thường chỉ mức độ)</td>
              <td>adv + adv</td>
              <td>
                He made the cake <b>very</b> carefully.
              </td>
            </tr>
            <tr>
              <td>d. Đầu câu, bổ nghĩa cả câu</td>
              <td>Adv, mệnh đề</td>
              <td>
                <b>Actually</b>, she was promoted.
              </td>
            </tr>
            <tr>
              <td>
                <span className="add">Bổ sung</span> e. Chen giữa trợ động từ và V
              </td>
              <td>be/have/modal + adv + V</td>
              <td>
                The project has been <b>successfully</b> completed.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <h3>2. Trạng từ cần lưu ý</h3>
      <div className="card">
        <b>a. Trạng từ tần suất</b>
        <div className="scale"></div>
        <div className="scale-l">
          <span>always 100%</span>
          <span>usually</span>
          <span>often/frequently</span>
          <span>sometimes</span>
          <span>occasionally</span>
          <span>seldom/rarely</span>
          <span>never 0%</span>
        </div>
        <p className="small">
          Vị trí: trước V thường, sau "be" và trợ động từ: She <u>always</u> arrives early. / He is{' '}
          <u>rarely</u> late.
        </p>
        <b>b. Trạng từ chỉ mức độ</b>: very = so (rất), too (quá), extremely (cực kỳ), enough (đủ), quite =
        pretty (khá).{' '}
        <p className="small">
          <span className="add">Bổ sung</span> <b>enough</b> đứng <b>sau</b> adj/adv: good <u>enough</u>, fast{' '}
          <u>enough</u>; nhưng đứng <b>trước</b> N: <u>enough</u> time.
        </p>
      </div>
      <div className="card trap">
        <div className="box-t">⚠️ Bẫy kinh điển</div>
        <ul>
          <li>
            Linking V + <b>adj</b>, không phải adv: The plan sounds <s>greatly</s> → <b>great</b>.
          </li>
          <li>
            Câu đủ S + V + O, chỗ trống cuối câu → <b>adv</b>.
          </li>
          <li>
            <span className="add">Bổ sung</span> <b>hard</b> (adj & adv: chăm chỉ) ≠ <b>hardly</b> (hầu như
            không); <b>late</b> (muộn) ≠ <b>lately</b> (gần đây).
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
        prompt="The instructions were written ___ so that every customer could follow them."
        options={{ A: 'clear', B: 'clearly', C: 'clearer', D: 'clarity' }}
      >
        ✅ <b>Đáp án B.</b> V (were written) + adv → <b>clearly</b>.
      </Question>

      <Question
        index={1}
        answer="B"
        prompt="The seminar was so ___ that many participants fell asleep."
        options={{ A: 'bored', B: 'boring', C: 'bore', D: 'boredom' }}
      >
        ✅ <b>Đáp án B.</b> Buổi hội thảo <i>gây</i> chán → V-ing: <b>boring</b>.
      </Question>

      <Question
        index={2}
        answer="C"
        prompt="The manager found the new proposal highly ___."
        options={{ A: 'persuade', B: 'persuasion', C: 'persuasive', D: 'persuasively' }}
      >
        ✅ <b>Đáp án C.</b> find + O + (adv) + adj → <b>persuasive</b>.
      </Question>

      <Question
        index={3}
        answer="C"
        prompt="The renovation has been ___ completed ahead of schedule."
        options={{ A: 'success', B: 'successful', C: 'successfully', D: 'succeed' }}
      >
        ✅ <b>Đáp án C.</b> has been + adv + V3 → <b>successfully</b>.
      </Question>

      <Question
        index={4}
        answer="C"
        prompt="Customers were ___ with the quick service at the new branch."
        options={{ A: 'satisfy', B: 'satisfying', C: 'satisfied', D: 'satisfaction' }}
      >
        ✅ <b>Đáp án C.</b> Khách hàng <i>cảm thấy</i> hài lòng → V-ed: <b>satisfied</b>.
      </Question>

      <Question
        index={5}
        answer="B"
        prompt="The new printer is more ___ than the old one because it uses less ink."
        options={{ A: 'economic', B: 'economical', C: 'economy', D: 'economically' }}
      >
        ✅ <b>Đáp án B.</b> Nghĩa 'tiết kiệm' → <b>economical</b> (không phải economic = thuộc kinh tế).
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
