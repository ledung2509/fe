import { Link } from 'react-router-dom';
import { FeynmanSteps, Question, QuizScore } from '../components/content';

export default function Page05HoaHopBiDong() {
  return (
    <>
      <FeynmanSteps />

      <div className="card eli5">
        <div className="box-t">🧒 Hiểu như trẻ con</div>
        <b>Hòa hợp S–V</b> giống <b>đôi giày</b>: chủ ngữ <b>một mình</b> (số ít) thì động từ phải "đi giày
        -s" (He work<b>s</b>); chủ ngữ <b>nhiều người</b> thì động từ "đi chân trần" (They work).
        <br />
        <b>Bị động</b>: cái ghế không tự đi được — nó <b>được</b> người phục vụ dời đi. Khi chủ ngữ là thứ{' '}
        <b>bị/được</b> tác động → dùng <b>be + V3</b>.
      </div>
      <h2>1. Sự hòa hợp giữa S và V</h2>
      <p>
        Trong Part 5, câu hỏi kiểm tra xem bạn xác định đúng chủ ngữ số ít/số nhiều để chia động từ. Đa số
        danh từ nguyên mẫu là số ít, thêm s/es là số nhiều (cars, pens, boxes). Ngoại lệ:{' '}
        <b>people, men, women, staff</b>… là số nhiều.
      </p>
      <div className="tw">
        <table>
          <thead>
            <tr>
              <th>Trường hợp</th>
              <th>Chủ ngữ</th>
              <th>Động từ</th>
              <th>Ví dụ</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Chủ ngữ số ít</td>
              <td>N đếm được số ít, N không đếm được, đại từ số ít (he, she, it, someone, anybody…)</td>
              <td>Số ít (thêm s/es ở HTĐ)</td>
              <td>He works hard every day. Milk is good for our health.</td>
            </tr>
            <tr>
              <td>Chủ ngữ số nhiều</td>
              <td>N số nhiều, đại từ số nhiều (they, we, many, both, several…)</td>
              <td>Số nhiều (không s/es)</td>
              <td>They work as a team.</td>
            </tr>
            <tr>
              <td>Danh từ tập thể (team, staff, family…)</td>
              <td>Chỉ cả nhóm → số ít · Nhấn mạnh từng thành viên → số nhiều</td>
              <td>Tùy nghĩa</td>
              <td>
                The team <b>is</b> winning. / The team <b>are</b> discussing strategies.
              </td>
            </tr>
            <tr>
              <td>Đại từ bất định (everyone, someone, nothing, each, either, neither…)</td>
              <td>Luôn số ít</td>
              <td>Số ít</td>
              <td>Everybody wants to succeed.</td>
            </tr>
            <tr>
              <td>Either…or / Neither…nor</td>
              <td>
                Theo chủ ngữ <b>gần nhất</b>
              </td>
              <td>Theo N gần V</td>
              <td>
                Either the manager or the employees <b>are</b>… / Neither John nor his friend <b>is</b>…
              </td>
            </tr>
            <tr>
              <td>N1 + prep + N2 (of, in…)</td>
              <td>
                Theo <b>N1</b>
              </td>
              <td>Theo N1</td>
              <td>
                The list of items <b>is</b> on the desk.
              </td>
            </tr>
            <tr>
              <td>N1 with / together with / as well as N2</td>
              <td>
                Theo <b>N1</b>
              </td>
              <td>Theo N1</td>
              <td>
                The CEO, as well as his assistants, <b>is</b> attending.
              </td>
            </tr>
            <tr>
              <td>Thời gian, tiền, khoảng cách, môn học, tên công ty</td>
              <td>Luôn số ít</td>
              <td>Số ít</td>
              <td>
                Ten years <b>is</b> a long time. Five dollars <b>is</b> enough.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className="card fix">
        <div className="box-t">
          <span className="add">Bổ sung</span> Hoàn thiện dòng "Electronics / Furnishings" còn trống trong tài
          liệu
        </div>{' '}
        Danh từ tận cùng bằng <b>-s</b> có 2 nhóm:
        <br /> • <b>Luôn số nhiều</b>: furnishings (đồ nội thất), electronics (đồ điện tử), goods, earnings,
        savings, belongings, premises, surroundings → Electronics <b>are</b> on sale.
        <br /> • <b>Số ít dù có -s</b>: news, economics, mathematics, physics → The news <b>is</b> good.
        <br /> Thêm: <b>police</b> luôn đi với động từ số nhiều (The police <b>are</b>…); <b>both A and B</b>{' '}
        → số nhiều; <b>each/every + N</b> → số ít.
      </div>
      <div className="card">
        <div className="box-t">🧲 Trực quan: "nam châm gần nhất" (either/or, neither/nor)</div>
        <div className="flow">
          <b className="c n">Neither John</b>
          <b className="c conj">nor</b>
          <b className="c n">his friends</b>
          <span className="arrow">⇢</span>
          <b className="c v">are</b>
          <span className="small">V "hút" theo N đứng sát nó</span>
        </div>
        <div className="small">Còn với N1 of/with/as well as N2: V "bỏ qua" N2, quay về N1:</div>
        <div className="flow">
          <b className="c n">The list</b>
          <b className="c prep">of</b>
          <span style={{ opacity: '.4' }}>
            <b className="c n">items</b>
          </span>
          <span className="arrow">⇢</span>
          <b className="c v">is</b>
        </div>
      </div>
      <h2>2. Câu bị động</h2>
      <div className="card">
        <div className="box-t">Biến đổi Chủ động → Bị động</div>
        <div className="flow">
          <b className="c n">The waiter</b>
          <b className="c v">is moving</b>
          <b className="c n">the chairs</b>
          <b className="c g">to the corner</b>
        </div>
        <div className="flow">
          <span className="arrow">↓ tân ngữ lên làm chủ ngữ</span>
        </div>
        <div className="flow">
          <b className="c n">The chairs</b>
          <b className="c v">are being moved</b>
          <b className="c g">to the corner</b>
          <b className="c prep">by the waiter</b>
        </div>
        <p className="small">
          ✏️ Tài liệu ghi "The waiter <s>are</s> moving" → đúng là <b>is moving</b> (waiter số ít).
        </p>
        <b>Công thức: be + Vp2.</b> "be" biến đổi theo thì: HTĐ → is/am/are · QKĐ → was/were · nhóm hoàn thành
        → <b>been</b> · nhóm tiếp diễn → <b>being</b>.
      </div>
      <div className="tw">
        <table>
          <thead>
            <tr>
              <th>Thì</th>
              <th>Chủ động</th>
              <th>Bị động (be + PII)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Hiện tại đơn</td>
              <td>V0/Vs/es</td>
              <td>is/am/are + PII</td>
            </tr>
            <tr>
              <td>Quá khứ đơn</td>
              <td>V2/Ved</td>
              <td>was/were + PII</td>
            </tr>
            <tr>
              <td>Tương lai đơn</td>
              <td>will + V0</td>
              <td>will be + PII</td>
            </tr>
            <tr>
              <td>Hiện tại tiếp diễn</td>
              <td>is/am/are + V-ing</td>
              <td>
                is/am/are + <b>being</b> + PII
              </td>
            </tr>
            <tr>
              <td>Quá khứ tiếp diễn</td>
              <td>was/were + V-ing</td>
              <td>
                was/were + <b>being</b> + PII
              </td>
            </tr>
            <tr>
              <td>Tương lai tiếp diễn</td>
              <td>will be + V-ing</td>
              <td>
                will be + being + PII <span className="small">(hiếm gặp)</span>
              </td>
            </tr>
            <tr>
              <td>Hiện tại hoàn thành</td>
              <td>has/have + PII</td>
              <td>
                has/have + <b>been</b> + PII
              </td>
            </tr>
            <tr>
              <td>Quá khứ hoàn thành</td>
              <td>had + PII</td>
              <td>
                had + <b>been</b> + PII
              </td>
            </tr>
            <tr>
              <td>Tương lai hoàn thành</td>
              <td>will have + PII</td>
              <td>
                will have + <b>been</b> + PII
              </td>
            </tr>
            <tr>
              <td>Modal</td>
              <td>Modal + V0</td>
              <td>
                Modal + <b>be</b> + PII
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className="card tip">
        <div className="box-t">💡 Nhận diện chủ động/bị động không cần dịch hết câu</div> • Sau V cần chia{' '}
        <b>có tân ngữ</b> (N) → khả năng cao <b>chủ động</b>.<br /> • Sau V cần chia <b>không có tân ngữ</b>{' '}
        (chỉ có giới từ, trạng từ, dấu chấm) → khả năng cao <b>bị động</b>.<br />
        <span className="add">Bổ sung</span> Ngoại lệ: nội động từ (happen, occur, arrive, rise, remain…){' '}
        <b>không bao giờ</b> có dạng bị động.
      </div>
      <h2>3. Quy trình 5 bước làm câu chia động từ</h2>
      <div className="fc">
        <div className="node">
          <b>B1.</b> Câu có mấy mệnh đề? Đã có <b>V chính</b> (chia thì) chưa?
          <br />• Đã có → V cần chia là V phụ → to V, V-ing…
          <br />• Chưa có → cần V chính → <b>loại to V, V-ing</b>.
        </div>
        <div className="node">
          <b>B2.</b> Tìm dấu hiệu nhận biết thì; câu có 2 mệnh đề → xét hòa hợp về thì.
        </div>
        <div className="node">
          <b>B3.</b> Hòa hợp S–V: S số ít → V số ít (Vs/es); S số nhiều → V số nhiều.
        </div>
        <div className="node">
          <b>B4.</b> Chủ động hay bị động? Dịch nghĩa S và V. Ví dụ: The report (review) yesterday → báo cáo{' '}
          <i>được</i> đánh giá → <b>was reviewed</b>.
        </div>
        <div className="node yes">
          <b>B5.</b> Dịch nghĩa, chọn V theo ngữ cảnh.
        </div>
      </div>
      <div className="card fix">
        <div className="box-t">🔬 Làm mẫu</div> The new safety guidelines ___ to all staff last week.
        <br />
        (A) distributes (B) were distributed (C) will distribute (D) distributing
        <br /> B1: chưa có V chính → loại (D). B2: last week → quá khứ → loại (A), (C). B3: guidelines số
        nhiều → were. B4: hướng dẫn <i>được</i> phát, sau chỗ trống không có tân ngữ → bị động. ⇒ <b>(B)</b>.
      </div>
      <h2>🎯 Luyện nhanh kiểu Part 5</h2>
      <p className="small">
        Bấm chọn đáp án — giải thích hiện ra ngay. Điểm được lưu để trang Ghi chú tổng hợp.
      </p>

      <Question
        index={0}
        answer="A"
        prompt="The list of approved vendors ___ updated every month."
        options={{ A: 'is', B: 'are', C: 'be', D: 'being' }}
      >
        ✅ <b>Đáp án A.</b> N1 of N2 → chia theo N1 'The list' (số ít) → <b>is</b>.
      </Question>

      <Question
        index={1}
        answer="C"
        prompt="Neither the manager nor the assistants ___ aware of the schedule change."
        options={{ A: 'was', B: 'is', C: 'were', D: 'has been' }}
      >
        ✅ <b>Đáp án C.</b> Neither…nor → theo chủ ngữ gần nhất 'the assistants' (số nhiều) → <b>were</b>.
      </Question>

      <Question
        index={2}
        answer="B"
        prompt="Five hundred dollars ___ too much for a one-day training course."
        options={{ A: 'are', B: 'is', C: 'were', D: 'have been' }}
      >
        ✅ <b>Đáp án B.</b> Tiền tệ → luôn số ít → <b>is</b>.
      </Question>

      <Question
        index={3}
        answer="B"
        prompt="The conference room ___ for the board meeting right now."
        options={{ A: 'is preparing', B: 'is being prepared', C: 'prepares', D: 'has prepared' }}
      >
        ✅ <b>Đáp án B.</b> right now → tiếp diễn; phòng <i>được</i> chuẩn bị, không có tân ngữ → bị động tiếp
        diễn.
      </Question>

      <Question
        index={4}
        answer="B"
        prompt="Mr. Ali, together with his colleagues, ___ the trade fair every year."
        options={{ A: 'attend', B: 'attends', C: 'attending', D: 'are attending' }}
      >
        ✅ <b>Đáp án B.</b> N1 together with N2 → theo N1 'Mr. Ali' + every year (HTĐ) → <b>attends</b>.
      </Question>

      <Question
        index={5}
        answer="C"
        prompt="All applications must ___ by May 1."
        options={{ A: 'submit', B: 'submitted', C: 'be submitted', D: 'be submitting' }}
      >
        ✅ <b>Đáp án C.</b> Đơn <i>được</i> nộp → Modal + be + PII → <b>be submitted</b>.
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
