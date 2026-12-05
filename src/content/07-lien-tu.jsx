import { Link } from 'react-router-dom';
import { FeynmanSteps, Question, QuizScore } from '../components/content';

export default function Page07LienTu() {
  return (
    <>
      <FeynmanSteps />

      <div className="card eli5">
        <div className="box-t">🧒 Hiểu như trẻ con</div> Có 3 "anh em" cùng làm nhiệm vụ <b>nối ý</b> nhưng
        mỗi người chỉ cầm được một loại hàng:{' '}
        <ul>
          <li>
            <b className="c prep">prep</b> <b>Giới từ</b> chỉ cầm được <b>danh từ / V-ing</b> → because{' '}
            <b>of</b> the rain
          </li>
          <li>
            <b className="c conj">conj</b> <b>Liên từ</b> cầm được cả một <b>mệnh đề</b> (S+V) → because{' '}
            <b>it rained</b>
          </li>
          <li>
            <b className="c adv">adv</b> <b>Trạng từ liên kết</b> đứng đầu câu, có <b>dấu phẩy</b>, nối 2 câu
            độc lập → It rained<b>. Therefore,</b> …
          </li>
        </ul>{' '}
        Nhìn xem <b>sau chỗ trống là gì</b> là biết gọi anh nào!
      </div>
      <h2>🧭 Các bước làm bài Giới – Liên – Trạng</h2>
      <div className="fc">
        <div className="node">
          <b>B1.</b> Quan sát sau chỗ trống: là N/V-ing, mệnh đề, hay dấu phẩy?
        </div>
        <div className="node">
          <b>B2.</b> Quan sát 4 đáp án và loại trừ:
          <br />
          <div className="flow">
            <b className="c n">___ + N/V-ing</b>
            <span className="arrow">→</span>
            <b className="c prep">giới từ</b>
          </div>
          <div className="flow">
            <b className="c v">___ + S + V</b>
            <span className="arrow">→</span>
            <b className="c conj">liên từ</b>
          </div>
          <div className="flow">
            <b className="c g">___ , + mệnh đề</b>
            <span className="arrow">→</span>
            <b className="c adv">trạng từ liên kết</b>
          </div>
        </div>
        <div className="node yes">
          <b>B3.</b> Dịch câu, chọn từ đúng nghĩa.
        </div>
      </div>
      <h2>
        📊 Bảng "3 anh em" cùng nghĩa <span className="add">Bổ sung — tổng hợp từ tài liệu</span>
      </h2>
      <div className="tw">
        <table>
          <thead>
            <tr>
              <th>Nghĩa</th>
              <th>
                <b className="c prep">Giới từ</b> + N
              </th>
              <th>
                <b className="c conj">Liên từ</b> + S+V
              </th>
              <th>
                <b className="c adv">Trạng từ LK</b> , + câu
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Nguyên nhân</td>
              <td>because of, due to, owing to, thanks to</td>
              <td>because, as, since, now that</td>
              <td>— (kết quả: therefore, thus, hence, as a result, consequently)</td>
            </tr>
            <tr>
              <td>Nhượng bộ</td>
              <td>despite, in spite of, notwithstanding</td>
              <td>although, though, even though, even if</td>
              <td>however, nevertheless, nonetheless</td>
            </tr>
            <tr>
              <td>Bổ sung</td>
              <td>in addition to, besides</td>
              <td>and, not only…but also</td>
              <td>moreover, furthermore, in addition, additionally, also, besides</td>
            </tr>
            <tr>
              <td>Thời gian</td>
              <td>prior to, during, following, (before/after)</td>
              <td>when, while, as soon as, once, until, (before/after)</td>
              <td>
                <span className="add">Bổ sung</span> afterwards, meanwhile
              </td>
            </tr>
            <tr>
              <td>Thay thế</td>
              <td>instead of, rather than</td>
              <td>—</td>
              <td>instead, alternatively</td>
            </tr>
            <tr>
              <td>Điều kiện</td>
              <td>
                <span className="add">Bổ sung</span> in case of
              </td>
              <td>if, unless, in case, as long as, provided that</td>
              <td>otherwise</td>
            </tr>
            <tr>
              <td>Đối lập</td>
              <td>—</td>
              <td>whereas, while</td>
              <td>on the other hand, in contrast</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="small">
        💡 before / after vừa là giới từ vừa là liên từ → đề sẽ không bắt bạn phân biệt chúng bằng loại từ.
      </p>
      <h2>1. Liên từ đẳng lập — FANBOYS (A conj B)</h2>
      <div className="tw">
        <table>
          <thead>
            <tr>
              <th>Từ</th>
              <th>Nghĩa</th>
              <th>Ví dụ</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>For</td>
              <td>vì</td>
              <td>We listen eagerly, for he brought news of the decision.</td>
            </tr>
            <tr>
              <td>And</td>
              <td>và</td>
              <td>The presentation was detailed and practical.</td>
            </tr>
            <tr>
              <td>Nor</td>
              <td>cũng không</td>
              <td>I do not like traveling, nor do I like hanging out.</td>
            </tr>
            <tr>
              <td>But</td>
              <td>nhưng</td>
              <td>Employees must work 5 hours a day, but there are some exceptions.</td>
            </tr>
            <tr>
              <td>Or</td>
              <td>hoặc</td>
              <td>Candidates can interview in person or online.</td>
            </tr>
            <tr>
              <td>Yet</td>
              <td>tuy nhiên</td>
              <td>It's a small room, yet it's surprisingly spacious.</td>
            </tr>
            <tr>
              <td>So</td>
              <td>vì vậy</td>
              <td>Mr. Joseph has performed excellently, so he will be promoted.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className="card tip">
        Note: liên từ đẳng lập đứng giữa <b>2 mệnh đề</b> → có <b>dấu phẩy trước</b> liên từ.
      </div>
      <h2>2. Liên từ tương hỗ (cặp đôi)</h2>
      <div className="tw">
        <table>
          <thead>
            <tr>
              <th>Cặp</th>
              <th>Nghĩa</th>
              <th>Ví dụ</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>not only … but (also)</td>
              <td>không những … mà còn</td>
              <td>
                My partner not only knows Spanish, but she also <b>speaks</b> Japanese fluently.
              </td>
            </tr>
            <tr>
              <td>both … and</td>
              <td>cả … và (→ V số nhiều)</td>
              <td>Both the shoes and the dress are reasonable.</td>
            </tr>
            <tr>
              <td>either … or</td>
              <td>hoặc … hoặc</td>
              <td>Either he could not come or he did not want to.</td>
            </tr>
            <tr>
              <td>neither … nor</td>
              <td>cả … đều không</td>
              <td>Neither John nor I have finished the report.</td>
            </tr>
            <tr>
              <td>no sooner … than</td>
              <td>vừa mới … thì</td>
              <td>
                I no sooner came home than my sister went out. <span className="add">Bổ sung</span> Dạng đảo:
                No sooner had I come home than…
              </td>
            </tr>
            <tr>
              <td>whether … or (not)</td>
              <td>liệu … hay</td>
              <td>…whether they are easy or difficult.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className="card trap">
        <div className="box-t">⚠️ Bẫy cặp đôi</div>Đề hay cho vế đầu, bắt chọn vế sau: <b>both → and</b>,{' '}
        <b>either → or</b>, <b>neither → nor</b>, <b>not only → but also</b>, <b>no sooner → than</b>,{' '}
        <b>whether → or</b>. Đừng ghép chéo!
      </div>
      <h2>3. Liên từ chính phụ (nối mệnh đề chính với mệnh đề phụ)</h2>
      <div className="card">
        <div className="flow">
          <b className="c v">MĐ chính</b>
          <b className="c conj">LTCP</b>
          <b className="c v">MĐ phụ</b>
        </div>
        <div className="flow">
          <b className="c conj">LTCP</b>
          <b className="c v">MĐ phụ ,</b>
          <b className="c v">MĐ chính</b>
        </div>
      </div>
      <div className="tw">
        <table>
          <thead>
            <tr>
              <th>Nhóm</th>
              <th>Liên từ</th>
              <th>Ví dụ</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Thời gian</td>
              <td>
                when = as (khi) · whenever (bất cứ khi nào) · while (trong khi) · as soon as (ngay khi) · once
                (một khi) · after &gt;&lt; before · until = till · since (kể từ khi)
              </td>
              <td>
                As soon as the final report is approved, it will be distributed… · Once you register online,
                you will receive…
              </td>
            </tr>
            <tr>
              <td>Điều kiện</td>
              <td>
                if · unless = if not · in case (trong trường hợp) · as long as = so long as = provided (that)
                = providing (that) (miễn là) · assuming that (giả sử)
              </td>
              <td>
                You won't receive the refund unless you provide the receipt. · Employees may work from home as
                long as they maintain communication.
              </td>
            </tr>
            <tr>
              <td>Nguyên nhân</td>
              <td>because = as = since · now that (vì giờ đây)</td>
              <td>Now that the new system is installed, employees can access data faster.</td>
            </tr>
            <tr>
              <td>Mục đích</td>
              <td>so that = in order that (để mà)</td>
              <td>…training programs so that employees can improve their skills.</td>
            </tr>
            <tr>
              <td>Nhượng bộ</td>
              <td>
                although = though = even though (mặc dù) · even if (thậm chí nếu) · whereas (trái lại, trong
                khi đó)
              </td>
              <td>Although the design was expensive, it improved user satisfaction.</td>
            </tr>
            <tr>
              <td>Cách thức</td>
              <td>as if = as though (cứ như thể)</td>
              <td>He talks as if he knew everything.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className="card trap">
        <div className="box-t">⚠️ Bẫy</div>
        <ul>
          <li>
            <b>unless</b> đã mang nghĩa phủ định → không thêm "not" nữa.
          </li>
          <li>
            <b>in case</b> + mệnh đề ≠ <b>in case of</b> + N.
          </li>
          <li>
            Sau liên từ thời gian dùng <b>hiện tại đơn</b> thay cho tương lai (xem{' '}
            <Link to="/04-dong-tu-thi">trang Thì</Link>).
          </li>
        </ul>
      </div>
      <h2>4. Trạng từ liên kết</h2>
      <div className="card">
        Là các từ/cụm từ nối <b>hai mệnh đề độc lập</b> hoặc <b>hai câu riêng biệt</b>. Vị trí:{' '}
        <div className="flow">
          <b className="c adv">Adv LK ,</b>
          <b className="c v">mệnh đề</b>
        </div>
        <div className="flow">
          <b className="c v">Mệnh đề ;</b>
          <b className="c adv">adv LK ,</b>
          <b className="c v">mệnh đề</b>
        </div>
      </div>
      <div className="tw">
        <table>
          <thead>
            <tr>
              <th>Nhóm</th>
              <th>Từ</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Nguyên nhân – kết quả</td>
              <td>
                therefore = thus = hence (vì vậy) · as a result (kết quả là) · consequently (do đó) ·
                otherwise (nếu không thì)
              </td>
            </tr>
            <tr>
              <td>Đối lập / tương phản</td>
              <td>
                however = nevertheless = nonetheless (tuy nhiên) · on the other hand (mặt khác) · in contrast
                / on the contrary (trái lại)
              </td>
            </tr>
            <tr>
              <td>Bổ sung thông tin</td>
              <td>
                moreover, furthermore (hơn nữa) · in addition (ngoài ra) · additionally · also · besides
              </td>
            </tr>
            <tr>
              <td>Ví dụ, minh họa</td>
              <td>for example, for instance (chẳng hạn) · namely (cụ thể là)</td>
            </tr>
            <tr>
              <td>Kết luận, tóm tắt</td>
              <td>in conclusion · to sum up · overall</td>
            </tr>
            <tr>
              <td>Thay thế / lựa chọn</td>
              <td>instead (thay vào đó) · alternatively (hoặc là)</td>
            </tr>
          </tbody>
        </table>
      </div>
      <h2>🎯 Luyện nhanh kiểu Part 5</h2>
      <p className="small">
        Bấm chọn đáp án — giải thích hiện ra ngay. Điểm được lưu để trang Ghi chú tổng hợp.
      </p>

      <Question
        index={0}
        answer="B"
        prompt="___ the budget was limited, the team completed the project successfully."
        options={{ A: 'Despite', B: 'Although', C: 'However', D: 'Because of' }}
      >
        ✅ <b>Đáp án B.</b> Sau là mệnh đề + nghĩa nhượng bộ → liên từ <b>Although</b>.
      </Question>

      <Question
        index={1}
        answer="C"
        prompt="The flight was delayed. ___, we missed our connecting flight."
        options={{ A: 'Because', B: 'Although', C: 'As a result', D: 'Due to' }}
      >
        ✅ <b>Đáp án C.</b> Đầu câu + dấu phẩy → trạng từ liên kết; nghĩa kết quả → <b>As a result</b>.
      </Question>

      <Question
        index={2}
        answer="A"
        prompt="You may leave early ___ you finish all of your tasks."
        options={{ A: 'as long as', B: 'unless', C: 'in spite of', D: 'whereas' }}
      >
        ✅ <b>Đáp án A.</b> Mệnh đề + nghĩa 'miễn là' → <b>as long as</b>.
      </Question>

      <Question
        index={3}
        answer="A"
        prompt="Bring an umbrella ___ it rains this afternoon."
        options={{ A: 'in case', B: 'in case of', C: 'otherwise', D: 'so that' }}
      >
        ✅ <b>Đáp án A.</b> + mệnh đề (it rains) → <b>in case</b>. In case of + N.
      </Question>

      <Question
        index={4}
        answer="A"
        prompt="The northern branch focuses on sales, ___ the southern branch handles logistics."
        options={{ A: 'whereas', B: 'despite', C: 'therefore', D: 'because of' }}
      >
        ✅ <b>Đáp án A.</b> Hai mệnh đề đối lập → <b>whereas</b>.
      </Question>

      <Question
        index={5}
        answer="C"
        prompt="Neither the director ___ his assistant attended the meeting."
        options={{ A: 'or', B: 'and', C: 'nor', D: 'but' }}
      >
        ✅ <b>Đáp án C.</b> Neither … <b>nor</b>.
      </Question>

      <Question
        index={6}
        answer="A"
        prompt="Please submit the form by Friday; ___, your request will not be processed."
        options={{ A: 'otherwise', B: 'unless', C: 'although', D: 'moreover' }}
      >
        ✅ <b>Đáp án A.</b> ; + adv LK + , → <b>otherwise</b> (nếu không thì).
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
