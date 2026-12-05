import { Link } from 'react-router-dom';
import { Checklist } from '../components/content';

export default function Page00TongQuan() {
  return (
    <>
      <div
        className="card noprint"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '8px',
          flexWrap: 'wrap',
        }}
      >
        <span className="small">
          Đọc trang này <b>trước</b> khi học chi tiết để có "khung", và <b>đọc lại</b> trước giờ thi.
        </span>
        <button className="btn" onClick={() => window.print()}>
          🖨️ In / Lưu PDF
        </button>
      </div>
      <h2>🧠 1. Sơ đồ tư duy Part 5</h2>
      <div className="mm">
        <div className="core">
          TOEIC PART 5<small>30 câu · 1 chỗ trống · 4 đáp án · ~20–25 giây/câu</small>
        </div>
        <div className="br" style={{ '--bc': 'var(--n)' }}>
          <h4>① Từ loại</h4>
          <ul>
            <li>Danh từ: vị trí, đuôi, đếm được/không</li>
            <li>Đại từ: I/me/my/mine/myself</li>
            <li>Tính từ: trước N, sau linking V</li>
            <li>Trạng từ: trừ N, bổ nghĩa mọi thứ</li>
            <li>V-ing (chủ động) vs V-ed (bị động)</li>
          </ul>
          <Link to="/01-tu-loai">01</Link> · <Link to="/02-danh-tu-dai-tu">02</Link> ·{' '}
          <Link to="/03-tinh-tu-trang-tu">03</Link>
        </div>
        <div className="br" style={{ '--bc': 'var(--v)' }}>
          <h4>② Động từ</h4>
          <ul>
            <li>Có V chính chưa?</li>
            <li>Thì + dấu hiệu, hòa hợp thì</li>
            <li>Câu điều kiện 1–2–3</li>
            <li>Hòa hợp S–V</li>
            <li>Chủ động / bị động</li>
          </ul>
          <Link to="/04-dong-tu-thi">04</Link> · <Link to="/05-hoa-hop-bi-dong">05</Link>
        </div>
        <div className="br" style={{ '--bc': 'var(--prep)' }}>
          <h4>③ Giới từ</h4>
          <ul>
            <li>Thời gian: in/on/at, by/until, for/during/since</li>
            <li>Nơi chốn, hướng</li>
            <li>Cụm giới từ: because of, despite…</li>
            <li>Prep + N / V-ing</li>
          </ul>
          <Link to="/06-gioi-tu">06</Link>
        </div>
        <div className="br" style={{ '--bc': 'var(--conj)' }}>
          <h4>④ Liên từ & trạng từ LK</h4>
          <ul>
            <li>FANBOYS</li>
            <li>Cặp tương hỗ: both…and…</li>
            <li>Chính phụ: although, unless…</li>
            <li>However, therefore…</li>
            <li>Phân biệt Giới – Liên – Trạng</li>
          </ul>
          <Link to="/07-lien-tu">07</Link>
        </div>
        <div className="br" style={{ '--bc': 'var(--rel)' }}>
          <h4>⑤ Mệnh đề quan hệ</h4>
          <ul>
            <li>who / whom / which / that / whose</li>
            <li>where / when / why</li>
            <li>Rút gọn: V-ing (chủ động), PII (bị động)</li>
          </ul>
          <Link to="/08-menh-de-quan-he">08</Link>
        </div>
        <div className="br" style={{ '--bc': 'var(--g)' }}>
          <h4>
            ⑥ Từ vựng <span className="add">Ngoài tài liệu</span>
          </h4>
          <ul>
            <li>4 đáp án khác nghĩa, cùng từ loại</li>
            <li>Dịch + collocation</li>
            <li>Học theo chủ đề công sở</li>
          </ul>
        </div>
      </div>
      <h2>⏱️ 2. Quy trình xử lý 1 câu trong 30 giây</h2>
      <div className="steps5">
        <div>
          <b>1</b>Nhìn <b>4 đáp án</b> → biết dạng bài (từ loại / động từ / đại từ / nối / MĐQH / từ vựng).
        </div>
        <div>
          <b>2</b>Nhìn <b>ngay trước & sau</b> chỗ trống — chưa cần đọc cả câu.
        </div>
        <div>
          <b>3</b>Xác định <b>vị trí cần gì</b> (bảng mục 3).
        </div>
        <div>
          <b>4</b>
          <b>Loại trừ</b> đáp án sai dạng.
        </div>
        <div>
          <b>5</b>Còn ≥ 2 đáp án → <b>dịch</b> câu để chọn.
        </div>
      </div>
      <h2>🎯 3. Bảng vị trí "vàng": chỗ trống cần gì?</h2>
      <div className="tw">
        <table>
          <thead>
            <tr>
              <th>Dấu hiệu quanh chỗ trống</th>
              <th>Cần</th>
              <th>Ví dụ</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                HĐT (a/the/my/this/many…) ___ <b>N</b>
              </td>
              <td>
                <b className="c adj">adj</b>
              </td>
              <td>
                a <u>reliable</u> supplier
              </td>
            </tr>
            <tr>
              <td>HĐT (adj) ___ + prep/V/conj/dấu chấm</td>
              <td>
                <b className="c n">N</b>
              </td>
              <td>
                the <u>approval</u> of…
              </td>
            </tr>
            <tr>
              <td>prep ___</td>
              <td>
                <b className="c n">N / V-ing</b>
              </td>
              <td>
                for <u>approval</u>, by <u>changing</u>
              </td>
            </tr>
            <tr>
              <td>ngoại V ___</td>
              <td>
                <b className="c n">N / ĐT tân ngữ</b>
              </td>
              <td>
                make a <u>decision</u>, tell <u>him</u>
              </td>
            </tr>
            <tr>
              <td>N1's ___ · N ___ (cụm N đặc biệt)</td>
              <td>
                <b className="c n">N</b>
              </td>
              <td>
                company's <u>policy</u>, safety <u>regulations</u>
              </td>
            </tr>
            <tr>
              <td>linking V (be, seem, look, become, remain…) ___</td>
              <td>
                <b className="c adj">adj</b> (hoặc N)
              </td>
              <td>
                seems <u>effective</u>
              </td>
            </tr>
            <tr>
              <td>find/make/keep/consider + O ___</td>
              <td>
                <b className="c adj">adj</b>
              </td>
              <td>
                keep the room <u>clean</u>
              </td>
            </tr>
            <tr>
              <td>___ adj · ___ adv</td>
              <td>
                <b className="c adv">adv</b>
              </td>
              <td>
                <u>extremely</u> popular
              </td>
            </tr>
            <tr>
              <td>S ___ V · be/have/modal ___ V</td>
              <td>
                <b className="c adv">adv</b>
              </td>
              <td>
                has been <u>successfully</u> completed
              </td>
            </tr>
            <tr>
              <td>S + V + O ___ (câu đã đủ)</td>
              <td>
                <b className="c adv">adv</b>
              </td>
              <td>
                finished it <u>quickly</u>
              </td>
            </tr>
            <tr>
              <td>Đầu câu ___ , mệnh đề</td>
              <td>
                <b className="c adv">adv / adv LK</b>
              </td>
              <td>
                <u>Unfortunately</u>, … / <u>However</u>, …
              </td>
            </tr>
            <tr>
              <td>___ + S + V (mệnh đề)</td>
              <td>
                <b className="c conj">liên từ</b>
              </td>
              <td>
                <u>Although</u> it rained, …
              </td>
            </tr>
            <tr>
              <td>___ + N / V-ing (nghĩa nối)</td>
              <td>
                <b className="c prep">giới từ</b>
              </td>
              <td>
                <u>Despite</u> the rain, …
              </td>
            </tr>
            <tr>
              <td>N ___ + V (thiếu S)</td>
              <td>
                <b className="c rel">who/which/that</b>
              </td>
              <td>
                staff <u>who</u> work…
              </td>
            </tr>
            <tr>
              <td>N ___ + S + V (thiếu O)</td>
              <td>
                <b className="c rel">whom/which</b>
              </td>
              <td>
                the client <u>whom</u> we met
              </td>
            </tr>
            <tr>
              <td>N ___ + N</td>
              <td>
                <b className="c rel">whose</b>
              </td>
              <td>
                a firm <u>whose</u> profits…
              </td>
            </tr>
            <tr>
              <td>Câu đã có V chính, N ___ (+O / +by)</td>
              <td>
                <b className="c v">V-ing / PII</b>
              </td>
              <td>
                employees <u>attending</u> / reports <u>submitted</u> by…
              </td>
            </tr>
            <tr>
              <td>___ + V (chủ ngữ là đại từ)</td>
              <td>
                <b className="c pro">I/he/they</b>
              </td>
              <td>
                <u>They</u> agreed…
              </td>
            </tr>
            <tr>
              <td>___ + N (sở hữu)</td>
              <td>
                <b className="c pro">my/his/their</b>
              </td>
              <td>
                <u>their</u> reports
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <h2>🔤 4. Nhận diện từ loại qua đuôi</h2>
      <div className="tw">
        <table>
          <thead>
            <tr>
              <th>Từ loại</th>
              <th>Đuôi thường gặp</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <b className="c n">N vật</b>
              </td>
              <td>-tion/-sion, -ment, -ness, -ty/-ity, -ance/-ence, -ship, -hood, -dom, -cy, -ism, -ledge</td>
            </tr>
            <tr>
              <td>
                <b className="c n">N người</b>
              </td>
              <td>
                -or/-er, -ee, -eer, -ist, -ian · đặc biệt: representative, executive, professional, official,
                local, relative
              </td>
            </tr>
            <tr>
              <td>
                <b className="c n">N đặc biệt</b>
              </td>
              <td>
                -al: arrival, proposal, approval, renewal · -ive: initiative, objective · -ing: meeting,
                opening, training, packaging
              </td>
            </tr>
            <tr>
              <td>
                <b className="c v">V</b>
              </td>
              <td>-ate, -fy/-ify, -ise/-ize, -en (widen, shorten)</td>
            </tr>
            <tr>
              <td>
                <b className="c adj">adj</b>
              </td>
              <td>
                -able/-ible, -al, -ful, -ic/-ical, -ive, -less, -ous/-ious, -ish · V-ing / V-ed · ngoại lệ
                -ly: friendly, costly, timely, likely
              </td>
            </tr>
            <tr>
              <td>
                <b className="c adv">adv</b>
              </td>
              <td>adj + ly (bỏ ly → adj)</td>
            </tr>
          </tbody>
        </table>
      </div>
      <h2>📋 5. Cheat sheet từng chủ đề</h2>
      <div className="cs">
        <div className="mini" style={{ '--bc': 'var(--n)' }}>
          <h4>Danh từ</h4>
          <ul>
            <li>
              a/an/each/every + N số ít · many/several/a few/these + Ns · much/a little + N không đếm được
            </li>
            <li>N đếm được số ít không đứng một mình</li>
            <li>a number of + Ns → V số nhiều · the number of → V số ít</li>
            <li>Vị trí: S · sau HĐT · N1's N2 · sau ngoại V · sau prep · N + N</li>
          </ul>
        </div>
        <div className="mini" style={{ '--bc': 'var(--pro)' }}>
          <h4>Đại từ</h4>
          <ul>
            <li>I/he → sau có V · my/his → sau có N · mine/his → đứng một mình</li>
            <li>him (tác động lên người khác) vs himself (tự mình)</li>
            <li>by himself = on his own</li>
            <li>its ≠ it's</li>
          </ul>
        </div>
        <div className="mini" style={{ '--bc': 'var(--adj)' }}>
          <h4>Tính từ</h4>
          <ul>
            <li>HĐT + (adv) + adj + N</li>
            <li>linking V + adj · find/make/keep + O + adj</li>
            <li>V-ing = gây ra / chủ động · V-ed = cảm thấy / bị động</li>
            <li>economic (kinh tế) ≠ economical (tiết kiệm)</li>
          </ul>
        </div>
        <div className="mini" style={{ '--bc': 'var(--adv)' }}>
          <h4>Trạng từ</h4>
          <ul>
            <li>
              Bổ nghĩa cho V, adj, adv, cả câu — <b>không</b> cho N
            </li>
            <li>be/have + adv + V3</li>
            <li>
              always &gt; usually &gt; often &gt; sometimes &gt; occasionally &gt; seldom/rarely &gt; never
            </li>
            <li>enough đứng sau adj, trước N · hard ≠ hardly</li>
          </ul>
        </div>
        <div className="mini" style={{ '--bc': 'var(--v)' }}>
          <h4>Động từ & Thì</h4>
          <ul>
            <li>Có "ing" → tiếp diễn · có "have" → hoàn thành</li>
            <li>since/for/so far/over the past → HTHT · ago/last/yesterday → QKĐ</li>
            <li>by the time + QKĐ → QKHT · by + mốc tương lai → TLHT</li>
            <li>Sau when/before/as soon as/once/until: HTĐ, không dùng will</li>
            <li>ĐK1: HTĐ, will V · ĐK2: QKĐ, would V · ĐK3: had PII, would have PII</li>
            <li>Modal + V0 · Modal + be + PII</li>
          </ul>
        </div>
        <div className="mini" style={{ '--bc': 'var(--v-strong)' }}>
          <h4>Hòa hợp & Bị động</h4>
          <ul>
            <li>N1 of / with / as well as N2 → chia theo N1</li>
            <li>either/neither…or/nor → theo N gần nhất · both…and → số nhiều</li>
            <li>everyone/each/every → số ít · tiền, thời gian, khoảng cách → số ít</li>
            <li>Bị động = be + PII (being: tiếp diễn; been: hoàn thành)</li>
            <li>Sau chỗ trống có O → chủ động; không có O → bị động</li>
            <li>Nội động từ (happen, occur, arrive, rise) không có bị động</li>
          </ul>
        </div>
        <div className="mini" style={{ '--bc': 'var(--prep)' }}>
          <h4>Giới từ</h4>
          <ul>
            <li>in (năm/tháng/mùa/buổi) › on (thứ/ngày) › at (giờ)</li>
            <li>by = hạn chót · until = kéo dài tới</li>
            <li>since + mốc · for + khoảng (con số) · during + sự kiện</li>
            <li>within + khoảng (trong vòng) · in + khoảng (… nữa)</li>
            <li>between 2 · among 3+</li>
            <li>because of/due to · despite/in spite of · instead of · prior to · according to + N/V-ing</li>
          </ul>
        </div>
        <div className="mini" style={{ '--bc': 'var(--conj)' }}>
          <h4>Liên từ & trạng từ LK</h4>
          <ul>
            <li>+ N → prep · + S+V → conj · , + câu → adv LK</li>
            <li>FANBOYS: for, and, nor, but, or, yet, so (dấu phẩy trước)</li>
            <li>Điều kiện: if, unless, in case, as long as = provided that</li>
            <li>Nhượng bộ: although/even though · đối lập: whereas</li>
            <li>
              Kết quả: therefore/thus/as a result · đối lập: however/nevertheless · bổ sung:
              moreover/furthermore · nếu không thì: otherwise
            </li>
          </ul>
        </div>
        <div className="mini" style={{ '--bc': 'var(--rel)' }}>
          <h4>Mệnh đề quan hệ</h4>
          <ul>
            <li>người + who + V · người + whom + S V</li>
            <li>vật + which/that + V / S V · N + whose + N</li>
            <li>nơi chốn + where + mệnh đề đủ (= in which)</li>
            <li>that không đứng sau dấu phẩy / giới từ</li>
            <li>Rút gọn: chủ động → V-ing · bị động → PII</li>
          </ul>
        </div>
      </div>
      <h2>⚠️ 6. Top 15 bẫy Part 5</h2>
      <div className="card trap">
        <ol className="traps">
          <li>
            Linking V + <b>adj</b>, không phải adv (sounds great, không phải sounds greatly).
          </li>
          <li>
            Câu đã đủ thành phần → chỗ trống còn lại thường là <b>adv</b>.
          </li>
          <li>Danh từ chỉ người hay vật → phân biệt bằng nghĩa của V.</li>
          <li>-al / -ive thường là adj, trừ các danh từ đặc biệt (proposal, representative…).</li>
          <li>Từ đuôi -ly là adj: friendly, costly, timely, likely.</li>
          <li>boring (gây chán) vs bored (thấy chán).</li>
          <li>Câu chưa có V chính → loại to V / V-ing.</li>
          <li>Sau liên từ thời gian không dùng will.</li>
          <li>N1 of N2 → chia V theo N1, không theo N2 đứng sát V.</li>
          <li>Sau chỗ trống không có tân ngữ → nghĩ tới bị động.</li>
          <li>by (hạn chót) vs until (kéo dài) · during (+ N) vs while (+ mệnh đề).</li>
          <li>because of / despite + N; because / although + mệnh đề.</li>
          <li>in case + mệnh đề vs in case of + N · unless không đi với not.</li>
          <li>Cặp đôi: both–and, either–or, neither–nor, not only–but also.</li>
          <li>whose + N; where + mệnh đề đầy đủ; that không đứng sau dấu phẩy.</li>
        </ol>
      </div>
      <h2>✅ 7. Checklist trước ngày thi</h2>

      <Checklist
        items={[
          { id: '1', text: 'Đọc được bảng vị trí "vàng" mà không cần nhìn' },
          { id: '2', text: 'Nhận diện được đuôi N / V / adj / adv trong 2 giây' },
          { id: '3', text: 'Thuộc bảng đại từ 5 cột' },
          { id: '4', text: 'Thuộc công thức 12 thì + dấu hiệu nhận biết' },
          { id: '5', text: 'Thuộc bảng bị động & các quy tắc hòa hợp S–V' },
          { id: '6', text: 'Phân biệt được Giới – Liên – Trạng liên kết cùng nghĩa' },
          { id: '7', text: 'Chọn đúng who/whom/which/whose và V-ing/PII rút gọn' },
          { id: '8', text: 'Đã làm hết quiz các trang & gửi ghi chú cho Claude chấm' },
        ]}
      />
    </>
  );
}
