import { Link } from 'react-router-dom';
import { FeynmanSteps, Question, QuizScore } from '../components/content';

export default function Page02DanhTuDaiTu() {
  return (
    <>
      <FeynmanSteps />

      <div className="card eli5">
        <div className="box-t">🧒 Hiểu như trẻ con</div>
        <b>Danh từ</b> là <b>cái tên</b> của mọi thứ: người (teacher), vật (car), sự việc (meeting), khái niệm
        (freedom). <b>Đại từ</b> là <b>biệt danh</b>: thay vì nói "Mr. Lee… Mr. Lee… Mr. Lee", ta nói "Mr.
        Lee… he… him… his". Đại từ đứng ở đâu thì giống danh từ đứng ở đó.
      </div>
      <h2>A. DANH TỪ</h2>
      <h3>1. Phân loại — đếm được hay không?</h3>
      <div className="grid">
        <div className="mini" style={{ borderTop: '5px solid var(--n)' }}>
          <h4>Đếm được — số ít</h4>a, an, one, each, every, any, this, that + <b>N</b>
          <br />
          <span className="small">each attendee, every employee</span>
        </div>
        <div className="mini" style={{ borderTop: '5px solid var(--n)' }}>
          <h4>Đếm được — số nhiều</h4>all, many, some, most, a few, few, these, those, a lot of, lots of, a
          number of, one of the, several + <b>Ns/es</b>
          <br />
          <span className="small">many tasks, several clients</span>
        </div>
        <div className="mini" style={{ borderTop: '5px solid var(--g)' }}>
          <h4>Không đếm được → V số ít</h4>much, a little, little, some, a lot of + <b>N</b>
          <br />
          <span className="small">much interest, a little time</span>
        </div>
      </div>
      <div className="card trap">
        <div className="box-t">⚠️ Ghi nhớ</div>
        <ul>
          <li>
            N đếm được số ít <b>không được đứng một mình</b>: a book / the book / each book; số nhiều: books.
          </li>
          <li>
            <b>some, a lot of</b> đi được cả 2 loại (đếm được số nhiều & không đếm được).
          </li>
          <li>
            <span className="add">Bổ sung</span> <b>a number of</b> + Ns → V số nhiều; <b>the number of</b> +
            Ns → V số ít.
            <br /> A number of employees <u>are</u> absent. / The number of employees <u>is</u> increasing.
          </li>
          <li>
            <span className="add">Bổ sung</span> Danh từ không đếm được hay gặp trong TOEIC: information,
            equipment, furniture, advice, luggage/baggage, merchandise, machinery, feedback.
          </li>
        </ul>
      </div>
      <h3>2. Đuôi danh từ</h3>
      <div className="tw">
        <table>
          <thead>
            <tr>
              <th>Đuôi N chỉ VẬT</th>
              <th>Đuôi N chỉ NGƯỜI</th>
              <th>Đuôi N "đặc biệt"</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <b>-tion/-sion</b>: action, creation, discussion, decision, education
              </td>
              <td>
                <b>-or/-er</b>: teacher, worker, actor, visitor, doctor
              </td>
              <td rowSpan="3">
                <b>-al</b>: arrival (sự đến), proposal (đề xuất), professional (chuyên gia), approval (sự chấp
                thuận), local (người địa phương), official (quan chức), chemical (hoá chất), renewal (sự gia
                hạn)
                <br />
                <br />
                <b>-ive</b>: relative (họ hàng), representative (người đại diện), executive (người điều hành),
                initiative (sáng kiến), objective (mục tiêu)
                <br />
                <br />
                <b>-ing</b>: building, painting, meeting, opening (sự khai trương), drawing, clothing,
                training, packaging (bao bì)
              </td>
            </tr>
            <tr>
              <td>
                <b>-ment</b>: development, improvement, agreement, payment
              </td>
              <td>
                <b>-ee</b>: employee, trainee, attendee
              </td>
            </tr>
            <tr>
              <td>
                <b>-ness</b>: happiness, kindness, darkness, sadness
              </td>
              <td>
                <b>-eer</b>: engineer, volunteer
              </td>
            </tr>
            <tr>
              <td>
                <b>-ty/-ity</b>: ability, activity, reality, safety
              </td>
              <td>
                <b>-ist</b>: economist, novelist, scientist
              </td>
              <td rowSpan="6" className="small">
                💡 <b>-al, -ive</b> thường là đuôi <b>tính từ</b>. Chỉ những từ trong ô trên mới là danh từ —
                học thuộc riêng.
              </td>
            </tr>
            <tr>
              <td>
                <b>-ance/-ence</b>: difference, existence, performance, importance
              </td>
              <td>
                <b>-ian</b>: musician, historian, librarian
              </td>
            </tr>
            <tr>
              <td>
                <b>-ship</b>: friendship, leadership, membership
              </td>
              <td></td>
            </tr>
            <tr>
              <td>
                <b>-hood</b>: childhood, neighborhood, adulthood
              </td>
              <td></td>
            </tr>
            <tr>
              <td>
                <b>-dom</b>: freedom, kingdom, wisdom
              </td>
              <td></td>
            </tr>
            <tr>
              <td>
                <b>-cy</b>: accuracy, democracy, efficiency · <b>-ism</b>: capitalism, realism, tourism ·{' '}
                <b>-ledge</b>: knowledge
              </td>
              <td></td>
            </tr>
          </tbody>
        </table>
      </div>
      <h3>3. Vị trí của danh từ</h3>
      <div className="card">
        <div className="small">a. Đứng đầu câu làm chủ ngữ</div>
        <div className="flow">
          <b className="c n">N</b>
          <b className="c v">V</b>
        </div>
        <div className="small">
          b. Sau hạn định từ (tính từ sở hữu my/your…, mạo từ a/an/the, chỉ định từ this/that/these/those, từ
          định lượng many/some/several…)
        </div>
        <div className="flow">
          <b className="c g">HĐT</b>
          <b className="c adj">(adj)</b>
          <b className="c n">N</b>
          <span className="small">my expensive car · an interesting speech</span>
        </div>
        <div className="small">c. Sau sở hữu cách</div>
        <div className="flow">
          <b className="c n">N1's</b>
          <b className="c n">N2</b>
          <span className="small">my company's office</span>
        </div>
        <div className="small">d. Sau ngoại động từ</div>
        <div className="flow">
          <b className="c v">ngoại V</b>
          <b className="c n">O (N)</b>
          <b className="c adv">adv</b>
          <span className="small">make a decision</span>
        </div>
        <div className="small">e. Sau giới từ</div>
        <div className="flow">
          <b className="c prep">prep</b>
          <b className="c n">N/V-ing</b>
          <span className="small">looking at the picture</span>
        </div>
        <div className="small">f. Cụm danh từ đặc biệt (N bổ nghĩa cho N)</div>
        <div className="flow">
          <b className="c n">N</b>
          <b className="c n">N</b>
          <span className="small">
            communication skill, production plant, <span className="add">Bổ sung</span> safety regulations,
            customer satisfaction
          </span>
        </div>
      </div>
      <h2>B. ĐẠI TỪ</h2>
      <h3>Bảng đại từ</h3>
      <div className="tw">
        <table>
          <thead>
            <tr>
              <th>Chủ ngữ</th>
              <th>Tân ngữ</th>
              <th>Tính từ sở hữu</th>
              <th>Đại từ sở hữu</th>
              <th>Phản thân</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>I</td>
              <td>me</td>
              <td>my</td>
              <td>mine</td>
              <td>myself</td>
            </tr>
            <tr>
              <td>you</td>
              <td>you</td>
              <td>your</td>
              <td>yours</td>
              <td>yourself/yourselves</td>
            </tr>
            <tr>
              <td>we</td>
              <td>us</td>
              <td>our</td>
              <td>ours</td>
              <td>ourselves</td>
            </tr>
            <tr>
              <td>they</td>
              <td>them</td>
              <td>their</td>
              <td>theirs</td>
              <td>themselves</td>
            </tr>
            <tr>
              <td>he</td>
              <td>him</td>
              <td>his</td>
              <td>his</td>
              <td>himself</td>
            </tr>
            <tr>
              <td>she</td>
              <td>her</td>
              <td>her</td>
              <td>hers</td>
              <td>herself</td>
            </tr>
            <tr>
              <td>it</td>
              <td>it</td>
              <td>its</td>
              <td>its</td>
              <td>itself</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className="grid">
        <div className="mini">
          <h4>a. Đại từ nhân xưng (chủ ngữ)</h4>Đứng đầu câu làm S → <b>sau phải có V</b>.<br />
          <i>He made the cake.</i>
        </div>
        <div className="mini">
          <h4>b. Đại từ tân ngữ</h4>Sau ngoại V hoặc sau giới từ.
          <br />
          <i>I told him the truth. I sent a gift to her.</i>
        </div>
        <div className="mini">
          <h4>c. Đại từ phản thân</h4>Nhấn mạnh chủ thể tự làm; khi S và O là 1 người; cụm{' '}
          <b>by + ĐTPT = on + TTSH + own</b> (tự mình).
          <br />
          Vị trí: sau V, sau S trước V, cuối câu, sau giới từ.
          <br />
          <i>
            I introduce myself to everyone. He washes the dishes himself. You yourself told me that story.
          </i>
        </div>
        <div className="mini">
          <h4>d. Đại từ sở hữu</h4>= TTSH + N, thay cho cả cụm danh từ đã nhắc. <b>Không đi kèm danh từ</b>.
          Làm S, O, sau giới từ.
          <br />
          <i>I brought my jacket, but she forgot hers. Ours has been selected for the final round.</i>
        </div>
      </div>
      <h3>🌳 Cây quyết định chọn đại từ</h3>
      <div className="fc">
        <div className="node">
          Sau chỗ trống có <b>V</b> (và chỗ trống là chủ ngữ)? → <b>I / he / they…</b>
        </div>
        <div className="node">
          Sau chỗ trống có <b>N</b>? → <b>my / his / their…</b> (tính từ sở hữu)
        </div>
        <div className="node">
          Đứng một mình, thay cho cả "TTSH + N"? → <b>mine / his / theirs…</b>
        </div>
        <div className="node">
          Sau V / prep? → dịch: V/prep + ĐTTN = tác động lên <i>ai khác</i> → <b>him</b>; V/prep + ĐTPT ={' '}
          <i>tự mình</i> → <b>himself</b>
        </div>
        <div className="node yes">
          Câu đã đủ, chỗ trống ở cuối câu / sau S để nhấn mạnh, hoặc sau "by" → <b>himself</b>
        </div>
      </div>
      <div className="card trap">
        <div className="box-t">⚠️ Mẹo loại trừ (từ tài liệu)</div>
        <ul>
          <li>
            Đại từ chủ ngữ phải có V đằng sau → sau không có V thì <b>loại</b> ĐT chủ ngữ.
          </li>
          <li>
            TTSH + N → sau không có N thì <b>loại</b> TTSH.
          </li>
          <li>
            ĐTSH = TTSH + N → nếu sau có N thì <b>loại</b> ĐTSH.
          </li>
          <li>
            <span className="add">Bổ sung</span> <b>its</b> (của nó) ≠ <b>it's</b> (it is). Đề hay cho "its"
            là TTSH.
          </li>
        </ul>
      </div>
      <div className="card fix">
        <div className="box-t">✏️ Sửa lỗi trong tài liệu</div>Ví dụ gốc "He wash the dishes himself" → đúng là{' '}
        <b>He washes</b> (chủ ngữ số ít, hiện tại đơn).
      </div>
      <h2>🎯 Luyện nhanh kiểu Part 5</h2>
      <p className="small">
        Bấm chọn đáp án — giải thích hiện ra ngay. Điểm được lưu để trang Ghi chú tổng hợp.
      </p>

      <Question
        index={0}
        answer="D"
        prompt="Mr. Lee completed the report by ___ because his assistant was on leave."
        options={{ A: 'he', B: 'his', C: 'him', D: 'himself' }}
      >
        ✅ <b>Đáp án D.</b> by + đại từ phản thân = tự mình (= on his own).
      </Question>

      <Question
        index={1}
        answer="B"
        prompt="Please send ___ the updated schedule by Friday."
        options={{ A: 'we', B: 'us', C: 'our', D: 'ours' }}
      >
        ✅ <b>Đáp án B.</b> Sau ngoại V send cần tân ngữ → <b>us</b>.
      </Question>

      <Question
        index={2}
        answer="C"
        prompt="Ms. Park's proposal was approved, but ___ was rejected."
        options={{ A: 'my', B: 'me', C: 'mine', D: 'myself' }}
      >
        ✅ <b>Đáp án C.</b> Chỗ trống làm chủ ngữ và không có N theo sau → đại từ sở hữu <b>mine</b> (= my
        proposal).
      </Question>

      <Question
        index={3}
        answer="C"
        prompt="Employees must submit ___ timesheets every Monday."
        options={{ A: 'they', B: 'them', C: 'their', D: 'theirs' }}
      >
        ✅ <b>Đáp án C.</b> Sau có N timesheets → tính từ sở hữu <b>their</b>.
      </Question>

      <Question
        index={4}
        answer="B"
        prompt="Several ___ attended the workshop on data security."
        options={{ A: 'employ', B: 'employees', C: 'employment', D: 'employer' }}
      >
        ✅ <b>Đáp án B.</b> Several + N số nhiều, chỉ người tham dự → <b>employees</b>.
      </Question>

      <Question
        index={5}
        answer="A"
        prompt="Each ___ will receive a certificate of completion."
        options={{ A: 'participant', B: 'participants', C: 'participate', D: 'participation' }}
      >
        ✅ <b>Đáp án A.</b> Each + N đếm được số ít → <b>participant</b>.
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
