import { Link } from 'react-router-dom';
import { FeynmanSteps, Question, QuizScore } from '../components/content';

export default function Page04DongTuThi() {
  return (
    <>
      <FeynmanSteps />

      <div className="card eli5">
        <div className="box-t">🧒 Hiểu như trẻ con</div> Động từ là <b>trái tim</b> của câu — không có nó câu
        "chết". Mỗi khi gặp câu hỏi động từ, hãy hỏi 4 câu như bác sĩ khám tim:{' '}
        <ol>
          <li>
            <b>Có cần đập không?</b> (Câu đã có V chính chưa?)
          </li>
          <li>
            <b>Đập lúc nào?</b> (Thì nào?)
          </li>
          <li>
            <b>Đập một mình hay theo nhóm?</b> (Số ít/số nhiều)
          </li>
          <li>
            <b>Tự đập hay bị kích?</b> (Chủ động/bị động)
          </li>
        </ol>{' '}
        Trang này lo câu 1–2. <Link to="/05-hoa-hop-bi-dong">Trang sau</Link> lo câu 3–4.
      </div>
      <h2>1. Phân loại động từ</h2>
      <div className="grid">
        <div className="mini">
          <h4>Động từ thường</h4>Chia theo thì:
          <br />
          V0, Vs/es (hiện tại đơn) · Ved/V2 (quá khứ đơn) · Ved/Vp2 + have/has/had (hoàn thành) · V-ing + be
          (tiếp diễn)
          <br />
          <span className="small">write → wrote → written; drive → drove → driven</span>
        </div>
        <div className="mini">
          <h4>Trợ động từ</h4>Đứng đầu câu nghi vấn:
          <br />
          be: is, am, are, was, were · do, does, did · have, has, had
        </div>
        <div className="mini">
          <h4>Modal + V0</h4>can = be able to / could · will / would · may / might · should = ought to · must
          = have to
          <br />
          Chủ động: <b>Modal + V0</b>
          <br />
          Bị động: <b>Modal + be + Vp2</b>
          <br />
          <span className="small">You can see the flower in the garden.</span>
        </div>
        <div className="mini">
          <h4>Ngoại động từ</h4>Cần 1 tân ngữ: <b>S + V + O</b>
          <br />
          <span className="small">write an essay, do the homework, make a decision</span>
        </div>
        <div className="mini">
          <h4>Nội động từ</h4>Không có tân ngữ: <b>S + V (+ adv)</b>
          <br />
          <span className="small">
            sleep, speak, work, lie… <span className="add">Bổ sung</span> arrive, occur, happen, rise
          </span>
        </div>
        <div className="mini">
          <h4>Linking verb</h4>Nối chủ ngữ với bản chất/trạng thái: <b>S + V + adj/N</b>
          <br />
          <span className="small">
            be, seem (= appear to), look, sound, become, feel, smell, taste, prove,{' '}
            <span className="add">Bổ sung</span> remain, stay
          </span>
        </div>
      </div>
      <h2>2. Đuôi động từ</h2>
      <div className="tw">
        <table>
          <thead>
            <tr>
              <th>Đuôi</th>
              <th>Ví dụ</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>-ate</td>
              <td>locate, communicate, create, celebrate, operate</td>
            </tr>
            <tr>
              <td>-fy / -ify</td>
              <td>simplify, notify, satisfy, modify (sửa đổi), identify (nhận dạng)</td>
            </tr>
            <tr>
              <td>-ise / -ize</td>
              <td>organize, realize, advertise, advise, finalize</td>
            </tr>
            <tr>
              <td>adj + -en</td>
              <td>wide → widen, length → lengthen, short → shorten</td>
            </tr>
          </tbody>
        </table>
      </div>
      <h2>3. Bảng 12 thì</h2>
      <div className="tw">
        <table>
          <thead>
            <tr>
              <th>Thì</th>
              <th>Quá khứ</th>
              <th>Hiện tại</th>
              <th>Tương lai</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <b>Đơn</b> (be)
              </td>
              <td>was/were</td>
              <td>am/is/are</td>
              <td>will be</td>
            </tr>
            <tr>
              <td>
                <b>Đơn</b> (V)
              </td>
              <td>Ved / V2</td>
              <td>V0, Vs/es</td>
              <td>will + V0</td>
            </tr>
            <tr>
              <td>
                <b>Tiếp diễn</b>
              </td>
              <td>was/were + V-ing</td>
              <td>am/is/are + V-ing</td>
              <td>will be + V-ing</td>
            </tr>
            <tr>
              <td>
                <b>Hoàn thành</b>
              </td>
              <td>had + Vp2</td>
              <td>have/has + Vp2</td>
              <td>will have + Vp2</td>
            </tr>
            <tr>
              <td>
                <b>HT tiếp diễn</b>
              </td>
              <td>had been + V-ing</td>
              <td>have/has been + V-ing</td>
              <td>will have been + V-ing</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className="card tip">
        <div className="box-t">💡 Đọc tên thì trong 2 giây</div>Có <b>"ing"</b> → tiếp diễn · có <b>"have"</b>{' '}
        → hoàn thành · có cả hai → hoàn thành tiếp diễn · "was/were/had/did" → quá khứ · "will" → tương lai.
      </div>
      <h3>
        <span className="add">Bổ sung</span> Dấu hiệu nhận biết thì (cực hay ra)
      </h3>
      <div className="tw">
        <table>
          <thead>
            <tr>
              <th>Thì</th>
              <th>Dấu hiệu</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Hiện tại đơn</td>
              <td>every day/week, usually, always, often, regularly</td>
            </tr>
            <tr>
              <td>Hiện tại tiếp diễn</td>
              <td>now, currently, at the moment, at present</td>
            </tr>
            <tr>
              <td>Quá khứ đơn</td>
              <td>yesterday, last week/year, ago, in 2019</td>
            </tr>
            <tr>
              <td>Hiện tại hoàn thành</td>
              <td>since + mốc, for + khoảng, so far, recently, already, yet, over the past/last + khoảng</td>
            </tr>
            <tr>
              <td>Quá khứ hoàn thành</td>
              <td>before/by the time + QKĐ (hành động xảy ra trước một hành động quá khứ khác)</td>
            </tr>
            <tr>
              <td>Tương lai đơn</td>
              <td>tomorrow, next week, soon, upcoming</td>
            </tr>
            <tr>
              <td>Tương lai hoàn thành</td>
              <td>by + mốc tương lai, by the time + HTĐ</td>
            </tr>
          </tbody>
        </table>
      </div>
      <h2>4. Sự hòa hợp về thì</h2>
      <div className="card">
        Nguyên tắc: <b>Quá khứ đi với quá khứ; Hiện tại đi với hiện tại hoặc tương lai.</b>
        <br />
        <b>Lưu ý vàng:</b> Tương lai đơn <b>không</b> đứng sau liên từ chỉ thời gian (when, while, before,
        after, as soon as, once, until…) → dùng <b>hiện tại đơn</b>.{' '}
        <div className="flow" style={{ marginTop: '6px' }}>
          <b className="c v">I will call you</b>
          <b className="c conj">when</b>
          <b className="c v">I arrive</b>
          <span className="small">
            (<s>will arrive</s>)
          </span>
        </div>
      </div>
      <div className="tw">
        <table>
          <thead>
            <tr>
              <th>Ngữ cảnh</th>
              <th>Mệnh đề chính</th>
              <th>Mệnh đề phụ (thời gian)</th>
              <th>Ví dụ</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Hành động ở hiện tại</td>
              <td>Hiện tại đơn</td>
              <td>Hiện tại đơn</td>
              <td>He works while she studies.</td>
            </tr>
            <tr>
              <td>Song song trong quá khứ</td>
              <td>Quá khứ đơn</td>
              <td>Quá khứ đơn</td>
              <td>They played while we watched.</td>
            </tr>
            <tr>
              <td>Xảy ra trước trong quá khứ</td>
              <td>Quá khứ hoàn thành</td>
              <td>Quá khứ đơn</td>
              <td>He had left before I arrived. / I arrived after he had left.</td>
            </tr>
            <tr>
              <td>Xảy ra liên tiếp</td>
              <td>Quá khứ đơn</td>
              <td>Quá khứ đơn</td>
              <td>Yesterday, I came home, took a shower and then went to bed.</td>
            </tr>
            <tr>
              <td>Hành động ở tương lai</td>
              <td>Tương lai đơn</td>
              <td>Hiện tại đơn</td>
              <td>I will call you when I arrive tomorrow.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className="card">
        <div className="box-t">📍 Trục thời gian: quá khứ hoàn thành</div>
        <div className="flow">
          <b className="c v">● had left (xảy ra trước)</b>
          <span className="arrow">────→</span>
          <b className="c n">● arrived (xảy ra sau)</b>
          <span className="arrow">────→</span>
          <b className="c g">NOW</b>
        </div>
      </div>
      <h2>5. Câu điều kiện</h2>
      <div className="tw">
        <table>
          <thead>
            <tr>
              <th>Loại</th>
              <th>Mệnh đề If</th>
              <th>Mệnh đề chính</th>
              <th>Ví dụ</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <b>Loại 1</b> — có thật ở hiện tại/tương lai
              </td>
              <td>Hiện tại đơn</td>
              <td>will + V0</td>
              <td>If it rains, we will cancel the trip.</td>
            </tr>
            <tr>
              <td>
                <b>Loại 2</b> — không có thật ở hiện tại
              </td>
              <td>Quá khứ đơn (be → were)</td>
              <td>would + V0</td>
              <td>If I were rich, I would travel the world.</td>
            </tr>
            <tr>
              <td>
                <b>Loại 3</b> — không có thật ở quá khứ
              </td>
              <td>Quá khứ hoàn thành</td>
              <td>would have + Vp2</td>
              <td>If he had studied, he would have passed the test.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className="card trap">
        <div className="box-t">⚠️ Bẫy</div>
        <ul>
          <li>
            Mệnh đề If loại 1 <b>không</b> dùng will: <s>If it will rain</s>.
          </li>
          <li>
            <span className="add">Bổ sung</span> Đảo ngữ hay gặp: <b>Should</b> you have any questions, please
            contact… (= If you have…); <b>Had</b> he studied… (= If he had studied…).
          </li>
        </ul>
      </div>
      <h2>🎯 Luyện nhanh kiểu Part 5</h2>
      <p className="small">
        Bấm chọn đáp án — giải thích hiện ra ngay. Điểm được lưu để trang Ghi chú tổng hợp.
      </p>

      <Question
        index={0}
        answer="C"
        prompt="Sales ___ by 15 percent since the new manager joined the company."
        options={{ A: 'increase', B: 'increased', C: 'have increased', D: 'will increase' }}
      >
        ✅ <b>Đáp án C.</b> since + mốc quá khứ → hiện tại hoàn thành. Sales số nhiều → <b>have increased</b>.
      </Question>

      <Question
        index={1}
        answer="A"
        prompt="Please call the front desk as soon as you ___ at the hotel."
        options={{ A: 'arrive', B: 'will arrive', C: 'arrived', D: 'arriving' }}
      >
        ✅ <b>Đáp án A.</b> Sau liên từ thời gian (as soon as) không dùng will → hiện tại đơn <b>arrive</b>.
      </Question>

      <Question
        index={2}
        answer="C"
        prompt="If the shipment had arrived on time, we ___ the deadline."
        options={{ A: 'will meet', B: 'would meet', C: 'would have met', D: 'met' }}
      >
        ✅ <b>Đáp án C.</b> If + had Vp2 → loại 3 → <b>would have met</b>.
      </Question>

      <Question
        index={3}
        answer="B"
        prompt="By the time the CEO arrived, the meeting ___."
        options={{
          A: 'already starts',
          B: 'had already started',
          C: 'has already started',
          D: 'will already start',
        }}
      >
        ✅ <b>Đáp án B.</b> Xảy ra trước một hành động quá khứ (arrived) → quá khứ hoàn thành.
      </Question>

      <Question
        index={4}
        answer="B"
        prompt="The technician ___ the printer at the moment, so please use the one upstairs."
        options={{ A: 'repairs', B: 'is repairing', C: 'repaired', D: 'has repaired' }}
      >
        ✅ <b>Đáp án B.</b> at the moment → hiện tại tiếp diễn.
      </Question>

      <Question
        index={5}
        answer="C"
        prompt="Ms. Tran will ___ the new interns next Monday."
        options={{ A: 'trains', B: 'training', C: 'train', D: 'trained' }}
      >
        ✅ <b>Đáp án C.</b> Modal (will) + V0 → <b>train</b>.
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
