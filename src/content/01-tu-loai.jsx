import { Link } from 'react-router-dom';
import { FeynmanSteps, Question, QuizScore, SlotTool } from '../components/content';

export default function Page01TuLoai() {
  return (
    <>
      <FeynmanSteps />

      <div className="card eli5">
        <div className="box-t">🧒 Hiểu như trẻ con</div> Câu tiếng Anh giống một <b>đoàn tàu</b>. Mỗi toa có
        ghế dành riêng:{' '}
        <ul>
          <li>
            <b className="c n">N</b> toa chở <b>người/vật</b> (ai? cái gì?)
          </li>
          <li>
            <b className="c v">V</b> đầu máy — <b>hành động</b>, không có nó tàu không chạy
          </li>
          <li>
            <b className="c adj">adj</b> <b>quần áo</b> mặc cho danh từ (đẹp, đắt, mới…)
          </li>
          <li>
            <b className="c adv">adv</b> <b>gia vị</b> rắc lên mọi thứ <i>trừ</i> danh từ (nhanh, rất, cẩn
            thận…)
          </li>
          <li>
            <b className="c pro">pro</b> <b>biệt danh</b> thay cho danh từ để khỏi lặp
          </li>
          <li>
            <b className="c prep">prep</b> <b className="c conj">conj</b> <b>khớp nối</b> giữa các toa
          </li>
        </ul>{' '}
        Part 5 hỏi: <b>"ghế trống này dành cho toa nào?"</b>
      </div>
      <h2>1. Bảy từ loại — khái niệm & vị trí</h2>
      <div className="tw">
        <table>
          <thead>
            <tr>
              <th>Từ loại</th>
              <th>Khái niệm</th>
              <th>Vị trí điển hình</th>
              <th>Ví dụ</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <b className="c v">V</b> Động từ
              </td>
              <td>Chỉ hành động/trạng thái, chia theo thì</td>
              <td>Sau chủ ngữ; Modal + V0</td>
              <td>
                He <b>goes</b> to school every day.
              </td>
            </tr>
            <tr>
              <td>
                <b className="c n">N</b> Danh từ
              </td>
              <td>Chỉ người, vật, sự việc, hiện tượng</td>
              <td>Làm S; sau HĐT; sau sở hữu cách; sau ngoại V; sau giới từ; N + N</td>
              <td>
                my expensive <b>car</b>
              </td>
            </tr>
            <tr>
              <td>
                <b className="c pro">pro</b> Đại từ
              </td>
              <td>Thay thế danh từ, tránh lặp</td>
              <td>Giống danh từ</td>
              <td>I, me, my, mine, myself</td>
            </tr>
            <tr>
              <td>
                <b className="c adj">adj</b> Tính từ
              </td>
              <td>Mô tả trạng thái, bản chất của người/vật</td>
              <td>Trước N; sau adv; sau linking V; find/make/keep + O + adj</td>
              <td>
                This girl looks <b>beautiful</b>.
              </td>
            </tr>
            <tr>
              <td>
                <b className="c adv">adv</b> Trạng từ
              </td>
              <td>
                Bổ nghĩa cho mọi từ loại <b>trừ danh từ</b>
              </td>
              <td>Trước/sau V; trước adj; trước adv; đầu câu</td>
              <td>
                a <b>very</b> expensive car
              </td>
            </tr>
            <tr>
              <td>
                <b className="c prep">prep</b> Giới từ
              </td>
              <td>Nối danh từ với thành phần khác</td>
              <td>Prep + N/V-ing</td>
              <td>
                He is looking <b>at</b> the picture.
              </td>
            </tr>
            <tr>
              <td>
                <b className="c conj">conj</b> Liên từ
              </td>
              <td>Nối từ–từ, cụm–cụm, mệnh đề–mệnh đề</td>
              <td>Conj + mệnh đề (S+V)</td>
              <td>because, although, when, and…</td>
            </tr>
          </tbody>
        </table>
      </div>
      <h2>2. Sơ đồ "toa tàu" — cấu trúc từ loại trong câu</h2>
      <div className="card">
        <div className="small">Cơ bản</div>
        <div className="flow">
          <b className="c n">S</b>
          <b className="c v">V</b>
          <b className="c n">O</b>
        </div>
        <div className="small">Có 2 động từ (V2 sau bài V: to V / V-ing)</div>
        <div className="flow">
          <b className="c n">S</b>
          <b className="c v">V1</b>
          <b className="c v">V2</b>
          <b className="c n">O</b>
        </div>
        <div className="small">Mở rộng cụm danh từ ở cả 2 đầu</div>
        <div className="flow">
          <b className="c g">HĐT</b>
          <b className="c adv">adv</b>
          <b className="c adj">adj</b>
          <b className="c n">N</b>
          <b className="c v">V1</b>
          <b className="c v">V2</b>
          <b className="c g">HĐT</b>
          <b className="c adv">adv</b>
          <b className="c adj">adj</b>
          <b className="c n">N</b>
        </div>
        <div className="small">Đầy đủ nhất</div>
        <div className="flow">
          <b className="c adv">Adv,</b>
          <b className="c g">HĐT</b>
          <b className="c adv">adv</b>
          <b className="c adj">adj</b>
          <b className="c n">N</b>
          <b className="c adv">adv</b>
          <b className="c v">V1</b>
          <b className="c adv">adv</b>
          <b className="c v">V2</b>
          <b className="c g">HĐT</b>
          <b className="c adv">adv</b>
          <b className="c adj">adj</b>
          <b className="c n">N</b>
          <b className="c adv">adv</b>
        </div>
        <p className="small">
          👉 Nhìn sơ đồ: <b>adj luôn "dính" vào N</b>, còn adv có thể chen ở gần như mọi chỗ khác.
        </p>
      </div>
      <h2>3. 🔎 Công cụ dò chỗ trống</h2>

      <SlotTool />

      <h2>4. Các bước làm câu từ loại</h2>
      <div className="card">
        <b>Dấu hiệu:</b> 4 đáp án là 4 từ loại khác nhau, cùng 1 gốc từ.
        <br />
        <b>B1:</b> Xác định từ loại phía trước & sau chỗ trống. Nếu phía trước là V:{' '}
        <div className="flow">
          <b className="c v">linking V</b>
          <span className="arrow">→</span>
          <b className="c adj">adj / N</b>
        </div>
        <div className="flow">
          <b className="c v">ngoại V</b>
          <span className="arrow">→</span>
          <b className="c n">O (N)</b>
        </div>
        <div className="flow">
          <b className="c v">nội V</b>
          <span className="arrow">→</span>
          <b className="c adv">adv</b>
        </div>
        <span className="small">(Muốn phân biệt ngoại/nội → dịch V xem có "kèm ai/cái gì" không.)</span>
        <br />
        <b>B2:</b> Xác định từ loại cần điền.
        <br />
        <b>B3:</b> Nhìn đuôi đáp án, chọn từ có đuôi đúng từ loại. Phân biệt N chỉ người/vật bằng nghĩa của V.
        Cụm N kết thúc trước prep/conj.{' '}
      </div>
      <div className="card fix">
        <div className="box-t">Ví dụ trong tài liệu</div> Eighty percent of drivers surveyed said they would
        consider buying a vehicle that runs on ___.
        <br /> (A) electricity (B) electrically (C) electricians (D) electrify
        <br />
        <div className="flow">
          <b className="c v">runs</b>
          <b className="c prep">on</b>
          <b className="c blank">___</b>
          <b className="c g">.</b>
        </div>{' '}
        → Sau giới từ cần <b>N</b> → loại B (adv), D (V). Xe chạy bằng <i>điện</i> (vật), không phải bằng{' '}
        <i>thợ điện</i> (người) → <b>(A) electricity</b>.
      </div>
      <div className="card trap">
        <div className="box-t">⚠️ Bẫy hay gặp</div>
        <ul>
          <li>
            Danh từ đếm được số ít <b>không đứng một mình</b>: "<s>She bought book</s>" → a book / the book.
          </li>
          <li>
            Có 2 danh từ trong đáp án (người & vật): chọn bằng <b>nghĩa</b>, ví dụ <i>attend → attendees</i>{' '}
            (người), <i>attendance</i> (sự tham dự).
          </li>
          <li>
            Câu đã đủ S + V + O mà còn chỗ trống ở cuối → gần như chắc chắn là <b>adv</b>.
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
        prompt="The marketing team gave a very ___ presentation at the conference."
        options={{ A: 'impress', B: 'impressive', C: 'impressively', D: 'impression' }}
      >
        ✅ <b>Đáp án B.</b> a (HĐT) + very (adv) + ___ + presentation (N) → cần adj: <b>impressive</b>.
      </Question>

      <Question
        index={1}
        answer="B"
        prompt="Ms. Kim ___ reviewed the contract before signing it."
        options={{ A: 'careful', B: 'carefully', C: 'care', D: 'carefulness' }}
      >
        ✅ <b>Đáp án B.</b> S + ___ + V → adv bổ nghĩa cho V reviewed: <b>carefully</b>.
      </Question>

      <Question
        index={2}
        answer="C"
        prompt="All ___ must register at the front desk upon arrival."
        options={{ A: 'visit', B: 'visiting', C: 'visitors', D: 'visited' }}
      >
        ✅ <b>Đáp án C.</b> All + N số nhiều; người mới 'register' được → <b>visitors</b>.
      </Question>

      <Question
        index={3}
        answer="B"
        prompt="The new software makes the ordering process more ___."
        options={{ A: 'efficiency', B: 'efficient', C: 'efficiently', D: 'efficiencies' }}
      >
        ✅ <b>Đáp án B.</b> make + O + adj (more + adj) → <b>efficient</b>.
      </Question>

      <Question
        index={4}
        answer="B"
        prompt="The company celebrated the ___ of its new branch in Da Nang."
        options={{ A: 'open', B: 'opening', C: 'opened', D: 'opens' }}
      >
        ✅ <b>Đáp án B.</b> the ___ of → cần N. <i>opening</i> = sự khai trương (danh từ đuôi -ing đặc biệt).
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
