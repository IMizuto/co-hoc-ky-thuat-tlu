window.TLU_STATICS = [
  {
    id: "ch1",
    code: "Chương 1",
    title: "Khái niệm Cơ bản, Tiên đề Tĩnh học & Hệ đơn vị",
    subtitle: "Nền tảng lý thuyết, quy đổi SI \u2194 Hệ Anh (US) & 5 bài tập bổ sung",
    theoryHtml: `
      <div class="lecture-section">
        <h3>1. Bức tranh tổng quan &amp; Bản chất vật lý</h3>
        <p>Chương 1 là <strong>bộ ngôn ngữ chung</strong> trước khi tính toán bất kỳ bài Cơ học nào. Trong thực tế, một chiếc cầu hay dầm thép có kích thước hàng chục mét, nhưng khi ta chỉ quan tâm sợi dây cáp giao nhau tại một vòng khuyên thì xem cả vòng khuyên là một <strong>chất điểm</strong> (bỏ qua kích thước, giữ nguyên khối lượng) sẽ giúp giải bài nhẹ đi rất nhiều. Ngược lại, nếu lực làm dầm có xu hướng quay hoặc uốn thì bắt buộc xem nó là <strong>vật rắn tuyệt đối</strong> (khoảng cách hai điểm bất kỳ không đổi).</p>
        <div class="lecture-callout">
          <strong>Vì sao phải tách rõ Khối lượng (m) và Trọng lượng (W)?</strong> Khối lượng là &ldquo;độ ì&rdquo; của vật, mang đi đâu cũng không đổi. Trọng lượng là <em>lực hút</em> của Trái Đất tác dụng lên vật đó (<span class="math">W = m&middot;g</span>). Trong hệ Anh (US), <strong>lb</strong> bản thân đã là đơn vị <em>lực</em> — tuyệt đối không nhân thêm <span class="math">32,2</span>!
        </div>
      </div>

      <div class="lecture-section">
        <h3>2. Giải mã Thông số, Ký hiệu &amp; Hệ đơn vị</h3>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Ký hiệu</th><th>Tên gọi</th><th>Đơn vị (SI / US)</th><th>Ý nghĩa &amp; Hệ số quy đổi</th></tr></thead>
            <tbody>
              <tr><td><strong>m</strong></td><td>Khối lượng</td><td>kg (1 tấn = 1000 kg) / slug</td><td>Lượng vật chất; 1 slug = 14,5939 kg</td></tr>
              <tr><td><strong>W</strong></td><td>Trọng lượng</td><td>N, kN / lb, kip</td><td>Lực hút Trái Đất hướng xuống; 1 lb = 4,44822 N; 1 kip = 1000 lb</td></tr>
              <tr><td><strong>g</strong></td><td>Gia tốc trọng trường</td><td>9,81 m/s<sup>2</sup> / 32,2 ft/s<sup>2</sup></td><td>Hằng số chuẩn Hibbeler &amp; TLU gần mặt đất</td></tr>
              <tr><td><strong>G</strong></td><td>Hằng số hấp dẫn</td><td>66,73 &times; 10<sup>&minus;12</sup> m<sup>3</sup>/(kg&middot;s<sup>2</sup>)</td><td>Dùng cho định luật vạn vật hấp dẫn giữa hai vật</td></tr>
              <tr><td><strong>r</strong></td><td>Khoảng cách tâm</td><td>m / ft</td><td>Khoảng cách giữa hai tâm khối lượng (bình phương ở mẫu)</td></tr>
              <tr><td><strong>p</strong></td><td>Áp suất</td><td>Pa, kPa / lb/ft<sup>2</sup>, psi</td><td>1 lb/ft<sup>2</sup> = 47,88 Pa; 1 psi = 6,895 kPa</td></tr>
              <tr><td><strong>F<sub>R</sub>, &phi;, &alpha;</strong></td><td>Hợp lực &amp; góc</td><td>N (lb) và độ (&deg;)</td><td>&phi; là góc kẹp chung gốc; &alpha; là góc giữa F<sub>R</sub> và F<sub>1</sub></td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="lecture-section">
        <h3>3. Giảng giải các Quy luật &amp; Ví dụ số nhanh</h3>
        <ul>
          <li><strong>Đổi đơn vị bằng phân số khử:</strong> Nhân liên tiếp các phân số bằng 1 sao cho đơn vị cũ triệt tiêu hoàn toàn. Chú ý bậc lũy thừa: đổi <span class="math">ft<sup>2</sup> &rarr; m<sup>2</sup></span> bắt buộc bình phương <span class="math">(0,3048)<sup>2</sup></span>.</li>
          <li><strong>Vạn vật hấp dẫn:</strong> <span class="math">F = G&middot;<span class="frac"><span class="num">m<sub>1</sub>m<sub>2</sub></span><span class="den">r<sup>2</sup></span></span></span>. Giữa hai quả cầu bình thường trong phòng thí nghiệm, lực hút chỉ cỡ micro-Newton (rất nhỏ so với trọng lượng Trái Đất hút chúng).</li>
          <li><strong>5 Tiên đề Tĩnh học:</strong> (1) Hai lực cân bằng phải cùng giá, ngược chiều, cùng độ lớn; (2) <em>Nguyên lý trượt lực</em>: được trượt lực dọc theo đường tác dụng của nó trên vật rắn; (3) <em>Quy tắc hình bình hành</em>: cộng 2 lực chung gốc; (4) Tác dụng &amp; phản tác dụng; (5) Hóa rắn.</li>
          <li><strong>Hình bình hành &amp; Định lý Hàm Cos / Sin:</strong> Khi đặt chung gốc (góc kẹp <span class="math">&phi;</span>) dùng dấu cộng: <span class="math">F<sub>R</sub> = <span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">F<sub>1</sub><sup>2</sup> + F<sub>2</sub><sup>2</sup> + 2F<sub>1</sub>F<sub>2</sub>cos&phi;</span></span></span>. Khi vẽ nối đuôi thành tam giác lực (góc đối diện <span class="math">C = 180&deg; &minus; &phi;</span>) dùng dấu trừ: <span class="math">c<sup>2</sup> = a<sup>2</sup> + b<sup>2</sup> &minus; 2ab&middot;cosC</span> (hai công thức cho đúng một đáp số vì <span class="math">cos(180&deg; &minus; &phi;) = &minus;cos&phi;</span>).</li>
        </ul>
        <div class="lecture-example">
          <strong>Ví dụ nhanh (phân biệt kg và lb):</strong> Một kiện hàng ghi <span class="math">m = 30 kg</span> thì trọng lượng là <span class="math">W = 30 &times; 9,81 = 294,3 N &asymp; 294 N</span>. Một bao cát ghi <span class="math">W = 400 lb</span> thì đó đã là lực; muốn tìm khối lượng phải <em>chia</em> cho g: <span class="math">m = 400 / 32,2 = 12,42 slug &asymp; 12,4 slug</span>.
        </div>
      </div>

      <div class="lecture-section">
        <h3>4. Quy trình nhận dạng &amp; Bẫy mất điểm Chương 1</h3>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Dạng đề</th><th>Cách xử lý chuẩn</th><th>Luyện ngay</th></tr></thead>
            <tbody>
              <tr><td>Đổi đơn vị hỗn hợp</td><td>Tách đơn vị tử/mẫu &rarr; khử từng bậc lũy thừa</td><td>Bài 1-1, 1-2</td></tr>
              <tr><td>Hai lực đồng quy</td><td>Dựng hình bình hành &rarr; hàm Cos tìm độ lớn, hàm Sin tìm góc</td><td>Bài 1-4</td></tr>
              <tr><td>Tách lực theo 2 trục xiên u, v</td><td>Dựng tam giác lực khép kín &rarr; định lý hàm Sin</td><td>Bài 1-5</td></tr>
            </tbody>
          </table>
        </div>
        <p><strong>Quy tắc làm tròn &amp; Bẫy hay gặp:</strong> Giữ 4&ndash;5 chữ số có nghĩa ở bước trung gian, đáp số cuối làm tròn <strong>3 chữ số có nghĩa</strong>. Hay sai nhất: (1) nhân <span class="math">32,2</span> vào đơn vị <span class="math">lb</span>; (2) quên bình phương <span class="math">0,3048</span> khi đổi <span class="math">ft<sup>2</sup></span>; (3) nhầm dấu cộng/trừ giữa góc kẹp <span class="math">&phi;</span> và góc trong tam giác <span class="math">180&deg; &minus; &phi;</span>.</p>
      </div>
    `,
    problems: [
      {
        id: "1-1",
        title: "Đổi đơn vị kỹ thuật SI \u2194 Hệ Anh",
        topic: "Hệ đơn vị",
        unitSystem: "SI / US",
        statement: "Thực hiện các phép đổi đơn vị sau (làm tròn 3 chữ số có nghĩa): (a) Vận tốc <span class=\"math\">v = 60 mi/h</span> sang <span class=\"math\">ft/s</span> và <span class=\"math\">m/s</span>; (b) Mômen <span class=\"math\">M = 450 lb&middot;ft</span> sang <span class=\"math\">N&middot;m</span>; (c) Áp suất gió <span class=\"math\">p = 200 lb/ft<sup>2</sup></span> sang <span class=\"math\">kPa</span>.",
        steps: [
          {
            title: "Bước 1 — Đọc đề, nhận dạng đại lượng &amp; phân tích đơn vị gốc",
            html: `<div class="math-lines">
  <div class="math-line">(a) Vận tốc: v = 60 mi/h &rarr; đổi sang ft/s và m/s</div>
  <div class="math-line">(b) Mômen lực: M = 450 lb&middot;ft &rarr; đổi sang N&middot;m</div>
  <div class="math-line">(c) Áp suất gió: p = 200 lb/ft<sup>2</sup> &rarr; đổi sang kPa (1 kPa = 1000 N/m<sup>2</sup>)</div>
</div>
<p>Các hệ số quy đổi gốc dùng xuyên suốt: <span class="math">1 mi = 5280 ft</span>, <span class="math">1 h = 3600 s</span>, <span class="math">1 ft = 0,3048 m</span>, <span class="math">1 lb = 4,44822 N</span>.</p>`,
            explainHtml: `<p>Trước khi bấm máy, luôn tách đơn vị phức hợp về các đơn vị cơ bản (<strong>dài, lực, thời gian</strong>) và ghi rõ bậc lũy thừa (ví dụ <code>ft<sup>2</sup></code> là bậc 2 của chiều dài). Đây là bước quan trọng nhất để không bao giờ quên bình phương hay nhân ngược hệ số.</p>`
          },
          {
            title: "Bước 2 — Lập bảng hệ số quy đổi &amp; phân tích thứ nguyên",
            html: `<div class="force-table-wrap">
  <table class="force-table">
    <thead>
      <tr>
        <th>Đại lượng</th>
        <th>Đơn vị gốc</th>
        <th>Hệ số gốc áp dụng</th>
        <th>Bậc lũy thừa</th>
        <th>Đơn vị đích</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Vận tốc v</strong></td>
        <td>mi/h</td>
        <td>1 mi = 5280 ft; 1 h = 3600 s; 1 ft = 0,3048 m</td>
        <td class="num-col">mi<sup>1</sup>, h<sup>&minus;1</sup>, ft<sup>1</sup></td>
        <td>ft/s và m/s</td>
      </tr>
      <tr>
        <td><strong>Mômen M</strong></td>
        <td>lb&middot;ft</td>
        <td>1 lb = 4,44822 N; 1 ft = 0,3048 m</td>
        <td class="num-col">lb<sup>1</sup>, ft<sup>1</sup></td>
        <td>N&middot;m</td>
      </tr>
      <tr>
        <td><strong>Áp suất p</strong></td>
        <td>lb/ft<sup>2</sup></td>
        <td>1 lb = 4,44822 N; 1 ft = 0,3048 m; 1 kPa = 10<sup>3</sup> Pa</td>
        <td class="num-col">lb<sup>1</sup>, ft<sup>&minus;2</sup></td>
        <td>kPa (kN/m<sup>2</sup>)</td>
      </tr>
    </tbody>
  </table>
</div>`,
            explainHtml: `<p>Dùng phương pháp <strong>khử đơn vị (phân số đơn vị bằng 1)</strong>: đơn vị nào nằm ở <em>tử số</em> và cần triệt tiêu thì đặt hệ số chứa đơn vị đó ở <em>mẫu số</em>, và ngược lại. Nhìn cột <strong>Bậc lũy thừa</strong> sẽ thấy ngay áp suất có <code>ft<sup>&minus;2</sup></code> nên phải chia cho <code>(0,3048)<sup>2</sup></code>.</p>`
          },
          {
            title: "Bước 3 — Chốt phương pháp đổi đơn vị &amp; quy tắc giữ chữ số trung gian",
            html: `<p>Thực hiện đổi tuần tự từ tử số sang mẫu số theo từng phân số đơn vị; <strong>giữ ít nhất 5 chữ số có nghĩa</strong> ở bước trung gian rồi mới làm tròn <strong>3 chữ số có nghĩa</strong> ở kết quả cuối cùng.</p>
<div class="math-lines">
  <div class="math-line">1 mi/h = (5280 ft) / (3600 s) &nbsp;|&nbsp; 1 ft = 0,3048 m</div>
  <div class="math-line">1 Pa = 1 N/m<sup>2</sup> &nbsp;|&nbsp; 1 kPa = 1000 Pa = 1000 N/m<sup>2</sup></div>
</div>`,
            explainHtml: `<p>Nếu làm tròn sớm ngay bước trung gian (ví dụ lấy <code>1 lb &approx; 4,45 N</code> hay <code>1 ft &approx; 0,305 m</code>), sai số sẽ tích lũy khi nhân chia nhiều lần. Dùng đủ hệ số chính xác chuẩn Hibbeler đảm bảo đáp số không lệch chữ số có nghĩa thứ 3.</p>`
          },
          {
            title: "Bước 4 — Thế số và biến đổi từng dòng",
            html: `<div class="math-lines">
  <div class="math-line"><strong>(a)</strong> v = 60 <span class="frac"><span class="num">mi</span><span class="den">h</span></span> &times; <span class="frac"><span class="num">5280 ft</span><span class="den">1 mi</span></span> &times; <span class="frac"><span class="num">1 h</span><span class="den">3600 s</span></span> = <span class="frac"><span class="num">316 800</span><span class="den">3600</span></span> = 88,0 ft/s</div>
  <div class="math-line">&nbsp;&nbsp;&nbsp;&nbsp;v = 88,0 <span class="frac"><span class="num">ft</span><span class="den">s</span></span> &times; <span class="frac"><span class="num">0,3048 m</span><span class="den">1 ft</span></span> = 26,8224 m/s &approx; <strong>26,8 m/s</strong></div>
  <div class="math-line"><strong>(b)</strong> M = 450 lb&middot;ft &times; <span class="frac"><span class="num">4,44822 N</span><span class="den">1 lb</span></span> &times; <span class="frac"><span class="num">0,3048 m</span><span class="den">1 ft</span></span> = 2001,699 &times; 0,3048 = 610,1179 N&middot;m &approx; <strong>610 N&middot;m</strong></div>
  <div class="math-line"><strong>(c)</strong> p = 200 <span class="frac"><span class="num">lb</span><span class="den">ft<sup>2</sup></span></span> &times; <span class="frac"><span class="num">4,44822 N</span><span class="den">1 lb</span></span> &times; (<span class="frac"><span class="num">1 ft</span><span class="den">0,3048 m</span></span>)<sup>2</sup> = <span class="frac"><span class="num">889,644</span><span class="den">0,092903</span></span> = 9576,05 Pa</div>
  <div class="math-line">&nbsp;&nbsp;&nbsp;&nbsp;p = <span class="frac"><span class="num">9576,05 Pa</span><span class="den">1000</span></span> = 9,57605 kPa &approx; <strong>9,58 kPa</strong></div>
</div>`,
            explainHtml: `<p>Quan sát cách đơn vị tự gạch chéo nhau: ở câu (a), <code>mi</code> triệt tiêu <code>mi</code>, <code>h</code> triệt tiêu <code>h</code>, chỉ còn <code>ft/s</code>. Ở câu (c), bình phương cả phân số <code>(1 ft / 0,3048 m)<sup>2</sup></code> cho <code>ft<sup>2</sup></code> ở tử để gạch sạch <code>ft<sup>2</sup></code> ở mẫu, còn lại đúng <code>N/m<sup>2</sup> = Pa</code>.</p>`
          },
          {
            title: "Bước 5 — Kết luận &amp; Kiểm chứng chéo bằng hệ số gộp",
            html: `<div class="math-lines">
  <div class="math-line">Kiểm chứng (a): 1 mi/h = 0,44704 m/s &rArr; 60 &times; 0,44704 = 26,8224 m/s (khớp tuyệt đối)</div>
  <div class="math-line">Kiểm chứng (b): 1 lb&middot;ft = 1,35582 N&middot;m &rArr; 450 &times; 1,35582 = 610,119 N&middot;m (khớp)</div>
  <div class="math-line">Kiểm chứng (c): 1 lb/ft<sup>2</sup> = 47,8803 Pa &rArr; 200 &times; 47,8803 / 1000 = 9,57606 kPa (khớp)</div>
</div>
<p>Kết quả cuối làm tròn 3 chữ số có nghĩa: <span class="math">v = 88,0 ft/s = 26,8 m/s</span>; <span class="math">M = 610 N&middot;m</span>; <span class="math">p = 9,58 kPa</span>.</p>`,
            explainHtml: `<p>Kiểm chứng chéo bằng hệ số gộp giúp phát hiện ngay lỗi bấm thiếu bình phương hoặc nhân/chia ngược. Cả 3 kết quả đều khớp đến chữ số thứ 5; nếu chỉ cần ước lượng nhanh trong phòng thi, nhớ <code>60 mi/h = 88 ft/s</code> và <code>1 lb&middot;ft &approx; 1,356 N&middot;m</code>.</p>`
          }
        ],
        answer: "<span class=\"math\">v = 88,0 ft/s = 26,8 m/s; &nbsp; M = 610 N&middot;m; &nbsp; p = 9,58 kPa</span>",
        trap: "Rất dễ quên bình phương 0,3048 khi đổi ft<sup>2</sup> sang m<sup>2</sup>, làm kết quả câu (c) sai lệch hơn 3 lần."
      },
      {
        id: "1-2",
        title: "Trọng lượng và Khối lượng trong 2 hệ đơn vị",
        topic: "Trọng lượng W = mg",
        unitSystem: "SI / US",
        statement: "Cho <span class=\"math\">g = 9,81 m/s<sup>2</sup></span> (SI) và <span class=\"math\">g = 32,2 ft/s<sup>2</sup></span> (US). Tính: (a) Trọng lượng theo N và kN của ống thép <span class=\"math\">m = 30 kg</span>; (b) Trọng lượng theo kN của dầm <span class=\"math\">m = 2,5 tấn</span>; (c) Kiện hàng nặng <span class=\"math\">W = 400 lb</span>: đổi sang N và tìm khối lượng theo kg và slug.",
        steps: [
          {
            title: "Bước 1 — Đọc đề &amp; phân biệt đại lượng Khối lượng với Lực",
            html: `<div class="math-lines">
  <div class="math-line">(a) Ống thép: m<sub>a</sub> = 30 kg &nbsp;(hệ SI &rArr; g = 9,81 m/s<sup>2</sup>)</div>
  <div class="math-line">(b) Dầm bê tông: m<sub>b</sub> = 2,5 tấn = 2,5 &times; 1000 = 2500 kg &nbsp;(hệ SI &rArr; g = 9,81 m/s<sup>2</sup>)</div>
  <div class="math-line">(c) Kiện hàng: W<sub>c</sub> = 400 lb &nbsp;(hệ Anh &rArr; lb đã là đơn vị lực, g = 32,2 ft/s<sup>2</sup>)</div>
</div>`,
            explainHtml: `<p>Sai lầm phổ biến nhất của sinh viên năm nhất là lẫn lộn giữa <strong>khối lượng</strong> (lượng vật chất, đo bằng <code>kg</code> hoặc <code>slug</code>) và <strong>trọng lượng</strong> (lực hút của Trái Đất, đo bằng <code>N</code> hoặc <code>lb</code>). Đề cho <code>400 lb</code> nghĩa là đã cho sẵn trọng lượng <code>W</code>, tuyệt đối không nhân thêm <code>32,2</code>.</p>`
          },
          {
            title: "Bước 2 — Lập bảng phân loại dữ kiện &amp; công thức chuyển đổi",
            html: `<div class="force-table-wrap">
  <table class="force-table">
    <thead>
      <tr>
        <th>Vật khảo sát</th>
        <th>Dữ kiện đề cho</th>
        <th>Bản chất vật lý</th>
        <th>Công thức chuyển đổi</th>
        <th>Đại lượng cần tìm</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>(a) Ống thép</strong></td>
        <td>30 kg</td>
        <td>Khối lượng m (SI)</td>
        <td>W<sub>a</sub> = m<sub>a</sub> &middot; g<sub>SI</sub></td>
        <td>W<sub>a</sub> (N, kN)</td>
      </tr>
      <tr>
        <td><strong>(b) Dầm bê tông</strong></td>
        <td>2,5 tấn (= 2500 kg)</td>
        <td>Khối lượng m (SI)</td>
        <td>W<sub>b</sub> = m<sub>b</sub> &middot; g<sub>SI</sub></td>
        <td>W<sub>b</sub> (kN)</td>
      </tr>
      <tr>
        <td><strong>(c) Kiện hàng</strong></td>
        <td>400 lb</td>
        <td>Trọng lượng / Lực W (US)</td>
        <td>W<sub>c(SI)</sub> = W<sub>c</sub> &times; 4,44822; m = W / g</td>
        <td>W<sub>c</sub> (N/kN), m (kg, slug)</td>
      </tr>
    </tbody>
  </table>
</div>`,
            explainHtml: `<p>Trong hệ SI, đơn vị lực chuẩn là <code>N = kg&middot;m/s<sup>2</sup></code> nên nhân <code>m (kg)</code> với <code>g (9,81 m/s<sup>2</sup>)</code> ra đúng <code>N</code>. Trong hệ Anh, đơn vị khối lượng dẫn xuất là <code>slug = lb&middot;s<sup>2</sup>/ft</code> nên chia <code>W (lb)</code> cho <code>g (32,2 ft/s<sup>2</sup>)</code> ra đúng <code>slug</code>.</p>`
          },
          {
            title: "Bước 3 — Chốt hằng số chuẩn TLU / Hibbeler &amp; quy ước đơn vị",
            html: `<div class="math-lines">
  <div class="math-line">Hệ SI: g<sub>SI</sub> = 9,81 m/s<sup>2</sup> &nbsp;|&nbsp; 1 tấn = 1000 kg &nbsp;|&nbsp; 1 kN = 1000 N</div>
  <div class="math-line">Hệ Anh (US): g<sub>US</sub> = 32,2 ft/s<sup>2</sup> &nbsp;|&nbsp; 1 lb = 4,44822 N &nbsp;|&nbsp; 1 slug = 14,5939 kg</div>
</div>
<p>Tuyệt đối không trộn <code>g<sub>SI</sub> = 9,81</code> với <code>lb</code> hay <code>g<sub>US</sub> = 32,2</code> với <code>kg</code>.</p>`,
            explainHtml: `<p>Nhiều giáo trình phổ thông lấy <code>g = 9,8</code> hoặc <code>10 m/s<sup>2</sup></code>, nhưng môn Cơ học Kỹ thuật ĐH Thủy lợi theo chuẩn Hibbeler bắt buộc dùng <strong>9,81 m/s<sup>2</sup></strong> (SI) và <strong>32,2 ft/s<sup>2</sup></strong> (US). Dùng sai <code>g = 9,8</code> sẽ lệch ngay chữ số có nghĩa thứ 3 ở nhiều bài.</p>`
          },
          {
            title: "Bước 4 — Thế số và tính toán từng dòng",
            html: `<div class="math-lines">
  <div class="math-line"><strong>(a)</strong> W<sub>a</sub> = m<sub>a</sub> &middot; g<sub>SI</sub> = 30 &times; 9,81 = 294,30 N &approx; <strong>294 N = 0,294 kN</strong></div>
  <div class="math-line"><strong>(b)</strong> m<sub>b</sub> = 2,5 &times; 1000 = 2500 kg</div>
  <div class="math-line">&nbsp;&nbsp;&nbsp;&nbsp;W<sub>b</sub> = 2500 &times; 9,81 = 24 525 N = 24,525 kN &approx; <strong>24,5 kN</strong></div>
  <div class="math-line"><strong>(c)</strong> W<sub>c</sub> = 400 &times; 4,44822 = 1779,288 N &approx; <strong>1,78 kN</strong></div>
  <div class="math-line">&nbsp;&nbsp;&nbsp;&nbsp;m<sub>c</sub> (kg) = <span class="frac"><span class="num">W<sub>c</sub></span><span class="den">g<sub>SI</sub></span></span> = <span class="frac"><span class="num">1779,288</span><span class="den">9,81</span></span> = 181,375 kg &approx; <strong>181 kg</strong></div>
  <div class="math-line">&nbsp;&nbsp;&nbsp;&nbsp;m<sub>c</sub> (slug) = <span class="frac"><span class="num">W<sub>c (lb)</sub></span><span class="den">g<sub>US</sub></span></span> = <span class="frac"><span class="num">400</span><span class="den">32,2</span></span> = 12,4224 slug &approx; <strong>12,4 slug</strong></div>
</div>`,
            explainHtml: `<p>Ở câu (c), muốn tìm khối lượng theo <code>kg</code> thì phải lấy <strong>trọng lượng theo N</strong> chia cho <code>g<sub>SI</sub> = 9,81 m/s<sup>2</sup></code>; còn muốn tìm khối lượng theo <code>slug</code> thì lấy <strong>trọng lượng theo lb</strong> chia cho <code>g<sub>US</sub> = 32,2 ft/s<sup>2</sup></code>. Hai phép chia thực chất mô tả cùng một lượng vật chất của kiện hàng.</p>`
          },
          {
            title: "Bước 5 — Kết luận &amp; Kiểm chứng chéo slug &harr; kg",
            html: `<div class="math-lines">
  <div class="math-line">Kiểm chứng: 12,4224 slug &times; 14,5939 kg/slug = 181,29 kg</div>
  <div class="math-line">Độ lệch so với 181,375 kg: <span class="frac"><span class="num">0,085</span><span class="den">181,375</span></span> &approx; 0,047% (&lt; 0,05%)</div>
</div>
<p>Kết quả cuối: (a) <span class="math">294 N (0,294 kN)</span>; (b) <span class="math">24,5 kN</span>; (c) <span class="math">1779 N &approx; 1,78 kN</span>, <span class="math">181 kg</span>, <span class="math">12,4 slug</span>.</p>`,
            explainHtml: `<p>Sai khác nhỏ <code>0,047%</code> hoàn toàn do <code>g<sub>US</sub> = 32,2 ft/s<sup>2</sup></code> là giá trị đã làm tròn 3 chữ số (giá trị chuẩn xác hơn là <code>32,174 ft/s<sup>2</sup></code>: <code>400 / 32,174 = 12,4324 slug &rArr; 181,44 kg</code>). Khi làm tròn 3 chữ số có nghĩa, cả hai cách đều cho đúng <strong>181 kg</strong>.</p>`
          }
        ],
        answer: "(a) <span class=\"math\">294 N (0,294 kN)</span>; (b) <span class=\"math\">24,5 kN</span>; (c) <span class=\"math\">1,78 kN, 181 kg, 12,4 slug</span>",
        trap: "Không bao giờ nhân 400 lb thêm với 32,2 vì lb bản thân đã là đơn vị lực."
      },
      {
        id: "1-3",
        title: "Định luật Vạn vật Hấp dẫn",
        topic: "Vạn vật hấp dẫn",
        unitSystem: "SI",
        statement: "Hai quả cầu thép khối lượng <span class=\"math\">m<sub>1</sub> = 80 kg</span> và <span class=\"math\">m<sub>2</sub> = 50 kg</span>, tâm cách nhau <span class=\"math\">r = 0,4 m</span>. Tính lực hấp dẫn giữa hai quả cầu và lập tỷ số so với trọng lượng của quả cầu <span class=\"math\">m<sub>2</sub></span>.",
        steps: [
          {
            title: "Bước 1 — Đọc đề &amp; tóm tắt dữ kiện chuẩn SI",
            html: `<div class="math-lines">
  <div class="math-line">m<sub>1</sub> = 80 kg; &nbsp; m<sub>2</sub> = 50 kg; &nbsp; r = 0,4 m &nbsp;(tất cả đã ở hệ SI)</div>
  <div class="math-line">G = 66,73 &times; 10<sup>&minus;12</sup> m<sup>3</sup>/(kg&middot;s<sup>2</sup>); &nbsp; g = 9,81 m/s<sup>2</sup></div>
</div>`,
            explainHtml: `<p>Hai quả cầu là chất điểm đối xứng cầu đặt cách nhau khoảng cách <code>r = 0,4 m</code> tính giữa <strong>hai tâm</strong>. Mọi đại lượng đã cùng hệ SI (<code>kg, m, s</code>) nên lực thu được chắc chắn có đơn vị <code>N</code>.</p>`
          },
          {
            title: "Bước 2 — Lập bảng thông số vật lý &amp; so sánh bậc độ lớn",
            html: `<div class="force-table-wrap">
  <table class="force-table">
    <thead>
      <tr>
        <th>Đại lượng / Tương tác</th>
        <th>Biểu thức / Giá trị</th>
        <th>Đơn vị SI</th>
        <th>Ghi chú ý nghĩa</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Hằng số G</strong></td>
        <td>66,73 &times; 10<sup>&minus;12</sup></td>
        <td>m<sup>3</sup>/(kg&middot;s<sup>2</sup>)</td>
        <td>Cực nhỏ (~ 10<sup>&minus;11</sup>)</td>
      </tr>
      <tr>
        <td><strong>Lực hấp dẫn F</strong></td>
        <td>G &middot; m<sub>1</sub>m<sub>2</sub> / r<sup>2</sup></td>
        <td>N (hoặc &mu;N = 10<sup>&minus;6</sup> N)</td>
        <td>Lực hút dọc đường nối hai tâm</td>
      </tr>
      <tr>
        <td><strong>Trọng lượng W<sub>2</sub></strong></td>
        <td>m<sub>2</sub> &middot; g</td>
        <td>N</td>
        <td>Lực hút của Trái Đất lên m<sub>2</sub></td>
      </tr>
      <tr>
        <td><strong>Tỷ số F / W<sub>2</sub></strong></td>
        <td>(F) / (W<sub>2</sub>)</td>
        <td>không thứ nguyên</td>
        <td>Đo mức độ nhỏ hơn (~ 10<sup>&minus;9</sup>)</td>
      </tr>
    </tbody>
  </table>
</div>`,
            explainHtml: `<p>Lập bảng so sánh giúp thấy trước bậc độ lớn của kết quả: hằng số <code>G</code> có thừa số <code>10<sup>&minus;12</sup></code> nên lực hấp dẫn giữa hai vật trên mặt đất sẽ rơi vào cỡ <strong>micrô-niutơn (&mu;N)</strong>, hoàn toàn không thể cảm nhận được bằng tay.</p>`
          },
          {
            title: "Bước 3 — Chốt công thức &amp; kiểm tra thứ nguyên",
            html: `<div class="math-lines">
  <div class="math-line">Định luật vạn vật hấp dẫn: &nbsp; F = G &middot; <span class="frac"><span class="num">m<sub>1</sub> &middot; m<sub>2</sub></span><span class="den">r<sup>2</sup></span></span></div>
  <div class="math-line">Thứ nguyên vế phải: &nbsp; <span class="frac"><span class="num">m<sup>3</sup></span><span class="den">kg&middot;s<sup>2</sup></span></span> &middot; <span class="frac"><span class="num">kg<sup>2</sup></span><span class="den">m<sup>2</sup></span></span> = kg&middot;m/s<sup>2</sup> = N &nbsp;(đúng!)</div>
  <div class="math-line">Trọng lượng quả cầu 2: &nbsp; W<sub>2</sub> = m<sub>2</sub> &middot; g</div>
</div>`,
            explainHtml: `<p>Kiểm tra thứ nguyên chỉ tốn 5 giây nhưng đảm bảo không nhớ nhầm <code>r</code> (bậc 1) thay vì <code>r<sup>2</sup></code> (bậc 2). Chú ý <code>G</code> ở chuẩn Hibbeler viết <code>66,73 &times; 10<sup>&minus;12</sup></code> (tương đương <code>6,673 &times; 10<sup>&minus;11</sup></code>).</p>`
          },
          {
            title: "Bước 4 — Thế số và tính toán từng dòng",
            html: `<div class="math-lines">
  <div class="math-line">m<sub>1</sub> &middot; m<sub>2</sub> = 80 &times; 50 = 4000 kg<sup>2</sup>; &nbsp; r<sup>2</sup> = (0,4)<sup>2</sup> = 0,16 m<sup>2</sup></div>
  <div class="math-line">F = 66,73 &times; 10<sup>&minus;12</sup> &times; <span class="frac"><span class="num">4000</span><span class="den">0,16</span></span> = 66,73 &times; 10<sup>&minus;12</sup> &times; 25 000 = 1,66825 &times; 10<sup>&minus;6</sup> N &approx; <strong>1,67 &mu;N</strong></div>
  <div class="math-line">W<sub>2</sub> = 50 &times; 9,81 = <strong>490,5 N</strong></div>
  <div class="math-line"><span class="frac"><span class="num">F</span><span class="den">W<sub>2</sub></span></span> = <span class="frac"><span class="num">1,66825 &times; 10<sup>&minus;6</sup></span><span class="den">490,5</span></span> = 3,40112 &times; 10<sup>&minus;9</sup> &approx; <strong>3,40 &times; 10<sup>&minus;9</sup></strong></div>
</div>`,
            explainHtml: `<p>Nhớ giữ nguyên số chưa làm tròn <code>1,66825 &times; 10<sup>&minus;6</sup> N</code> khi chia cho <code>490,5 N</code>. Nếu lấy <code>1,67 &times; 10<sup>&minus;6</sup> / 490,5</code> sẽ ra <code>3,405 &times; 10<sup>&minus;9</sup> &approx; 3,41 &times; 10<sup>&minus;9</sup></code> (bị lệch chữ số cuối!).</p>`
          },
          {
            title: "Bước 5 — Kết luận &amp; Kiểm chứng độc lập không phụ thuộc m<sub>2</sub>",
            html: `<div class="math-lines">
  <div class="math-line">Rút gọn đại số: &nbsp; <span class="frac"><span class="num">F</span><span class="den">W<sub>2</sub></span></span> = <span class="frac"><span class="num">G&middot;m<sub>1</sub>&middot;m<sub>2</sub> / r<sup>2</sup></span><span class="den">m<sub>2</sub>&middot;g</span></span> = <span class="frac"><span class="num">G&middot;m<sub>1</sub></span><span class="den">g&middot;r<sup>2</sup></span></span></div>
  <div class="math-line">Thế số kiểm tra: &nbsp; <span class="frac"><span class="num">66,73&times;10<sup>&minus;12</sup> &times; 80</span><span class="den">9,81 &times; 0,16</span></span> = <span class="frac"><span class="num">5,3384&times;10<sup>&minus;9</sup></span><span class="den">1,5696</span></span> = 3,40112 &times; 10<sup>&minus;9</sup> &nbsp;(khớp tuyệt đối)</div>
</div>
<p>Ý nghĩa kỹ thuật: Lực hút giữa hai vật thông thường nhỏ hơn trọng lượng của chúng gần <strong>300 triệu lần</strong>, nên trong các bài toán cơ học công trình ta chỉ xét trọng lực của Trái Đất.</p>`,
            explainHtml: `<p>Tỷ số <code>F / W<sub>2</sub></code> thực chất bằng <strong>gia tốc hấp dẫn do quả cầu m<sub>1</sub> gây ra tại m<sub>2</sub> chia cho gia tốc trọng trường g</strong>, nên hoàn toàn không phụ thuộc khối lượng <code>m<sub>2</sub></code>. Đây là phép kiểm chứng độc lập cực sạch.</p>`
          }
        ],
        answer: "<span class=\"math\">F = 1,67 &mu;N; &nbsp; W<sub>2</sub> = 490,5 N; &nbsp; F/W<sub>2</sub> = 3,40 &times; 10<sup>&minus;9</sup></span>",
        trap: "Chú ý tiền tố &mu;N = 10<sup>&minus;6</sup> N, bình phương khoảng cách r = 0,4 m, và không dùng số 1,67 đã làm tròn để tính tỷ số F/W<sub>2</sub>."
      },
      {
        id: "1-4",
        title: "Tổng hợp lực bằng Quy tắc Hình bình hành",
        topic: "Hình bình hành lực",
        unitSystem: "SI",
        statement: "Hai lực <span class=\"math\"><span class=\"vec\">F</span><sub>1</sub></span> (<span class=\"math\">300 N</span>) và <span class=\"math\"><span class=\"vec\">F</span><sub>2</sub></span> (<span class=\"math\">400 N</span>) đồng quy tạo với nhau góc <span class=\"math\">&phi; = 60&deg;</span>. Xác định độ lớn hợp lực <span class=\"math\">F<sub>R</sub></span> và góc <span class=\"math\">&alpha;</span> hợp bởi <span class=\"math\"><span class=\"vec\">F</span><sub>R</sub></span> với <span class=\"math\"><span class=\"vec\">F</span><sub>1</sub></span>.",
        steps: [
          {
            title: "Bước 1 — Đọc đề &amp; nhận dạng bài toán tổng hợp 2 lực đồng quy",
            html: `<div class="math-lines">
  <div class="math-line">Dữ kiện: F<sub>1</sub> = 300 N; &nbsp; F<sub>2</sub> = 400 N; &nbsp; góc kẹp giữa hai véctơ &phi; = 60&deg;</div>
  <div class="math-line">Cần tìm: Độ lớn hợp lực F<sub>R</sub> và góc &alpha; = (<span class="vec">F</span><sub>R</sub>, <span class="vec">F</span><sub>1</sub>)</div>
</div>
<p>Cả hai lực cùng đặt tại một chốt và cùng đơn vị Newton (SI) &rArr; áp dụng <strong>Quy tắc Hình bình hành lực</strong> (Tiên đề 3).</p>`,
            explainHtml: `<p>Khi chỉ có đúng <strong>2 lực đồng quy</strong> và đề cho trực tiếp góc kẹp <code>&phi;</code> giữa hai véctơ (không cần chọn trục <code>Oxy</code>), dùng tam giác lực kết hợp định lý hàm cos và hàm sin thường ngắn gọn và trực quan hơn chiếu trục.</p>`
          },
          {
            title: "Bước 2 — Dựng tam giác lực &amp; lập bảng cạnh – góc đối diện",
            html: `<p>Tịnh tiến véctơ <span class="math"><span class="vec">F</span><sub>2</sub></span> song song với chính nó sao cho gốc <span class="math"><span class="vec">F</span><sub>2</sub></span> nối tiếp vào ngọn <span class="math"><span class="vec">F</span><sub>1</sub></span>. Véctơ hợp lực <span class="math"><span class="vec">F</span><sub>R</sub></span> nối từ gốc <span class="math"><span class="vec">F</span><sub>1</sub></span> tới ngọn <span class="math"><span class="vec">F</span><sub>2</sub></span>. Góc xen giữa hai cạnh kề trong tam giác lực là góc bù của <span class="math\">&phi;</span>: <span class="math">180&deg; &minus; 60&deg; = 120&deg;</span>.</p>
<div class="force-table-wrap">
  <table class="force-table">
    <thead>
      <tr>
        <th>Cạnh tam giác lực</th>
        <th>Độ lớn (N)</th>
        <th>Góc đối diện cạnh đó</th>
        <th>Ghi chú định lý</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>F<sub>1</sub></strong></td>
        <td class="num-col">300</td>
        <td>&beta; = góc (<span class="vec">F</span><sub>R</sub>, <span class="vec">F</span><sub>2</sub>)</td>
        <td>Dùng để kiểm chứng &alpha; + &beta; = 60&deg;</td>
      </tr>
      <tr>
        <td><strong>F<sub>2</sub></strong></td>
        <td class="num-col">400</td>
        <td>&alpha; = góc (<span class="vec">F</span><sub>R</sub>, <span class="vec">F</span><sub>1</sub>)</td>
        <td>Góc cần tìm theo yêu cầu đề</td>
      </tr>
      <tr>
        <td><strong>F<sub>R</sub></strong></td>
        <td class="num-col">ẩn số</td>
        <td>&gamma; = 180&deg; &minus; 60&deg; = 120&deg;</td>
        <td>Góc kẹp trong tam giác lực</td>
      </tr>
    </tbody>
  </table>
</div>`,
            explainHtml: `<p>Rất nhiều bạn mắc lỗi lấy góc đối diện <code>F<sub>R</sub></code> bằng <code>60&deg;</code> thay vì <code>120&deg;</code>! Hai góc kề nhau của hình bình hành luôn <strong>bù nhau</strong> (tổng bằng <code>180&deg;</code>): góc ở gốc hai véctơ là <code>60&deg;</code> nên góc chuyển sang đỉnh ngọn của <code>F<sub>1</sub></code> phải là <code>180&deg; &minus; 60&deg; = 120&deg;</code>.</p>`
          },
          {
            title: "Bước 3 — Chọn công thức định lý hàm cos &amp; định lý hàm sin",
            html: `<div class="math-lines">
  <div class="math-line">Định lý hàm cos trong tam giác lực: &nbsp; F<sub>R</sub><sup>2</sup> = F<sub>1</sub><sup>2</sup> + F<sub>2</sub><sup>2</sup> &minus; 2F<sub>1</sub>F<sub>2</sub>cos(180&deg; &minus; &phi;)</div>
  <div class="math-line">Do &minus;cos(180&deg; &minus; &phi;) = +cos&phi; &nbsp;&rArr;&nbsp; F<sub>R</sub> = <span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">F<sub>1</sub><sup>2</sup> + F<sub>2</sub><sup>2</sup> + 2F<sub>1</sub>F<sub>2</sub>cos&phi;</span></span></div>
  <div class="math-line">Định lý hàm sin: &nbsp; <span class="frac"><span class="num">sin&alpha;</span><span class="den">F<sub>2</sub></span></span> = <span class="frac"><span class="num">sin(120&deg;)</span><span class="den">F<sub>R</sub></span></span></div>
</div>`,
            explainHtml: `<p>Chú ý dấu của định lý hàm cos: dùng góc <strong>giữa hai véctơ đồng quy</strong> (<code>&phi; = 60&deg;</code>) thì mang <strong>dấu +</strong>; còn dùng góc <strong>trong tam giác lực</strong> (<code>&gamma; = 120&deg;</code>) thì mang <strong>dấu &minus;</strong>. Vì <code>cos(120&deg;) = &minus;cos(60&deg;) = &minus;0,5</code> nên hai công thức cho cùng một kết quả.</p>`
          },
          {
            title: "Bước 4 — Thế số và giải từng dòng",
            html: `<div class="math-lines">
  <div class="math-line">F<sub>R</sub><sup>2</sup> = 300<sup>2</sup> + 400<sup>2</sup> + 2(300)(400)cos60&deg; = 90 000 + 160 000 + 240 000(0,5) = 370 000</div>
  <div class="math-line">F<sub>R</sub> = <span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">370 000</span></span> = 608,276 N &approx; <strong>608 N</strong></div>
  <div class="math-line">sin&alpha; = <span class="frac"><span class="num">F<sub>2</sub> &middot; sin120&deg;</span><span class="den">F<sub>R</sub></span></span> = <span class="frac"><span class="num">400 &times; 0,866025</span><span class="den">608,276</span></span> = 0,569495</div>
  <div class="math-line">&rArr; &alpha; = arcsin(0,569495) = 34,715&deg; &approx; <strong>34,7&deg;</strong> &nbsp;(nhọn vì F<sub>2</sub> &lt; F<sub>R</sub> và đối diện cạnh trung bình)</div>
</div>`,
            explainHtml: `<p>Mỗi khi dùng <code>arcsin</code>, hãy kiểm tra nhanh tính hợp lý của góc nhọn/tù: tổng 3 góc tam giác là <code>180&deg;</code>, riêng <code>&gamma; = 120&deg; &gt; 90&deg;</code> nên cả hai góc còn lại (<code>&alpha;</code> và <code>&beta;</code>) bắt buộc đều là <strong>góc nhọn</strong>. Ngoài ra <code>F<sub>2</sub> = 400 N &gt; F<sub>1</sub> = 300 N</code> nên <code>F<sub>R</sub></code> nghiêng gần về phía <code>F<sub>2</sub></code> hơn (<code>&alpha; = 34,7&deg; &gt; 30&deg;</code>).</p>`
          },
          {
            title: "Bước 5 — Kết luận &amp; Kiểm chứng chéo bằng phép chiếu Đề-các",
            html: `<div class="math-lines">
  <div class="math-line">Đặt <span class="vec">F</span><sub>1</sub> dọc trục +x &rArr; F<sub>Rx</sub> = 300 + 400cos60&deg; = 300 + 200 = 500,00 N</div>
  <div class="math-line">F<sub>Ry</sub> = 0 + 400sin60&deg; = 346,410 N</div>
  <div class="math-line">Kiểm chứng F<sub>R</sub> = <span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">500<sup>2</sup> + 346,410<sup>2</sup></span></span> = <span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">370 000</span></span> = 608,276 N &nbsp;(khớp tuyệt đối)</div>
  <div class="math-line">Kiểm chứng &alpha; = arctan(<span class="frac"><span class="num">346,410</span><span class="den">500</span></span>) = 34,715&deg; &approx; 34,7&deg; &nbsp;(khớp tuyệt đối)</div>
</div>
<p>Kết luận: Hợp lực có độ lớn <span class="math">F<sub>R</sub> = 608 N</span>, hợp với véctơ <span class="math"><span class="vec">F</span><sub>1</sub></span> góc <span class="math">&alpha; = 34,7&deg;</span> (nằm giữa <span class="math"><span class="vec">F</span><sub>1</sub></span> và <span class="math"><span class="vec">F</span><sub>2</sub></span>).</p>`,
            explainHtml: `<p>Phương pháp chiếu trục Đề-các (đặt tạm <code>+x</code> trùng <code>F<sub>1</sub></code>) là cách kiểm chứng chéo độc lập tốt nhất cho mọi bài toán hình bình hành lực. Hai cách ra trùng khít đến 6 chữ số có nghĩa.</p>`
          }
        ],
        answer: "<span class=\"math\">F<sub>R</sub> = 608 N; &nbsp; &alpha; = 34,7&deg;</span> (hợp với <span class=\"vec\">F</span><sub>1</sub>)",
        trap: "Trong tam giác lực góc đối diện cạnh F<sub>R</sub> là 180&deg; &minus; &phi; = 120&deg;; không được nhầm dấu &minus; với cos60&deg;."
      },
      {
        id: "1-5",
        title: "Phân tích lực đứng theo hai trục nghiêng u, v",
        topic: "Tam giác lực",
        unitSystem: "SI",
        statement: "Phân tích lực thẳng đứng <span class=\"math\">F = 600 N</span> (hướng xuống) thành hai thành phần dọc theo trục <span class=\"math\">u</span> (hợp phương ngang góc <span class=\"math\">30&deg;</span> xuống-phải) và trục <span class=\"math\">v</span> (hợp phương đứng góc <span class=\"math\">45&deg;</span> xuống-trái).",
        steps: [
          {
            title: "Bước 1 — Đọc đề &amp; quy đổi mọi góc về cùng phương chuẩn (phương đứng)",
            html: `<div class="math-lines">
  <div class="math-line">Lực cần phân tích: F = 600 N, hướng thẳng đứng xuống (&minus;y)</div>
  <div class="math-line">Trục u (xuống-phải) hợp phương ngang 30&deg; &rArr; hợp phương đứng (chiều của <span class="vec">F</span>) góc: 90&deg; &minus; 30&deg; = 60&deg;</div>
  <div class="math-line">Trục v (xuống-trái) hợp phương đứng (chiều của <span class="vec">F</span>) góc: 45&deg;</div>
  <div class="math-line">Góc kẹp giữa hai trục u và v: 60&deg; + 45&deg; = 105&deg; (&ne; 90&deg;)</div>
</div>`,
            explainHtml: `<p>Vì góc giữa hai trục <code>u</code> và <code>v</code> là <strong>105&deg; (không vuông góc)</strong>, ta <strong>không thể</strong> lấy <code>F<sub>u</sub> = F&middot;cos60&deg;</code> hay <code>F<sub>v</sub> = F&middot;cos45&deg;</code>. Bài toán bắt buộc phải giải bằng quy tắc hình bình hành ngược (dựng tam giác lực và dùng định lý hàm sin).</p>`
          },
          {
            title: "Bước 2 — Dựng tam giác lực &amp; lập bảng góc – cạnh đối diện",
            html: `<p>Từ gốc và ngọn của véctơ <span class="math"><span class="vec">F</span></span> kẻ các đường song song với trục <code>u</code> và <code>v</code> để khép thành tam giác lực có <span class="math"><span class="vec">F</span> = <span class="vec">F</span><sub>u</sub> + <span class="vec">F</span><sub>v</sub></span>.</p>
<div class="force-table-wrap">
  <table class="force-table">
    <thead>
      <tr>
        <th>Cạnh tam giác lực</th>
        <th>Phương &amp; chiều</th>
        <th>Góc kề với cạnh F</th>
        <th>Góc đối diện cạnh đó</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>F = 600 N</strong></td>
        <td>Thẳng đứng xuống (&minus;y)</td>
        <td>&mdash;</td>
        <td>&gamma; = 180&deg; &minus; 60&deg; &minus; 45&deg; = 75&deg;</td>
      </tr>
      <tr>
        <td><strong>F<sub>u</sub> (ẩn)</strong></td>
        <td>Dọc trục u (xuống-phải, 30&deg; ngang)</td>
        <td>60&deg; (giữa F và F<sub>u</sub>)</td>
        <td>45&deg; (góc giữa F và F<sub>v</sub>)</td>
      </tr>
      <tr>
        <td><strong>F<sub>v</sub> (ẩn)</strong></td>
        <td>Dọc trục v (xuống-trái, 45&deg; đứng)</td>
        <td>45&deg; (giữa F và F<sub>v</sub>)</td>
        <td>60&deg; (góc giữa F và F<sub>u</sub>)</td>
      </tr>
    </tbody>
  </table>
</div>`,
            explainHtml: `<p>Theo tính chất <strong>so le trong</strong> của hai đường song song, hai góc kề cạnh <code>F</code> trong tam giác lực đúng bằng hai góc mà <code>u</code> và <code>v</code> hợp với phương đứng (<code>60&deg;</code> và <code>45&deg;</code>). Góc còn lại luôn tìm bằng <code>180&deg; &minus; 60&deg; &minus; 45&deg; = 75&deg;</code>.</p>`
          },
          {
            title: "Bước 3 — Thiết lập tỷ lệ theo Định lý hàm sin",
            html: `<div class="math-lines">
  <div class="math-line">Áp dụng Định lý hàm sin cho tam giác lực (cạnh chia sin góc đối diện):</div>
  <div class="math-line"><span class="frac"><span class="num">F<sub>u</sub></span><span class="den">sin45&deg;</span></span> = <span class="frac"><span class="num">F<sub>v</sub></span><span class="den">sin60&deg;</span></span> = <span class="frac"><span class="num">F</span><span class="den">sin75&deg;</span></span> = <span class="frac"><span class="num">600</span><span class="den">sin75&deg;</span></span></div>
</div>`,
            explainHtml: `<p>Mẹo kiểm tra nhanh trước khi bấm máy: cạnh <code>F<sub>v</sub></code> đối diện góc lớn hơn (<code>60&deg; &gt; 45&deg;</code>) nên kết quả <code>F<sub>v</sub></code> <strong>bắt buộc lớn hơn</strong> <code>F<sub>u</sub></code>; cạnh <code>F = 600 N</code> đối diện góc lớn nhất (<code>75&deg;</code>) nên cả <code>F<sub>u</sub></code> và <code>F<sub>v</sub></code> đều nhỏ hơn <code>600 N</code>.</p>`
          },
          {
            title: "Bước 4 — Giải tìm F<sub>u</sub> và F<sub>v</sub> từng dòng",
            html: `<div class="math-lines">
  <div class="math-line">Giá trị trung gian: sin45&deg; = 0,707107; &nbsp; sin60&deg; = 0,866025; &nbsp; sin75&deg; = 0,965926</div>
  <div class="math-line">F<sub>u</sub> = 600 &times; <span class="frac"><span class="num">sin45&deg;</span><span class="den">sin75&deg;</span></span> = 600 &times; <span class="frac"><span class="num">0,707107</span><span class="den">0,965926</span></span> = 439,230 N &approx; <strong>439 N</strong></div>
  <div class="math-line">F<sub>v</sub> = 600 &times; <span class="frac"><span class="num">sin60&deg;</span><span class="den">sin75&deg;</span></span> = 600 &times; <span class="frac"><span class="num">0,866025</span><span class="den">0,965926</span></span> = 537,945 N &approx; <strong>538 N</strong></div>
</div>`,
            explainHtml: `<p>Ta có thể dự đoán trước: hai góc kẹp <code>60&deg;</code> và <code>45&deg;</code> không nhỏ quá nhưng tổng <code>F<sub>u</sub> + F<sub>v</sub> = 977 N &gt; 600 N</code> — hoàn toàn bình thường vì theo bất đẳng thức tam giác, tổng hai cạnh luôn lớn hơn cạnh thứ ba.</p>`
          },
          {
            title: "Bước 5 — Kết luận &amp; Kiểm chứng chéo bằng hệ phương trình hình chiếu",
            html: `<div class="math-lines">
  <div class="math-line">&sum;F<sub>x</sub> = +F<sub>u</sub>cos30&deg; &minus; F<sub>v</sub>sin45&deg; = 439,230(0,866025) &minus; 537,945(0,707107)</div>
  <div class="math-line">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= +380,384 &minus; 380,384 = <strong>0,000 N</strong> &nbsp;(triệt tiêu chính xác!)</div>
  <div class="math-line">&sum;F<sub>y</sub> = &minus;F<sub>u</sub>sin30&deg; &minus; F<sub>v</sub>cos45&deg; = &minus;439,230(0,5) &minus; 537,945(0,707107)</div>
  <div class="math-line">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= &minus;219,615 &minus; 380,384 = <strong>&minus;600,00 N</strong> &nbsp;(trùng khít <span class="vec">F</span>!)</div>
</div>
<p>Đáp số: <span class="math">F<sub>u</sub> = 439 N</span> (dọc trục u xuống-phải); <span class="math">F<sub>v</sub> = 538 N</span> (dọc trục v xuống-trái).</p>`,
            explainHtml: `<p>Phép kiểm chứng ngược (chiếu lại hai thành phần vừa tìm lên trục <code>x</code> và <code>y</code>) là "lá chắn" hoàn hảo: nếu tổng theo <code>x</code> bằng <code>0</code> và tổng theo <code>y</code> đúng bằng <code>&minus;600 N</code> thì chắc chắn 100% không ghép nhầm <code>sin/cos</code> hay góc đối diện.</p>`
          }
        ],
        answer: "<span class=\"math\">F<sub>u</sub> = 439 N; &nbsp; F<sub>v</sub> = 538 N</span>",
        trap: "Trục u và trục v không vuông góc nhau (góc giữa u và v là 105&deg;), tuyệt đối không dùng sin/cos thông thường mà phải dùng Định lý hàm sin."
      }
    ]
  },
  {
    id: "ch2",
    code: "Chương 2",
    title: "Véctơ Lực, Mômen Lực & Ngẫu Lực",
    subtitle: "Trọn bộ 10 bài tập PDF (2-1 \u2192 2-10) chuẩn đề cương TLU",
    theoryHtml: `
      <div class="lecture-section">
        <h3>1. Bức tranh tổng quan &amp; Bản chất vật lý</h3>
        <p>Khi có 3, 4 hoặc nhiều lực cùng tác dụng, vẽ hình bình hành lặp đi lặp lại rất rối. Giải pháp của kỹ sư là <strong>chiếu mọi lực lên hai trục vuông góc Oxy</strong> (như phân tách mọi bước đi xiên thành &ldquo;đi ngang bao nhiêu, đi dọc bao nhiêu&rdquo;), cộng đại số từng cột rồi ghép lại thành một hợp lực duy nhất <span class="math">F<sub>R</sub></span>. Ngoài tác dụng kéo/đẩy (gây tịnh tiến), lực còn gây <strong>tác dụng quay</strong> quanh một trục — đại lượng đo xu hướng quay đó chính là <strong>Mômen M<sub>O</sub></strong>.</p>
        <div class="lecture-callout">
          <strong>Ngẫu lực là gì?</strong> Hãy tưởng tượng hai tay bạn vặn vô-lăng: hai lực bằng nhau, song song và ngược chiều. Chúng triệt tiêu nhau khi cộng lực (<span class="math">&sum;F = 0</span>) nên không kéo vô-lăng đi chỗ khác, nhưng <em>cộng dồn</em> để tạo quay thuần túy (<span class="math">M<sub>C</sub> = F&middot;d</span>). Vì thế mômen ngẫu là <strong>véctơ tự do</strong>: đặt ở điểm nào trên vật hay lấy mômen quanh tâm nào cũng cho đúng một giá trị!
        </div>
      </div>

      <div class="lecture-section">
        <h3>2. Giải mã Thông số, Ký hiệu &amp; Quy ước dấu</h3>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Ký hiệu</th><th>Tên gọi</th><th>Đơn vị (SI / US)</th><th>Ý nghĩa &amp; Quy ước dấu</th></tr></thead>
            <tbody>
              <tr><td><strong>F<sub>x</sub>, F<sub>y</sub></strong></td><td>Hình chiếu lực</td><td>N, kN / lb, kip</td><td>+x sang phải, +y hướng lên; ngược chiều mũi tên trục mang dấu (&minus;)</td></tr>
              <tr><td><strong>F<sub>Rx</sub>, F<sub>Ry</sub></strong></td><td>Tổng hình chiếu</td><td>N, kN / lb, kip</td><td><span class="math">F<sub>Rx</sub> = &sum;F<sub>x</sub></span>, <span class="math">F<sub>Ry</sub> = &sum;F<sub>y</sub></span></td></tr>
              <tr><td><strong>a&ndash;b&ndash;c</strong></td><td>Tam giác tỷ lệ</td><td>Không đơn vị</td><td>a: ngang, b: đứng, c: huyền (3-4-5, 5-12-13, 1-1-&radic;2)</td></tr>
              <tr><td><strong>&alpha;, &theta;, &phi;<sub>x'</sub></strong></td><td>Các góc phương</td><td>độ (&deg;)</td><td>&alpha; = góc nhọn phụ arctan; &theta; đo CCW từ +x; &phi;<sub>x'</sub> đo từ trục nghiêng x'</td></tr>
              <tr><td><strong>&Delta;x, &Delta;y</strong></td><td>Tọa độ tương đối</td><td>m / ft</td><td><span class="math">&Delta;x = x &minus; x<sub>O</sub></span>, <span class="math">&Delta;y = y &minus; y<sub>O</sub></span> (điểm đặt <em>trừ</em> tâm O)</td></tr>
              <tr><td><strong>M<sub>O</sub>, M<sub>C</sub></strong></td><td>Mômen &amp; Ngẫu lực</td><td>N&middot;m / lb&middot;ft</td><td>Ngược chiều kim đồng hồ (<strong>CCW</strong>) là dương (+); cùng chiều (<strong>CW</strong>) là âm (&minus;)</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="lecture-section">
        <h3>3. Giảng giải 3 Kỹ thuật cốt lõi &amp; Ví dụ nhanh</h3>
        <p><strong>(a) Chiếu lực &amp; Bảng góc phần tư (tránh bẫy arctan):</strong> Gọi <span class="math">&alpha; = arctan(|F<sub>Ry</sub>/F<sub>Rx</sub>|)</span> là góc nhọn luôn nằm trong <span class="math">(0&deg;, 90&deg;)</span>. Máy tính bỏ túi <em>không biết</em> véctơ nằm ở góc phần tư nào nên bạn bắt buộc nhìn dấu <span class="math">(F<sub>Rx</sub>, F<sub>Ry</sub>)</span> để đổi sang góc <span class="math">&theta;</span> đo CCW từ <span class="math">+x</span>:</p>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Góc phần tư</th><th>Dấu (F<sub>Rx</sub>, F<sub>Ry</sub>)</th><th>Góc &theta; (CCW từ +x)</th></tr></thead>
            <tbody>
              <tr><td>I (lên-phải)</td><td>(+, +)</td><td><span class="math">&theta; = &alpha;</span></td></tr>
              <tr><td>II (lên-trái)</td><td>(&minus;, +)</td><td><span class="math">&theta; = 180&deg; &minus; &alpha;</span></td></tr>
              <tr><td>III (xuống-trái)</td><td>(&minus;, &minus;)</td><td><span class="math">&theta; = 180&deg; + &alpha;</span></td></tr>
              <tr><td>IV (xuống-phải)</td><td>(+, &minus;)</td><td><span class="math">&theta; = 360&deg; &minus; &alpha;</span> (hoặc góc CW bằng <span class="math">&alpha;</span>)</td></tr>
            </tbody>
          </table>
        </div>
        <ul>
          <li><strong>(b) Tam giác tỷ lệ:</strong> Thay vì bấm <span class="math">arctan(3/4)</span> rồi lấy <span class="math">sin, cos</span> (vừa chậm vừa sai số làm tròn), hãy nhân thẳng phân số: <span class="math">|F<sub>x</sub>| = F&middot;(a/c)</span> và <span class="math">|F<sub>y</sub>| = F&middot;(b/c)</span>.</li>
          <li><strong>(c) Định lý Varignon (tính mômen bằng tọa độ):</strong> Với lực xiên, tìm tay đòn vuông góc <span class="math">d</span> rất khó. Hãy tách lực thành <span class="math">(F<sub>x</sub>, F<sub>y</sub>)</span> rồi áp công thức tự động cho đúng dấu: <span class="math">M<sub>O</sub> = &Delta;x&middot;F<sub>y</sub> &minus; &Delta;y&middot;F<sub>x</sub></span>. Tại sao có dấu trừ trước <span class="math">&Delta;y&middot;F<sub>x</sub></span>? Vì nếu điểm đặt ở <em>trên</em> tâm O (<span class="math">&Delta;y &gt; 0</span>) mà lực kéo sang <em>phải</em> (<span class="math">F<sub>x</sub> &gt; 0</span>), nó sẽ quay vật cùng chiều kim đồng hồ (CW &rarr; dấu âm!).</li>
        </ul>
        <div class="lecture-example">
          <strong>Ví dụ nhanh (Varignon &amp; góc phần tư):</strong> Nếu <span class="math">F<sub>Rx</sub> = &minus;103 lb, F<sub>Ry</sub> = &minus;42,6 lb</span> (cả hai âm &rArr; góc phần tư III), máy tính cho <span class="math">&alpha; = arctan(42,6/103) = 22,5&deg;</span>. Góc đúng phải là <span class="math">&theta; = 180&deg; + 22,5&deg; = 202&deg;</span> (xem <em>Bài 2-3</em>).
        </div>
      </div>

      <div class="lecture-section">
        <h3>4. Quy trình nhận dạng &amp; Bẫy mất điểm Chương 2</h3>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Đề bài hỏi</th><th>Công thức ưu tiên</th><th>Luyện ngay</th></tr></thead>
            <tbody>
              <tr><td>Tìm góc để F<sub>R</sub> dọc +x</td><td>Đặt &sum;F<sub>y</sub> = 0 giải góc &rarr; thế vào &sum;F<sub>x</sub></td><td>Bài 2-1</td></tr>
              <tr><td>Tổng hợp 3 lực, đo góc CCW/CW/x'</td><td>Lập bảng chiếu Oxy &rarr; kiểm góc phần tư &rarr; đổi gốc đo</td><td>Bài 2-2 &rarr; 2-5</td></tr>
              <tr><td>Mômen lực xiên / tìm ẩn lực</td><td>Tách (F<sub>x</sub>, F<sub>y</sub>) &rarr; Varignon M<sub>O</sub> = &Delta;x&middot;F<sub>y</sub> &minus; &Delta;y&middot;F<sub>x</sub></td><td>Bài 2-6, 2-7</td></tr>
              <tr><td>Tổng hợp &amp; bất biến ngẫu lực</td><td>Cộng đại số M<sub>C</sub> = F&middot;d; kiểm tra quanh 2 tâm O, A</td><td>Bài 2-8 &rarr; 2-10</td></tr>
            </tbody>
          </table>
        </div>
        <p><strong>Bẫy hay gặp:</strong> (1) Nhầm góc đo từ trục đứng <span class="math">y</span> thành <span class="math">cos</span> cho <span class="math">F<sub>x</sub></span> (luôn nhớ: <em>kề cos, đối sin</em>); (2) Quên cộng/trừ <span class="math">180&deg;</span> khi <span class="math">F<sub>Rx</sub> &lt; 0</span>; (3) Dùng khoảng cách <em>song song</em> với lực làm tay đòn (tay đòn phải <strong>vuông góc</strong> với giá lực).</p>
      </div>
    `,
    problems: [
      {
        id: "2-1",
        title: "Tìm góc \u03B8 để hợp lực hướng dọc +x",
        topic: "Tổng hợp lực",
        unitSystem: "US",
        statement: "Xác định góc <span class=\"math\">&theta;</span> giữa thanh B với trục x nếu véctơ hợp lực của <span class=\"math\"><span class=\"vec\">F</span><sub>A</sub></span> (<span class=\"math\">400 lb</span>) và <span class=\"math\"><span class=\"vec\">F</span><sub>B</sub></span> (<span class=\"math\">500 lb</span>) có chiều theo chiều dương trục x. Khi đó xác định độ lớn của hợp lực.",
        steps: [
          {
            title: "Bước 1 — Đọc đề, xác định góc phần tư &amp; điều kiện hợp lực",
            html: `<div class="math-lines">
  <div class="math-line"><span class="vec">F</span><sub>A</sub> = 400 lb &nbsp;(góc phần tư I, hợp với trục đứng <strong>+y</strong> góc 30&deg;)</div>
  <div class="math-line"><span class="vec">F</span><sub>B</sub> = 500 lb &nbsp;(góc phần tư IV, hợp với trục ngang <strong>+x</strong> góc &theta;)</div>
  <div class="math-line">Điều kiện đề bài: <span class="vec">F</span><sub>R</sub> hướng dọc +x &rArr; F<sub>Ry</sub> = 0 và F<sub>Rx</sub> = F<sub>R</sub> &gt; 0</div>
</div>`,
            explainHtml: `<p>Câu then chốt của đề là <em>"hợp lực hướng dọc chiều dương trục x"</em>. Nói cách khác, hai thành phần thẳng đứng <code>F<sub>Ay</sub></code> (hướng lên) và <code>F<sub>By</sub></code> (hướng xuống) bắt buộc phải <strong>triệt tiêu nhau hoàn toàn</strong> (tổng bằng 0).</p>`
          },
          {
            title: "Bước 2 — Chốt hệ trục Oxy &amp; lập bảng phân tích thành phần lực",
            html: `<p>Quy ước dấu phẳng chuẩn: <strong>+x sang phải</strong>, <strong>+y hướng lên</strong>.</p>
<div class="force-table-wrap">
  <table class="force-table">
    <thead>
      <tr>
        <th>Lực</th>
        <th class="num-col">Độ lớn (lb)</th>
        <th>Góc tham chiếu</th>
        <th>Thành phần F<sub>x</sub> (+/&minus;)</th>
        <th>Thành phần F<sub>y</sub> (+/&minus;)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>F<sub>A</sub></strong></td>
        <td class="num-col">400</td>
        <td>30&deg; đo từ <strong>+y</strong> (góc I)</td>
        <td>+400sin30&deg; = +200,00</td>
        <td>+400cos30&deg; = +346,41</td>
      </tr>
      <tr>
        <td><strong>F<sub>B</sub></strong></td>
        <td class="num-col">500</td>
        <td>&theta; đo từ <strong>+x</strong> (góc IV)</td>
        <td>+500cos&theta;</td>
        <td>&minus;500sin&theta;</td>
      </tr>
    </tbody>
  </table>
</div>`,
            explainHtml: `<p>Chú ý cột <strong>Góc tham chiếu</strong>: với <code>F<sub>A</sub></code>, góc <code>30&deg;</code> kề với trục <strong>+y</strong> nên thành phần <code>y</code> dùng <strong>cos30&deg;</strong> và thành phần <code>x</code> dùng <strong>sin30&deg;</strong> (ngược với thói quen hay dùng <code>cos</code> cho <code>x</code>!). Với <code>F<sub>B</sub></code>, góc <code>&theta;</code> kề trục <strong>+x</strong> nên <code>x</code> dùng <code>cos&theta;</code>, <code>y</code> dùng <code>sin&theta;</code>.</p>`
          },
          {
            title: "Bước 3 — Lập biểu thức tổng hợp F<sub>Rx</sub> và F<sub>Ry</sub> từng dòng",
            html: `<div class="math-lines">
  <div class="math-line">F<sub>Rx</sub> = &sum;F<sub>x</sub> = F<sub>Ax</sub> + F<sub>Bx</sub> = +200,00 + 500cos&theta;</div>
  <div class="math-line">F<sub>Ry</sub> = &sum;F<sub>y</sub> = F<sub>Ay</sub> + F<sub>By</sub> = +346,41 &minus; 500sin&theta;</div>
</div>`,
            explainHtml: `<p>Viết riêng hai phương trình <code>&sum;F<sub>x</sub></code> và <code>&sum;F<sub>y</sub></code> giúp thấy ngay phương trình theo <code>y</code> chỉ chứa duy nhất 1 ẩn <code>&theta;</code>, nên ta luôn giải <code>F<sub>Ry</sub> = 0</code> trước rồi mới thay <code>&theta;</code> vào <code>F<sub>Rx</sub></code>.</p>`
          },
          {
            title: "Bước 4 — Giải góc &theta; và tính độ lớn F<sub>R</sub> (kèm hình tách góc)",
            html: `<div class="math-lines">
  <div class="math-line">Từ F<sub>Ry</sub> = 0: &nbsp; 346,41 &minus; 500sin&theta; = 0</div>
  <div class="math-line">&rArr; sin&theta; = <span class="frac"><span class="num">346,41</span><span class="den">500</span></span> = 0,69282 &rArr; &theta; = arcsin(0,69282) = 43,854&deg; &approx; <strong>43,9&deg;</strong></div>
  <div class="math-line">Thay vào F<sub>Rx</sub>: &nbsp; F<sub>R</sub> = F<sub>Rx</sub> = 200,00 + 500cos(43,854&deg;)</div>
  <div class="math-line">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= 200,00 + 360,555 = 560,555 lb &approx; <strong>561 lb</strong></div>
</div>`,
            svgId: "step-2-1",
            svgCaption: "Hình tách thành phần đứng/ngang và góc θ = 43,9° để ∑Fy = 0",
            explainHtml: `<p>Nhìn hình phụ: mũi tên xanh ngọc <code>F<sub>Ay</sub> = +346,4 lb</code> (lên) và mũi tên cam <code>F<sub>By</sub> = &minus;346,4 lb</code> (xuống) có độ dài <strong>bằng nhau và ngược chiều</strong> nên cộng lại triệt tiêu đúng bằng 0. Do đó chỉ còn hai thành phần ngang cộng cùng chiều sang phải tạo thành <code>F<sub>R</sub> = 561 lb</code>.</p>`
          },
          {
            title: "Bước 5 — Kết luận &amp; Kiểm chứng chéo",
            html: `<div class="math-lines">
  <div class="math-line">Thử lại F<sub>Ry</sub>: &nbsp; 400cos30&deg; &minus; 500sin(43,854&deg;) = 346,410 &minus; 346,410 = <strong>0,000 lb</strong> &nbsp;(đạt!)</div>
  <div class="math-line">Kiểm tra Pitago cho F<sub>B</sub>: &nbsp; <span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">360,555<sup>2</sup> + 346,410<sup>2</sup></span></span> = 500,00 lb &nbsp;(khớp!)</div>
</div>
<p>Đáp số (3 chữ số có nghĩa): <span class="math">&theta; = 43,9&deg;</span>; <span class="math">F<sub>R</sub> = 561 lb</span> (hướng dọc +x).</p>`,
            explainHtml: `<p>Phép thử Pitago <code>F<sub>Bx</sub><sup>2</sup> + F<sub>By</sub><sup>2</sup> = 500<sup>2</sup></code> xác nhận không hề có sai sót khi giữ 5 chữ số trung gian của góc <code>&theta; = 43,854&deg;</code>.</p>`
          }
        ],
        answer: "<span class=\"math\">&theta; = 43,9&deg;; &nbsp; F<sub>R</sub> = 561 lb</span> (dọc +x)",
        trap: "Đo góc 30&deg; của F<sub>A</sub> từ trục +y nên chiếu lên x phải dùng sin30&deg; và lên y dùng cos30&deg;."
      },
      {
        id: "2-2",
        title: "Hợp lực 3 lực phẳng (Tam giác 3-4-5 & góc từ trục y)",
        topic: "Tổng hợp lực",
        unitSystem: "SI",
        statement: "Xác định độ lớn lực tổng hợp của 3 lực (<span class=\"math\">F<sub>1</sub> = 850 N</span> tỷ lệ 3-4-5, <span class=\"math\">F<sub>2</sub> = 625 N</span> hợp &minus;y góc 30&deg;, <span class=\"math\">F<sub>3</sub> = 750 N</span> hợp +y góc 45&deg;) và phương tính theo chiều CCW từ +x.",
        steps: [
          {
            title: "Bước 1 — Đọc đề, xác định góc phần tư &amp; yêu cầu chiều đo góc",
            html: `<div class="math-lines">
  <div class="math-line"><span class="vec">F</span><sub>1</sub> = 850 N &nbsp;(góc phần tư IV: xuống-phải, tam giác ngang 4 &ndash; đứng 3 &ndash; huyền 5)</div>
  <div class="math-line"><span class="vec">F</span><sub>2</sub> = 625 N &nbsp;(góc phần tư III: xuống-trái, hợp trục &minus;y góc 30&deg;)</div>
  <div class="math-line"><span class="vec">F</span><sub>3</sub> = 750 N &nbsp;(góc phần tư II: lên-trái, hợp trục +y góc 45&deg;)</div>
</div>
<p>Yêu cầu: tìm độ lớn <span class="math">F<sub>R</sub></span> và góc <span class="math">&theta;</span> đo theo chiều <strong>ngược chiều kim đồng hồ (CCW) từ +x</strong>.</p>`,
            explainHtml: `<p>Trước khi viết bất kỳ phép nhân nào, hãy đọc kỹ 2 thứ trên mỗi lực: (1) mũi tên nằm ở <strong>góc phần tư nào</strong> để gán dấu <code>(+/−)</code> chắc chắn đúng; (2) góc đề cho đo từ trục <strong>x</strong> hay trục <strong>y</strong> (với tam giác tỷ lệ thì đọc cạnh ngang hay cạnh đứng).</p>`
          },
          {
            title: "Bước 2 — Chốt hệ trục Oxy &amp; lập bảng chiếu 3 lực",
            html: `<p>Quy ước: <strong>+x sang phải</strong>, <strong>+y hướng lên</strong>.</p>
<div class="force-table-wrap">
  <table class="force-table">
    <thead>
      <tr>
        <th>Lực</th>
        <th class="num-col">Độ lớn (N)</th>
        <th>Góc / Tỷ lệ</th>
        <th>Thành phần F<sub>x</sub> (N)</th>
        <th>Thành phần F<sub>y</sub> (N)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>F<sub>1</sub></strong></td>
        <td class="num-col">850</td>
        <td>Tam giác 4&ndash;3&ndash;5 (góc IV)</td>
        <td>+850 &times; (4/5) = +680,00</td>
        <td>&minus;850 &times; (3/5) = &minus;510,00</td>
      </tr>
      <tr>
        <td><strong>F<sub>2</sub></strong></td>
        <td class="num-col">625</td>
        <td>30&deg; từ &minus;y (góc III)</td>
        <td>&minus;625sin30&deg; = &minus;312,50</td>
        <td>&minus;625cos30&deg; = &minus;541,27</td>
      </tr>
      <tr>
        <td><strong>F<sub>3</sub></strong></td>
        <td class="num-col">750</td>
        <td>45&deg; từ +y (góc II)</td>
        <td>&minus;750sin45&deg; = &minus;530,33</td>
        <td>+750cos45&deg; = +530,33</td>
      </tr>
    </tbody>
  </table>
</div>`,
            explainHtml: `<p>Với <code>F<sub>1</sub></code> có tam giác <code>4&ndash;3&ndash;5</code>, tuyệt đối <strong>không bấm arctan(3/4)</strong> gây sai số làm tròn; nhân thẳng tỷ số <code>4/5</code> cho ngang và <code>3/5</code> cho đứng. Với <code>F<sub>2</sub></code>, góc <code>30&deg;</code> đo từ trục đứng <code>&minus;y</code> nên chiếu lên <code>x</code> dùng <code>sin30&deg;</code>, lên <code>y</code> dùng <code>cos30&deg;</code>.</p>`
          },
          {
            title: "Bước 3 — Tổng hợp thành phần F<sub>Rx</sub> và F<sub>Ry</sub>",
            html: `<div class="math-lines">
  <div class="math-line">F<sub>Rx</sub> = &sum;F<sub>x</sub> = +680,00 &minus; 312,50 &minus; 530,330 = <strong>&minus;162,830 N</strong> &nbsp;(hướng sang trái)</div>
  <div class="math-line">F<sub>Ry</sub> = &sum;F<sub>y</sub> = &minus;510,00 &minus; 541,266 + 530,330 = <strong>&minus;520,936 N</strong> &nbsp;(hướng xuống dưới)</div>
</div>`,
            explainHtml: `<p>Cả <code>F<sub>Rx</sub></code> và <code>F<sub>Ry</sub></code> đều mang <strong>dấu âm (&minus;)</strong>, điều đó chốt cứng rằng véctơ hợp lực <code>F<sub>R</sub></code> chắc chắn nằm ở <strong>góc phần tư III</strong> (xuống và sang trái). Nhờ ghi dấu trước nên ta không bao giờ bị máy tính đánh lừa.</p>`
          },
          {
            title: "Bước 4 — Tính độ lớn F<sub>R</sub> &amp; xác định góc CCW (kèm hình vẽ lại góc)",
            html: `<div class="math-lines">
  <div class="math-line">F<sub>R</sub> = <span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">(&minus;162,830)<sup>2</sup> + (&minus;520,936)<sup>2</sup></span></span> = <span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">26 513,6 + 271 374,1</span></span> = 545,791 N &approx; <strong>546 N</strong></div>
  <div class="math-line">Góc nhọn phụ từ trục &minus;x: &nbsp; &alpha; = arctan(<span class="frac"><span class="num">520,936</span><span class="den">162,830</span></span>) = arctan(3,19926) = 72,642&deg;</div>
  <div class="math-line">Vì F<sub>R</sub> ở góc phần tư III &rArr; &theta; = 180&deg; + &alpha; = 180&deg; + 72,642&deg; = 252,642&deg; &approx; <strong>253&deg;</strong></div>
</div>`,
            svgId: "step-2-2",
            svgCaption: "Hình tách góc phần tư III: góc nhọn α = 72,6° và góc CCW θ = 180° + α = 253°",
            explainHtml: `<p>Khi bấm <code>arctan(&minus;520,94 / &minus;162,83)</code>, hai dấu trừ triệt tiêu nhau nên máy tính trả về <code>72,64&deg;</code> (nằm ở góc phần tư I, ngược hẳn hướng thực!). Nhìn hình phụ thấy ngay <code>&alpha; = 72,6&deg;</code> là góc nhọn tính từ <strong>trục &minus;x</strong>, nên muốn đo CCW từ <strong>+x</strong> ta bắt buộc phải đi qua nửa vòng <strong>180&deg;</strong> rồi cộng thêm <code>&alpha;</code>: <code>&theta; = 180&deg; + 72,64&deg; = 253&deg;</code>.</p>`
          },
          {
            title: "Bước 5 — Kết luận &amp; Kiểm chứng chéo ngược",
            html: `<div class="math-lines">
  <div class="math-line">F<sub>R</sub>&middot;cos(252,642&deg;) = 545,791 &times; (&minus;0,29834) = <strong>&minus;162,830 N</strong> &nbsp;(= F<sub>Rx</sub>, khớp!)</div>
  <div class="math-line">F<sub>R</sub>&middot;sin(252,642&deg;) = 545,791 &times; (&minus;0,95446) = <strong>&minus;520,936 N</strong> &nbsp;(= F<sub>Ry</sub>, khớp!)</div>
</div>
<p>Đáp số (3 chữ số có nghĩa): <span class="math">F<sub>R</sub> = 546 N</span>; <span class="math">&theta; = 253&deg;</span> (CCW từ +x).</p>`,
            explainHtml: `<p>Chiếu ngược kết quả <code>(F<sub>R</sub>, &theta;)</code> lại ra đúng <code>(&minus;162,83; &minus;520,94) N</code> trùng khít 6 chữ số có nghĩa — bằng chứng tuyệt đối không sai dấu góc phần tư.</p>`
          }
        ],
        answer: "<span class=\"math\">F<sub>R</sub> = 546 N; &nbsp; &theta; = 253&deg;</span> (CCW từ +x)",
        trap: "Bấm arctan(520,94/162,83) ra 72,6&deg; nếu quên cộng 180&deg; sẽ bị ngược chiều."
      },
      {
        id: "2-3",
        title: "Hợp lực 3 lực phẳng (Tam giác 1-1-\u221A2)",
        topic: "Tổng hợp lực",
        unitSystem: "US",
        statement: "Xác định độ lớn hợp lực và phương CCW từ +x của 3 lực: <span class=\"math\">F<sub>1</sub> = 60 lb</span> (tam giác 1-1-<span class=\"math\">&radic;2</span> ở góc phần tư II), <span class=\"math\">F<sub>2</sub> = 70 lb</span> (góc phần tư III, hợp &minus;y góc 60&deg;), <span class=\"math\">F<sub>3</sub> = 50 lb</span> (hướng xuống dọc &minus;y).",
        steps: [
          {
            title: "Bước 1 — Đọc đề &amp; phân loại góc phần tư từng lực",
            html: `<div class="math-lines">
  <div class="math-line"><span class="vec">F</span><sub>1</sub> = 60 lb &nbsp;(góc phần tư II: lên-trái, tam giác 1&ndash;1&ndash;&radic;2 tức 45&deg;)</div>
  <div class="math-line"><span class="vec">F</span><sub>2</sub> = 70 lb &nbsp;(góc phần tư III: xuống-trái, hợp trục &minus;y góc 60&deg;)</div>
  <div class="math-line"><span class="vec">F</span><sub>3</sub> = 50 lb &nbsp;(hướng thẳng đứng xuống dọc trục &minus;y)</div>
</div>
<p>Đơn vị toàn bài là <strong>lb</strong> (hệ Anh). Yêu cầu góc <span class="math">&theta;</span> đo theo chiều <strong>CCW từ +x</strong>.</p>`,
            explainHtml: `<p>Cẩn thận nhất ở <code>F<sub>2</sub></code>: góc <code>60&deg;</code> đo từ trục đứng <strong>&minus;y</strong> (nên lực nghiêng nhiều sang trái hơn là xuống dưới). Dễ nhất là <code>F<sub>3</sub></code> vì nằm hẳn trên trục <code>&minus;y</code> nên thành phần ngang bằng đúng 0.</p>`
          },
          {
            title: "Bước 2 — Chốt hệ trục Oxy &amp; lập bảng chiếu 3 lực",
            html: `<p>Quy ước: <strong>+x sang phải</strong>, <strong>+y hướng lên</strong>.</p>
<div class="force-table-wrap">
  <table class="force-table">
    <thead>
      <tr>
        <th>Lực</th>
        <th class="num-col">Độ lớn (lb)</th>
        <th>Góc / Tỷ lệ</th>
        <th>Thành phần F<sub>x</sub> (lb)</th>
        <th>Thành phần F<sub>y</sub> (lb)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>F<sub>1</sub></strong></td>
        <td class="num-col">60</td>
        <td>Tam giác 1&ndash;1&ndash;&radic;2 (góc II)</td>
        <td>&minus;60/&radic;2 = &minus;42,426</td>
        <td>+60/&radic;2 = +42,426</td>
      </tr>
      <tr>
        <td><strong>F<sub>2</sub></strong></td>
        <td class="num-col">70</td>
        <td>60&deg; từ &minus;y (góc III)</td>
        <td>&minus;70sin60&deg; = &minus;60,622</td>
        <td>&minus;70cos60&deg; = &minus;35,000</td>
      </tr>
      <tr>
        <td><strong>F<sub>3</sub></strong></td>
        <td class="num-col">50</td>
        <td>Dọc trục &minus;y</td>
        <td>0,000</td>
        <td>&minus;50,000</td>
      </tr>
    </tbody>
  </table>
</div>`,
            explainHtml: `<p>Nhớ <code>cos60&deg; = 0,5</code> (đẹp đúng <code>&minus;35 lb</code>) và <code>sin60&deg; = &radic;3/2 &approx; 0,86603</code>. Với tam giác cân vuông <code>1&ndash;1&ndash;&radic;2</code>, hai hình chiếu ngang/đứng có độ lớn bằng nhau <code>60/&radic;2 = 42,426 lb</code>, chỉ khác dấu (<code>x</code> âm, <code>y</code> dương).</p>`
          },
          {
            title: "Bước 3 — Tổng hợp thành phần F<sub>Rx</sub> và F<sub>Ry</sub>",
            html: `<div class="math-lines">
  <div class="math-line">F<sub>Rx</sub> = &sum;F<sub>x</sub> = &minus;42,4264 &minus; 60,6218 + 0 = <strong>&minus;103,048 lb</strong> &nbsp;(sang trái)</div>
  <div class="math-line">F<sub>Ry</sub> = &sum;F<sub>y</sub> = +42,4264 &minus; 35,0000 &minus; 50,0000 = <strong>&minus;42,574 lb</strong> &nbsp;(xuống dưới)</div>
</div>`,
            explainHtml: `<p>Chú ý dấu của <code>F<sub>Ry</sub></code>: phần dương của <code>F<sub>1y</sub> (+42,43)</code> nhỏ hơn phần âm của <code>F<sub>2y</sub> + F<sub>3y</sub> (&minus;85,00)</code> nên tổng vẫn âm (<code>&minus;42,57 lb</code>). Vì cả <code>F<sub>Rx</sub> &lt; 0</code> và <code>F<sub>Ry</sub> &lt; 0</code> nên hợp lực ở <strong>góc phần tư III</strong>.</p>`
          },
          {
            title: "Bước 4 — Tính độ lớn F<sub>R</sub> &amp; xác định góc CCW (kèm hình vẽ lại góc)",
            html: `<div class="math-lines">
  <div class="math-line">F<sub>R</sub> = <span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">(&minus;103,048)<sup>2</sup> + (&minus;42,574)<sup>2</sup></span></span> = <span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">10 618,9 + 1812,5</span></span> = 111,496 lb &approx; <strong>111 lb</strong></div>
  <div class="math-line">Góc nhọn phụ từ &minus;x: &nbsp; &alpha; = arctan(<span class="frac"><span class="num">42,574</span><span class="den">103,048</span></span>) = arctan(0,41314) = 22,448&deg;</div>
  <div class="math-line">Vì F<sub>R</sub> ở góc phần tư III &rArr; &theta; = 180&deg; + 22,448&deg; = 202,448&deg; &approx; <strong>202&deg;</strong></div>
</div>`,
            svgId: "step-2-3",
            svgCaption: "Hình tách góc phần tư III: góc nhọn α = 22,5° và góc CCW θ = 180° + α = 202°",
            explainHtml: `<p>Vì <code>|F<sub>Rx</sub>| = 103,0 lb</code> lớn hơn gấp đôi <code>|F<sub>Ry</sub>| = 42,6 lb</code>, véctơ <code>F<sub>R</sub></code> nằm <strong>gần trục &minus;x</strong> nên góc nhọn phụ nhỏ (<code>&alpha; = 22,45&deg;</code>). Đi từ <code>+x</code> ngược chiều kim đồng hồ qua nửa vòng <code>180&deg;</code> rồi đi thêm <code>22,45&deg;</code> sẽ tới đúng <code>&theta; = 202&deg;</code>. Cũng lưu ý làm tròn: <code>111,496 &lt; 111,5</code> nên làm tròn 3 chữ số có nghĩa là <strong>111 lb</strong> (không phải 112 lb).</p>`
          },
          {
            title: "Bước 5 — Kết luận &amp; Kiểm chứng chéo ngược",
            html: `<div class="math-lines">
  <div class="math-line">F<sub>R</sub>&middot;cos(202,448&deg;) = 111,496 &times; (&minus;0,92423) = <strong>&minus;103,048 lb</strong> &nbsp;(= F<sub>Rx</sub>, khớp!)</div>
  <div class="math-line">F<sub>R</sub>&middot;sin(202,448&deg;) = 111,496 &times; (&minus;0,38183) = <strong>&minus;42,574 lb</strong> &nbsp;(= F<sub>Ry</sub>, khớp!)</div>
</div>
<p>Đáp số (3 chữ số có nghĩa): <span class="math">F<sub>R</sub> = 111 lb</span>; <span class="math">&theta; = 202&deg;</span> (CCW từ +x).</p>`,
            explainHtml: `<p>Nếu bạn từng làm tròn <code>111,496</code> thành <code>111,5</code> trước rồi mới làm tròn tiếp thành <code>112</code> sẽ bị sai quy tắc "làm tròn 1 lần từ giá trị chính xác" (double rounding). Hãy giữ đủ chữ số trong máy tính rồi mới làm tròn ở bước cuối.</p>`
          }
        ],
        answer: "<span class=\"math\">F<sub>R</sub> = 111 lb; &nbsp; &theta; = 202&deg;</span> (CCW từ +x)",
        trap: "Nhầm góc 60&deg; của F<sub>2</sub> đo từ &minus;x thay vì đo từ &minus;y, và lỗi làm tròn kép 111,496 &rarr; 111,5 &rarr; 112 lb."
      },
      {
        id: "2-4",
        title: "Hợp lực 3 lực &amp; đo góc từ trục tự do x'",
        topic: "Trục nghiêng x'",
        unitSystem: "SI",
        statement: "Nếu <span class=\"math\">F<sub>1</sub> = 300 N</span> và <span class=\"math\">&theta; = 10&deg;</span>, xác định độ lớn và phương chiều (CCW từ trục <span class=\"math\">x'</span>) của véctơ lực tổng hợp của ba lực tác dụng lên dầm (<span class=\"math\">F<sub>2</sub> = 200 N</span> dọc +y, <span class=\"math\">F<sub>3</sub> = 180 N</span> tỷ lệ 5-12-13).",
        steps: [
          {
            title: "Bước 1 — Tìm góc nghiêng của trục tự do x' &amp; góc của F<sub>1</sub>",
            html: `<div class="math-lines">
  <div class="math-line">Trục x' hợp trục đứng +y góc 60&deg; &rArr; trục x' hợp trục ngang +x góc: 90&deg; &minus; 60&deg; = <strong>30&deg;</strong></div>
  <div class="math-line">Lực <span class="vec">F</span><sub>1</sub> = 300 N nằm dưới x' góc &theta; = 10&deg; &rArr; hợp +x góc: 30&deg; &minus; 10&deg; = <strong>20&deg;</strong></div>
  <div class="math-line">Lực <span class="vec">F</span><sub>2</sub> = 200 N hướng dọc +y; &nbsp; <span class="vec">F</span><sub>3</sub> = 180 N (góc II, tam giác đứng 5 &ndash; ngang 12 &ndash; huyền 13)</div>
</div>`,
            explainHtml: `<p>Mẹo cho bài có trục nghiêng <code>x'</code>: cứ <strong>chiếu mọi lực trên hệ trục chuẩn Oxy trước</strong> (cho nhanh và đỡ nhầm dấu), rồi ở bước cuối mới <strong>xoay mốc đo góc</strong> từ <code>+x</code> sang <code>x'</code> bằng phép trừ đơn giản <code>&phi;<sub>x'</sub> = &phi;<sub>x</sub> &minus; 30&deg;</code>.</p>`
          },
          {
            title: "Bước 2 — Lập bảng chiếu 3 lực lên hệ trục chuẩn Oxy",
            html: `<div class="force-table-wrap">
  <table class="force-table">
    <thead>
      <tr>
        <th>Lực</th>
        <th class="num-col">Độ lớn (N)</th>
        <th>Góc / Tỷ lệ so với Oxy</th>
        <th>Thành phần F<sub>x</sub> (N)</th>
        <th>Thành phần F<sub>y</sub> (N)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>F<sub>1</sub></strong></td>
        <td class="num-col">300</td>
        <td>20&deg; từ +x (góc I)</td>
        <td>+300cos20&deg; = +281,908</td>
        <td>+300sin20&deg; = +102,606</td>
      </tr>
      <tr>
        <td><strong>F<sub>2</sub></strong></td>
        <td class="num-col">200</td>
        <td>Dọc trục +y</td>
        <td>0,000</td>
        <td>+200,000</td>
      </tr>
      <tr>
        <td><strong>F<sub>3</sub></strong></td>
        <td class="num-col">180</td>
        <td>Tam giác 12&ndash;5&ndash;13 (góc II)</td>
        <td>&minus;180 &times; (12/13) = &minus;166,154</td>
        <td>+180 &times; (5/13) = +69,231</td>
      </tr>
    </tbody>
  </table>
</div>`,
            explainHtml: `<p>Nhớ kiểm tra <code>F<sub>3</sub></code>: tam giác tỷ lệ nằm ngang dài hơn (<code>12</code>) và đứng ngắn hơn (<code>5</code>), nên <code>|F<sub>3x</sub>| = 166,15 N</code> phải lớn hơn hẳn <code>|F<sub>3y</sub>| = 69,23 N</code>. Cả 3 lực đều hướng lên (phía trên trục <code>x</code>) nên cả 3 thành phần <code>y</code> đều dương (+).</p>`
          },
          {
            title: "Bước 3 — Tổng hợp thành phần F<sub>Rx</sub> và F<sub>Ry</sub>",
            html: `<div class="math-lines">
  <div class="math-line">F<sub>Rx</sub> = &sum;F<sub>x</sub> = +281,908 + 0 &minus; 166,154 = <strong>+115,754 N</strong> &nbsp;(sang phải)</div>
  <div class="math-line">F<sub>Ry</sub> = &sum;F<sub>y</sub> = +102,606 + 200,000 + 69,231 = <strong>+371,837 N</strong> &nbsp;(lên trên)</div>
</div>`,
            explainHtml: `<p>Cả <code>F<sub>Rx</sub></code> và <code>F<sub>Ry</sub></code> đều dương (+) nên <code>F<sub>R</sub></code> nằm trọn trong <strong>góc phần tư I</strong>. Khi đó góc bấm <code>arctan</code> chính là góc đo từ <code>+x</code> mà không cần cộng/trừ 180&deg;.</p>`
          },
          {
            title: "Bước 4 — Tính F<sub>R</sub> và chuyển gốc đo sang trục x' (kèm hình vẽ lại góc)",
            html: `<div class="math-lines">
  <div class="math-line">F<sub>R</sub> = <span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">115,754<sup>2</sup> + 371,837<sup>2</sup></span></span> = <span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">13 399,0 + 138 262,6</span></span> = 389,438 N &approx; <strong>389 N</strong></div>
  <div class="math-line">Góc so với +x (góc phần tư I): &nbsp; &phi;<sub>x</sub> = arctan(<span class="frac"><span class="num">371,837</span><span class="den">115,754</span></span>) = 72,708&deg;</div>
  <div class="math-line">Chuyển gốc đo sang trục x' (đã quay +30&deg;): &nbsp; &phi;<sub>x'</sub> = 72,708&deg; &minus; 30&deg; = 42,708&deg; &approx; <strong>42,7&deg;</strong></div>
</div>`,
            svgId: "step-2-4",
            svgCaption: "Hình tách chuyển gốc đo từ trục +x sang trục nghiêng x' (30°): φx' = 72,7° − 30° = 42,7°",
            explainHtml: `<p>Nhìn 3 cung góc phân tầng trên hình phụ: tổng góc từ <code>+x</code> lên tới <code>F<sub>R</sub></code> là <strong>&phi;<sub>x</sub> = 72,7&deg;</strong> (cung cam nét đứt). Đoạn dưới từ <code>+x</code> lên tới trục <code>x'</code> đã chiếm <strong>30&deg;</strong> (cung xanh ngọc). Vì vậy phần còn lại đo CCW từ trục <code>x'</code> lên <code>F<sub>R</sub></code> chính là hiệu: <code>&phi;<sub>x'</sub> = 72,7&deg; &minus; 30&deg; = 42,7&deg;</code> (cung đỏ).</p>`
          },
          {
            title: "Bước 5 — Kết luận &amp; Kiểm chứng chéo",
            html: `<div class="math-lines">
  <div class="math-line">Góc thực từ +x: 30&deg; + 42,708&deg; = 72,708&deg;</div>
  <div class="math-line">F<sub>R</sub>&middot;cos(72,708&deg;) = 389,438 &times; 0,29723 = <strong>+115,754 N</strong> &nbsp;(= F<sub>Rx</sub>, khớp!)</div>
  <div class="math-line">F<sub>R</sub>&middot;sin(72,708&deg;) = 389,438 &times; 0,95481 = <strong>+371,837 N</strong> &nbsp;(= F<sub>Ry</sub>, khớp!)</div>
</div>
<p>Đáp số (3 chữ số có nghĩa): <span class="math">F<sub>R</sub> = 389 N</span>; <span class="math">&phi;<sub>x'</sub> = 42,7&deg;</span> (CCW từ trục x').</p>`,
            explainHtml: `<p>Đừng quên ghi rõ dòng chữ <strong>"(CCW từ trục x')"</strong> cạnh đáp số <code>42,7&deg;</code> khi đi thi để người chấm thấy rõ bạn hiểu đúng gốc đo góc của đề bài.</p>`
          }
        ],
        answer: "<span class=\"math\">F<sub>R</sub> = 389 N; &nbsp; &phi;<sub>x'</sub> = 42,7&deg;</span> (CCW từ trục x')",
        trap: "Rất dễ quên trừ 30&deg; (góc nghiêng của trục x') nên nộp nhầm đáp số 72,7&deg;."
      },
      {
        id: "2-5",
        title: "Hợp lực 3 lực (đo góc CW từ +x)",
        topic: "Tổng hợp lực",
        unitSystem: "SI",
        statement: "Cho <span class=\"math\">&theta; = 60&deg;</span> và <span class=\"math\">F = 20 kN</span> (góc phần tư III, hợp &minus;x góc <span class=\"math\">&theta;</span>), cùng lực <span class=\"math\">50 kN</span> (tỷ lệ 3-4-5, góc phần tư I) và <span class=\"math\">40 kN</span> (tỷ lệ 1-1-<span class=\"math\">&radic;2</span>, góc phần tư IV). Tìm độ lớn và phương theo chiều <strong>CW</strong> từ +x.",
        steps: [
          {
            title: "Bước 1 — Đọc đề, xác định góc phần tư &amp; chiều đo CW",
            html: `<div class="math-lines">
  <div class="math-line">Lực 50 kN &nbsp;(góc phần tư I: lên-phải, tam giác ngang 4 &ndash; đứng 3 &ndash; huyền 5)</div>
  <div class="math-line">Lực 40 kN &nbsp;(góc phần tư IV: xuống-phải, tam giác 1&ndash;1&ndash;&radic;2)</div>
  <div class="math-line">Lực F = 20 kN &nbsp;(góc phần tư III: xuống-trái, hợp trục &minus;x góc &theta; = 60&deg;)</div>
</div>
<p>Chú ý yêu cầu đặc biệt: đo góc theo chiều <strong>CÙNG chiều kim đồng hồ (CW)</strong> tính từ <strong>+x</strong>.</p>`,
            explainHtml: `<p>Mỗi bài tổng hợp lực ở Chương 2 đều có thể đổi yêu cầu chiều đo góc (CCW từ +x, CCW từ x', hay CW từ +x). Đọc kỹ dòng này ngay Bước 1 giúp tránh mất điểm oan cuối bài.</p>`
          },
          {
            title: "Bước 2 — Lập bảng chiếu 3 lực lên hệ trục Oxy",
            html: `<div class="force-table-wrap">
  <table class="force-table">
    <thead>
      <tr>
        <th>Lực</th>
        <th class="num-col">Độ lớn (kN)</th>
        <th>Góc / Tỷ lệ</th>
        <th>Thành phần F<sub>x</sub> (kN)</th>
        <th>Thành phần F<sub>y</sub> (kN)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Lực 50 kN</strong></td>
        <td class="num-col">50</td>
        <td>Tam giác 4&ndash;3&ndash;5 (góc I)</td>
        <td>+50 &times; (4/5) = +40,000</td>
        <td>+50 &times; (3/5) = +30,000</td>
      </tr>
      <tr>
        <td><strong>Lực 40 kN</strong></td>
        <td class="num-col">40</td>
        <td>Tam giác 1&ndash;1&ndash;&radic;2 (góc IV)</td>
        <td>+40/&radic;2 = +28,284</td>
        <td>&minus;40/&radic;2 = &minus;28,284</td>
      </tr>
      <tr>
        <td><strong>F = 20 kN</strong></td>
        <td class="num-col">20</td>
        <td>60&deg; từ &minus;x (góc III)</td>
        <td>&minus;20cos60&deg; = &minus;10,000</td>
        <td>&minus;20sin60&deg; = &minus;17,321</td>
      </tr>
    </tbody>
  </table>
</div>`,
            explainHtml: `<p>Với lực <code>F = 20 kN</code>, góc <code>60&deg;</code> đo từ trục ngang <strong>&minus;x</strong> (khác bài 2-2 và 2-3 đo từ <code>&minus;y</code>), nên chiếu lên <code>x</code> dùng <code>cos60&deg; = 0,5</code> và lên <code>y</code> dùng <code>sin60&deg; = 0,86603</code>.</p>`
          },
          {
            title: "Bước 3 — Tổng hợp thành phần F<sub>Rx</sub> và F<sub>Ry</sub>",
            html: `<div class="math-lines">
  <div class="math-line">F<sub>Rx</sub> = &sum;F<sub>x</sub> = +40,000 + 28,2843 &minus; 10,000 = <strong>+58,284 kN</strong> &nbsp;(sang phải)</div>
  <div class="math-line">F<sub>Ry</sub> = &sum;F<sub>y</sub> = +30,000 &minus; 28,2843 &minus; 17,3205 = <strong>&minus;15,605 kN</strong> &nbsp;(xuống dưới)</div>
</div>`,
            explainHtml: `<p>Dấu <code>(+, &minus;)</code> cho biết hợp lực nằm ngay bên dưới trục <code>+x</code>, trong <strong>góc phần tư IV</strong>. Hơn nữa <code>F<sub>Rx</sub></code> lớn gấp gần 4 lần <code>|F<sub>Ry</sub>|</code> nên góc nghiêng sẽ rất nhỏ (khoảng 15&deg;).</p>`
          },
          {
            title: "Bước 4 — Tính độ lớn F<sub>R</sub> &amp; góc CW từ +x (kèm hình vẽ lại góc)",
            html: `<div class="math-lines">
  <div class="math-line">F<sub>R</sub> = <span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">58,284<sup>2</sup> + (&minus;15,605)<sup>2</sup></span></span> = <span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">3397,06 + 243,51</span></span> = 60,337 kN &approx; <strong>60,3 kN</strong></div>
  <div class="math-line">Góc nhọn dưới trục +x (chiều CW): &nbsp; &phi;<sub>CW</sub> = arctan(<span class="frac"><span class="num">15,605</span><span class="den">58,284</span></span>) = 14,989&deg; &approx; <strong>15,0&deg;</strong></div>
  <div class="math-line">(Đối chiếu nếu hỏi CCW từ +x: &nbsp; &theta;<sub>CCW</sub> = 360&deg; &minus; 14,989&deg; = 345,01&deg; &approx; 345&deg;)</div>
</div>`,
            svgId: "step-2-5",
            svgCaption: "Hình tách góc phần tư IV: góc CW φ = 15,0° đối chiếu góc CCW 345°",
            explainHtml: `<p>Nhìn hình phụ: từ <code>+x</code> quay <strong>xuống dưới (CW)</strong> một góc nhỏ <code>15,0&deg;</code> (cung đỏ) là chạm ngay véctơ <code>F<sub>R</sub></code>. Trong khi đó nếu đi ngược chiều kim đồng hồ (cung cam nét đứt) ta phải vòng gần trọn một vòng <code>345&deg;</code> mới tới cùng vị trí. Vì đề bài yêu cầu CW nên đáp số chuẩn là <strong>15,0&deg; (ghi rõ 3 CS có số 0 cuối)</strong>.</p>`
          },
          {
            title: "Bước 5 — Kết luận &amp; Kiểm chứng chéo ngược",
            html: `<div class="math-lines">
  <div class="math-line">F<sub>R</sub>&middot;cos(&minus;14,989&deg;) = 60,337 &times; 0,96598 = <strong>+58,284 kN</strong> &nbsp;(= F<sub>Rx</sub>, khớp!)</div>
  <div class="math-line">F<sub>R</sub>&middot;sin(&minus;14,989&deg;) = 60,337 &times; (&minus;0,25863) = <strong>&minus;15,605 kN</strong> &nbsp;(= F<sub>Ry</sub>, khớp!)</div>
</div>
<p>Đáp số (3 chữ số có nghĩa): <span class="math">F<sub>R</sub> = 60,3 kN</span>; <span class="math">&phi; = 15,0&deg;</span> (CW từ +x).</p>`,
            explainHtml: `<p>Góc <code>14,989&deg;</code> làm tròn 3 chữ số có nghĩa phải viết là <strong>15,0&deg;</strong> (không viết cộc là 15&deg;).</p>`
          }
        ],
        answer: "<span class=\"math\">F<sub>R</sub> = 60,3 kN; &nbsp; &phi; = 15,0&deg;</span> (CW từ +x)",
        trap: "Nếu đáp bằng góc CCW sẽ là 345&deg; — phải trả lời đúng góc CW theo yêu cầu đề là 15,0&deg;."
      },
      {
        id: "2-6",
        title: "Mômen tổng hợp đối với điểm P",
        topic: "Định lý Varignon",
        unitSystem: "SI",
        statement: "Xác định độ lớn và phương chiều của véctơ mômen tổng hợp các lực lấy đối với điểm <span class=\"math\">P(4, 3) m</span>: lực <span class=\"math\">260 N</span> (đứng 12, ngang 5, huyền 13) đặt tại <span class=\"math\">B(6, 0) m</span> và lực <span class=\"math\">400 N</span> (hợp ngang 30&deg; lên-phải) đặt tại <span class=\"math\">A(2, &minus;5) m</span>.",
        steps: [
          {
            title: "Bước 1 — Đọc tọa độ điểm đặt lực &amp; tách thành phần (F<sub>x</sub>, F<sub>y</sub>)",
            html: `<div class="math-lines">
  <div class="math-line">Tại B(6; 0) m &mdash; lực 260 N (tam giác đứng 12, ngang 5, huyền 13, hướng lên-phải):</div>
  <div class="math-line">&nbsp;&nbsp;F<sub>Bx</sub> = +260 &times; (<span class="frac"><span class="num">5</span><span class="den">13</span></span>) = +100,00 N; &nbsp; F<sub>By</sub> = +260 &times; (<span class="frac"><span class="num">12</span><span class="den">13</span></span>) = +240,00 N</div>
  <div class="math-line">Tại A(2; &minus;5) m &mdash; lực 400 N (hợp phương ngang 30&deg;, hướng lên-phải):</div>
  <div class="math-line">&nbsp;&nbsp;F<sub>Ax</sub> = +400cos30&deg; = +346,410 N; &nbsp; F<sub>Ay</sub> = +400sin30&deg; = +200,00 N</div>
</div>`,
            explainHtml: `<p>Dùng <strong>Định lý Varignon</strong> giúp thay việc tìm khoảng cách xiên vuông góc phức tạp bằng cách tách mỗi lực thành 2 thành phần ngang/đứng đơn giản (<code>F<sub>x</sub>, F<sub>y</sub></code>) rồi cộng đại số mômen của từng thành phần.</p>`
          },
          {
            title: "Bước 2 — Tính véctơ vị trí tương đối (&Delta;x, &Delta;y) từ tâm P(4, 3)",
            html: `<div class="math-lines">
  <div class="math-line">Quy ước tâm lấy mômen tại P(4; 3) m, <strong>&olarr; CCW dương (+)</strong>, công thức: M<sub>P</sub> = &Delta;x&middot;F<sub>y</sub> &minus; &Delta;y&middot;F<sub>x</sub></div>
  <div class="math-line">Từ P đến B(6; 0): &nbsp; &Delta;x<sub>B</sub> = 6 &minus; 4 = <strong>+2 m</strong>; &nbsp; &Delta;y<sub>B</sub> = 0 &minus; 3 = <strong>&minus;3 m</strong></div>
  <div class="math-line">Từ P đến A(2; &minus;5): &nbsp; &Delta;x<sub>A</sub> = 2 &minus; 4 = <strong>&minus;2 m</strong>; &nbsp; &Delta;y<sub>A</sub> = &minus;5 &minus; 3 = <strong>&minus;8 m</strong></div>
</div>`,
            explainHtml: `<p>Nhớ nguyên tắc vàng: <strong>lấy tọa độ điểm đặt lực TRỪ tọa độ tâm lấy mômen</strong> (<code>điểm &minus; tâm</code>). Kiểm tra trực quan: <code>B</code> nằm <em>phải</em> <code>P</code> 2 m (<code>+2</code>) và <em>dưới</em> <code>P</code> 3 m (<code>&minus;3</code>); <code>A</code> nằm <em>trái</em> <code>P</code> 2 m (<code>&minus;2</code>) và <em>dưới</em> <code>P</code> 8 m (<code>&minus;8</code>).</p>`
          },
          {
            title: "Bước 3 — Lập bảng kê Thành phần lực – Tay đòn – Mômen (kèm hình tách)",
            html: `<div class="force-table-wrap">
  <table class="force-table">
    <thead>
      <tr>
        <th>Thành phần</th>
        <th class="num-col">(&Delta;x; &Delta;y) (m)</th>
        <th class="num-col">Giá trị (N)</th>
        <th>Cánh tay đòn &amp; chiều quay quanh P</th>
        <th class="num-col">M<sub>P</sub> (N&middot;m)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>F<sub>By</sub></strong></td>
        <td class="num-col">(+2; &minus;3)</td>
        <td class="num-col">+240,00</td>
        <td>d = 2 m, đẩy lên bên phải P &rArr; CCW (+)</td>
        <td class="num-col">+480,00</td>
      </tr>
      <tr>
        <td><strong>F<sub>Bx</sub></strong></td>
        <td class="num-col">(+2; &minus;3)</td>
        <td class="num-col">+100,00</td>
        <td>d = 3 m, đẩy sang phải bên dưới P &rArr; CCW (+)</td>
        <td class="num-col">+300,00</td>
      </tr>
      <tr>
        <td><strong>F<sub>Ay</sub></strong></td>
        <td class="num-col">(&minus;2; &minus;8)</td>
        <td class="num-col">+200,00</td>
        <td>d = 2 m, đẩy lên bên trái P &rArr; CW (&minus;)</td>
        <td class="num-col">&minus;400,00</td>
      </tr>
      <tr>
        <td><strong>F<sub>Ax</sub></strong></td>
        <td class="num-col">(&minus;2; &minus;8)</td>
        <td class="num-col">+346,41</td>
        <td>d = 8 m, đẩy sang phải bên dưới P &rArr; CCW (+)</td>
        <td class="num-col">+2771,28</td>
      </tr>
    </tbody>
  </table>
</div>`,
            svgId: "step-2-6",
            svgCaption: "Hình tách tâm P(4, 3), tọa độ tương đối (Δx, Δy) và chiều quay từng thành phần",
            explainHtml: `<p>Đối chiếu cả 2 cách: dùng trực giác cánh tay đòn quanh <code>P</code> trên hình phụ (tưởng tượng đóng đinh tại <code>P</code> rồi xem từng mũi tên làm tấm phẳng quay CCW hay CW) hoàn toàn trùng dấu với công thức đại số <code>&Delta;x&middot;F<sub>y</sub> &minus; &Delta;y&middot;F<sub>x</sub></code>.</p>`
          },
          {
            title: "Bước 4 — Cộng tổng mômen M<sub>P</sub> từng dòng",
            html: `<div class="math-lines">
  <div class="math-line">M<sub>P</sub>(B) = &Delta;x<sub>B</sub>&middot;F<sub>By</sub> &minus; &Delta;y<sub>B</sub>&middot;F<sub>Bx</sub> = (+2)(240,00) &minus; (&minus;3)(100,00) = 480,00 + 300,00 = <strong>+780,00 N&middot;m</strong></div>
  <div class="math-line">M<sub>P</sub>(A) = &Delta;x<sub>A</sub>&middot;F<sub>Ay</sub> &minus; &Delta;y<sub>A</sub>&middot;F<sub>Ax</sub> = (&minus;2)(200,00) &minus; (&minus;8)(346,410) = &minus;400,00 + 2771,28 = <strong>+2371,28 N&middot;m</strong></div>
  <div class="math-line">M<sub>P</sub> = M<sub>P</sub>(B) + M<sub>P</sub>(A) = 780,00 + 2371,28 = <strong>+3151,28 N&middot;m</strong> &approx; <strong>3,15 kN&middot;m</strong></div>
</div>`,
            explainHtml: `<p>Đặc biệt để ý hai dấu trừ ở <code>&minus;(&minus;3)(100) = +300</code> và <code>&minus;(&minus;8)(346,41) = +2771,28</code>. Kết quả cuối mang <strong>dấu dương (+)</strong> nên chiều quay tổng hợp là <strong>ngược chiều kim đồng hồ (CCW)</strong>, véctơ mômen hướng ra ngoài mặt giấy theo trục <code>+z</code>.</p>`
          },
          {
            title: "Bước 5 — Kết luận (3 CS) &amp; Kiểm chứng chéo bằng trượt lực A, B",
            html: `<div class="math-lines">
  <div class="math-line">Kiểm chứng: trượt lực 260 N lên trên dọc phương? Không cần — đổi thứ tự cộng:</div>
  <div class="math-line">(+480,00 &minus; 400,00) + (+300,00 + 2771,28) = +80,00 + 3071,28 = <strong>+3151,28 N&middot;m</strong> &nbsp;(khớp!)</div>
</div>
<p>Đáp số (3 chữ số có nghĩa): <span class="math">M<sub>P</sub> = 3,15 kN&middot;m</span> (tức <span class="math">3150 N&middot;m</span>), chiều <strong>CCW</strong> (+z).</p>`,
            explainHtml: `<p>Thống nhất chuẩn 3 chữ số có nghĩa: <code>3151,28 N&middot;m</code> làm tròn 3 chữ số có nghĩa là <strong>3150 N&middot;m = 3,15 kN&middot;m</strong>.</p>`
          }
        ],
        answer: "<span class=\"math\">M<sub>P</sub> = 3,15 kN&middot;m</span> (hoặc <span class=\"math\">3150 N&middot;m</span>), chiều CCW (+z)",
        trap: "Tam giác 5-12-13 có cạnh đứng 12, ngang 5 — tránh gán ngược thành F<sub>Bx</sub> = 240."
      },
      {
        id: "2-7",
        title: "Tìm lực F\u2083 biết tổng mômen quanh A bằng 4800 N\u00B7m (CW)",
        topic: "Mômen quanh điểm",
        unitSystem: "SI",
        statement: "Biết mômen tổng hợp của các lực đối với điểm A là <span class=\"math\">4800 N&middot;m</span> theo chiều <strong>CW</strong>. Xác định độ lớn <span class=\"math\">F<sub>3</sub></span> (tại (5, &minus;4) tỷ lệ đứng 4, ngang 3), lấy <span class=\"math\">F<sub>1</sub> = 300 N</span> tại (2, 0), <span class=\"math\">F<sub>2</sub> = 400 N</span> tại (5, 0).",
        steps: [
          {
            title: "Bước 1 — Đặt gốc tọa độ tại A(0, 0) &amp; tách thành phần 3 lực",
            html: `<div class="math-lines">
  <div class="math-line">F<sub>1</sub> = 300 N tại (2; 0) m, hướng xuống-phải 30&deg; so với đứng: &nbsp; F<sub>1x</sub> = +150,00 N; &nbsp; F<sub>1y</sub> = &minus;300cos30&deg; = &minus;259,808 N</div>
  <div class="math-line">F<sub>2</sub> = 400 N tại (5; 0) m, hướng lên-phải 60&deg; so với +x: &nbsp; F<sub>2x</sub> = +200,00 N; &nbsp; F<sub>2y</sub> = +400sin60&deg; = +346,410 N</div>
  <div class="math-line">F<sub>3</sub> (ẩn) tại (5; &minus;4) m, tam giác đứng 4 &ndash; ngang 3 &ndash; huyền 5: &nbsp; F<sub>3x</sub> = +0,6F<sub>3</sub>; &nbsp; F<sub>3y</sub> = &minus;0,8F<sub>3</sub></div>
</div>`,
            explainHtml: `<p>Đặt gốc <code>A(0, 0)</code> ngay tại tâm lấy mômen giúp <code>&Delta;x, &Delta;y</code> chính bằng tọa độ <code>(x, y)</code> của từng điểm đặt lực — đỡ một phép trừ và tránh nhầm dấu.</p>`
          },
          {
            title: "Bước 2 — Quy ước dấu tổng mômen M<sub>A</sub>",
            html: `<div class="math-lines">
  <div class="math-line">Quy ước <strong>&olarr; CCW dương (+)</strong>, &orarr; CW âm (&minus;)</div>
  <div class="math-line">Đề cho tổng mômen là 4800 N&middot;m theo chiều <strong>CW</strong> &rArr; <strong>M<sub>A</sub> = &minus;4800 N&middot;m</strong></div>
</div>`,
            explainHtml: `<p>Lỗi sai kinh điển ở bài này là quên dấu trừ ở vế phải (viết <code>+4800</code> thay vì <code>&minus;4800</code>). Luôn dịch chữ <strong>CW</strong> thành <strong>&minus;</strong> ngay trước khi lập phương trình.</p>`
          },
          {
            title: "Bước 3 — Lập bảng kê cả 6 thành phần lực quanh A (kèm hình tách)",
            html: `<div class="force-table-wrap">
  <table class="force-table">
    <thead>
      <tr>
        <th>Thành phần</th>
        <th class="num-col">(&Delta;x; &Delta;y) (m)</th>
        <th class="num-col">Giá trị (N)</th>
        <th>Cánh tay đòn &amp; chiều quay quanh A</th>
        <th class="num-col">M<sub>A</sub> (N&middot;m)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>F<sub>1x</sub></strong></td>
        <td class="num-col">(+2; 0)</td>
        <td class="num-col">+150,00</td>
        <td>d = 0 (đường tác dụng đi qua A)</td>
        <td class="num-col">0</td>
      </tr>
      <tr>
        <td><strong>F<sub>1y</sub></strong></td>
        <td class="num-col">(+2; 0)</td>
        <td class="num-col">&minus;259,808</td>
        <td>d = 2 m, kéo xuống bên phải A &rArr; CW (&minus;)</td>
        <td class="num-col">&minus;519,615</td>
      </tr>
      <tr>
        <td><strong>F<sub>2x</sub></strong></td>
        <td class="num-col">(+5; 0)</td>
        <td class="num-col">+200,00</td>
        <td>d = 0 (đường tác dụng đi qua A)</td>
        <td class="num-col">0</td>
      </tr>
      <tr>
        <td><strong>F<sub>2y</sub></strong></td>
        <td class="num-col">(+5; 0)</td>
        <td class="num-col">+346,410</td>
        <td>d = 5 m, đẩy lên bên phải A &rArr; CCW (+)</td>
        <td class="num-col">+1732,051</td>
      </tr>
      <tr>
        <td><strong>F<sub>3x</sub></strong></td>
        <td class="num-col">(+5; &minus;4)</td>
        <td class="num-col">+0,6F<sub>3</sub></td>
        <td>d = 4 m, kéo sang phải phía dưới A &rArr; CCW (+)</td>
        <td class="num-col">+2,4F<sub>3</sub></td>
      </tr>
      <tr>
        <td><strong>F<sub>3y</sub></strong></td>
        <td class="num-col">(+5; &minus;4)</td>
        <td class="num-col">&minus;0,8F<sub>3</sub></td>
        <td>d = 5 m, kéo xuống bên phải A &rArr; CW (&minus;)</td>
        <td class="num-col">&minus;4,0F<sub>3</sub></td>
      </tr>
    </tbody>
  </table>
</div>`,
            svgId: "step-2-7",
            svgCaption: "Hình tách tâm A(0, 0) và 2 thành phần F3x (+), F3y (−) ngược dấu tại (5, −4)",
            explainHtml: `<p>Nhìn hình phụ sẽ hết nhầm ngay lập tức: tại góc dưới bên phải <code>(5, &minus;4)</code>, thành phần ngang <code>F<sub>3x</sub></code> kéo sang phải ở phía dưới <code>A</code> nên bẻ khung quay <strong>ngược chiều kim đồng hồ (+)</strong> cho <code>+2,4F<sub>3</sub></code>; còn <code>F<sub>3y</sub></code> kéo xuống bên phải <code>A</code> nên bẻ khung quay <strong>cùng chiều kim đồng hồ (&minus;)</strong> cho <code>&minus;4,0F<sub>3</sub></code>. Hai mômen ngược dấu nhau!</p>`
          },
          {
            title: "Bước 4 — Thiết lập phương trình &sum;M<sub>A</sub> = &minus;4800 và giải tìm F<sub>3</sub>",
            html: `<div class="math-lines">
  <div class="math-line">M<sub>A</sub>(F<sub>3</sub>) = &minus;4,0F<sub>3</sub> + 2,4F<sub>3</sub> = &minus;1,6F<sub>3</sub></div>
  <div class="math-line">Phương trình: &nbsp; &minus;519,615 + 1732,051 &minus; 1,6F<sub>3</sub> = &minus;4800</div>
  <div class="math-line">&rArr; +1212,436 &minus; 1,6F<sub>3</sub> = &minus;4800</div>
  <div class="math-line">&rArr; 1,6F<sub>3</sub> = 4800 + 1212,436 = 6012,436</div>
  <div class="math-line">&rArr; F<sub>3</sub> = <span class="frac"><span class="num">6012,436</span><span class="den">1,6</span></span> = 3757,77 N &approx; <strong>3,76 kN</strong></div>
</div>`,
            explainHtml: `<p>Kiểm tra vật lý: riêng <code>F<sub>1</sub></code> và <code>F<sub>2</sub></code> đã tạo mômen dương <code>+1212,4 N&middot;m (CCW)</code>. Để kéo tổng mômen lật sang âm <code>&minus;4800 N&middot;m (CW)</code>, lực <code>F<sub>3</sub></code> phải gánh một lượng mômen CW tổng cộng <code>6012,4 N&middot;m</code> — hoàn toàn hợp lý!</p>`
          },
          {
            title: "Bước 5 — Kết luận (3 CS) &amp; Kiểm chứng chéo ngược",
            html: `<div class="math-lines">
  <div class="math-line">Thế ngược F<sub>3</sub> = 3757,772 N: &nbsp; &minus;519,615 + 1732,051 + 2,4(3757,772) &minus; 4,0(3757,772)</div>
  <div class="math-line">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= +1212,436 &minus; 6012,436 = <strong>&minus;4800,00 N&middot;m</strong> &nbsp;(4800 N&middot;m CW, khớp tuyệt đối!)</div>
</div>
<p>Đáp số (3 chữ số có nghĩa): <span class="math">F<sub>3</sub> = 3,76 kN</span> (hoặc <span class="math">3760 N</span>).</p>`,
            explainHtml: `<p>Thống nhất làm tròn 3 chữ số có nghĩa: <code>3757,77 N</code> &rarr; <strong>3,76 kN = 3760 N</strong>.</p>`
          }
        ],
        answer: "<span class=\"math\">F<sub>3</sub> = 3,76 kN</span> (hoặc <span class=\"math\">3760 N</span>)",
        trap: "F<sub>3x</sub> gây mômen CCW (+) còn F<sub>3y</sub> gây mômen CW (&minus;), rất dễ cộng nhầm hai mômen cùng dấu."
      },
      {
        id: "2-8",
        title: "Tính độ lớn và chiều mômen ngẫu lực 5 kN",
        topic: "Ngẫu lực",
        unitSystem: "SI",
        statement: "Xác định độ lớn và chiều của mômen ngẫu tạo bởi hai lực <span class=\"math\">5 kN</span> ngược chiều đặt tại <span class=\"math\">A(&minus;0,5; 4) m</span> và <span class=\"math\">B(2; 1) m</span> (hợp phương đứng 30&deg;).",
        steps: [
          {
            title: "Bước 1 — Đọc tọa độ &amp; tách thành phần cặp lực 5 kN",
            html: `<div class="math-lines">
  <div class="math-line">Tại B(2; 1) m (lên-phải, 30&deg; từ phương đứng): &nbsp; F<sub>Bx</sub> = +5sin30&deg; = +2,500 kN; &nbsp; F<sub>By</sub> = +5cos30&deg; = +4,3301 kN</div>
  <div class="math-line">Tại A(&minus;0,5; 4) m (xuống-trái, ngược chiều <span class="vec">F</span><sub>B</sub>): &nbsp; F<sub>Ax</sub> = &minus;2,500 kN; &nbsp; F<sub>Ay</sub> = &minus;4,3301 kN</div>
</div>`,
            explainHtml: `<p>Vì hai lực có <strong>cùng độ lớn 5 kN, song song và ngược chiều</strong>, chúng tạo thành một <strong>ngẫu lực</strong>. Nhờ tính chất véctơ tự do, ta có thể chọn tâm lấy mômen ngay tại <strong>điểm A</strong> để lực tại A có cánh tay đòn <code>d = 0</code> (biến mất khỏi phép tính!).</p>`
          },
          {
            title: "Bước 2 — Tính véctơ vị trí từ tâm A(&minus;0,5; 4) đến B(2; 1)",
            html: `<div class="math-lines">
  <div class="math-line">&Delta;x = x<sub>B</sub> &minus; x<sub>A</sub> = 2 &minus; (&minus;0,5) = <strong>+2,5 m</strong> &nbsp;(B nằm phải A 2,5 m)</div>
  <div class="math-line">&Delta;y = y<sub>B</sub> &minus; y<sub>A</sub> = 1 &minus; 4 = <strong>&minus;3,0 m</strong> &nbsp;(B nằm dưới A 3,0 m)</div>
</div>`,
            explainHtml: `<p>Điểm bẫy rất nhiều bạn mắc là nhìn nhầm hoành độ <code>0,5 m</code> của <code>A</code> cùng phía với <code>B</code> nên trừ ra <code>1,5 m</code>. Thực chất <code>A</code> ở <strong>bên trái trục y</strong> (<code>&minus;0,5</code>), <code>B</code> ở <strong>bên phải trục y</strong> (<code>+2</code>), nên khoảng cách ngang là <code>0,5 + 2 = 2,5 m</code>.</p>`
          },
          {
            title: "Bước 3 — Lập bảng kê lực quanh tâm A (kèm hình tách)",
            html: `<div class="force-table-wrap">
  <table class="force-table">
    <thead>
      <tr>
        <th>Thành phần</th>
        <th class="num-col">(&Delta;x; &Delta;y) (m)</th>
        <th class="num-col">Giá trị (kN)</th>
        <th>Cánh tay đòn &amp; chiều quay quanh A</th>
        <th class="num-col">M<sub>A</sub> (kN&middot;m)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>F<sub>A</sub> (cả 2 tp)</strong></td>
        <td class="num-col">(0; 0)</td>
        <td class="num-col">(&minus;2,50; &minus;4,33)</td>
        <td>d = 0 (đặt ngay tại tâm A)</td>
        <td class="num-col">0</td>
      </tr>
      <tr>
        <td><strong>F<sub>By</sub></strong></td>
        <td class="num-col">(+2,5; &minus;3,0)</td>
        <td class="num-col">+4,3301</td>
        <td>d = 2,5 m, đẩy lên bên phải A &rArr; CCW (+)</td>
        <td class="num-col">+10,8253</td>
      </tr>
      <tr>
        <td><strong>F<sub>Bx</sub></strong></td>
        <td class="num-col">(+2,5; &minus;3,0)</td>
        <td class="num-col">+2,5000</td>
        <td>d = 3,0 m, đẩy sang phải dưới A &rArr; CCW (+)</td>
        <td class="num-col">+7,5000</td>
      </tr>
    </tbody>
  </table>
</div>`,
            svgId: "step-2-8",
            svgCaption: "Hình tách ngẫu lực 5 kN quanh tâm A(−0,5; 4) với Δx = +2,5 m, Δy = −3,0 m",
            explainHtml: `<p>Cả hai thành phần <code>F<sub>By</sub></code> và <code>F<sub>Bx</sub></code> tại <code>B</code> đều xoay <strong>ngược chiều kim đồng hồ (CCW, dấu +)</strong> quanh điểm <code>A</code>. Nên hai số hạng mômen cộng dồn cùng dấu dương với nhau.</p>`
          },
          {
            title: "Bước 4 — Tính mômen ngẫu lực M<sub>C</sub> từng dòng",
            html: `<div class="math-lines">
  <div class="math-line">M<sub>C</sub> = &Delta;x&middot;F<sub>By</sub> &minus; &Delta;y&middot;F<sub>Bx</sub></div>
  <div class="math-line">&nbsp;&nbsp;&nbsp;= (+2,5)(+4,3301) &minus; (&minus;3,0)(+2,5000)</div>
  <div class="math-line">&nbsp;&nbsp;&nbsp;= +10,8253 + 7,5000 = <strong>+18,3253 kN&middot;m</strong> &approx; <strong>18,3 kN&middot;m</strong></div>
</div>`,
            explainHtml: `<p>Dấu dương (+) khẳng định mômen ngẫu lực có chiều <strong>CCW</strong> (ngược chiều kim đồng hồ, véctơ hướng theo <code>+z</code>).</p>`
          },
          {
            title: "Bước 5 — Kết luận &amp; Kiểm chứng chéo quanh gốc O(0, 0)",
            html: `<div class="math-lines">
  <div class="math-line">M<sub>O</sub>(A) = (&minus;0,5)(&minus;4,3301) &minus; (4)(&minus;2,5000) = +2,1651 + 10,0000 = +12,1651 kN&middot;m</div>
  <div class="math-line">M<sub>O</sub>(B) = (2)(+4,3301) &minus; (1)(+2,5000) = +8,6603 &minus; 2,5000 = +6,1603 kN&middot;m</div>
  <div class="math-line">M<sub>O</sub> = 12,1651 + 6,1603 = <strong>+18,3253 kN&middot;m</strong> &nbsp;(trùng khít M<sub>A</sub>!)</div>
</div>
<p>Đáp số (3 chữ số có nghĩa): <span class="math">M<sub>C</sub> = 18,3 kN&middot;m</span>, chiều <strong>CCW</strong>.</p>`,
            explainHtml: `<p>Dù lấy mômen quanh <code>A</code> hay gốc tọa độ <code>O(0, 0)</code> đều ra đúng <code>+18,3253 kN&middot;m</code> — minh chứng sống động rằng mômen ngẫu lực không phụ thuộc tâm lấy mômen.</p>`
          }
        ],
        answer: "<span class=\"math\">M<sub>C</sub> = 18,3 kN&middot;m</span> (CCW)",
        trap: "Dễ nhìn nhầm hoành độ 0,5 m của A nằm cùng phía với B; thực chất A nằm bên trái trục y (&Delta;x = 2,5 m)."
      },
      {
        id: "2-9",
        title: "Tổng hợp hai ngẫu lực trên dầm",
        topic: "Ngẫu lực",
        unitSystem: "US",
        statement: "Cho hai ngẫu tác dụng lên dầm (cặp 200 lb nằm ngang cách nhau đứng 1,5 ft, lệch ngang 2 ft; cặp F nghiêng 30&deg; cách nhau đứng 1,25 ft). Tìm F để mômen ngẫu tổng hợp là <span class=\"math\">450 lb&middot;ft</span> (CCW) và cho biết vị trí tác dụng.",
        steps: [
          {
            title: "Bước 1 — Đọc đề, nhận diện dữ kiện thực &amp; dữ kiện gây nhiễu",
            html: `<div class="math-lines">
  <div class="math-line">Ngẫu 1: cặp 200 lb nằm ngang (trên hướng trái &larr;, dưới hướng phải &rarr;), lệch đứng 1,5 ft, lệch ngang 2 ft</div>
  <div class="math-line">Ngẫu 2: cặp F nghiêng 30&deg; so với phương ngang, hai điểm đặt cùng đường thẳng đứng cách nhau 1,25 ft</div>
  <div class="math-line">Yêu cầu: M<sub>R</sub> = <strong>+450 lb&middot;ft (CCW)</strong>; nêu rõ vị trí tác dụng</div>
</div>`,
            explainHtml: `<p>Với hai lực nằm ngang, khoảng cách vuông góc (cánh tay đòn) luôn đo theo <strong>phương thẳng đứng</strong>; khoảng cách <code>2 ft</code> nằm song song với đường tác dụng lực nên <strong>hoàn toàn là dữ kiện gây nhiễu</strong>.</p>`
          },
          {
            title: "Bước 2 — Tách thành phần cặp lực F &amp; quy ước dấu",
            html: `<div class="math-lines">
  <div class="math-line">Quy ước <strong>&olarr; CCW dương (+)</strong> &rArr; M<sub>R</sub> = +450 lb&middot;ft</div>
  <div class="math-line">Thành phần ngang cặp F: &nbsp; F<sub>x</sub> = F&middot;cos30&deg; &nbsp;(ngược chiều nhau, cách đứng d<sub>2</sub> = 1,25 ft)</div>
  <div class="math-line">Thành phần đứng cặp F: &nbsp; F<sub>y</sub> = F&middot;sin30&deg; &nbsp;(nằm trên cùng 1 đường thẳng đứng &rArr; d = 0)</div>
</div>`,
            explainHtml: `<p>Nhớ mẹo: hai lực song song cùng nằm trên <strong>cùng một đường thẳng</strong> thì cánh tay đòn giữa chúng bằng <strong>0</strong>, nên cặp <code>F&middot;sin30&deg;</code> tự triệt tiêu hoàn toàn mômen.</p>`
          },
          {
            title: "Bước 3 — Lập bảng kê từng ngẫu lực (kèm hình tách cánh tay đòn)",
            html: `<div class="force-table-wrap">
  <table class="force-table">
    <thead>
      <tr>
        <th>Cặp lực / Thành phần</th>
        <th>Độ lớn mỗi lực</th>
        <th class="num-col">Tay đòn vuông góc d (ft)</th>
        <th>Chiều quay</th>
        <th class="num-col">Mômen (lb&middot;ft)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Ngẫu 1 (200 lb)</strong></td>
        <td>200 lb (ngang)</td>
        <td class="num-col">1,5 (bỏ 2 ft)</td>
        <td>CCW (+)</td>
        <td class="num-col">+300,00</td>
      </tr>
      <tr>
        <td><strong>Ngẫu 2 — F&middot;sin30&deg;</strong></td>
        <td>F&middot;sin30&deg; (đứng)</td>
        <td class="num-col">0 (cùng đường)</td>
        <td>không quay</td>
        <td class="num-col">0</td>
      </tr>
      <tr>
        <td><strong>Ngẫu 2 — F&middot;cos30&deg;</strong></td>
        <td>F&middot;cos30&deg; (ngang)</td>
        <td class="num-col">1,25</td>
        <td>CCW (+)</td>
        <td class="num-col">+1,25&middot;F&middot;cos30&deg;</td>
      </tr>
    </tbody>
  </table>
</div>`,
            svgId: "step-2-9",
            svgCaption: "Hình tách cánh tay đòn thực d1 = 1,5 ft (bỏ 2 ft nhiễu) và d2 = 1,25 ft (bỏ Fsin30°)",
            explainHtml: `<p>Nhìn hình phụ chia đôi rất rõ: nửa trên thấy ngay hai lực <code>200 lb</code> cách nhau theo phương đứng <code>d<sub>1</sub> = 1,5 ft</code>; nửa dưới thấy cặp đứng <code>Fsin30&deg;</code> nét đứt đối đầu nhau trên cùng trục đứng (<code>d = 0</code>), chỉ còn cặp đỏ <code>Fcos30&deg;</code> tạo ngẫu <code>CCW (+)</code>.</p>`
          },
          {
            title: "Bước 4 — Lập phương trình tổng ngẫu &amp; giải tìm F",
            html: `<div class="math-lines">
  <div class="math-line">M<sub>R</sub> = M<sub>1</sub> + M<sub>2</sub> = 450 &rArr; 300 + 1,25&middot;F&middot;cos30&deg; = 450</div>
  <div class="math-line">&rArr; 1,25&middot;F&middot;cos30&deg; = 450 &minus; 300 = 150 lb&middot;ft</div>
  <div class="math-line">&rArr; F = <span class="frac"><span class="num">150</span><span class="den">1,25 &middot; cos30&deg;</span></span> = <span class="frac"><span class="num">120</span><span class="den">&radic;3/2</span></span> = 80<span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">3</span></span> = 138,564 lb &approx; <strong>139 lb</strong></div>
</div>`,
            explainHtml: `<p>Mẹo kiểm tra nhanh: phần mômen còn thiếu mà ngẫu 2 phải đóng góp là <code>150 lb&middot;ft</code> với cánh tay đòn <code>1,25 ft</code>, nên thành phần ngang cần có là <code>150 / 1,25 = 120 lb</code>. Vì <code>F</code> nằm nghiêng <code>30&deg;</code> nên độ lớn toàn phần <code>F = 120 / cos30&deg; = 139 lb</code> luôn phải lớn hơn <code>120 lb</code>.</p>`
          },
          {
            title: "Bước 5 — Kết luận vị trí tác dụng &amp; Kiểm chứng chéo",
            html: `<div class="math-lines">
  <div class="math-line">Thử lại: &nbsp; 200(1,5) + 1,25(138,564)cos30&deg; = 300,000 + 150,000 = <strong>+450,000 lb&middot;ft</strong> &nbsp;(CCW, khớp!)</div>
</div>
<p>Vị trí tác dụng: Vì mômen ngẫu là <strong>véctơ tự do</strong>, ngẫu tổng hợp <code>450 lb&middot;ft (CCW)</code> có thể tác dụng tại <strong>bất kỳ điểm nào trên dầm</strong>.</p>`,
            explainHtml: `<p>Rất nhiều bạn bỏ sót câu hỏi thứ hai <em>"tác dụng ở vị trí nào?"</em> hoặc đi tính tọa độ trọng tâm vô nghĩa — câu trả lời đúng tuyệt đối của lý thuyết là <strong>bất kỳ điểm nào trên dầm</strong>.</p>`
          }
        ],
        answer: "<span class=\"math\">F = 139 lb</span>; tác dụng tại bất kỳ điểm nào trên dầm (véctơ tự do)",
        trap: "Dữ kiện 2 ft nằm song song với phương lực 200 lb nên không phải cánh tay đòn."
      },
      {
        id: "2-10",
        title: "Chứng minh tính bất biến của ngẫu lực (Quanh O và A)",
        topic: "Ngẫu lực",
        unitSystem: "SI",
        statement: "Xác định tổng mômen ngẫu lực tác dụng trên dầm theo 2 cách: (a) tính tổng mômen đối với điểm O, và (b) tính tổng mômen đối với điểm A.",
        steps: [
          {
            title: "Bước 1 — Xác định tọa độ &amp; cộng hợp lực tại B và A",
            html: `<div class="math-lines">
  <div class="math-line">Chọn gốc tại O(0; 0) m &rArr; A(&minus;1,8; &minus;0,3) m và B(&minus;(1,8 + 1,5); 0) = <strong>B(&minus;3,3; 0) m</strong></div>
  <div class="math-line">Tại B: lực 8 kN (45&deg; từ +y sang trái) = (&minus;5,6569; +5,6569) kN; lực 2 kN (30&deg; từ +y sang phải) = (+1,0000; +1,7321) kN</div>
  <div class="math-line">Hợp lực tại B: &nbsp; R<sub>Bx</sub> = &minus;5,6569 + 1,0000 = <strong>&minus;4,6569 kN</strong>; &nbsp; R<sub>By</sub> = +5,6569 + 1,7321 = <strong>+7,3889 kN</strong></div>
  <div class="math-line">Tại A có cặp đối xứng ngược chiều: &nbsp; <span class="vec">R</span><sub>A</sub> = &minus;<span class="vec">R</span><sub>B</sub> = (<strong>+4,6569; &minus;7,3889</strong>) kN</div>
</div>`,
            explainHtml: `<p>Thay vì tính mômen riêng lẻ cho 4 mũi tên (dễ nhầm dấu!), ta <strong>gộp 2 lực tại B thành 1 hợp lực R<sub>B</sub></strong> và <strong>gộp 2 lực tại A thành R<sub>A</sub> = &minus;R<sub>B</sub></strong>. Từ 4 lực giảm còn đúng 1 cặp ngẫu lực duy nhất!</p>`
          },
          {
            title: "Bước 2 — Quy ước dấu &amp; xác định (&Delta;x, &Delta;y) cho 2 tâm O và A",
            html: `<div class="math-lines">
  <div class="math-line">Quy ước <strong>&olarr; CCW dương (+)</strong>, &orarr; CW âm (&minus;)</div>
  <div class="math-line">Cách (a) quanh O(0; 0): &nbsp; (&Delta;x<sub>B</sub>; &Delta;y<sub>B</sub>) = (&minus;3,3; 0) m; &nbsp; (&Delta;x<sub>A</sub>; &Delta;y<sub>A</sub>) = (&minus;1,8; &minus;0,3) m</div>
  <div class="math-line">Cách (b) quanh A(&minus;1,8; &minus;0,3): &nbsp; (&Delta;x<sub>B/A</sub>; &Delta;y<sub>B/A</sub>) = (&minus;3,3 &minus; (&minus;1,8); 0 &minus; (&minus;0,3)) = (<strong>&minus;1,5; +0,3</strong>) m</div>
</div>`,
            explainHtml: `<p>Hoành độ của điểm <code>B</code> tính từ ngàm <code>O</code> là <code>&minus;(1,8 + 1,5) = &minus;3,3 m</code> (chứ không phải <code>&minus;1,5 m</code>). Chú ý hiệu số tọa độ từ <code>A</code> đến <code>B</code> mới là <code>&minus;1,5 m</code>.</p>`
          },
          {
            title: "Bước 3 — Bảng đối chiếu mômen theo Cách (a) và Cách (b) (kèm hình)",
            html: `<div class="force-table-wrap">
  <table class="force-table">
    <thead>
      <tr>
        <th>Tâm &amp; Lực</th>
        <th class="num-col">(&Delta;x; &Delta;y) (m)</th>
        <th class="num-col">(R<sub>x</sub>; R<sub>y</sub>) (kN)</th>
        <th>Phép tính &Delta;x&middot;R<sub>y</sub> &minus; &Delta;y&middot;R<sub>x</sub></th>
        <th class="num-col">Mômen (kN&middot;m)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>(a) R<sub>B</sub> quanh O</strong></td>
        <td class="num-col">(&minus;3,3; 0)</td>
        <td class="num-col">(&minus;4,657; +7,389)</td>
        <td>(&minus;3,3)(7,3889) &minus; (0)(&minus;4,6569)</td>
        <td class="num-col">&minus;24,3834</td>
      </tr>
      <tr>
        <td><strong>(a) R<sub>A</sub> quanh O</strong></td>
        <td class="num-col">(&minus;1,8; &minus;0,3)</td>
        <td class="num-col">(+4,657; &minus;7,389)</td>
        <td>(&minus;1,8)(&minus;7,3889) &minus; (&minus;0,3)(4,6569)</td>
        <td class="num-col">+14,6971</td>
      </tr>
      <tr>
        <td><strong>(b) R<sub>A</sub> quanh A</strong></td>
        <td class="num-col">(0; 0)</td>
        <td class="num-col">(+4,657; &minus;7,389)</td>
        <td>đi qua tâm A (d = 0)</td>
        <td class="num-col">0</td>
      </tr>
      <tr>
        <td><strong>(b) R<sub>B</sub> quanh A</strong></td>
        <td class="num-col">(&minus;1,5; +0,3)</td>
        <td class="num-col">(&minus;4,657; +7,389)</td>
        <td>(&minus;1,5)(7,3889) &minus; (0,3)(&minus;4,6569)</td>
        <td class="num-col">&minus;9,6863</td>
      </tr>
    </tbody>
  </table>
</div>`,
            svgId: "step-2-10",
            svgCaption: "Hình đối chiếu 2 tâm O(0, 0) và A(−1,8; −0,3) chứng minh MO = MA = −9,69 kN·m",
            explainHtml: `<p>Nhìn bảng so sánh bạn sẽ hiểu ngay vì sao dân kỹ thuật luôn chọn tâm đặt ngay tại <strong>1 trong 2 điểm đặt lực (A hoặc B)</strong>: thay vì tính 2 dòng dài như Cách (a) quanh <code>O</code>, Cách (b) quanh <code>A</code> chỉ còn đúng 1 dòng duy nhất mà vẫn ra cùng kết quả!</p>`
          },
          {
            title: "Bước 4 — Tính chi tiết tổng mômen theo 2 cách",
            html: `<div class="math-lines">
  <div class="math-line"><strong>Cách (a) quanh O:</strong> &nbsp; M<sub>O</sub> = &minus;24,3834 + (+13,3000 + 1,3971) = &minus;24,3834 + 14,6971 = <strong>&minus;9,6863 kN&middot;m</strong></div>
  <div class="math-line"><strong>Cách (b) quanh A:</strong> &nbsp; M<sub>A</sub> = 0 + (&minus;11,0834 + 1,3971) = <strong>&minus;9,6863 kN&middot;m</strong></div>
</div>`,
            explainHtml: `<p>Số hạng <code>+1,3971</code> xuất hiện giống hệt nhau ở cả hai cách vì độ chênh lệch chiều cao giữa <code>B</code> và <code>A</code> đúng bằng <code>0,3 m</code>. Dấu âm (&minus;) ở kết quả nghĩa là chiều quay <strong>cùng chiều kim đồng hồ (CW)</strong>.</p>`
          },
          {
            title: "Bước 5 — Kết luận &amp; Kiểm chứng tính bất biến",
            html: `<div class="math-lines">
  <div class="math-line">Độ lệch giữa hai cách: &nbsp; |M<sub>O</sub> &minus; M<sub>A</sub>| = |&minus;9,6863 &minus; (&minus;9,6863)| = <strong>0,0000 kN&middot;m</strong></div>
</div>
<p>Cả hai cách đều cho kết quả giống hệt nhau: <span class="math">M<sub>C</sub> = 9,69 kN&middot;m</span>, chiều <strong>CW</strong> — minh chứng tính chất véctơ tự do của ngẫu lực.</p>`,
            explainHtml: `<p>Lưu ý nhỏ khi gặp bài toán tương tự trên giấy thi: hai cách luôn cho kết quả bằng nhau đến chữ số cuối cùng; nếu lệch dù chỉ <code>0,1</code> là chắc chắn bạn đã nhầm dấu tọa độ <code>&Delta;x</code> hoặc <code>&Delta;y</code> ở một trong hai điểm.</p>`
          }
        ],
        answer: "<span class=\"math\">M<sub>O</sub> = M<sub>A</sub> = 9,69 kN&middot;m</span> (CW)",
        trap: "Hoành độ của B tính từ O là 1,8 + 1,5 = 3,3 m (nhiều bạn cộng thiếu lấy 1,5 m)."
      }
    ]
  },
  {
    id: "ch3",
    code: "Chương 3",
    title: "Cân bằng Chất điểm & Vật rắn (Vẽ FBD)",
    subtitle: "Hướng dẫn FBD, 20 liên kết & trọn bộ 10 bài tập PDF (3-1 \u2192 3-10)",
    theoryHtml: `
      <div class="lecture-section">
        <h3>1. Bức tranh tổng quan &amp; Bản chất vật lý</h3>
        <p>Một chiếc dầm, biển báo hay hệ dây treo đứng yên vì mọi xu hướng <strong>kéo đi</strong> và mọi xu hướng <strong>làm quay</strong> đều đã bị triệt tiêu hoàn toàn bởi các gối đỡ. Do đó, bài toán Chương 3 thực chất chỉ xoay quanh một kỹ năng sống còn: <strong>vẽ đúng Sơ đồ vật tự do (FBD)</strong>. Bạn không thể &ldquo;giải phương trình đúng&rdquo; từ một hình vẽ thiếu lực hoặc sai phương phản lực.</p>
        <div class="lecture-callout">
          <strong>Nguyên tắc vàng khi đặt phản lực:</strong> Chuyển động nào bị liên kết <em>chặn lại</em> thì tại đó sẽ sinh ra đúng 1 ẩn phản lực chống lại chuyển động đó. Con lăn chỉ chặn lún xuống sàn &rarr; 1 ẩn vuông góc sàn. Khớp bản lề chặn cả đi ngang lẫn đi dọc nhưng cho phép quay &rarr; 2 ẩn lực. Ngàm cứng chặn cả 3 &rarr; 3 ẩn (2 lực + 1 mômen).
        </div>
      </div>

      <div class="lecture-section">
        <h3>2. Giải mã Thông số, Ký hiệu &amp; Loại Liên kết thường gặp</h3>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Ký hiệu</th><th>Tên gọi</th><th>Số ẩn (2D)</th><th>Phương &amp; Quy ước dấu</th></tr></thead>
            <tbody>
              <tr><td><strong>T</strong></td><td>Lực căng dây cáp</td><td>1 ẩn lực</td><td>Luôn kéo ra xa nút/vật dọc dây; qua puli nhẵn T hai nhánh bằng nhau</td></tr>
              <tr><td><strong>N<sub>A</sub></strong></td><td>Con lăn / con chạy / mặt nhẵn</td><td>1 ẩn lực</td><td>Vuông góc (&perp;) với mặt tựa hoặc thanh trượt; trên dốc 30&deg; thì nghiêng 30&deg; với đứng</td></tr>
              <tr><td><strong>A<sub>x</sub>, A<sub>y</sub></strong></td><td>Khớp bản lề (pin)</td><td>2 ẩn lực</td><td>Giả sử +x phải, +y lên; ra âm thì kết luận ngược chiều giả sử</td></tr>
              <tr><td><strong>A<sub>x</sub>, A<sub>y</sub>, M<sub>A</sub></strong></td><td>Ngàm cứng (fixed)</td><td>3 ẩn (2 lực + 1 M)</td><td>Thêm ngẫu mômen chống quay M<sub>A</sub>; quy ước CCW (+)</td></tr>
              <tr><td><strong>&sum;F<sub>x</sub>, &sum;F<sub>y</sub>, &sum;M<sub>O</sub></strong></td><td>3 phương trình cân bằng</td><td>Giải tối đa 3 ẩn</td><td>Chất điểm chỉ có 2 phương trình (&sum;F<sub>x</sub> = 0, &sum;F<sub>y</sub> = 0)</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="lecture-section">
        <h3>3. Quy trình 4 bước vẽ FBD &amp; Mẹo chọn tâm mômen</h3>
        <ol>
          <li><strong>Tách vật / Chọn nút:</strong> Tưởng tượng cắt bỏ mọi dây, tường, sàn. Với hệ dây (<em>Bài 3-1, 3-2</em>), chọn nút nào có <strong>nhiều nhất 2 ẩn</strong> để giải trước rồi truyền lực sang nút kế tiếp.</li>
          <li><strong>Điền tải ngoài &amp; trọng lượng:</strong> Ghi đủ các lực đề cho, ngẫu lực tập trung (nếu có) và <span class="math">W = m&middot;g</span> nếu đề cho khối lượng <span class="math">kg</span>.</li>
          <li><strong>Thay liên kết bằng ẩn phản lực:</strong> Xem mục <em>20 Loại Liên kết</em> nếu gặp liên kết lạ (con chạy trên rãnh nghiêng, thanh nối 2 khớp...).</li>
          <li><strong>Chọn tâm lấy mômen thông minh:</strong> Luôn lấy <span class="math">&sum;M = 0</span> tại <strong>khớp có nhiều ẩn nhất</strong> (thường là khớp A hoặc B). Khi đó các ẩn tại tâm có tay đòn <span class="math">d = 0</span> tự động biến mất, phương trình chỉ còn đúng 1 ẩn!</li>
        </ol>
        <div class="lecture-example">
          <strong>Ví dụ nhanh (xử lý ngẫu lực &amp; dấu âm):</strong> Ngẫu lực <span class="math">600 lb&middot;ft CW</span> cộng thẳng <span class="math">&minus;600</span> vào phương trình <span class="math">&sum;M = 0</span> (<strong>không</strong> nhân với cánh tay đòn và <strong>không</strong> đưa vào <span class="math">&sum;F<sub>x</sub>, &sum;F<sub>y</sub></span>!). Nếu giải ra <span class="math">A<sub>y</sub> = &minus;129 lb</span>, nghĩa là phản lực thực có độ lớn <span class="math">129 lb</span> và hướng <em>xuống dưới</em> (ngược chiều lên trên đã giả sử).
        </div>
      </div>

      <div class="lecture-section">
        <h3>4. Quy trình nhận dạng &amp; Bẫy mất điểm Chương 3</h3>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Dạng kết cấu</th><th>Thứ tự phương trình tối ưu</th><th>Luyện ngay</th></tr></thead>
            <tbody>
              <tr><td>Hệ dây treo nhiều nút</td><td>Giải nút &le; 2 ẩn trước &rarr; &sum;F<sub>x</sub> = 0, &sum;F<sub>y</sub> = 0</td><td>Bài 3-1, 3-2</td></tr>
              <tr><td>Ròng rọc nhẵn</td><td>Cùng 1 sợi dây &rArr; cùng độ lớn lực căng T</td><td>Bài 3-3, 3-7</td></tr>
              <tr><td>Dầm gối chốt + con lăn</td><td>&sum;M<sub>khớp</sub> = 0 &rarr; &sum;F<sub>x</sub> = 0 &rarr; &sum;F<sub>y</sub> = 0</td><td>Bài 3-4, 3-5, 3-10</td></tr>
              <tr><td>Dầm ngàm cứng</td><td>&sum;F<sub>x</sub> = 0, &sum;F<sub>y</sub> = 0 &rarr; &sum;M<sub>ngàm</sub> = 0 tìm M<sub>A</sub></td><td>Bài 3-6</td></tr>
              <tr><td>Con chạy trên dốc nghiêng</td><td>Đặt N<sub>A</sub> &perp; dốc &rarr; &sum;M<sub>khớp</sub> = 0 tìm N<sub>A</sub></td><td>Bài 3-8</td></tr>
            </tbody>
          </table>
        </div>
        <p><strong>Bẫy hay gặp:</strong> (1) Đưa ngẫu lực <span class="math">M</span> vào <span class="math">&sum;F<sub>x</sub></span> hoặc nhân thêm tay đòn; (2) Vẽ phản lực con chạy <em>dọc</em> thanh thay vì <em>vuông góc</em> thanh; (3) Quên bước thử lại <span class="math">&sum;M</span> quanh một điểm khác để phát hiện sai dấu ngay trong phòng thi.</p>
      </div>
    `,
    problems: [
      {
        id: "3-1",
        title: "Hệ dây treo đèn 4 kg (2 nút B và C)",
        topic: "Cân bằng chất điểm",
        unitSystem: "SI",
        statement: "Xác định lực ở mỗi sợi dây cáp và lực F cần để giữ đèn có khối lượng <span class=\"math\">4 kg</span> ở trạng thái cân bằng.",
        steps: [
          {
            title: "Bước 1 — Đọc đề, đồng bộ đơn vị &amp; phân tích tải trọng ngoài",
            html: `<div class="math-lines">
  <div class="math-line">Khối lượng đèn: m = 4 kg &nbsp;(hệ SI &rArr; chọn g = 9,81 m/s<sup>2</sup>)</div>
  <div class="math-line">Trọng lượng đèn: W = m &middot; g = 4 &times; 9,81 = 39,24 N &nbsp;(hướng thẳng đứng xuống)</div>
</div>
<p>Các góc dây cho trên hình: dây BA hợp phương ngang 60&deg; (lên-trái), dây BC hợp phương ngang 30&deg; (xuống-phải tại B, lên-trái tại C), dây CD hợp phương ngang 30&deg; (lên-phải).</p>`,
            explainHtml: `<p>Đề bài cho <strong>4 kg</strong> là khối lượng (chưa phải lực), nên bắt buộc nhân <strong>g = 9,81 m/s<sup>2</sup></strong> để đổi sang trọng lượng W (N). Dây cáp nối thẳng từ đèn lên nút B chịu toàn bộ trọng lượng W = 39,24 N kéo xuống. Giữ 4 chữ số có nghĩa (39,24 N) ở bước trung gian để tránh sai số khi làm tròn 3 chữ số ở đáp số cuối.</p>`
          },
          {
            title: "Bước 2 — Giải phóng liên kết &amp; Vẽ Sơ đồ vật thể tự do (FBD)",
            html: `<p>Hệ là <strong>bài toán cân bằng chất điểm phẳng (2D)</strong> gồm 2 nút dây nối tiếp. Theo Bảng 3-1, mỗi sợi dây cáp chỉ chịu kéo và tạo ra <strong>1 ẩn lực căng hướng ra khỏi nút</strong>:</p>
<ul>
  <li><strong>FBD nút B</strong> (gồm 3 lực, <strong>2 ẩn</strong>): trọng lượng W = 39,24 N (xuống), lực căng T<sub>BA</sub> (lên-trái 60&deg;), lực căng T<sub>BC</sub> (xuống-phải 30&deg;).</li>
  <li><strong>FBD nút C</strong> (gồm 3 lực, <strong>2 ẩn còn lại sau khi biết T<sub>BC</sub></strong>): lực căng T<sub>CB</sub> = T<sub>BC</sub> (lên-trái 30&deg;), lực căng T<sub>CD</sub> (lên-phải 30&deg;), lực giữ F (thẳng đứng xuống).</li>
</ul>`,
            explainHtml: `<p>Mỗi nút chất điểm chỉ có <strong>2 phương trình cân bằng độc lập</strong> (&sum;F<sub>x</sub> = 0 và &sum;F<sub>y</sub> = 0), nên ta chỉ giải được nút có <strong>tối đa 2 ẩn</strong>. Nếu bắt đầu từ nút C thì có tới 3 ẩn (T<sub>BC</sub>, T<sub>CD</sub>, F) chưa giải được. Vì vậy bắt buộc giải <strong>nút B trước</strong> (đã biết W = 39,24 N, chỉ còn 2 ẩn T<sub>BA</sub>, T<sub>BC</sub>), sau đó truyền lực căng T<sub>BC</sub> sang nút C (lúc này chỉ còn 2 ẩn T<sub>CD</sub>, F).</p>`
          },
          {
            title: "Bước 3 — Chọn hệ trục, quy ước dấu &amp; Bảng phân tích Lực",
            html: `<p><strong>Hệ trục &amp; quy ước dấu:</strong> Chọn trục Ox ngang sang phải (+), trục Oy thẳng đứng hướng lên (+).</p>
<div class="force-table-wrap">
  <table class="force-table">
    <thead><tr><th>Nút / Lực</th><th>Phương chiều</th><th class="num-col">Thành phần F<sub>x</sub></th><th class="num-col">Thành phần F<sub>y</sub></th></tr></thead>
    <tbody>
      <tr><td><strong>Nút B</strong> &middot; W</td><td>Thẳng đứng xuống</td><td class="num-col">0</td><td class="num-col">&minus;39,24 N</td></tr>
      <tr><td><strong>Nút B</strong> &middot; T<sub>BA</sub></td><td>Lên-trái, 60&deg; với ngang</td><td class="num-col">&minus;T<sub>BA</sub>&middot;cos60&deg;</td><td class="num-col">+T<sub>BA</sub>&middot;sin60&deg;</td></tr>
      <tr><td><strong>Nút B</strong> &middot; T<sub>BC</sub></td><td>Xuống-phải, 30&deg; với ngang</td><td class="num-col">+T<sub>BC</sub>&middot;cos30&deg;</td><td class="num-col">&minus;T<sub>BC</sub>&middot;sin30&deg;</td></tr>
      <tr><td><strong>Nút C</strong> &middot; T<sub>CB</sub> (= T<sub>BC</sub>)</td><td>Lên-trái, 30&deg; với ngang</td><td class="num-col">&minus;T<sub>BC</sub>&middot;cos30&deg;</td><td class="num-col">+T<sub>BC</sub>&middot;sin30&deg;</td></tr>
      <tr><td><strong>Nút C</strong> &middot; T<sub>CD</sub></td><td>Lên-phải, 30&deg; với ngang</td><td class="num-col">+T<sub>CD</sub>&middot;cos30&deg;</td><td class="num-col">+T<sub>CD</sub>&middot;sin30&deg;</td></tr>
      <tr><td><strong>Nút C</strong> &middot; F</td><td>Thẳng đứng xuống</td><td class="num-col">0</td><td class="num-col">&minus;F</td></tr>
    </tbody>
  </table>
</div>`,
            explainHtml: `<p>Mọi góc 60&deg; và 30&deg; đều đo từ <strong>phương ngang</strong>, nên chiếu lên trục x dùng <strong>cos</strong>, chiếu lên trục y dùng <strong>sin</strong>. Dấu (+) hay (&minus;) lấy trực tiếp theo hướng mũi tên kéo ra khỏi nút: mũi tên sang trái &rarr; F<sub>x</sub> âm; hướng xuống &rarr; F<sub>y</sub> âm. Chú ý cùng một đoạn dây BC nhưng tại nút B nó kéo <em>xuống-phải</em>, còn tại nút C nó kéo <em>lên-trái</em> (định luật III Newton).</p>`
          },
          {
            title: "Bước 4 — Lập đủ hệ PT &sum;F<sub>x</sub> = 0, &sum;F<sub>y</sub> = 0 &amp; Giải từng dòng",
            html: `<p><strong>(a) Xét cân bằng nút B:</strong></p>
<div class="math-lines">
  <div class="math-line">&sum;F<sub>x</sub>(B) = 0 &nbsp;&hArr;&nbsp; &minus;T<sub>BA</sub>&middot;cos60&deg; + T<sub>BC</sub>&middot;cos30&deg; = 0</div>
  <div class="math-line">&rArr; T<sub>BA</sub> = T<sub>BC</sub> &middot; <span class="frac"><span class="num">cos30&deg;</span><span class="den">cos60&deg;</span></span> = T<sub>BC</sub> &middot; <span class="frac"><span class="num"><span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">3</span></span>/2</span><span class="den">1/2</span></span> = <span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">3</span></span> &middot; T<sub>BC</sub></div>
  <div class="math-line">&sum;F<sub>y</sub>(B) = 0 &nbsp;&hArr;&nbsp; T<sub>BA</sub>&middot;sin60&deg; &minus; T<sub>BC</sub>&middot;sin30&deg; &minus; 39,24 = 0</div>
  <div class="math-line">Thế T<sub>BA</sub> = <span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">3</span></span>&middot;T<sub>BC</sub>: &nbsp; (<span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">3</span></span>&middot;T<sub>BC</sub>)&middot;<span class="frac"><span class="num"><span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">3</span></span></span><span class="den">2</span></span> &minus; T<sub>BC</sub>&middot;<span class="frac"><span class="num">1</span><span class="den">2</span></span> = 39,24</div>
  <div class="math-line">&rArr; T<sub>BC</sub>&middot;(1,5 &minus; 0,5) = 39,24 &nbsp;&rArr;&nbsp; T<sub>BC</sub> = 39,24 N &approx; 39,2 N</div>
  <div class="math-line">&rArr; T<sub>BA</sub> = <span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">3</span></span> &times; 39,24 = 67,966 N &approx; 68,0 N</div>
</div>
<p><strong>(b) Xét cân bằng nút C:</strong></p>
<div class="math-lines">
  <div class="math-line">&sum;F<sub>x</sub>(C) = 0 &nbsp;&hArr;&nbsp; &minus;T<sub>BC</sub>&middot;cos30&deg; + T<sub>CD</sub>&middot;cos30&deg; = 0</div>
  <div class="math-line">&rArr; T<sub>CD</sub> = T<sub>BC</sub> = 39,24 N &approx; 39,2 N</div>
  <div class="math-line">&sum;F<sub>y</sub>(C) = 0 &nbsp;&hArr;&nbsp; T<sub>BC</sub>&middot;sin30&deg; + T<sub>CD</sub>&middot;sin30&deg; &minus; F = 0</div>
  <div class="math-line">&rArr; F = 39,24 &times; 0,5 + 39,24 &times; 0,5 = 39,24 N &approx; 39,2 N</div>
</div>`,
            explainHtml: `<p>Mẹo đại số cực đẹp: nhận xét <strong>cos30&deg;/cos60&deg; = &radic;3</strong> và <strong>&radic;3 &times; (&radic;3/2) = 3/2 = 1,5</strong>, nhờ đó 1,5 &minus; 0,5 = 1, ra ngay T<sub>BC</sub> = 39,24 N không cần bấm số gần đúng. Về mặt hình học, dây BA (60&deg;) và dây BC (30&deg;) tạo với nhau đúng góc vuông 180&deg; &minus; 60&deg; &minus; 30&deg; = 90&deg;.</p>`
          },
          {
            title: "Bước 5 — Kết luận chiều thực &amp; Kiểm chứng chéo",
            html: `<div class="math-lines">
  <div class="math-line">Kiểm tra &sum;F<sub>x</sub>(B) = &minus;67,966(0,5) + 39,24(0,8660) = &minus;33,98 + 33,98 = 0</div>
  <div class="math-line">Kiểm tra &sum;F<sub>y</sub>(B) = 67,966(0,8660) &minus; 39,24(0,5) &minus; 39,24 = 58,86 &minus; 19,62 &minus; 39,24 = 0</div>
  <div class="math-line">Kiểm tra &sum;F<sub>y</sub>(C) = 39,24(0,5) + 39,24(0,5) &minus; 39,24 = 0</div>
</div>
<p>Cả 3 lực căng dây đều dương (&gt; 0) &rArr; đúng chiều chịu kéo đã giả sử.</p>`,
            explainHtml: `<p>Trong bài toán dây cáp, lực căng giải ra <strong>bắt buộc phải dương</strong>. Nếu bất kỳ T nào ra số âm nghĩa là bạn đã vẽ ngược mũi tên hướng vào nút hoặc viết nhầm dấu sin/cos ở Bước 3.</p>`
          }
        ],
        answer: "<span class=\"math\">T<sub>BC</sub> = T<sub>CD</sub> = F = 39,2 N; &nbsp; T<sub>BA</sub> = 68,0 N</span> (đều chịu kéo)",
        trap: "Nhớ giải từ nút B (chỉ có 2 ẩn) trước khi sang nút C."
      },
      {
        id: "3-2",
        title: "Hệ 5 sợi dây treo ống thép 30 kg",
        topic: "Cân bằng chất điểm",
        unitSystem: "SI",
        statement: "Ống có khối lượng <span class=\"math\">30 kg</span> được giữ tại A nhờ 5 sợi dây. Xác định lực trong mỗi sợi dây khi ống ở trạng thái cân bằng.",
        steps: [
          {
            title: "Bước 1 — Đọc đề, đồng bộ đơn vị &amp; phân tích tải trọng ngoài",
            html: `<div class="math-lines">
  <div class="math-line">Khối lượng ống: m = 30 kg &nbsp;(hệ SI &rArr; chọn g = 9,81 m/s<sup>2</sup>)</div>
  <div class="math-line">Trọng lượng ống: W = m &middot; g = 30 &times; 9,81 = 294,3 N &nbsp;(hướng thẳng đứng xuống)</div>
  <div class="math-line">Dây thẳng đứng AF đỡ trực tiếp ống &rArr; T<sub>AF</sub> = W = 294,3 N &approx; 294 N</div>
</div>
<p>Thông số hình học các dây nghiêng: dây AB hợp phương ngang 60&deg;; dây BD theo tam giác tỷ lệ đứng 3, ngang 4, huyền 5; dây AE và BC nằm ngang.</p>`,
            explainHtml: `<p>Với bài toán có tam giác tỷ lệ <strong>3-4-5</strong> (như dây BD), tuyệt đối không bấm arctan(3/4) rồi lại bấm sin/cos gây sai số làm tròn. Hãy nhân thẳng tỷ số cạnh <strong>ngang 4/5 = 0,8</strong> và <strong>đứng 3/5 = 0,6</strong>.</p>`
          },
          {
            title: "Bước 2 — Giải phóng liên kết &amp; Vẽ Sơ đồ vật thể tự do (FBD)",
            html: `<p>Hệ gồm 2 nút dây chất điểm A và B, mỗi dây tạo ra <strong>1 ẩn lực căng kéo ra khỏi nút</strong>:</p>
<ul>
  <li><strong>FBD nút A</strong> (đã biết T<sub>AF</sub> = 294,3 N &rArr; còn đúng <strong>2 ẩn</strong> T<sub>AB</sub>, T<sub>AE</sub>): T<sub>AF</sub> (xuống), T<sub>AE</sub> (ngang sang phải), T<sub>AB</sub> (lên-trái 60&deg;).</li>
  <li><strong>FBD nút B</strong> (sau khi biết T<sub>AB</sub> &rArr; còn đúng <strong>2 ẩn</strong> T<sub>BD</sub>, T<sub>BC</sub>): T<sub>BA</sub> = T<sub>AB</sub> (xuống-phải 60&deg;), T<sub>BC</sub> (ngang sang trái), T<sub>BD</sub> (lên-phải, tỷ lệ 3-4-5).</li>
</ul>`,
            explainHtml: `<p>Nguyên tắc vàng khi giải hệ nhiều nút dây là <strong>luôn xuất phát từ nút gắn vật nặng đã biết trọng lượng</strong>. Ban đầu nút B có 3 ẩn (T<sub>AB</sub>, T<sub>BD</sub>, T<sub>BC</sub>) nên chưa giải được; phải giải nút A trước để tìm T<sub>AB</sub> rồi truyền lực kéo đó lên nút B.</p>`
          },
          {
            title: "Bước 3 — Chọn hệ trục, quy ước dấu &amp; Bảng phân tích Lực",
            html: `<p><strong>Hệ trục &amp; quy ước dấu:</strong> Chọn trục Ox ngang sang phải (+), trục Oy thẳng đứng hướng lên (+).</p>
<div class="force-table-wrap">
  <table class="force-table">
    <thead><tr><th>Nút / Lực</th><th>Phương chiều</th><th class="num-col">Thành phần F<sub>x</sub></th><th class="num-col">Thành phần F<sub>y</sub></th></tr></thead>
    <tbody>
      <tr><td><strong>Nút A</strong> &middot; T<sub>AF</sub></td><td>Thẳng đứng xuống</td><td class="num-col">0</td><td class="num-col">&minus;294,3 N</td></tr>
      <tr><td><strong>Nút A</strong> &middot; T<sub>AE</sub></td><td>Ngang sang phải</td><td class="num-col">+T<sub>AE</sub></td><td class="num-col">0</td></tr>
      <tr><td><strong>Nút A</strong> &middot; T<sub>AB</sub></td><td>Lên-trái, 60&deg; với ngang</td><td class="num-col">&minus;T<sub>AB</sub>&middot;cos60&deg;</td><td class="num-col">+T<sub>AB</sub>&middot;sin60&deg;</td></tr>
      <tr><td><strong>Nút B</strong> &middot; T<sub>BA</sub> (= T<sub>AB</sub>)</td><td>Xuống-phải, 60&deg; với ngang</td><td class="num-col">+T<sub>AB</sub>&middot;cos60&deg;</td><td class="num-col">&minus;T<sub>AB</sub>&middot;sin60&deg;</td></tr>
      <tr><td><strong>Nút B</strong> &middot; T<sub>BC</sub></td><td>Ngang sang trái</td><td class="num-col">&minus;T<sub>BC</sub></td><td class="num-col">0</td></tr>
      <tr><td><strong>Nút B</strong> &middot; T<sub>BD</sub></td><td>Lên-phải, tỷ lệ 4 ngang / 3 đứng</td><td class="num-col">+(4/5)&middot;T<sub>BD</sub></td><td class="num-col">+(3/5)&middot;T<sub>BD</sub></td></tr>
    </tbody>
  </table>
</div>`,
            explainHtml: `<p>Khi nhìn vào bảng nút A, thấy <strong>&sum;F<sub>y</sub> = 0 chỉ chứa đúng 1 ẩn T<sub>AB</sub></strong> (vì T<sub>AE</sub> nằm ngang nên F<sub>y</sub> = 0). Tương tự ở nút B, <strong>&sum;F<sub>y</sub> = 0 chỉ chứa 1 ẩn T<sub>BD</sub></strong>. Viết phương trình Oy trước sẽ giải thẳng từng ẩn mà không cần thế hệ 2 phương trình!</p>`
          },
          {
            title: "Bước 4 — Lập đủ hệ PT &sum;F<sub>x</sub> = 0, &sum;F<sub>y</sub> = 0 &amp; Giải từng dòng",
            html: `<p><strong>(a) Xét cân bằng nút A (viết Oy trước để tìm ngay T<sub>AB</sub>):</strong></p>
<div class="math-lines">
  <div class="math-line">&sum;F<sub>y</sub>(A) = 0 &nbsp;&hArr;&nbsp; T<sub>AB</sub>&middot;sin60&deg; &minus; 294,3 = 0</div>
  <div class="math-line">&rArr; T<sub>AB</sub> = <span class="frac"><span class="num">294,3</span><span class="den">sin60&deg;</span></span> = <span class="frac"><span class="num">294,3</span><span class="den">0,86603</span></span> = 339,83 N &approx; 340 N</div>
  <div class="math-line">&sum;F<sub>x</sub>(A) = 0 &nbsp;&hArr;&nbsp; &minus;T<sub>AB</sub>&middot;cos60&deg; + T<sub>AE</sub> = 0</div>
  <div class="math-line">&rArr; T<sub>AE</sub> = 339,83 &times; 0,5 = 169,91 N &approx; 170 N</div>
</div>
<p><strong>(b) Xét cân bằng nút B (viết Oy trước để tìm ngay T<sub>BD</sub>):</strong></p>
<div class="math-lines">
  <div class="math-line">&sum;F<sub>y</sub>(B) = 0 &nbsp;&hArr;&nbsp; &minus;T<sub>AB</sub>&middot;sin60&deg; + <span class="frac"><span class="num">3</span><span class="den">5</span></span>&middot;T<sub>BD</sub> = 0</div>
  <div class="math-line">&rArr; 0,6&middot;T<sub>BD</sub> = 294,3 &nbsp;&rArr;&nbsp; T<sub>BD</sub> = <span class="frac"><span class="num">294,3</span><span class="den">0,6</span></span> = 490,50 N &approx; 491 N</div>
  <div class="math-line">&sum;F<sub>x</sub>(B) = 0 &nbsp;&hArr;&nbsp; &minus;T<sub>BC</sub> + T<sub>AB</sub>&middot;cos60&deg; + <span class="frac"><span class="num">4</span><span class="den">5</span></span>&middot;T<sub>BD</sub> = 0</div>
  <div class="math-line">&rArr; T<sub>BC</sub> = 169,91 + 0,8 &times; 490,50 = 169,91 + 392,40 = 562,31 N &approx; 562 N</div>
</div>`,
            explainHtml: `<p>Nhận xét thú vị: thành phần đứng của dây AB (T<sub>AB</sub>&middot;sin60&deg;) chính bằng trọng lượng 294,3 N, và thành phần ngang của nó (T<sub>AB</sub>&middot;cos60&deg;) chính bằng T<sub>AE</sub> = 169,91 N. Vì vậy ta thế thẳng hai con số này sang nút B rất nhanh và gọn.</p>`
          },
          {
            title: "Bước 5 — Kết luận chiều thực &amp; Kiểm chứng chéo",
            html: `<div class="math-lines">
  <div class="math-line">Kiểm tra tổng thể hệ (cân bằng đứng): T<sub>BD</sub>&middot;(3/5) = 490,50 &times; 0,6 = 294,3 N = W &nbsp;(đạt)</div>
  <div class="math-line">Kiểm tra tổng thể hệ (cân bằng ngang): T<sub>AE</sub> + T<sub>BD</sub>&middot;(4/5) = 169,91 + 392,40 = 562,31 N = T<sub>BC</sub> &nbsp;(đạt)</div>
</div>
<p>Tất cả 5 lực căng dây đều dương (&gt; 0) &rArr; cả 5 sợi dây đều chịu kéo hợp lý.</p>`,
            explainHtml: `<p>Cách kiểm chứng cực hay ở hệ dây: <strong>khoanh bao cả 2 nút A và B làm 1 hệ chung</strong>. Lúc đó lực nội T<sub>AB</sub> tự triệt tiêu; chỉ còn lực ngoài T<sub>BD</sub> đỡ toàn bộ trọng lượng W = 294,3 N theo phương đứng và T<sub>BC</sub> cân bằng với (T<sub>AE</sub> + T<sub>BD,x</sub>) theo phương ngang.</p>`
          }
        ],
        answer: "<span class=\"math\">T<sub>AF</sub> = 294 N; &nbsp; T<sub>AB</sub> = 340 N; &nbsp; T<sub>AE</sub> = 170 N; &nbsp; T<sub>BD</sub> = 491 N; &nbsp; T<sub>BC</sub> = 562 N</span>",
        trap: "Đừng bắt đầu từ nút B vì lúc đầu nút B có tới 3 ẩn số."
      },
      {
        id: "3-3",
        title: "Nhổ cột bằng ròng rọc B",
        topic: "Cân bằng chất điểm",
        unitSystem: "US",
        statement: "Cột có thể nhổ lên bởi lực thẳng đứng <span class=\"math\">400 lb</span>. Xác định lực P tác dụng lên dây vòng qua puli B để lôi cột ra khỏi đất.",
        steps: [
          {
            title: "Bước 1 — Đọc đề, đồng bộ đơn vị &amp; phân tích tải trọng ngoài",
            html: `<div class="math-lines">
  <div class="math-line">Lực nhổ cột thẳng đứng: F<sub>cột</sub> = 400 lb &nbsp;(hệ Anh US)</div>
  <div class="math-line">Lưu ý: lb đã là đơn vị lực &rArr; giữ nguyên 400 lb, KHÔNG nhân 32,2</div>
</div>
<p>Tại thời điểm cột vừa chớm nhổ lên khỏi đất, cột kéo ngược nút dây A hướng thẳng đứng xuống dưới với lực đúng bằng 400 lb.</p>`,
            explainHtml: `<p>Trong hệ đơn vị Anh (US Customary), <strong>lb (pound-force) là lực</strong>, không phải khối lượng (đơn vị khối lượng là slug). Rất nhiều bạn nhầm lấy 400 &times; 32,2 sẽ sai gấp 32 lần. Ngoài ra, theo Định luật III Newton, để dây kéo cột <em>lên</em> 400 lb thì cột phải kéo nút A <em>xuống</em> 400 lb.</p>`
          },
          {
            title: "Bước 2 — Giải phóng liên kết &amp; Vẽ Sơ đồ vật thể tự do (FBD)",
            html: `<p>Tách <strong>nút dây A</strong> làm chất điểm cân bằng phẳng (3 lực, <strong>2 ẩn</strong> P và T<sub>AC</sub>):</p>
<ul>
  <li>Lực kéo của cột hướng thẳng đứng xuống: <strong>400 lb</strong>.</li>
  <li>Dây AB vòng qua ròng rọc nhẵn (không ma sát) B &rArr; lực căng nhánh AB bằng đúng lực kéo <strong>T<sub>AB</sub> = P</strong> (hướng lên-trái theo tam giác tỷ lệ đứng 4, ngang 3, huyền 5).</li>
  <li>Dây AC chịu lực căng <strong>T<sub>AC</sub></strong> (hướng lên-phải, hợp phương ngang góc 30&deg;).</li>
</ul>`,
            explainHtml: `<p><strong>Tính chất vàng của ròng rọc (puli) không ma sát:</strong> một sợi dây liền mạch vắt qua puli nhẵn có <strong>cùng độ lớn lực căng dọc suốt sợi dây</strong>. Do đó ta không cần đặt ẩn riêng T<sub>AB</sub> mà thay thẳng T<sub>AB</sub> = P.</p>`
          },
          {
            title: "Bước 3 — Chọn hệ trục, quy ước dấu &amp; Bảng phân tích Lực",
            html: `<p><strong>Hệ trục &amp; quy ước dấu:</strong> Chọn trục Ox ngang sang phải (+), trục Oy thẳng đứng hướng lên (+).</p>
<div class="force-table-wrap">
  <table class="force-table">
    <thead><tr><th>Lực tại nút A</th><th>Phương chiều</th><th class="num-col">Thành phần F<sub>x</sub></th><th class="num-col">Thành phần F<sub>y</sub></th></tr></thead>
    <tbody>
      <tr><td>Lực kéo cột</td><td>Thẳng đứng xuống</td><td class="num-col">0</td><td class="num-col">&minus;400 lb</td></tr>
      <tr><td>T<sub>AB</sub> = P</td><td>Lên-trái, tỷ lệ 3 ngang / 4 đứng</td><td class="num-col">&minus;(3/5)&middot;P</td><td class="num-col">+(4/5)&middot;P</td></tr>
      <tr><td>T<sub>AC</sub></td><td>Lên-phải, 30&deg; với ngang</td><td class="num-col">+T<sub>AC</sub>&middot;cos30&deg;</td><td class="num-col">+T<sub>AC</sub>&middot;sin30&deg;</td></tr>
    </tbody>
  </table>
</div>`,
            explainHtml: `<p>Với tam giác tỷ lệ trên dây AB: cạnh <strong>ngang bằng 3</strong> &rarr; chiếu x nhân 3/5 = 0,6; cạnh <strong>đứng bằng 4</strong> &rarr; chiếu y nhân 4/5 = 0,8. Chú ý dấu: lực P kéo <em>lên-trái</em> nên F<sub>x</sub> âm (&minus;) và F<sub>y</sub> dương (+).</p>`
          },
          {
            title: "Bước 4 — Lập đủ hệ PT &sum;F<sub>x</sub> = 0, &sum;F<sub>y</sub> = 0 &amp; Giải từng dòng",
            html: `<div class="math-lines">
  <div class="math-line">&sum;F<sub>x</sub>(A) = 0 &nbsp;&hArr;&nbsp; &minus;<span class="frac"><span class="num">3</span><span class="den">5</span></span>&middot;P + T<sub>AC</sub>&middot;cos30&deg; = 0</div>
  <div class="math-line">&rArr; T<sub>AC</sub> = <span class="frac"><span class="num">0,6&middot;P</span><span class="den">cos30&deg;</span></span> = <span class="frac"><span class="num">0,6&middot;P</span><span class="den">0,86603</span></span> = 0,69282&middot;P</div>
  <div class="math-line">&sum;F<sub>y</sub>(A) = 0 &nbsp;&hArr;&nbsp; <span class="frac"><span class="num">4</span><span class="den">5</span></span>&middot;P + T<sub>AC</sub>&middot;sin30&deg; &minus; 400 = 0</div>
  <div class="math-line">Thế T<sub>AC</sub> = 0,69282&middot;P: &nbsp; 0,8&middot;P + (0,69282&middot;P)&middot;(0,5) = 400</div>
  <div class="math-line">&rArr; (0,8 + 0,34641)&middot;P = 400 &nbsp;&rArr;&nbsp; 1,14641&middot;P = 400</div>
  <div class="math-line">&rArr; P = <span class="frac"><span class="num">400</span><span class="den">1,14641</span></span> = 348,92 lb &approx; 349 lb</div>
  <div class="math-line">&rArr; T<sub>AC</sub> = 0,69282 &times; 348,92 = 241,74 lb &approx; 242 lb</div>
</div>`,
            explainHtml: `<p>Cách rút gọn khác rất tiện khi bấm máy: <strong>0,6&middot;(sin30&deg;/cos30&deg;) = 0,6&middot;tan30&deg; = 0,34641</strong>. Cả hai cách đều cho hệ số 1,14641&middot;P = 400. Kết quả P = 349 lb nhỏ hơn 400 lb là hợp lý vì dây AC cùng góp một phần lực kéo lên (120,87 lb) để nhổ cột!</p>`
          },
          {
            title: "Bước 5 — Kết luận chiều thực &amp; Kiểm chứng chéo",
            html: `<div class="math-lines">
  <div class="math-line">Kiểm tra &sum;F<sub>x</sub>(A) = &minus;0,6(348,92) + 241,74&middot;cos30&deg; = &minus;209,35 + 209,35 = 0</div>
  <div class="math-line">Kiểm tra &sum;F<sub>y</sub>(A) = 0,8(348,92) + 241,74(0,5) &minus; 400 = 279,13 + 120,87 &minus; 400 = 0</div>
</div>
<p>Cả P và T<sub>AC</sub> đều dương &rArr; đúng chiều dây chịu kéo.</p>`,
            explainHtml: `<p>Mẹo tự kiểm tra nhanh bằng trực giác: P = 349 lb lớn hơn T<sub>AC</sub> = 242 lb vì dây AB dốc đứng hơn (góc ~53,1&deg;) so với dây AC (30&deg;), nên dây AB gánh phần lớn trọng lực kéo thẳng đứng.</p>`
          }
        ],
        answer: "<span class=\"math\">P = 349 lb; &nbsp; T<sub>AC</sub> = 242 lb</span>",
        trap: "Dây qua ròng rọc nhẵn truyền nguyên lực căng P; đừng nhân 400 lb thêm với 32,2."
      },
      {
        id: "3-4",
        title: "Dầm khớp A, con lăn B, lực 500 lb &amp; ngẫu 600 lb\u00B7ft",
        topic: "Cân bằng vật rắn",
        unitSystem: "US",
        statement: "Xác định các thành phần nằm ngang và thẳng đứng của phản lực tại các liên kết trên dầm dài 15 ft (khớp A ở 0, con lăn B ở 10 ft, lực 500 lb tỷ lệ 3-4-5 tại 5 ft, ngẫu 600 lb&middot;ft CW ở đầu phải).",
        steps: [
          {
            title: "Bước 1 — Đọc đề, đồng bộ đơn vị &amp; phân tích tải trọng ngoài",
            html: `<p>Hệ dùng đơn vị Anh (<strong>lb, ft</strong>) nên giữ nguyên đơn vị tính toán. Phân tích lực xiên 500 lb tại x = 5 ft (hướng xuống-phải, tam giác tỷ lệ ngang 3, đứng 4, huyền 5):</p>
<div class="math-lines">
  <div class="math-line">F<sub>x</sub> = +500 &times; <span class="frac"><span class="num">3</span><span class="den">5</span></span> = +300 lb &nbsp;(hướng sang phải)</div>
  <div class="math-line">F<sub>y</sub> = &minus;500 &times; <span class="frac"><span class="num">4</span><span class="den">5</span></span> = &minus;400 lb &nbsp;(hướng xuống dưới)</div>
  <div class="math-line">Ngẫu lực tập trung tại đầu phải: M<sub>0</sub> = &minus;600 lb&middot;ft &nbsp;(chiều CW)</div>
</div>`,
            explainHtml: `<p>Dấu của ngẫu lực 600 lb&middot;ft là <strong>âm (&minus;)</strong> vì trên đề mũi tên cong quay <strong>cùng chiều kim đồng hồ (CW)</strong>. Lực 500 lb được tách ra F<sub>x</sub> và F<sub>y</sub> ngay từ Bước 1 để khi lập phương trình cân bằng và mômen không bao giờ bị rối.</p>`
          },
          {
            title: "Bước 2 — Giải phóng liên kết &amp; Vẽ Sơ đồ vật thể tự do (FBD)",
            html: `<p>Tách toàn bộ dầm AB (dài 15 ft) khỏi 2 gối đỡ. Theo Bảng 3-1, có <strong>3 ẩn phản lực</strong>:</p>
<ul>
  <li><strong>Khớp bản lề A (x = 0):</strong> chặn dịch chuyển ngang và đứng, cho quay tự do &rArr; <strong>2 ẩn A<sub>x</sub></strong> (giả sử sang phải) và <strong>A<sub>y</sub></strong> (giả sử hướng lên).</li>
  <li><strong>Con lăn B (x = 10 ft):</strong> chỉ chặn dịch chuyển vuông góc mặt tựa ngang &rArr; <strong>1 ẩn B<sub>y</sub></strong> (giả sử hướng lên).</li>
</ul>`,
            explainHtml: `<p>Tổng cộng có 3 ẩn số (A<sub>x</sub>, A<sub>y</sub>, B<sub>y</sub>) ứng đúng với 3 phương trình cân bằng phẳng (&sum;M = 0, &sum;F<sub>x</sub> = 0, &sum;F<sub>y</sub> = 0), nên bài toán xác định tĩnh. Chiều giả sử của A<sub>x</sub>, A<sub>y</sub>, B<sub>y</sub> cứ vẽ theo chiều dương (+x, +y); nếu giải ra dấu âm thì kết luận ngược chiều giả sử.</p>`
          },
          {
            title: "Bước 3 — Chọn hệ trục, quy ước dấu &amp; Bảng phân tích Lực – Mômen",
            html: `<p><strong>Quy ước dấu:</strong> +x sang phải, +y hướng lên, mômen quay ngược chiều kim đồng hồ (<strong>&#8634; CCW</strong>) là dương (+). <strong>Chọn tâm lấy mômen tại khớp A(0, 0)</strong> vì tại A có tới 2 ẩn (A<sub>x</sub>, A<sub>y</sub>) bị triệt tiêu ngay.</p>
<div class="force-table-wrap">
  <table class="force-table">
    <thead><tr><th>Lực / Ngẫu lực</th><th class="num-col">F<sub>x</sub> (lb)</th><th class="num-col">F<sub>y</sub> (lb)</th><th>Cánh tay đòn d &amp; Chiều quay quanh A</th><th class="num-col">Góp vào &sum;M<sub>A</sub></th></tr></thead>
    <tbody>
      <tr><td>Phản lực A<sub>x</sub> tại (0, 0)</td><td class="num-col">+A<sub>x</sub></td><td class="num-col">0</td><td>Đi qua tâm A &rArr; d = 0</td><td class="num-col">0</td></tr>
      <tr><td>Phản lực A<sub>y</sub> tại (0, 0)</td><td class="num-col">0</td><td class="num-col">+A<sub>y</sub></td><td>Đi qua tâm A &rArr; d = 0</td><td class="num-col">0</td></tr>
      <tr><td>Lực F<sub>x</sub> tại (5, 0)</td><td class="num-col">+300</td><td class="num-col">0</td><td>Đường tác dụng đi qua A &rArr; d = 0</td><td class="num-col">0</td></tr>
      <tr><td>Lực F<sub>y</sub> tại (5, 0)</td><td class="num-col">0</td><td class="num-col">&minus;400</td><td>d = 5 ft; kéo xuống phải A &rArr; CW (&minus;)</td><td class="num-col">&minus;400 &times; 5</td></tr>
      <tr><td>Phản lực B<sub>y</sub> tại (10, 0)</td><td class="num-col">0</td><td class="num-col">+B<sub>y</sub></td><td>d = 10 ft; đẩy lên phải A &rArr; CCW (+)</td><td class="num-col">+B<sub>y</sub> &times; 10</td></tr>
      <tr><td>Ngẫu lực M<sub>0</sub> (đầu phải)</td><td class="num-col">0</td><td class="num-col">0</td><td>Véctơ tự do (không nhân d), quay CW (&minus;)</td><td class="num-col">&minus;600</td></tr>
    </tbody>
  </table>
</div>`,
            explainHtml: `<p><strong>3 điều cực kỳ quan trọng cần nhìn rõ trong bảng:</strong> (1) Thành phần ngang <strong>F<sub>x</sub> = +300 lb</strong> nằm dọc đường tâm dầm nên đi thẳng qua A &rArr; mômen bằng 0. (2) Ngẫu lực <strong>600 lb&middot;ft</strong> có cột F<sub>x</sub> = 0, F<sub>y</sub> = 0 vì nó gồm cặp lực bằng nhau ngược chiều tự triệt tiêu. (3) Ngẫu lực là véctơ tự do nên <strong>cộng thẳng &minus;600</strong>, tuyệt đối không nhân thêm chiều dài dư 15 ft!</p>`
          },
          {
            title: "Bước 4 — Lập đủ hệ PT &sum;M<sub>A</sub> = 0, &sum;F<sub>x</sub> = 0, &sum;F<sub>y</sub> = 0 &amp; Giải từng dòng",
            html: `<div class="math-lines">
  <div class="math-line">&sum;M<sub>A</sub> = 0 &nbsp;&hArr;&nbsp; +B<sub>y</sub>(10) &minus; 400(5) &minus; 600 = 0</div>
  <div class="math-line">&rArr; 10&middot;B<sub>y</sub> = 2000 + 600 = 2600</div>
  <div class="math-line">&rArr; B<sub>y</sub> = <span class="frac"><span class="num">2600</span><span class="den">10</span></span> = +260 lb &nbsp;(đúng chiều giả sử: hướng lên)</div>
  <div class="math-line">&sum;F<sub>x</sub> = 0 &nbsp;&hArr;&nbsp; A<sub>x</sub> + 300 = 0</div>
  <div class="math-line">&rArr; A<sub>x</sub> = &minus;300 lb &nbsp;(dấu âm &rArr; 300 lb sang trái)</div>
  <div class="math-line">&sum;F<sub>y</sub> = 0 &nbsp;&hArr;&nbsp; A<sub>y</sub> + B<sub>y</sub> &minus; 400 = 0</div>
  <div class="math-line">&rArr; A<sub>y</sub> = 400 &minus; 260 = +140 lb &nbsp;(đúng chiều giả sử: hướng lên)</div>
</div>`,
            explainHtml: `<p>Mẹo ghim đinh kiểm tra dấu ở &sum;M<sub>A</sub>: hãy tưởng tượng bạn ghim một cái đinh tại A. Lực 400 lb kéo xuống bên phải đinh làm dầm xoay <em>thuận kim đồng hồ</em> (&minus;); lực B<sub>y</sub> đẩy lên bên phải đinh làm dầm xoay <em>ngược kim đồng hồ</em> (+). Giải ra <strong>A<sub>x</sub> = &minus;300 lb</strong> có nghĩa là khớp A thực chất phải <strong>kéo giữ dầm sang trái</strong> để chống lại lực 300 lb đẩy sang phải.</p>`
          },
          {
            title: "Bước 5 — Kết luận chiều thực &amp; Kiểm chứng chéo",
            html: `<div class="math-lines">
  <div class="math-line">Kiểm chứng quanh gối B(10, 0) &nbsp;(CCW dương):</div>
  <div class="math-line">&sum;M<sub>B</sub> = &minus;A<sub>y</sub>(10) + 400(5) &minus; 600 = &minus;140(10) + 2000 &minus; 600</div>
  <div class="math-line">&sum;M<sub>B</sub> = &minus;1400 + 2000 &minus; 600 = 0 &nbsp;(đạt tuyệt đối)</div>
</div>
<p><strong>Kết luận chiều thực:</strong> A<sub>x</sub> = 300 lb (sang trái), A<sub>y</sub> = 140 lb (hướng lên), B<sub>y</sub> = 260 lb (hướng lên).</p>`,
            explainHtml: `<p>Kiểm chứng quanh B là cách bắt lỗi dấu ngẫu lực tốt nhất: tại B, lực A<sub>y</sub> (bên trái B, đẩy lên) quay <strong>CW (&minus;)</strong>, lực 400 lb (bên trái B, kéo xuống) quay <strong>CCW (+)</strong>, còn ngẫu lực tự do vẫn là <strong>&minus;600</strong> (không đổi dù lấy mômen ở A hay B!). Tổng đúng bằng 0 là chắc chắn 100%.</p>`
          }
        ],
        answer: "<span class=\"math\">A<sub>x</sub> = 300 lb (trái); &nbsp; A<sub>y</sub> = 140 lb (lên); &nbsp; B<sub>y</sub> = 260 lb (lên)</span>",
        trap: "Độ dài dư 5 ft bên phải B không ảnh hưởng mômen của ngẫu lực tự do 600 lb&middot;ft."
      },
      {
        id: "3-5",
        title: "Dầm có tai đỡ lệch tâm 0,5 m",
        topic: "Cân bằng vật rắn",
        unitSystem: "SI",
        statement: "Xác định các thành phần phản lực tại khớp A(0, 0) và con lăn B(4, 0) của dầm chịu lực 500 N xuống và 400 N sang phải đặt tại tai đỡ (2; 0,5) m.",
        steps: [
          {
            title: "Bước 1 — Đọc đề, đồng bộ đơn vị &amp; phân tích tải trọng ngoài",
            html: `<p>Hệ dùng đơn vị SI (<strong>N, m</strong>) đồng nhất. Hai lực tác dụng cùng đặt tại đỉnh tai đỡ <strong>C(2; 0,5) m</strong>:</p>
<div class="math-lines">
  <div class="math-line">F<sub>1x</sub> = 0, &nbsp; F<sub>1y</sub> = &minus;500 N &nbsp;(tại x = 2 m, y = 0,5 m)</div>
  <div class="math-line">F<sub>2x</sub> = +400 N, &nbsp; F<sub>2y</sub> = 0 &nbsp;(tại x = 2 m, y = 0,5 m)</div>
</div>`,
            explainHtml: `<p>Điểm mấu chốt của bài này là <strong>cao độ y = 0,5 m của tai đỡ</strong>. Lực ngang 400 N không đi dọc theo trục dầm (y = 0) mà nằm <strong>cao hơn trục dầm 0,5 m</strong>, nên nó chắc chắn sinh mômen làm dầm có xu hướng lật!</p>`
          },
          {
            title: "Bước 2 — Giải phóng liên kết &amp; Vẽ Sơ đồ vật thể tự do (FBD)",
            html: `<p>Tách dầm AB cùng tai đỡ thành 1 vật rắn tự do (3 ẩn phản lực theo Bảng 3-1):</p>
<ul>
  <li><strong>Khớp bản lề A(0, 0):</strong> 2 ẩn <strong>A<sub>x</sub></strong> (giả sử sang phải) và <strong>A<sub>y</sub></strong> (giả sử hướng lên).</li>
  <li><strong>Con lăn B(4, 0):</strong> 1 ẩn <strong>B<sub>y</sub></strong> (giả sử hướng lên, vuông góc mặt tựa ngang).</li>
</ul>`,
            explainHtml: `<p>Tai đỡ gắn cứng với dầm nên ta giữ nguyên tai đỡ trong FBD (không tách rời tai đỡ), nhờ đó chỉ cần xét cân bằng 1 vật rắn duy nhất với 3 ẩn A<sub>x</sub>, A<sub>y</sub>, B<sub>y</sub>.</p>`
          },
          {
            title: "Bước 3 — Chọn hệ trục, quy ước dấu &amp; Bảng phân tích Lực – Mômen",
            html: `<p><strong>Quy ước dấu:</strong> +x sang phải, +y hướng lên, <strong>&#8634; CCW</strong> dương (+). <strong>Chọn tâm lấy mômen tại khớp A(0, 0)</strong> để triệt tiêu ngay 2 ẩn A<sub>x</sub>, A<sub>y</sub>.</p>
<div class="force-table-wrap">
  <table class="force-table">
    <thead><tr><th>Lực tác dụng</th><th class="num-col">F<sub>x</sub> (N)</th><th class="num-col">F<sub>y</sub> (N)</th><th>Cánh tay đòn d &amp; Chiều quay quanh A</th><th class="num-col">Góp vào &sum;M<sub>A</sub></th></tr></thead>
    <tbody>
      <tr><td>Phản lực A<sub>x</sub> tại (0, 0)</td><td class="num-col">+A<sub>x</sub></td><td class="num-col">0</td><td>Đi qua tâm A &rArr; d = 0</td><td class="num-col">0</td></tr>
      <tr><td>Phản lực A<sub>y</sub> tại (0, 0)</td><td class="num-col">0</td><td class="num-col">+A<sub>y</sub></td><td>Đi qua tâm A &rArr; d = 0</td><td class="num-col">0</td></tr>
      <tr><td>Lực đứng 500 N tại (2; 0,5)</td><td class="num-col">0</td><td class="num-col">&minus;500</td><td>d = 2 m (ngang); kéo xuống &rArr; CW (&minus;)</td><td class="num-col">&minus;500 &times; 2</td></tr>
      <tr><td>Lực ngang 400 N tại (2; 0,5)</td><td class="num-col">+400</td><td class="num-col">0</td><td>d = 0,5 m (đứng); đẩy phải trên A &rArr; CW (&minus;)</td><td class="num-col">&minus;400 &times; 0,5</td></tr>
      <tr><td>Phản lực B<sub>y</sub> tại (4, 0)</td><td class="num-col">0</td><td class="num-col">+B<sub>y</sub></td><td>d = 4 m (ngang); đẩy lên &rArr; CCW (+)</td><td class="num-col">+B<sub>y</sub> &times; 4</td></tr>
    </tbody>
  </table>
</div>`,
            explainHtml: `<p>Chú ý cánh tay đòn vuông góc: với <strong>lực đứng (500 N)</strong>, khoảng cách vuông góc là khoảng cách <strong>ngang (2 m)</strong>. Ngược lại, với <strong>lực ngang (400 N)</strong>, khoảng cách vuông góc là khoảng cách <strong>đứng (0,5 m)</strong>. Ghim đinh tại A, kéo 400 N sang phải ở phía trên A sẽ quay thuận kim đồng hồ (&minus;).</p>`
          },
          {
            title: "Bước 4 — Lập đủ hệ PT &sum;M<sub>A</sub> = 0, &sum;F<sub>x</sub> = 0, &sum;F<sub>y</sub> = 0 &amp; Giải từng dòng",
            html: `<div class="math-lines">
  <div class="math-line">&sum;M<sub>A</sub> = 0 &nbsp;&hArr;&nbsp; +B<sub>y</sub>(4) &minus; 500(2) &minus; 400(0,5) = 0</div>
  <div class="math-line">&rArr; 4&middot;B<sub>y</sub> = 1000 + 200 = 1200</div>
  <div class="math-line">&rArr; B<sub>y</sub> = <span class="frac"><span class="num">1200</span><span class="den">4</span></span> = +300 N &nbsp;(hướng lên)</div>
  <div class="math-line">&sum;F<sub>x</sub> = 0 &nbsp;&hArr;&nbsp; A<sub>x</sub> + 400 = 0</div>
  <div class="math-line">&rArr; A<sub>x</sub> = &minus;400 N &nbsp;(dấu âm &rArr; 400 N sang trái)</div>
  <div class="math-line">&sum;F<sub>y</sub> = 0 &nbsp;&hArr;&nbsp; A<sub>y</sub> + B<sub>y</sub> &minus; 500 = 0</div>
  <div class="math-line">&rArr; A<sub>y</sub> = 500 &minus; 300 = +200 N &nbsp;(hướng lên)</div>
</div>`,
            explainHtml: `<p>Nhờ tai đỡ lệch tâm, lực ngang 400 N tạo thêm mômen lật 200 N&middot;m về phía phải, nên gối B phải gánh thêm 200 / 4 = 50 N (từ 250 N tăng lên <strong>300 N</strong>) và gối A giảm từ 250 N xuống <strong>200 N</strong>. Đây là cách kiểm tra nhanh bằng vật lý cực hiệu quả!</p>`
          },
          {
            title: "Bước 5 — Kết luận chiều thực &amp; Kiểm chứng chéo",
            html: `<div class="math-lines">
  <div class="math-line">Kiểm chứng quanh gối B(4, 0) &nbsp;(CCW dương):</div>
  <div class="math-line">&sum;M<sub>B</sub> = &minus;A<sub>y</sub>(4) + 500(2) &minus; 400(0,5) = &minus;200(4) + 1000 &minus; 200</div>
  <div class="math-line">&sum;M<sub>B</sub> = &minus;800 + 1000 &minus; 200 = 0 &nbsp;(đạt tuyệt đối)</div>
</div>
<p><strong>Kết luận chiều thực:</strong> A<sub>x</sub> = 400 N (sang trái), A<sub>y</sub> = 200 N (hướng lên), B<sub>y</sub> = 300 N (hướng lên).</p>`,
            explainHtml: `<p>Tổng lực đứng hai gối chịu là 200 + 300 = 500 N (bằng đúng tải đứng 500 N), nhưng B chịu lớn hơn A đúng 100 N nhờ hiệu ứng đòn bẩy của lực ngang 400 N đặt cao 0,5 m.</p>`
          }
        ],
        answer: "<span class=\"math\">A<sub>x</sub> = 400 N (trái); &nbsp; A<sub>y</sub> = 200 N (lên); &nbsp; B<sub>y</sub> = 300 N (lên)</span>",
        trap: "Quên nhân cánh tay đòn 0,5 m của lực ngang 400 N sẽ ra sai B<sub>y</sub> = 250 N."
      },
      {
        id: "3-6",
        title: "Khung gãy khúc ngàm tại A",
        topic: "Liên kết ngàm",
        unitSystem: "SI",
        statement: "Xác định các thành phần phản lực tại liên kết ngàm A (thanh xiên 3 m nghiêng 60&deg;, đoạn ngang 3 m chịu ba lực 200 N và lực 400 N nghiêng 30&deg;).",
        steps: [
          {
            title: "Bước 1 — Đọc đề, đồng bộ đơn vị &amp; phân tích tải trọng ngoài",
            html: `<p>Hệ dùng đơn vị SI (<strong>N, m</strong>). Đặt gốc tọa độ tại ngàm <strong>A(0, 0)</strong>, tính tọa độ các điểm đặt lực:</p>
<div class="math-lines">
  <div class="math-line">Đỉnh khuỷu: &nbsp; x<sub>k</sub> = 3&middot;cos60&deg; = 1,50 m; &nbsp; h = 3&middot;sin60&deg; = 2,5981 m</div>
  <div class="math-line">Ba lực đứng 200 N hướng xuống tại x = 2,5 m; 3,5 m; 4,5 m (cùng y = h)</div>
  <div class="math-line">Lực 400 N tại đầu phải C(4,5; h), xuống-phải 30&deg; với ngang:</div>
  <div class="math-line">F<sub>4x</sub> = +400&middot;cos30&deg; = +346,41 N; &nbsp; F<sub>4y</sub> = &minus;400&middot;sin30&deg; = &minus;200,00 N</div>
</div>`,
            explainHtml: `<p>Đoạn thanh ngang dài 3 m bắt đầu từ <strong>đỉnh khuỷu (x = 1,5 m)</strong>, không phải từ x = 0. Do đó các lực cách khuỷu 1 m, 2 m, 3 m sẽ có hoành độ lần lượt là 1,5 + 1 = 2,5 m; 1,5 + 2 = 3,5 m và 1,5 + 3 = <strong>4,5 m</strong>.</p>`
          },
          {
            title: "Bước 2 — Giải phóng liên kết &amp; Vẽ Sơ đồ vật thể tự do (FBD)",
            html: `<p>Tách toàn bộ khung gãy khúc khỏi tường tại ngàm A. Theo Bảng 3-1, <strong>liên kết ngàm phẳng khóa cứng cả 3 bậc tự do</strong> nên sinh ra đúng <strong>3 ẩn phản lực</strong> tại A(0, 0):</p>
<ul>
  <li><strong>A<sub>x</sub></strong> (lực ngang, giả sử sang phải),</li>
  <li><strong>A<sub>y</sub></strong> (lực đứng, giả sử hướng lên),</li>
  <li><strong>M<sub>A</sub></strong> (mômen ngàm chống xoay, giả sử quay ngược chiều kim đồng hồ <strong>&#8634; CCW</strong>).</li>
</ul>`,
            explainHtml: `<p>Khác với khớp bản lề (cho quay tự do nên M = 0), <strong>ngàm</strong> giữ thanh cứng không quay được nên bắt buộc phải vẽ thêm ẩn mômen <strong>M<sub>A</sub></strong>. Nếu quên vẽ M<sub>A</sub>, khung sẽ không thể cân bằng mômen do các lực tải trọng bên phải kéo xuống.</p>`
          },
          {
            title: "Bước 3 — Chọn hệ trục, quy ước dấu &amp; Bảng phân tích Lực – Mômen",
            html: `<p><strong>Quy ước dấu:</strong> +x sang phải, +y hướng lên, <strong>&#8634; CCW</strong> dương (+). <strong>Chọn tâm lấy mômen tại ngàm A(0, 0)</strong> để khử ngay 2 ẩn lực A<sub>x</sub>, A<sub>y</sub> và tìm thẳng M<sub>A</sub>.</p>
<div class="force-table-wrap">
  <table class="force-table">
    <thead><tr><th>Lực / Ngẫu lực</th><th class="num-col">F<sub>x</sub> (N)</th><th class="num-col">F<sub>y</sub> (N)</th><th>Cánh tay đòn d &amp; Chiều quay quanh A</th><th class="num-col">Góp vào &sum;M<sub>A</sub></th></tr></thead>
    <tbody>
      <tr><td>Phản lực A<sub>x</sub> tại (0, 0)</td><td class="num-col">+A<sub>x</sub></td><td class="num-col">0</td><td>Đi qua tâm A &rArr; d = 0</td><td class="num-col">0</td></tr>
      <tr><td>Phản lực A<sub>y</sub> tại (0, 0)</td><td class="num-col">0</td><td class="num-col">+A<sub>y</sub></td><td>Đi qua tâm A &rArr; d = 0</td><td class="num-col">0</td></tr>
      <tr><td>Mômen ngàm M<sub>A</sub></td><td class="num-col">0</td><td class="num-col">0</td><td>Véctơ tự do, giả sử CCW (+)</td><td class="num-col">+M<sub>A</sub></td></tr>
      <tr><td>3 lực 200 N tại x = 2,5; 3,5; 4,5</td><td class="num-col">0</td><td class="num-col">&minus;600</td><td>d = 2,5; 3,5; 4,5 m (ngang); quay CW (&minus;)</td><td class="num-col">&minus;200(2,5+3,5+4,5)</td></tr>
      <tr><td>F<sub>4y</sub> tại C(4,5; 2,5981)</td><td class="num-col">0</td><td class="num-col">&minus;200</td><td>d = 4,5 m (ngang); kéo xuống &rArr; CW (&minus;)</td><td class="num-col">&minus;200 &times; 4,5</td></tr>
      <tr><td>F<sub>4x</sub> tại C(4,5; 2,5981)</td><td class="num-col">+346,41</td><td class="num-col">0</td><td>d = 2,5981 m (đứng); đẩy phải trên A &rArr; CW (&minus;)</td><td class="num-col">&minus;346,41 &times; 2,5981</td></tr>
    </tbody>
  </table>
</div>`,
            explainHtml: `<p>Tất cả 4 tải trọng ngoài (ba lực 200 N, F<sub>4y</sub>, F<sub>4x</sub>) đều có xu hướng bẻ khung quay <strong>thuận kim đồng hồ (CW, âm &minus;)</strong> quanh ngàm A. Vì vậy mômen ngàm M<sub>A</sub> phải chống lại bằng chiều ngược kim đồng hồ (CCW, dương +).</p>`
          },
          {
            title: "Bước 4 — Lập đủ hệ PT &sum;F<sub>x</sub> = 0, &sum;F<sub>y</sub> = 0, &sum;M<sub>A</sub> = 0 &amp; Giải từng dòng",
            html: `<div class="math-lines">
  <div class="math-line">&sum;F<sub>x</sub> = 0 &nbsp;&hArr;&nbsp; A<sub>x</sub> + 346,41 = 0</div>
  <div class="math-line">&rArr; A<sub>x</sub> = &minus;346,41 N &nbsp;(dấu âm &rArr; 346 N sang trái)</div>
  <div class="math-line">&sum;F<sub>y</sub> = 0 &nbsp;&hArr;&nbsp; A<sub>y</sub> &minus; 200 &minus; 200 &minus; 200 &minus; 200 = 0</div>
  <div class="math-line">&rArr; A<sub>y</sub> = +800 N &nbsp;(hướng lên)</div>
  <div class="math-line">&sum;M<sub>A</sub> = 0 &nbsp;&hArr;&nbsp; M<sub>A</sub> &minus; 200(2,5) &minus; 200(3,5) &minus; 200(4,5) &minus; 200(4,5) &minus; 346,41(2,5981) = 0</div>
  <div class="math-line">&rArr; M<sub>A</sub> = 500 + 700 + 900 + 900 + 900 = +3900 N&middot;m = +3,90 kN&middot;m &nbsp;(CCW)</div>
</div>`,
            explainHtml: `<p>Kiểm chứng con số đẹp <strong>900 N&middot;m</strong> của F<sub>4x</sub>: <strong>(400&middot;cos30&deg;) &times; (3&middot;sin60&deg;) = 1200 &times; (&radic;3/2) &times; (&radic;3/2) = 1200 &times; 3/4 = 900 N&middot;m</strong> chính xác tuyệt đối! Nhờ giữ giá trị lượng giác nên không bị lệch do làm tròn.</p>`
          },
          {
            title: "Bước 5 — Kết luận chiều thực &amp; Kiểm chứng chéo",
            html: `<div class="math-lines">
  <div class="math-line">Kiểm chứng quanh đầu phải C(4,5; 2,5981) &nbsp;(CCW dương; tải 200 N tại C và 400 N đi qua C nên d = 0):</div>
  <div class="math-line">&sum;M<sub>C</sub> = +M<sub>A</sub> &minus; A<sub>y</sub>(4,5) &minus; |A<sub>x</sub>|(2,5981) + 200(2,0) + 200(1,0)</div>
  <div class="math-line">&sum;M<sub>C</sub> = +3900 &minus; 800(4,5) &minus; 346,41(2,5981) + 400 + 200</div>
  <div class="math-line">&sum;M<sub>C</sub> = +3900 &minus; 3600 &minus; 900 + 400 + 200 = 0 &nbsp;(đạt tuyệt đối)</div>
</div>
<p><strong>Kết luận chiều thực:</strong> A<sub>x</sub> = 346 N (sang trái), A<sub>y</sub> = 800 N (hướng lên), M<sub>A</sub> = 3,90 kN&middot;m (chiều CCW).</p>`,
            explainHtml: `<p>Chú ý dấu của <strong>A<sub>x</sub></strong> khi kiểm chứng quanh C: lực thực |A<sub>x</sub>| = 346,41 N hướng <em>sang trái</em> và nằm <em>bên dưới C</em> một đoạn 2,5981 m. Ghim đinh tại C rồi kéo sang trái ở phía dưới đinh sẽ quay <strong>thuận kim đồng hồ (CW, âm &minus;)</strong> &rArr; &minus;900 N&middot;m.</p>`
          }
        ],
        answer: "<span class=\"math\">A<sub>x</sub> = 346 N (trái); &nbsp; A<sub>y</sub> = 800 N (lên); &nbsp; M<sub>A</sub> = 3,90 kN&middot;m (CCW)</span>",
        trap: "Hoành độ các lực trên đoạn ngang phải cộng thêm phần hình chiếu ngang 1,5 m của thanh xiên."
      },
      {
        id: "3-7",
        title: "Dầm nối dây cáp vắt qua puli C",
        topic: "Puli &amp; Dây cáp",
        unitSystem: "US",
        statement: "Xác định lực căng T trong cáp và phản lực khớp A của dầm 12 ft (móc D tại 4 ft, lực 300 lb tại 8 ft, ngẫu 600 lb&middot;ft CW tại B ở 12 ft, puli C ở (4, 6) ft).",
        steps: [
          {
            title: "Bước 1 — Đọc đề, đồng bộ đơn vị &amp; phân tích tải trọng ngoài",
            html: `<p>Hệ dùng đơn vị Anh (<strong>lb, ft</strong>). Đặt gốc tọa độ tại khớp <strong>A(0, 0)</strong>. Xét sợi dây cáp liên tục D &rarr; C &rarr; B vắt qua puli nhẵn C(4, 6) ft (cùng lực căng <strong>T</strong> trên cả hai nhánh):</p>
<div class="math-lines">
  <div class="math-line">Nhánh DC (từ D(4,0) lên C(4,6)): &nbsp; T<sub>Dx</sub> = 0; &nbsp; T<sub>Dy</sub> = +T &nbsp;(thẳng đứng lên)</div>
  <div class="math-line">Nhánh BC (từ B(12,0) lên-trái về C(4,6)): &nbsp; &Delta;x = &minus;8 ft, &Delta;y = +6 ft, L = 10 ft &nbsp;(tỷ lệ 3-4-5)</div>
  <div class="math-line">T<sub>Bx</sub> = &minus;<span class="frac"><span class="num">4</span><span class="den">5</span></span>&middot;T = &minus;0,8&middot;T; &nbsp; T<sub>By</sub> = +<span class="frac"><span class="num">3</span><span class="den">5</span></span>&middot;T = +0,6&middot;T</div>
  <div class="math-line">Tải trọng ngoài: &nbsp; F<sub>y</sub> = &minus;300 lb tại (8, 0); &nbsp; ngẫu M<sub>0</sub> = &minus;600 lb&middot;ft (CW) tại B</div>
</div>`,
            explainHtml: `<p><strong>Bẫy lớn nhất của bài này:</strong> cùng một sợi dây vắt qua puli C được móc vào dầm ở <strong>cả điểm D và điểm B</strong>. Vì vậy khi cắt tách FBD dầm AB, dây tác dụng <strong>2 lực kéo T riêng biệt</strong> lên dầm (1 lực thẳng đứng lên tại D, 1 lực kéo xiên lên-trái tại B) — tuyệt đối không bỏ sót điểm D!</p>`
          },
          {
            title: "Bước 2 — Giải phóng liên kết &amp; Vẽ Sơ đồ vật thể tự do (FBD)",
            html: `<p>Cắt rời dầm AB (dài 12 ft) khỏi khớp A và cắt ngang cả 2 nhánh dây DC, BC. Tổng cộng có <strong>3 ẩn số</strong>:</p>
<ul>
  <li><strong>Khớp bản lề A(0, 0):</strong> 2 ẩn <strong>A<sub>x</sub></strong> (giả sử sang phải) và <strong>A<sub>y</sub></strong> (giả sử hướng lên).</li>
  <li><strong>Hai nhánh dây qua puli nhẵn C:</strong> cùng chung <strong>1 ẩn lực căng T</strong> (tại D và tại B, đều hướng kéo ra khỏi dầm).</li>
</ul>`,
            explainHtml: `<p>Ròng rọc (puli) không ma sát chỉ đổi hướng sợi dây chứ không đổi độ lớn lực căng, nên hai nhánh D-C và B-C dùng chung đúng 1 ẩn <strong>T</strong>. Cộng thêm 2 ẩn tại khớp A là đúng 3 ẩn cho 3 phương trình cân bằng phẳng.</p>`
          },
          {
            title: "Bước 3 — Chọn hệ trục, quy ước dấu &amp; Bảng phân tích Lực – Mômen",
            html: `<p><strong>Quy ước dấu:</strong> +x sang phải, +y hướng lên, <strong>&#8634; CCW</strong> dương (+). <strong>Chọn tâm lấy mômen tại khớp A(0, 0)</strong> để triệt tiêu ngay A<sub>x</sub>, A<sub>y</sub>.</p>
<div class="force-table-wrap">
  <table class="force-table">
    <thead><tr><th>Lực / Ngẫu lực</th><th class="num-col">F<sub>x</sub> (lb)</th><th class="num-col">F<sub>y</sub> (lb)</th><th>Cánh tay đòn d &amp; Chiều quay quanh A</th><th class="num-col">Góp vào &sum;M<sub>A</sub></th></tr></thead>
    <tbody>
      <tr><td>Phản lực A<sub>x</sub>, A<sub>y</sub> tại (0, 0)</td><td class="num-col">+A<sub>x</sub></td><td class="num-col">+A<sub>y</sub></td><td>Đi qua tâm A &rArr; d = 0</td><td class="num-col">0</td></tr>
      <tr><td>Dây T tại D(4, 0)</td><td class="num-col">0</td><td class="num-col">+T</td><td>d = 4 ft; kéo lên phải A &rArr; CCW (+)</td><td class="num-col">+4&middot;T</td></tr>
      <tr><td>Tải 300 lb tại (8, 0)</td><td class="num-col">0</td><td class="num-col">&minus;300</td><td>d = 8 ft; kéo xuống phải A &rArr; CW (&minus;)</td><td class="num-col">&minus;300 &times; 8</td></tr>
      <tr><td>Dây T<sub>Bx</sub> tại B(12, 0)</td><td class="num-col">&minus;0,8&middot;T</td><td class="num-col">0</td><td>Đi dọc đường tâm dầm qua A &rArr; d = 0</td><td class="num-col">0</td></tr>
      <tr><td>Dây T<sub>By</sub> tại B(12, 0)</td><td class="num-col">0</td><td class="num-col">+0,6&middot;T</td><td>d = 12 ft; kéo lên phải A &rArr; CCW (+)</td><td class="num-col">+12(0,6&middot;T)</td></tr>
      <tr><td>Ngẫu lực M<sub>0</sub> tại B</td><td class="num-col">0</td><td class="num-col">0</td><td>Véctơ tự do (không nhân 12), CW (&minus;)</td><td class="num-col">&minus;600</td></tr>
    </tbody>
  </table>
</div>`,
            explainHtml: `<p>Nhìn bảng thấy rõ: ở đầu B, thành phần ngang <strong>T<sub>Bx</sub> = &minus;0,8&middot;T</strong> đi xuyên qua khớp A nên có mômen bằng 0; chỉ có <strong>T<sub>By</sub> = +0,6&middot;T</strong> tạo mômen +7,2&middot;T. Cộng với +4&middot;T tại D ta được tổng hệ số mômen bằng <strong>11,2&middot;T</strong>.</p>`
          },
          {
            title: "Bước 4 — Lập đủ hệ PT &sum;M<sub>A</sub> = 0, &sum;F<sub>x</sub> = 0, &sum;F<sub>y</sub> = 0 &amp; Giải từng dòng",
            html: `<div class="math-lines">
  <div class="math-line">&sum;M<sub>A</sub> = 0 &nbsp;&hArr;&nbsp; +4&middot;T + 12(0,6&middot;T) &minus; 300(8) &minus; 600 = 0</div>
  <div class="math-line">&rArr; (4 + 7,2)&middot;T = 2400 + 600 = 3000</div>
  <div class="math-line">&rArr; 11,2&middot;T = 3000 &nbsp;&rArr;&nbsp; T = <span class="frac"><span class="num">3000</span><span class="den">11,2</span></span> = 267,86 lb &approx; 268 lb</div>
  <div class="math-line">&sum;F<sub>x</sub> = 0 &nbsp;&hArr;&nbsp; A<sub>x</sub> &minus; 0,8&middot;T = 0</div>
  <div class="math-line">&rArr; A<sub>x</sub> = 0,8 &times; 267,86 = +214,29 lb &approx; 214 lb &nbsp;(sang phải)</div>
  <div class="math-line">&sum;F<sub>y</sub> = 0 &nbsp;&hArr;&nbsp; A<sub>y</sub> + T + 0,6&middot;T &minus; 300 = 0</div>
  <div class="math-line">&rArr; A<sub>y</sub> = 300 &minus; 1,6 &times; 267,86 = 300 &minus; 428,57 = &minus;128,57 lb &nbsp;(dấu âm &rArr; 129 lb hướng xuống)</div>
</div>`,
            explainHtml: `<p><strong>Tại sao A<sub>y</sub> lại âm (hướng xuống)?</strong> Vì tổng lực nâng lên của hai nhánh dây là 1,6&middot;T = <strong>428,57 lb</strong>, lớn hơn hẳn lực tải 300 lb kéo xuống (dây phải kéo mạnh để chống thêm ngẫu 600 lb&middot;ft CW). Nên khớp A phải <strong>ghì dầm xuống 129 lb</strong> để dầm không bị nhấc bổng lên.</p>`
          },
          {
            title: "Bước 5 — Kết luận chiều thực &amp; Kiểm chứng chéo",
            html: `<div class="math-lines">
  <div class="math-line">Kiểm chứng quanh đầu phải B(12, 0) &nbsp;(CCW dương; dùng A<sub>y</sub> hướng xuống 128,57 lb):</div>
  <div class="math-line">&sum;M<sub>B</sub> = +|A<sub>y</sub>|(12) &minus; T(8) + 300(4) &minus; 600</div>
  <div class="math-line">&sum;M<sub>B</sub> = +128,57(12) &minus; 267,86(8) + 1200 &minus; 600</div>
  <div class="math-line">&sum;M<sub>B</sub> = +1542,84 &minus; 2142,88 + 1200 &minus; 600 &approx; 0 &nbsp;(đạt; sai số 0,04 do làm tròn 5 chữ số)</div>
</div>
<p><strong>Kết luận chiều thực:</strong> T = 268 lb (chịu kéo), A<sub>x</sub> = 214 lb (sang phải), A<sub>y</sub> = 129 lb (hướng xuống).</p>`,
            explainHtml: `<p>Khi thế vào &sum;M<sub>B</sub>, lực <strong>A<sub>y</sub> thực hướng xuống bên trái B</strong> nên quay <strong>CCW (+)</strong>; lực <strong>T tại D hướng lên bên trái B</strong> nên quay <strong>CW (&minus;)</strong>; tải 300 lb hướng xuống bên trái B quay <strong>CCW (+)</strong>; ngẫu tự do vẫn là <strong>&minus;600</strong>.</p>`
          }
        ],
        answer: "<span class=\"math\">T = 268 lb; &nbsp; A<sub>x</sub> = 214 lb (phải); &nbsp; A<sub>y</sub> = 129 lb (xuống)</span>",
        trap: "Rất dễ quên lực căng T tác dụng tại điểm D hoặc quên thành phần đứng 3/5&middot;T tại B."
      },
      {
        id: "3-8",
        title: "Cần uốn chữ L có con chạy A trên dốc 30\u00B0",
        topic: "Con chạy mặt nghiêng",
        unitSystem: "US",
        statement: "Xác định phản lực tại con chạy A trên mái dốc 30&deg; và khớp nối B của cần uốn chịu ngẫu 800 lb&middot;ft (CCW) và lực 390 lb (tỷ lệ 5-12-13) tại góc uốn.",
        steps: [
          {
            title: "Bước 1 — Đọc đề, đồng bộ đơn vị &amp; phân tích tải trọng ngoài",
            html: `<p>Hệ dùng đơn vị Anh (<strong>lb, ft</strong>) nên giữ nguyên đơn vị. Đặt gốc tại khớp <strong>B(0, 0)</strong>; góc uốn C ở <strong>(0, 3) ft</strong> và con chạy A ở <strong>(&minus;12, 3) ft</strong>. Phân tích lực 390 lb (hướng xuống-trái, tam giác ngang 5, đứng 12, huyền 13):</p>
<div class="math-lines">
  <div class="math-line">F<sub>x</sub> = &minus;390 &times; <span class="frac"><span class="num">5</span><span class="den">13</span></span> = &minus;150 lb &nbsp;(sang trái, tại C(0, 3))</div>
  <div class="math-line">F<sub>y</sub> = &minus;390 &times; <span class="frac"><span class="num">12</span><span class="den">13</span></span> = &minus;360 lb &nbsp;(hướng xuống, tại C(0, 3))</div>
  <div class="math-line">Ngẫu lực tập trung trên thanh: &nbsp; M<sub>0</sub> = +800 lb&middot;ft &nbsp;(chiều CCW)</div>
</div>`,
            explainHtml: `<p>Vì <strong>390 / 13 = 30</strong> là số nguyên tròn đẹp nên F<sub>x</sub> = &minus;150 lb và F<sub>y</sub> = &minus;360 lb chính xác tuyệt đối. Ngẫu lực 800 lb&middot;ft mang dấu <strong>dương (+)</strong> vì mũi tên quay ngược chiều kim đồng hồ (CCW).</p>`
          },
          {
            title: "Bước 2 — Giải phóng liên kết &amp; Vẽ Sơ đồ vật thể tự do (FBD)",
            html: `<p>Tách cần uốn chữ L khỏi mái dốc và khớp B (3 ẩn theo Bảng 3-1):</p>
<ul>
  <li><strong>Con chạy (mặt nhẵn) A(&minus;12, 3):</strong> <strong>1 ẩn pháp tuyến N<sub>A</sub></strong> vuông góc mái dốc. Mái dốc nghiêng 30&deg; dốc xuống sang phải &rArr; pháp tuyến N<sub>A</sub> hướng <strong>lên-phải, hợp phương đứng góc 30&deg;</strong>:
    <br><span class="math">N<sub>Ax</sub> = +N<sub>A</sub>&middot;sin30&deg;</span> &nbsp;và&nbsp; <span class="math">N<sub>Ay</sub> = +N<sub>A</sub>&middot;cos30&deg;</span>.</li>
  <li><strong>Khớp bản lề B(0, 0):</strong> <strong>2 ẩn B<sub>x</sub></strong> (giả sử sang phải) và <strong>B<sub>y</sub></strong> (giả sử hướng lên).</li>
</ul>`,
            explainHtml: `<p><strong>Mẹo hình học không bao giờ sai:</strong> mặt phẳng nghiêng góc 30&deg; so với <em>phương ngang</em> thì đường vuông góc (pháp tuyến N<sub>A</sub>) của nó nghiêng đúng góc 30&deg; so với <em>phương đứng</em>! Do đó chiếu lên trục đứng y dùng <strong>cos30&deg;</strong>, chiếu lên trục ngang x dùng <strong>sin30&deg;</strong>.</p>`
          },
          {
            title: "Bước 3 — Chọn hệ trục, quy ước dấu &amp; Bảng phân tích Lực – Mômen",
            html: `<p><strong>Quy ước dấu:</strong> +x sang phải, +y hướng lên, <strong>&#8634; CCW</strong> dương (+). <strong>Chọn tâm lấy mômen tại khớp B(0, 0)</strong> để triệt tiêu ngay 2 ẩn B<sub>x</sub>, B<sub>y</sub> (và cả thành phần đứng F<sub>y</sub> = &minus;360 lb!).</p>
<div class="force-table-wrap">
  <table class="force-table">
    <thead><tr><th>Lực / Ngẫu lực</th><th class="num-col">F<sub>x</sub> (lb)</th><th class="num-col">F<sub>y</sub> (lb)</th><th>Cánh tay đòn d &amp; Chiều quay quanh B</th><th class="num-col">Góp vào &sum;M<sub>B</sub></th></tr></thead>
    <tbody>
      <tr><td>Phản lực B<sub>x</sub>, B<sub>y</sub> tại (0, 0)</td><td class="num-col">+B<sub>x</sub></td><td class="num-col">+B<sub>y</sub></td><td>Đi qua tâm B &rArr; d = 0</td><td class="num-col">0</td></tr>
      <tr><td>F<sub>y</sub> tại góc C(0, 3)</td><td class="num-col">0</td><td class="num-col">&minus;360</td><td>Thẳng đứng đi qua B &rArr; d = 0</td><td class="num-col">0</td></tr>
      <tr><td>F<sub>x</sub> tại góc C(0, 3)</td><td class="num-col">&minus;150</td><td class="num-col">0</td><td>d = 3 ft (đứng); kéo trái trên B &rArr; CCW (+)</td><td class="num-col">+150 &times; 3</td></tr>
      <tr><td>Ngẫu lực M<sub>0</sub></td><td class="num-col">0</td><td class="num-col">0</td><td>Véctơ tự do (không nhân d), CCW (+)</td><td class="num-col">+800</td></tr>
      <tr><td>N<sub>Ay</sub> tại A(&minus;12, 3)</td><td class="num-col">0</td><td class="num-col">+N<sub>A</sub>cos30&deg;</td><td>d = 12 ft (ngang); đẩy lên trái B &rArr; CW (&minus;)</td><td class="num-col">&minus;12&middot;N<sub>A</sub>cos30&deg;</td></tr>
      <tr><td>N<sub>Ax</sub> tại A(&minus;12, 3)</td><td class="num-col">+N<sub>A</sub>sin30&deg;</td><td class="num-col">0</td><td>d = 3 ft (đứng); đẩy phải trên B &rArr; CW (&minus;)</td><td class="num-col">&minus;3&middot;N<sub>A</sub>sin30&deg;</td></tr>
    </tbody>
  </table>
</div>`,
            explainHtml: `<p><strong>Hãy kiểm tra dấu quay của N<sub>Ax</sub> và N<sub>Ay</sub> bằng cách ghim đinh tại B(0, 0):</strong> Điểm A ở <em>bên trái</em> và <em>phía trên</em> B. Đẩy lên (N<sub>Ay</sub>) ở bên trái B làm cần xoay <strong>CW (&minus;)</strong>; đẩy sang phải (N<sub>Ax</sub>) ở phía trên B cũng làm cần xoay <strong>CW (&minus;)</strong>! Hai thành phần đều quay CW nên cùng mang dấu trừ.</p>`
          },
          {
            title: "Bước 4 — Lập đủ hệ PT &sum;M<sub>B</sub> = 0, &sum;F<sub>x</sub> = 0, &sum;F<sub>y</sub> = 0 &amp; Giải từng dòng",
            html: `<div class="math-lines">
  <div class="math-line">&sum;M<sub>B</sub> = 0 &nbsp;&hArr;&nbsp; +800 + 150(3) &minus; (N<sub>A</sub>&middot;cos30&deg;)(12) &minus; (N<sub>A</sub>&middot;sin30&deg;)(3) = 0</div>
  <div class="math-line">&rArr; 1250 &minus; (10,3923 + 1,5000)&middot;N<sub>A</sub> = 0</div>
  <div class="math-line">&rArr; 11,8923&middot;N<sub>A</sub> = 1250 &nbsp;&rArr;&nbsp; N<sub>A</sub> = <span class="frac"><span class="num">1250</span><span class="den">11,8923</span></span> = 105,11 lb &approx; 105 lb</div>
  <div class="math-line">&sum;F<sub>x</sub> = 0 &nbsp;&hArr;&nbsp; B<sub>x</sub> + N<sub>A</sub>&middot;sin30&deg; &minus; 150 = 0</div>
  <div class="math-line">&rArr; B<sub>x</sub> = 150 &minus; 105,11(0,5) = 150 &minus; 52,55 = +97,45 lb &approx; 97,4 lb &nbsp;(sang phải)</div>
  <div class="math-line">&sum;F<sub>y</sub> = 0 &nbsp;&hArr;&nbsp; B<sub>y</sub> + N<sub>A</sub>&middot;cos30&deg; &minus; 360 = 0</div>
  <div class="math-line">&rArr; B<sub>y</sub> = 360 &minus; 105,11(0,86603) = 360 &minus; 91,03 = +268,97 lb &approx; 269 lb &nbsp;(hướng lên)</div>
</div>`,
            explainHtml: `<p>Mọi ẩn N<sub>A</sub>, B<sub>x</sub>, B<sub>y</sub> đều ra dương (+), chứng tỏ chiều giả sử trên FBD hoàn toàn trùng chiều thực (đặc biệt <strong>N<sub>A</sub> &gt; 0</strong> chứng tỏ con chạy thực sự tì ép vào mái dốc chứ không bị nhấc rời khỏi mái!).</p>`
          },
          {
            title: "Bước 5 — Kết luận chiều thực &amp; Kiểm chứng chéo",
            html: `<div class="math-lines">
  <div class="math-line">Kiểm chứng quanh con chạy A(&minus;12, 3) &nbsp;(CCW dương; N<sub>A</sub> và F<sub>x</sub> đi qua A nên d = 0):</div>
  <div class="math-line">&sum;M<sub>A</sub> = +800 &minus; 360(12) + B<sub>y</sub>(12) + B<sub>x</sub>(3)</div>
  <div class="math-line">&sum;M<sub>A</sub> = +800 &minus; 4320 + 268,97(12) + 97,45(3)</div>
  <div class="math-line">&sum;M<sub>A</sub> = +800 &minus; 4320 + 3227,64 + 292,35 = &minus;0,01 &approx; 0 &nbsp;(đạt)</div>
</div>
<p><strong>Kết luận chiều thực:</strong> N<sub>A</sub> = 105 lb (hướng lên-phải, vuông góc mặt dốc 30&deg;), B<sub>x</sub> = 97,4 lb (sang phải), B<sub>y</sub> = 269 lb (hướng lên).</p>`,
            explainHtml: `<p><strong>Chú ý dấu của B<sub>x</sub>(3) quanh tâm A:</strong> khớp B nằm <em>dưới</em> đường ngang qua A đúng 3 ft, và lực B<sub>x</sub> đẩy <em>sang phải</em>. Ghim đinh tại A rồi đẩy sang phải ở phía dưới đinh &rArr; quay <strong>ngược chiều kim đồng hồ (CCW, dương +)</strong>. Sai số &minus;0,01 chỉ do làm tròn số thập phân ở bước thế.</p>`
          }
        ],
        answer: "<span class=\"math\">N<sub>A</sub> = 105 lb (lên-phải, &perp; dốc); &nbsp; B<sub>x</sub> = 97,4 lb (phải); &nbsp; B<sub>y</sub> = 269 lb (lên)</span>",
        trap: "Nhầm chiều quay ngẫu 800 lb&middot;ft (bài này quay CCW là +800) hoặc quên cánh tay đòn 3 ft của N<sub>Ax</sub>."
      },
      {
        id: "3-9",
        title: "Cần nghiêng 30\u00B0 neo dây cáp CB",
        topic: "Cân bằng vật rắn",
        unitSystem: "SI",
        statement: "Tính lực căng cáp CB (tỷ lệ đứng 3, ngang 4, huyền 5) và phản lực chốt A trên cần nghiêng 30&deg; chịu <span class=\"math\">F<sub>1</sub> = 800 N</span> (cách A 1,5 m) và <span class=\"math\">F<sub>2</sub> = 350 N</span> (tại đầu B cách A 2,5 m).",
        steps: [
          {
            title: "Bước 1 — Đọc đề, đồng bộ đơn vị &amp; phân tích tải trọng ngoài",
            html: `<p>Hệ dùng đơn vị SI (<strong>N, m</strong>). Đặt gốc tọa độ tại chốt <strong>A(0, 0)</strong>; cần AB dài 2,5 m nghiêng lên-phải góc 30&deg; so với phương ngang:</p>
<div class="math-lines">
  <div class="math-line">Điểm D (cách A 1,5 m): &nbsp; x<sub>D</sub> = 1,5&middot;cos30&deg; = 1,2990 m; &nbsp; y<sub>D</sub> = 1,5&middot;sin30&deg; = 0,75 m</div>
  <div class="math-line">Đầu B (cách A 2,5 m): &nbsp; x<sub>B</sub> = 2,5&middot;cos30&deg; = 2,1651 m; &nbsp; y<sub>B</sub> = 2,5&middot;sin30&deg; = 1,25 m</div>
  <div class="math-line">Tải ngoài: &nbsp; F<sub>1y</sub> = &minus;800 N tại D; &nbsp; F<sub>2y</sub> = &minus;350 N tại B</div>
</div>`,
            explainHtml: `<p>Mọi cánh tay đòn vuông góc cho phương trình mômen quanh A đều rút ra trực tiếp từ <strong>tọa độ (x, y)</strong> của D và B. Dùng sin30&deg; = 0,5 và cos30&deg; = 0,86603 giúp tách gọn từng khoảng cách ngang/đứng ngay từ đầu.</p>`
          },
          {
            title: "Bước 2 — Giải phóng liên kết &amp; Vẽ Sơ đồ vật thể tự do (FBD)",
            html: `<p>Tách cần AB khỏi chốt A và cắt dây cáp CB (tổng cộng <strong>3 ẩn</strong> theo Bảng 3-1):</p>
<ul>
  <li><strong>Chốt bản lề A(0, 0):</strong> 2 ẩn <strong>A<sub>x</sub></strong> (giả sử sang phải) và <strong>A<sub>y</sub></strong> (giả sử hướng lên).</li>
  <li><strong>Dây cáp CB tại B(2,1651; 1,25):</strong> 1 ẩn lực căng <strong>T<sub>CB</sub></strong> kéo lên-trái theo tam giác tỷ lệ đứng 3, ngang 4, huyền 5:
    <br><span class="math">T<sub>x</sub> = &minus;0,8&middot;T<sub>CB</sub></span> &nbsp;và&nbsp; <span class="math">T<sub>y</sub> = +0,6&middot;T<sub>CB</sub></span>.</li>
</ul>`,
            explainHtml: `<p>Cáp CB luôn chỉ chịu kéo nên lực T<sub>CB</sub> phải vẽ hướng <strong>từ B kéo về phía tường C (lên-trái)</strong>. Không được vẽ ngược lại đâm vào cần.</p>`
          },
          {
            title: "Bước 3 — Chọn hệ trục, quy ước dấu &amp; Bảng phân tích Lực – Mômen",
            html: `<p><strong>Quy ước dấu:</strong> +x sang phải, +y hướng lên, <strong>&#8634; CCW</strong> dương (+). <strong>Chọn tâm lấy mômen tại chốt A(0, 0)</strong> để triệt tiêu ngay A<sub>x</sub>, A<sub>y</sub>.</p>
<div class="force-table-wrap">
  <table class="force-table">
    <thead><tr><th>Lực tác dụng</th><th class="num-col">F<sub>x</sub> (N)</th><th class="num-col">F<sub>y</sub> (N)</th><th>Cánh tay đòn d &amp; Chiều quay quanh A</th><th class="num-col">Góp vào &sum;M<sub>A</sub></th></tr></thead>
    <tbody>
      <tr><td>Phản lực A<sub>x</sub>, A<sub>y</sub> tại (0, 0)</td><td class="num-col">+A<sub>x</sub></td><td class="num-col">+A<sub>y</sub></td><td>Đi qua tâm A &rArr; d = 0</td><td class="num-col">0</td></tr>
      <tr><td>Tải F<sub>1</sub> = 800 N tại D</td><td class="num-col">0</td><td class="num-col">&minus;800</td><td>d = x<sub>D</sub> = 1,2990 m; kéo xuống &rArr; CW (&minus;)</td><td class="num-col">&minus;800 &times; 1,2990</td></tr>
      <tr><td>Tải F<sub>2</sub> = 350 N tại B</td><td class="num-col">0</td><td class="num-col">&minus;350</td><td>d = x<sub>B</sub> = 2,1651 m; kéo xuống &rArr; CW (&minus;)</td><td class="num-col">&minus;350 &times; 2,1651</td></tr>
      <tr><td>T<sub>y</sub> tại B(2,1651; 1,25)</td><td class="num-col">0</td><td class="num-col">+0,6&middot;T<sub>CB</sub></td><td>d = x<sub>B</sub> = 2,1651 m; kéo lên &rArr; CCW (+)</td><td class="num-col">+0,6&middot;T<sub>CB</sub> &times; 2,1651</td></tr>
      <tr><td>T<sub>x</sub> tại B(2,1651; 1,25)</td><td class="num-col">&minus;0,8&middot;T<sub>CB</sub></td><td class="num-col">0</td><td>d = y<sub>B</sub> = 1,25 m; kéo trái trên A &rArr; CCW (+)</td><td class="num-col">+0,8&middot;T<sub>CB</sub> &times; 1,25</td></tr>
    </tbody>
  </table>
</div>`,
            explainHtml: `<p><strong>Cực dễ sai dấu ở lực cáp CB:</strong> Tại đầu B (bên phải và phía trên A), cả hai thành phần <strong>T<sub>y</sub> kéo lên</strong> và <strong>T<sub>x</sub> kéo sang trái</strong> đều cùng làm cần AB quay <strong>ngược chiều kim đồng hồ (CCW, dương +)</strong> quanh A. Vì vậy cả hai số hạng mômen của T<sub>CB</sub> phải cộng lại cùng dấu dương!</p>`
          },
          {
            title: "Bước 4 — Lập đủ hệ PT &sum;M<sub>A</sub> = 0, &sum;F<sub>x</sub> = 0, &sum;F<sub>y</sub> = 0 &amp; Giải từng dòng",
            html: `<div class="math-lines">
  <div class="math-line">&sum;M<sub>A</sub> = 0 &nbsp;&hArr;&nbsp; &minus;800(1,2990) &minus; 350(2,1651) + 0,6&middot;T<sub>CB</sub>(2,1651) + 0,8&middot;T<sub>CB</sub>(1,25) = 0</div>
  <div class="math-line">&rArr; &minus;1039,23 &minus; 757,77 + (1,29904 + 1,00000)&middot;T<sub>CB</sub> = 0</div>
  <div class="math-line">&rArr; 2,29904&middot;T<sub>CB</sub> = 1797,00 &nbsp;&rArr;&nbsp; T<sub>CB</sub> = <span class="frac"><span class="num">1797,00</span><span class="den">2,29904</span></span> = 781,63 N &approx; 782 N</div>
  <div class="math-line">&sum;F<sub>x</sub> = 0 &nbsp;&hArr;&nbsp; A<sub>x</sub> &minus; 0,8&middot;T<sub>CB</sub> = 0</div>
  <div class="math-line">&rArr; A<sub>x</sub> = 0,8 &times; 781,63 = +625,31 N &approx; 625 N &nbsp;(sang phải)</div>
  <div class="math-line">&sum;F<sub>y</sub> = 0 &nbsp;&hArr;&nbsp; A<sub>y</sub> + 0,6&middot;T<sub>CB</sub> &minus; 800 &minus; 350 = 0</div>
  <div class="math-line">&rArr; A<sub>y</sub> = 1150 &minus; 0,6 &times; 781,63 = 1150 &minus; 468,98 = +681,02 N &approx; 681 N &nbsp;(hướng lên)</div>
</div>`,
            explainHtml: `<p>Ý nghĩa vật lý rất rõ ràng: lực cáp CB kéo giữ cần về phía tường trái (625 N) nên chốt A phải đẩy ngược sang phải đúng 625 N. Theo phương đứng, tổng tải 1150 N được chia cho dây cáp đỡ 469 N và chốt A đỡ phần còn lại 681 N.</p>`
          },
          {
            title: "Bước 5 — Kết luận chiều thực &amp; Kiểm chứng chéo",
            html: `<div class="math-lines">
  <div class="math-line">Kiểm chứng quanh đầu B(2,1651; 1,25) &nbsp;(CCW dương; T<sub>CB</sub> và 350 N đi qua B nên d = 0):</div>
  <div class="math-line">&sum;M<sub>B</sub> = +800(1,0&middot;cos30&deg;) &minus; A<sub>y</sub>(2,1651) + A<sub>x</sub>(1,25)</div>
  <div class="math-line">&sum;M<sub>B</sub> = +800(0,86603) &minus; 681,02(2,16506) + 625,31(1,25)</div>
  <div class="math-line">&sum;M<sub>B</sub> = +692,82 &minus; 1474,45 + 781,63 = 0,00 &nbsp;(đạt tuyệt đối)</div>
</div>
<p><strong>Kết luận chiều thực:</strong> T<sub>CB</sub> = 782 N (chịu kéo), A<sub>x</sub> = 625 N (sang phải), A<sub>y</sub> = 681 N (hướng lên).</p>`,
            explainHtml: `<p>Kiểm chứng quanh B là phép thử hoàn hảo vì cả 3 lực F<sub>2</sub>, T<sub>x</sub>, T<sub>y</sub> đi qua B bị loại hết, chỉ cần kiểm tra đúng 3 số hạng (+692,82 &minus; 1474,45 + 781,63 = 0,00).</p>`
          }
        ],
        answer: "<span class=\"math\">T<sub>CB</sub> = 782 N; &nbsp; A<sub>x</sub> = 625 N (phải); &nbsp; A<sub>y</sub> = 681 N (lên)</span>",
        trap: "Cả hai thành phần T<sub>x</sub> và T<sub>y</sub> đều quay CCW quanh A nên phải cộng cả hai."
      },
      {
        id: "3-10",
        title: "Khung gãy khúc con lăn A, khớp B &amp; lực 6 kN vuông góc thanh",
        topic: "Chọn tay đòn tối ưu",
        unitSystem: "SI",
        statement: "Xác định phản lực pháp tuyến con lăn A và phản lực khớp B (đoạn ngang 1,2 m chịu 10 kN ở giữa; đoạn xiên 1,2 m nghiêng 60&deg; chịu 6 kN vuông góc thanh cách B đoạn 0,4 m).",
        steps: [
          {
            title: "Bước 1 — Đọc đề, đồng bộ đơn vị &amp; phân tích tải trọng ngoài",
            html: `<p>Hệ dùng đơn vị SI (<strong>kN, m</strong>). Đặt gốc tọa độ tại con lăn <strong>A(0, 0)</strong>; khuỷu ở (1,2; 0) m; đoạn xiên dài 0,8 + 0,4 = 1,2 m nghiêng xuống-phải 60&deg; so với ngang:</p>
<div class="math-lines">
  <div class="math-line">Tọa độ khớp B: &nbsp; x<sub>B</sub> = 1,2 + 1,2&middot;cos60&deg; = 1,80 m; &nbsp; y<sub>B</sub> = &minus;1,2&middot;sin60&deg; = &minus;1,0392 m</div>
  <div class="math-line">Điểm đặt lực 6 kN (cách khuỷu 0,8 m): &nbsp; x<sub>6</sub> = 1,2 + 0,8&middot;cos60&deg; = 1,60 m; &nbsp; y<sub>6</sub> = &minus;0,8&middot;sin60&deg; = &minus;0,6928 m</div>
  <div class="math-line">Lực 6 kN <strong>vuông góc thanh xiên</strong> (hướng xuống-trái &rArr; hợp <strong>phương đứng</strong> 60&deg;):</div>
  <div class="math-line">F<sub>6x</sub> = &minus;6&middot;sin60&deg; = &minus;5,1962 kN; &nbsp; F<sub>6y</sub> = &minus;6&middot;cos60&deg; = &minus;3,0000 kN</div>
</div>`,
            explainHtml: `<p><strong>Cẩn thận góc của lực 6 kN:</strong> thanh xiên nghiêng 60&deg; so với <em>phương ngang</em>, nên đường <strong>vuông góc với thanh</strong> (giá lực 6 kN) sẽ nghiêng 60&deg; so với <em>phương đứng</em>! Do đó chiếu x dùng <strong>sin60&deg;</strong> và chiếu y dùng <strong>cos60&deg;</strong> (chứ không phải ngược lại).</p>`
          },
          {
            title: "Bước 2 — Giải phóng liên kết &amp; Vẽ Sơ đồ vật thể tự do (FBD)",
            html: `<p>Tách toàn bộ khung gãy khúc khỏi con lăn A và khớp B (3 ẩn theo Bảng 3-1):</p>
<ul>
  <li><strong>Con lăn A(0, 0) tựa mặt ngang:</strong> <strong>1 ẩn pháp tuyến N<sub>A</sub></strong> thẳng đứng hướng lên.</li>
  <li><strong>Khớp bản lề B(1,8; &minus;1,0392):</strong> <strong>2 ẩn B<sub>x</sub></strong> (giả sử sang phải) và <strong>B<sub>y</sub></strong> (giả sử hướng lên).</li>
</ul>`,
            explainHtml: `<p>Con lăn A chỉ đỡ được lực thẳng đứng vuông góc mặt sàn. Toàn bộ tải ngang F<sub>6x</sub> = &minus;5,1962 kN sẽ do khớp bản lề B gánh giữ.</p>`
          },
          {
            title: "Bước 3 — Chọn hệ trục, quy ước dấu &amp; Bảng phân tích Lực – Mômen",
            html: `<p><strong>Quy ước dấu:</strong> +x sang phải, +y hướng lên, <strong>&#8634; CCW</strong> dương (+). <strong>Chọn tâm lấy mômen tại khớp B</strong> để khử 2 ẩn B<sub>x</sub>, B<sub>y</sub> — <em>và tận dụng cánh tay đòn vuông góc trực tiếp 0,4 m của lực 6 kN!</em></p>
<div class="force-table-wrap">
  <table class="force-table">
    <thead><tr><th>Lực tác dụng</th><th class="num-col">F<sub>x</sub> (kN)</th><th class="num-col">F<sub>y</sub> (kN)</th><th>Cánh tay đòn d &amp; Chiều quay quanh B</th><th class="num-col">Góp vào &sum;M<sub>B</sub></th></tr></thead>
    <tbody>
      <tr><td>Phản lực B<sub>x</sub>, B<sub>y</sub> tại B</td><td class="num-col">+B<sub>x</sub></td><td class="num-col">+B<sub>y</sub></td><td>Đi qua tâm B &rArr; d = 0</td><td class="num-col">0</td></tr>
      <tr><td>Phản lực N<sub>A</sub> tại (0, 0)</td><td class="num-col">0</td><td class="num-col">+N<sub>A</sub></td><td>d = 1,80 m (ngang); đẩy lên trái B &rArr; CW (&minus;)</td><td class="num-col">&minus;N<sub>A</sub> &times; 1,80</td></tr>
      <tr><td>Tải 10 kN tại (0,6; 0)</td><td class="num-col">0</td><td class="num-col">&minus;10</td><td>d = 1,80 &minus; 0,60 = 1,20 m; kéo xuống &rArr; CCW (+)</td><td class="num-col">+10 &times; 1,20</td></tr>
      <tr><td><strong>Lực 6 kN (&perp; thanh xiên)</strong></td><td class="num-col">&minus;5,1962</td><td class="num-col">&minus;3,0000</td><td><strong>Vuông góc thanh &rArr; d = 0,40 m</strong>; quay CCW (+)</td><td class="num-col">+6 &times; 0,40</td></tr>
    </tbody>
  </table>
</div>`,
            explainHtml: `<p><strong>Mẹo tiết kiệm 3 phút trong phòng thi:</strong> vì đề cho lực 6 kN <em>vuông góc trực tiếp với thanh xiên</em> tại điểm cách B đúng 0,4 m, nên khoảng cách vuông góc từ B đến đường tác dụng của lực 6 kN <strong>chính bằng 0,40 m</strong>! Ta tính thẳng +6 &times; 0,4 = +2,4 kN&middot;m mà không cần tách F<sub>6x</sub>, F<sub>6y</sub> trong &sum;M<sub>B</sub>.</p>`
          },
          {
            title: "Bước 4 — Lập đủ hệ PT &sum;M<sub>B</sub> = 0, &sum;F<sub>x</sub> = 0, &sum;F<sub>y</sub> = 0 &amp; Giải từng dòng",
            html: `<div class="math-lines">
  <div class="math-line">&sum;M<sub>B</sub> = 0 &nbsp;&hArr;&nbsp; &minus;N<sub>A</sub>(1,80) + 10(1,20) + 6(0,40) = 0</div>
  <div class="math-line">&rArr; 1,80&middot;N<sub>A</sub> = 12,00 + 2,40 = 14,40</div>
  <div class="math-line">&rArr; N<sub>A</sub> = <span class="frac"><span class="num">14,40</span><span class="den">1,80</span></span> = +8,00 kN &nbsp;(hướng lên)</div>
  <div class="math-line">&sum;F<sub>x</sub> = 0 &nbsp;&hArr;&nbsp; B<sub>x</sub> &minus; 6&middot;sin60&deg; = 0</div>
  <div class="math-line">&rArr; B<sub>x</sub> = 5,1962 kN &approx; 5,20 kN &nbsp;(sang phải)</div>
  <div class="math-line">&sum;F<sub>y</sub> = 0 &nbsp;&hArr;&nbsp; N<sub>A</sub> + B<sub>y</sub> &minus; 10 &minus; 6&middot;cos60&deg; = 0</div>
  <div class="math-line">&rArr; B<sub>y</sub> = 10 + 3,00 &minus; 8,00 = +5,00 kN &nbsp;(hướng lên)</div>
</div>`,
            explainHtml: `<p>Nhìn đáp số cực kỳ sạch sẽ (<strong>N<sub>A</sub> = 8,00 kN, B<sub>y</sub> = 5,00 kN</strong>), bạn biết ngay mình đã giải đúng bản chất. Tổng lực đứng hướng lên 8 + 5 = 13 kN cân bằng chính xác với tổng lực tải xuống 10 + 3 = 13 kN.</p>`
          },
          {
            title: "Bước 5 — Kết luận chiều thực &amp; Kiểm chứng chéo",
            html: `<div class="math-lines">
  <div class="math-line">Kiểm chứng bằng Định lý Varignon quanh con lăn A(0, 0) &nbsp;(CCW dương; N<sub>A</sub> đi qua A nên d = 0):</div>
  <div class="math-line">M<sub>A</sub>(10 kN) = &minus;10 &times; 0,60 = &minus;6,00 kN&middot;m</div>
  <div class="math-line">M<sub>A</sub>(6 kN) = x<sub>6</sub>&middot;F<sub>6y</sub> &minus; y<sub>6</sub>&middot;F<sub>6x</sub> = 1,60(&minus;3,00) &minus; (&minus;0,69282)(&minus;5,19615) = &minus;4,80 &minus; 3,60 = &minus;8,40 kN&middot;m</div>
  <div class="math-line">M<sub>A</sub>(B) = x<sub>B</sub>&middot;B<sub>y</sub> &minus; y<sub>B</sub>&middot;B<sub>x</sub> = 1,80(5,00) &minus; (&minus;1,03923)(5,19615) = +9,00 + 5,40 = +14,40 kN&middot;m</div>
  <div class="math-line">&sum;M<sub>A</sub> = &minus;6,00 &minus; 8,40 + 14,40 = 0,00 &nbsp;(đạt tuyệt đối)</div>
</div>
<p><strong>Kết luận chiều thực:</strong> N<sub>A</sub> = 8,00 kN (hướng lên), B<sub>x</sub> = 5,20 kN (sang phải), B<sub>y</sub> = 5,00 kN (hướng lên).</p>`,
            explainHtml: `<p>Ở bước kiểm chứng quanh A, dù dùng cách tách tọa độ dài hơn với Varignon, kết quả vẫn ra số chẵn tuyệt đối <strong>&minus;6,00 &minus; 8,40 + 14,40 = 0,00</strong> — chứng tỏ hoàn toàn cả cách chọn tay đòn nhanh 0,4 m ở Bước 3 lẫn cách chiếu góc 60&deg; ở Bước 1 đều chuẩn 100%.</p>`
          }
        ],
        answer: "<span class=\"math\">N<sub>A</sub> = 8,00 kN (lên); &nbsp; B<sub>x</sub> = 5,20 kN (phải); &nbsp; B<sub>y</sub> = 5,00 kN (lên)</span>",
        trap: "Lực 6 kN vuông góc thanh xiên 60&deg; so với ngang nên nó hợp phương đứng góc 60&deg; (F<sub>6x</sub> = &minus;6sin60&deg;, F<sub>6y</sub> = &minus;6cos60&deg;)."
      }
    ]
  }
];
