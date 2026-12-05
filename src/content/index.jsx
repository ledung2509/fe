import { Link } from 'react-router-dom';
import { FeynmanSteps, LessonGrid } from '../components/content';

export default function Pageindex() {
  return (
    <>
      <div className="card eli5">
        <div className="box-t">🧒 Part 5 là gì — nói như cho trẻ con</div> Part 5 (Incomplete Sentences) có{' '}
        <b>30 câu</b>, mỗi câu thiếu <b>1 chỗ trống</b> và có 4 đáp án. Hãy tưởng tượng câu là một{' '}
        <b>bộ xếp hình</b>: mỗi mảnh có hình dạng riêng (danh từ, động từ, tính từ…). Chỗ trống có "hình dạng"
        do các mảnh xung quanh quyết định. Việc của bạn: <b>nhìn hình chỗ trống → chọn mảnh vừa khít</b>. Phần
        lớn câu bạn <i>không cần dịch cả câu</i>.
      </div>
      <h2>🧭 Bước 0 — Nhìn 4 đáp án trước để biết "dạng bài"</h2>
      <div className="tw">
        <table>
          <thead>
            <tr>
              <th>4 đáp án trông như thế nào?</th>
              <th>Dạng bài</th>
              <th>Học ở trang</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                Cùng 1 gốc, khác đuôi: <i>electricity / electrically / electricians / electrify</i>
              </td>
              <td>
                <b>Từ loại</b>
              </td>
              <td>
                <Link to="/01-tu-loai">Từ loại</Link>, <Link to="/02-danh-tu-dai-tu">Danh từ</Link>,{' '}
                <Link to="/03-tinh-tu-trang-tu">Tính–Trạng</Link>
              </td>
            </tr>
            <tr>
              <td>
                Cùng 1 động từ, khác dạng: <i>review / reviewed / was reviewed / reviewing</i>
              </td>
              <td>
                <b>Chia động từ</b> (thì, số, chủ/bị động)
              </td>
              <td>
                <Link to="/04-dong-tu-thi">Động từ & Thì</Link>,{' '}
                <Link to="/05-hoa-hop-bi-dong">Hòa hợp & Bị động</Link>
              </td>
            </tr>
            <tr>
              <td>
                <i>he / him / his / himself</i>
              </td>
              <td>
                <b>Đại từ</b>
              </td>
              <td>
                <Link to="/02-danh-tu-dai-tu">Danh–Đại từ</Link>
              </td>
            </tr>
            <tr>
              <td>
                <i>because / because of / therefore / although</i>
              </td>
              <td>
                <b>Giới từ – Liên từ – Trạng từ liên kết</b>
              </td>
              <td>
                <Link to="/06-gioi-tu">Giới từ</Link>, <Link to="/07-lien-tu">Liên từ</Link>
              </td>
            </tr>
            <tr>
              <td>
                <i>who / whom / whose / which</i> hoặc <i>driving / driven</i> sau danh từ
              </td>
              <td>
                <b>Mệnh đề quan hệ</b>
              </td>
              <td>
                <Link to="/08-menh-de-quan-he">MĐQH</Link>
              </td>
            </tr>
            <tr>
              <td>4 từ khác nhau hoàn toàn, cùng từ loại</td>
              <td>
                <b>Từ vựng</b> → phải dịch, dựa vào collocation
              </td>
              <td>
                Học từ vựng theo chủ đề <span className="add">Ngoài tài liệu</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <h2>🗺️ Lộ trình học (theo thứ tự)</h2>

      <LessonGrid />

      <h2>🧠 Học theo phương pháp Feynman như thế nào?</h2>
      <div className="card">
        {' '}
        Richard Feynman nói:{' '}
        <i>
          nếu bạn không giải thích được một điều cho người mới học hiểu, nghĩa là bạn chưa thật sự hiểu nó.
        </i>{' '}
        Mỗi trang được chia đúng 4 bước:
        <FeynmanSteps />
        <ol>
          <li>
            <b>Hiểu như trẻ con</b> — đọc khung vàng 🧒: hình ảnh ví von để "neo" khái niệm.
          </li>
          <li>
            <b>Lý thuyết gốc</b> — bảng, công thức từ tài liệu Zenlish của bạn (đã sắp xếp lại, sửa vài lỗi
            đánh máy, phần mình thêm có nhãn <span className="add">Bổ sung</span>).
          </li>
          <li>
            <b>Bẫy & lỗ hổng</b> — khung đỏ ⚠️: chỗ đề hay gài. Làm quiz cuối trang để lộ ra lỗ hổng.
          </li>
          <li>
            <b>Tự giảng lại</b> — vào <Link to="/09-ghi-chu-tu-kiem-tra">📝 Ghi chú</Link>, viết lại bằng lời
            của bạn, bấm <b>Xuất ghi chú</b> và gửi cho Claude để được chấm.
          </li>
        </ol>
      </div>
      <h2>🎨 Mã màu dùng xuyên suốt</h2>
      <div className="card flow">
        <b className="c n">N</b> danh từ <b className="c v">V</b> động từ <b className="c adj">adj</b> tính từ{' '}
        <b className="c adv">adv</b> trạng từ <b className="c pro">pro</b> đại từ{' '}
        <b className="c prep">prep</b> giới từ <b className="c conj">conj</b> liên từ{' '}
        <b className="c rel">who</b> MĐQH <b className="c g">HĐT</b> hạn định từ{' '}
        <b className="c blank">___</b> chỗ trống
      </div>
      <div className="card tip">
        <div className="box-t">⏱️ Chiến thuật làm bài</div> Mục tiêu khoảng <b>20–25 giây/câu</b> để dư thời
        gian cho Part 7. Câu ngữ pháp (từ loại, đại từ, chia động từ) thường làm nhanh nhờ nhìn vị trí; câu từ
        vựng mới cần dịch. Không biết thì loại trừ rồi đoán, đừng dừng quá lâu.
      </div>
    </>
  );
}
