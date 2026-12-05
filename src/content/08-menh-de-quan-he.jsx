import { Link } from 'react-router-dom';
import { FeynmanSteps, Question, QuizScore } from '../components/content';

export default function Page08MenhDeQuanHe() {
  return (
    <>
      <FeynmanSteps />

      <div className="card eli5">
        <div className="box-t">🧒 Hiểu như trẻ con</div> Mệnh đề quan hệ là <b>tấm nhãn dán</b> dán ngay sau
        danh từ để nói rõ "là cái nào/ai nào":
        <br />
        <i>
          The man <b>[who is driving a red car]</b> is my boyfriend.
        </i>{' '}
        → người đàn ông <u>nào</u>? → người <u>đang lái xe đỏ</u>.<br /> Đại từ quan hệ (who, which…) là{' '}
        <b>keo 2 trong 1</b>: vừa nối câu (như liên từ) vừa thay cho danh từ (như đại từ).
      </div>
      <h2>1. Khái niệm</h2>
      <div className="card">
        Khi một danh từ được lặp lại trong 2 câu, đại từ quan hệ thay thế danh từ và nối 2 câu.
        <br /> I know a woman. <u>The woman</u> works for a publishing company.
        <br /> → I know the woman, and <b>she</b> works… (she: đại từ chủ ngữ)
        <br /> → I know the woman <b>who</b> works for a publishing company. (who: đại từ quan hệ làm chủ ngữ)
      </div>
      <h2>2. Phân loại đại từ quan hệ</h2>
      <div className="grid">
        <div className="mini">
          <h4>Làm chủ ngữ</h4>
          <div className="flow">
            <b className="c n">N người</b>
            <b className="c rel">who</b>
            <b className="c v">V</b>
          </div>
          <div className="flow">
            <b className="c n">N vật</b>
            <b className="c rel">which/that</b>
            <b className="c v">V</b>
          </div>
          V chia theo N đứng trước.
          <br />
          <span className="small">I know a man who speaks Chinese very well.</span>
        </div>
        <div className="mini">
          <h4>Làm tân ngữ</h4>
          <div className="flow">
            <b className="c n">N người</b>
            <b className="c rel">whom</b>
            <b className="c v">S + V</b>
          </div>
          <div className="flow">
            <b className="c n">N vật</b>
            <b className="c rel">which</b>
            <b className="c v">S + V</b>
          </div>
          <span className="small">
            a customer whom I met at the conference · the house in which my friend lives
          </span>
        </div>
        <div className="mini">
          <h4>Sở hữu</h4>
          <div className="flow">
            <b className="c n">N</b>
            <b className="c rel">whose</b>
            <b className="c n">N</b>
            <b className="c v">V</b>
          </div>
          <span className="small">
            I have a friend whose husband works for NASA. · a house whose roof is red
          </span>
        </div>
      </div>
      <div className="tw">
        <table>
          <thead>
            <tr>
              <th>Đại từ QH</th>
              <th>Đối tượng</th>
              <th>Cách dùng</th>
              <th>Đi kèm sau</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <b>Who</b>
              </td>
              <td>Người</td>
              <td>Chủ ngữ</td>
              <td>V</td>
            </tr>
            <tr>
              <td>
                <b>Whom</b>
              </td>
              <td>Người</td>
              <td>Tân ngữ</td>
              <td>S + V</td>
            </tr>
            <tr>
              <td>
                <b>Which</b>
              </td>
              <td>Vật</td>
              <td>Chủ ngữ / tân ngữ</td>
              <td>V / S + V</td>
            </tr>
            <tr>
              <td>
                <b>That</b>
              </td>
              <td>Người & vật</td>
              <td>Thay who/whom/which</td>
              <td>V / S + V</td>
            </tr>
            <tr>
              <td>
                <b>Whose</b>
              </td>
              <td>Người & vật</td>
              <td>Sở hữu</td>
              <td>N</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className="card trap">
        <div className="box-t">
          ⚠️ <span className="add">Bổ sung</span> Bẫy với "that"
        </div>
        <ul>
          <li>
            <b>That</b> không đứng sau dấu phẩy: <s>My car, that is red,</s> → which.
          </li>
          <li>
            <b>That</b> không đứng sau giới từ: <s>in that</s> → in which / in whom.
          </li>
        </ul>
      </div>
      <h2>3. Trạng từ quan hệ</h2>
      <div className="card">
        Vừa là liên từ vừa là trạng từ. <b>Sau trạng từ quan hệ luôn là 1 mệnh đề.</b>
        <div className="tw">
          <table>
            <thead>
              <tr>
                <th>Từ</th>
                <th>Nghĩa</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>When</td>
                <td>khi nào (thay cho N thời gian)</td>
              </tr>
              <tr>
                <td>Where</td>
                <td>
                  ở đâu (thay cho N nơi chốn) — <span className="add">Bổ sung</span> where = in/at which
                </td>
              </tr>
              <tr>
                <td>Why</td>
                <td>tại sao (the reason why)</td>
              </tr>
              <tr>
                <td>What</td>
                <td>cái gì</td>
              </tr>
              <tr>
                <td>How</td>
                <td>như thế nào</td>
              </tr>
              <tr>
                <td>Whether / If</td>
                <td>liệu rằng</td>
              </tr>
            </tbody>
          </table>
        </div>{' '}
        Vị trí: đứng đầu câu làm S, hoặc đứng sau V.
      </div>
      <h2>4. Dạng bài 1: Điền đại từ / trạng từ quan hệ</h2>
      <div className="fc">
        <div className="node">
          <b>Bước 1.</b> Quan sát trước/sau chỗ trống:
          <br />• Trước là <b>N chỉ người</b>: sau chỉ có V → <b>who</b>; sau có S + V → <b>whom</b>
          <br />• Trước là <b>N chỉ vật</b>: sau có V hoặc S + V → <b>which / that</b>
        </div>
        <div className="node">
          <b>Bước 2.</b> Nếu cả trước và sau chỗ trống đều là N → <b>whose</b>
        </div>
        <div className="node">
          <b>Bước 2b.</b> <span className="add">Bổ sung</span> Trước là N nơi chốn/thời gian và sau là mệnh đề{' '}
          <b>đầy đủ</b> (không thiếu S/O) → <b>where / when</b>
        </div>
        <div className="node yes">
          <b>Bước 3.</b> Dịch câu để kiểm tra.
        </div>
      </div>
      <h2>5. Rút gọn mệnh đề quan hệ</h2>
      <div className="card">
        Mệnh đề quan hệ rút gọn = lược bỏ đại từ quan hệ và trợ động từ / to be để câu gọn hơn.{' '}
        <div className="flow">
          <span>
            The man <s>who is</s> <b>driving</b> a red car is my boyfriend.
          </span>
        </div>
        <div className="flow">
          <span>
            The rabbit <s>which was</s> <b>hunted</b> by the man was very frightened.
          </span>
        </div>
      </div>
      <div className="card fix">
        <div className="box-t">🔬 Phân tích ví dụ trong tài liệu</div> The man [___ a red car] is my
        boyfriend.
        <br /> A. who drives · B. who is driving · C. driving · D. drives · E. is driving · F. driven · G. to
        drive
        <br /> • Câu đã có V chính "is my boyfriend" → loại D, E (2 V chính). Chọn D/E thì câu phải kết thúc
        sau chữ "car".
        <br /> • A và B đúng (MĐQH đầy đủ).
        <br /> • <b>C</b> đúng: rút gọn ở câu CHỦ ĐỘNG → V-ing.
        <br /> • F sai vì người đàn ông <i>lái</i> xe (chủ động), không "bị lái".
      </div>
      <h3>Dạng bài 2: Chia V trong MĐQH rút gọn</h3>
      <div className="card">
        <b>Dấu hiệu:</b> câu đã có V chính chia thì; 4 đáp án lại bắt chọn V;{' '}
        <b>trước chỗ trống là 1 danh từ</b>.<br />
        <b>Cách làm:</b> Dịch nghĩa S (danh từ trước chỗ trống) và V:{' '}
        <div className="flow">
          <b className="c adj">chủ động</b>
          <span className="arrow">→</span>
          <b className="c v">V-ing</b>
        </div>
        <div className="flow">
          <b className="c rel">bị động</b>
          <span className="arrow">→</span>
          <b className="c v">V-ed (PII)</b>
        </div>
        <b>Mẹo nhanh:</b> Sau chỗ trống là <b>tân ngữ</b> (đại từ / danh từ / cụm danh từ) → chủ động → V-ing.
        Sau chỗ trống <b>không có tân ngữ</b> (giới từ / trạng từ) → bị động → PII.
        <br />
        <span className="small">
          The woman <u>cooking</u> our dinner is very attractive. · The rabbit <u>hunted</u> by the man was
          very frightened.
        </span>
      </div>
      <h2>🎯 Luyện nhanh kiểu Part 5</h2>
      <p className="small">
        Bấm chọn đáp án — giải thích hiện ra ngay. Điểm được lưu để trang Ghi chú tổng hợp.
      </p>

      <Question
        index={0}
        answer="C"
        prompt="The candidate ___ résumé impressed the committee will be interviewed tomorrow."
        options={{ A: 'who', B: 'whom', C: 'whose', D: 'which' }}
      >
        ✅ <b>Đáp án C.</b> Trước (candidate) và sau (résumé) đều là N → <b>whose</b>.
      </Question>

      <Question
        index={1}
        answer="A"
        prompt="The consultant ___ we hired last month has already improved our sales process."
        options={{ A: 'whom', B: 'whose', C: 'which', D: 'where' }}
      >
        ✅ <b>Đáp án A.</b> N người + S + V (we hired) → đại từ tân ngữ <b>whom</b>.
      </Question>

      <Question
        index={2}
        answer="B"
        prompt="This is the conference center ___ the annual meeting will be held."
        options={{ A: 'which', B: 'where', C: 'whose', D: 'who' }}
      >
        ✅ <b>Đáp án B.</b> N nơi chốn + mệnh đề đầy đủ (bị động, không thiếu thành phần) → <b>where</b>.
      </Question>

      <Question
        index={3}
        answer="C"
        prompt="Employees ___ in the training session will receive a certificate."
        options={{ A: 'participate', B: 'participated', C: 'participating', D: 'are participating' }}
      >
        ✅ <b>Đáp án C.</b> Câu đã có V chính 'will receive'; nhân viên <i>tham gia</i> (chủ động) → rút gọn{' '}
        <b>participating</b>.
      </Question>

      <Question
        index={4}
        answer="C"
        prompt="The documents ___ by the legal team must be signed today."
        options={{ A: 'review', B: 'reviewing', C: 'reviewed', D: 'reviews' }}
      >
        ✅ <b>Đáp án C.</b> Tài liệu <i>được</i> xem xét, sau có 'by' → bị động → <b>reviewed</b>.
      </Question>

      <Question
        index={5}
        answer="B"
        prompt="The laptop ___ is on the desk belongs to Mr. Cho."
        options={{ A: 'who', B: 'which', C: 'whose', D: 'whom' }}
      >
        ✅ <b>Đáp án B.</b> N vật + V → <b>which</b>.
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
