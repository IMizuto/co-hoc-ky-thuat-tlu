window.TLU_KINEMATICS = [
  {
    id: "ch5",
    code: "Chương 5",
    title: "Động học Chất điểm",
    subtitle: "Chuyển động thẳng, Đề-các 3D, Ném xiên & Hệ tự nhiên (n-t) — 9 bài PDF (C5-1 \u2192 C5-9)",
    theoryHtml: `
      <div class="lecture-section">
        <h3>1. Bức tranh tổng quan &amp; Bản chất vật lý</h3>
        <p>Khác với Tĩnh học (vật đứng yên), Động học mô tả <strong>hình học của chuyển động</strong> (vị trí, vận tốc, gia tốc ở đâu và thay đổi nhanh đến mức nào) mà chưa cần xét đến lực gây ra nó. Để chọn đúng công thức, bạn chỉ cần hỏi một câu: <em>vật đang chạy thẳng hay chạy cong, và đề đang dùng hệ tọa độ nào?</em></p>
        <div class="lecture-callout">
          <strong>Ba góc nhìn (hệ tọa độ) của Chương 5:</strong>
          (1) <strong>Đường thẳng (s)</strong> khi vật chạy dọc 1 ray;
          (2) <strong>Đề-các (x, y, z)</strong> khi biết quỹ đạo <span class="math">y(x)</span>, thành phần 3D <span class="math">i, j, k</span> hoặc bài toán ném xiên;
          (3) <strong>Tự nhiên (n, t)</strong> khi gắn trục chạy ngay theo vật trên đường cong để dễ tách &ldquo;tăng tốc độ&rdquo; (<span class="math">a<sub>t</sub></span>) khỏi &ldquo;bẻ lái đổi hướng&rdquo; (<span class="math">a<sub>n</sub></span>).
        </div>
      </div>

      <div class="lecture-section">
        <h3>2. Giải mã Thông số, Ký hiệu &amp; Quy ước dấu</h3>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Ký hiệu</th><th>Tên gọi</th><th>Đơn vị (SI / US)</th><th>Ý nghĩa &amp; Quy ước dấu</th></tr></thead>
            <tbody>
              <tr><td><strong>s, s<sub>0</sub></strong></td><td>Vị trí &amp; vị trí đầu</td><td>m / ft</td><td>Tọa độ đại số dọc trục; khác với tổng quãng đường S<sub>T</sub> (cộng trị tuyệt đối)</td></tr>
              <tr><td><strong>v, v<sub>0</sub></strong></td><td>Vận tốc &amp; v đầu</td><td>m/s / ft/s</td><td>v = ds/dt; luôn tiếp tuyến quỹ đạo; v = 0 là lúc dừng/đổi chiều</td></tr>
              <tr><td><strong><span class="dot-sym">x</span>, <span class="ddot-sym">x</span></strong></td><td>Đạo hàm Newton</td><td>m/s, m/s<sup>2</sup></td><td>1 chấm = bậc 1 theo t (v<sub>x</sub>); 2 chấm = bậc 2 theo t (a<sub>x</sub>)</td></tr>
              <tr><td><strong>&rho;</strong></td><td>Bán kính cong</td><td>m / ft</td><td>Bán kính đường tròn mật tiếp tại điểm xét; tính từ &rho; = v<sup>2</sup>/a<sub>n</sub></td></tr>
              <tr><td><strong>a<sub>t</sub>, a<sub>n</sub></strong></td><td>Gia tốc tiếp / pháp</td><td>m/s<sup>2</sup> / ft/s<sup>2</sup></td><td>a<sub>t</sub> = <span class="dot-sym">v</span> (đổi độ lớn v); a<sub>n</sub> = v<sup>2</sup>/&rho; (đổi hướng, luôn hướng tâm cong)</td></tr>
              <tr><td><strong>g</strong></td><td>Trọng trường</td><td>9,81 m/s<sup>2</sup> / 32,2 ft/s<sup>2</sup></td><td>Ném xiên với +y hướng lên: a<sub>x</sub> = 0, a<sub>y</sub> = &minus;g</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="lecture-section">
        <h3>3. Giảng giải 3 Nhóm Công thức &amp; Ví dụ nhanh</h3>
        <p><strong>(a) Chuyển động thẳng có gia tốc biến đổi:</strong> Sai lầm lớn nhất của sinh viên là bê nguyên <span class="math">v = v<sub>0</sub> + at</span> cho mọi bài. Công thức đó chỉ đúng khi <span class="math">a</span> là <em>hằng số</em>! Khi <span class="math">a</span> thay đổi, chọn tích phân theo đúng bảng sau:</p>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Đề bài cho</th><th>Công thức dùng ngay</th><th>Lưu ý bắt buộc</th></tr></thead>
            <tbody>
              <tr><td><span class="math">a = f(t)</span></td><td><span class="math">&int;dv = &int;a(t)dt</span> rồi <span class="math">&int;ds = &int;v(t)dt</span></td><td>Luôn đặt cận từ điều kiện đầu (t<sub>0</sub>, v<sub>0</sub>, s<sub>0</sub>)</td></tr>
              <tr><td><span class="math">a = f(v)</span></td><td><span class="math">dt = dv/a(v)</span> hoặc <span class="math">ds = v&middot;dv/a(v)</span></td><td>Dùng <span class="math">a&middot;ds = v&middot;dv</span> để khử thời gian t</td></tr>
              <tr><td><span class="math">a = f(s)</span></td><td><span class="math">&frac12;(v<sup>2</sup> &minus; v<sub>0</sub><sup>2</sup>) = &int;a(s)ds</span></td><td>Thường tách v theo dấu khi vật đảo chiều</td></tr>
            </tbody>
          </table>
        </div>
        <ul>
          <li><strong>(b) Đề-các 3D &amp; Ném xiên:</strong> Tách hoàn toàn 3 phương độc lập: <span class="math"><span class="vec">v</span> = <span class="dot-sym">x</span><span class="vec">i</span> + <span class="dot-sym">y</span><span class="vec">j</span> + <span class="dot-sym">z</span><span class="vec">k</span></span>; <span class="math"><span class="vec">a</span> = <span class="ddot-sym">x</span><span class="vec">i</span> + <span class="ddot-sym">y</span><span class="vec">j</span> + <span class="ddot-sym">z</span><span class="vec">k</span></span>. Với bài ném xiên, thời gian bay <span class="math">t</span> là <em>cầu nối duy nhất</em> giữa phương ngang (<span class="math">x = x<sub>0</sub> + v<sub>0x</sub>t</span>) và phương đứng (<span class="math">y = y<sub>0</sub> + v<sub>0y</sub>t &minus; &frac12;gt<sup>2</sup></span>).</li>
          <li><strong>(c) Hệ tự nhiên (n, t):</strong> Chiếu véctơ gia tốc <span class="math"><span class="vec">a</span></span> lên tiếp tuyến (+t) và pháp tuyến (+n): nếu <span class="math"><span class="vec">a</span></span> hợp +t góc <span class="math">&theta;</span> thì <span class="math">a<sub>t</sub> = a&middot;cos&theta;</span> và <span class="math">a<sub>n</sub> = a&middot;sin&theta;</span> &rArr; <span class="math">&rho; = v<sup>2</sup>/a<sub>n</sub></span>.</li>
        </ul>
        <div class="lecture-example">
          <strong>Ví dụ nhanh (vì sao phải biết g theo hệ Anh?):</strong> Ở <em>Bài C5-6</em>, vòi nước cao <span class="math">3 ft</span> bắn tới tường cách <span class="math">15 ft</span> với <span class="math">v<sub>C</sub> = 48 ft/s</span>. Nếu quên đổi sang <span class="math">g = 32,2 ft/s<sup>2</sup></span> mà lấy nhầm <span class="math">9,81</span>, chiều cao <span class="math">h</span> sẽ sai hoàn toàn (kết quả đúng: <span class="math">t = 0,408 s &rArr; h = 12,9 ft</span>).
        </div>
      </div>

      <div class="lecture-section">
        <h3>4. Quy trình nhận dạng &amp; Bẫy mất điểm Chương 5</h3>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Dấu hiệu trong đề</th><th>Hệ trục &amp; Phương pháp</th><th>Luyện ngay</th></tr></thead>
            <tbody>
              <tr><td>Cho a(t) trên đường thẳng</td><td>Tích phân bậc 1 &rarr; v(t), bậc 2 &rarr; s(t)</td><td>C5-1, C5-2</td></tr>
              <tr><td>Véctơ i, j, k trong không gian</td><td>Tích phân hoặc đạo hàm từng trục độc lập</td><td>C5-3, C5-4</td></tr>
              <tr><td>Cho phương trình quỹ đạo F(x, y) = 0</td><td>Đạo hàm hàm hợp (Chain Rule) 2 lần theo t</td><td>C5-5</td></tr>
              <tr><td>Vật bay / bắn xiên không cản gió</td><td>Gốc O dưới vị trí bắn, a<sub>x</sub> = 0, a<sub>y</sub> = &minus;g</td><td>C5-6</td></tr>
              <tr><td>Đường cong, góc giữa a &amp; tiếp tuyến, hỏi &rho;</td><td>Hệ tự nhiên (n, t): a<sub>t</sub> = <span class="dot-sym">v</span>, a<sub>n</sub> = v<sup>2</sup>/&rho;</td><td>C5-7 &rarr; C5-9</td></tr>
            </tbody>
          </table>
        </div>
        <p><strong>Bẫy hay gặp:</strong> (1) Nhầm <em>vị trí</em> s(t) với <em>quãng đường đi được</em> S<sub>T</sub> khi vận tốc có đổi dấu; (2) Dùng nhầm g = 9,81 cho đơn vị ft; (3) Quên rằng dù xe chạy <em>tốc độ đều</em> (<span class="math">a<sub>t</sub> = 0</span>) nhưng vào cua vẫn có gia tốc pháp tuyến <span class="math">a<sub>n</sub> = v<sup>2</sup>/&rho; &ne; 0</span>.</p>
      </div>
    `,
    problems: [
      {
        id: "C5-1",
        title: "Chuyển động thẳng biến đổi a(t) = 2t \u2212 6",
        topic: "Chuyển động thẳng",
        unitSystem: "SI",
        statement: "Chất điểm chuyển động từ trạng thái đứng yên trên đường thẳng có gia tốc <span class=\"math\">a = (2t &minus; 6) m/s<sup>2</sup></span>. Khi <span class=\"math\">t = 6 s</span> vận tốc bằng bao nhiêu, và vị trí của chất điểm ở đâu khi <span class=\"math\">t = 11 s</span>?",
        steps: [
          {
            title: "Bước 1 — Đọc đề, chốt hệ đơn vị &amp; điều kiện ban đầu",
            html: `<div class="math-lines">
  <div class="math-line">Hệ đơn vị: SI (m, s) &nbsp;|&nbsp; Quy luật gia tốc: a(t) = 2t &minus; 6 (m/s<sup>2</sup>)</div>
  <div class="math-line">Điều kiện đầu (t = 0): &nbsp; v<sub>0</sub> = 0 m/s; &nbsp;&nbsp; s<sub>0</sub> = 0 m</div>
  <div class="math-line">Yêu cầu: &nbsp; v(6) = ? (m/s); &nbsp;&nbsp; vị trí s(11) = ? (m)</div>
</div>`,
            explainHtml: `<p>Cụm từ <strong>"từ trạng thái đứng yên"</strong> cho ta <code>v<sub>0</sub> = 0</code>. Khi đề không cho mốc xuất phát khác, chọn gốc tọa độ trùng vị trí ban đầu để <code>s<sub>0</sub> = 0</code>.</p>`
          },
          {
            title: "Bước 2 — Nhận dạng chuyển động &amp; chọn phương pháp giải",
            html: `<p>Vì <span class="math">a = 2t &minus; 6</span> phụ thuộc vào thời gian <span class="math">t</span> nên đây là <strong>chuyển động thẳng biến đổi không đều</strong>. Chọn trục tọa độ <span class="math">+s</span> cùng chiều dương khảo sát và dùng <strong>tích phân xác định theo t</strong>: tích phân bậc 1 để tìm <span class="math">v(t)</span>, sau đó tích phân tiếp để tìm <span class="math">s(t)</span>.</p>`,
            explainHtml: `<p>Tuyệt đối <strong>không</strong> dùng công thức <code>v = v<sub>0</sub> + at</code> hay <code>s = &frac12;at<sup>2</sup></code> vì gia tốc thay đổi liên tục theo <code>t</code> (ví dụ tại <code>t = 0</code> là <code>&minus;6 m/s<sup>2</sup></code>, tại <code>t = 3 s</code> là <code>0</code>, tại <code>t = 6 s</code> là <code>+6 m/s<sup>2</sup></code>).</p>`
          },
          {
            title: "Bước 3 — Bảng kê đại lượng động học &amp; công thức gốc",
            html: `<div class="force-table-wrap">
  <table class="force-table">
    <thead>
      <tr>
        <th>Đại lượng</th>
        <th>Quan hệ vi tích phân</th>
        <th>Cận lấy tích phân</th>
        <th>Hàm kết quả</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Gia tốc a(t)</strong></td>
        <td>Cho sẵn theo t</td>
        <td>&mdash;</td>
        <td class="num-col">2t &minus; 6 (m/s<sup>2</sup>)</td>
      </tr>
      <tr>
        <td><strong>Vận tốc v(t)</strong></td>
        <td>&int;dv = &int;a(t)&middot;dt</td>
        <td>v: 0 &rarr; v; &nbsp; t: 0 &rarr; t</td>
        <td class="num-col">t<sup>2</sup> &minus; 6t (m/s)</td>
      </tr>
      <tr>
        <td><strong>Vị trí s(t)</strong></td>
        <td>&int;ds = &int;v(t)&middot;dt</td>
        <td>s: 0 &rarr; s; &nbsp; t: 0 &rarr; t</td>
        <td class="num-col">t<sup>3</sup>/3 &minus; 3t<sup>2</sup> (m)</td>
      </tr>
    </tbody>
  </table>
</div>`,
            explainHtml: `<p>Lập bảng tích phân giúp thấy rõ sự nhất quán của cận lấy tích phân <code>(0 &rarr; t)</code>. Nếu <code>v<sub>0</sub></code> hoặc <code>s<sub>0</sub></code> khác 0 thì cận dưới sẽ là <code>v<sub>0</sub>, s<sub>0</sub></code> và cộng trực tiếp vào vế phải.</p>`
          },
          {
            title: "Bước 4 — Thiết lập phương trình, thế số &amp; biến đổi từng dòng",
            html: `<div class="math-lines">
  <div class="math-line">v(t) = &int;<sub>0</sub><sup>t</sup> (2t &minus; 6)&middot;dt = [t<sup>2</sup> &minus; 6t]<sub>0</sub><sup>t</sup> = t<sup>2</sup> &minus; 6t (m/s)</div>
  <div class="math-line">Tại t = 6 s: &nbsp; v(6) = 6<sup>2</sup> &minus; 6(6) = 36 &minus; 36 = 0 m/s</div>
  <div class="math-line">s(t) = &int;<sub>0</sub><sup>t</sup> (t<sup>2</sup> &minus; 6t)&middot;dt = <span class="frac"><span class="num">t<sup>3</sup></span><span class="den">3</span></span> &minus; 3t<sup>2</sup> (m)</div>
  <div class="math-line">Tại t = 11 s: &nbsp; s(11) = <span class="frac"><span class="num">11<sup>3</sup></span><span class="den">3</span></span> &minus; 3(11<sup>2</sup>) = <span class="frac"><span class="num">1331</span><span class="den">3</span></span> &minus; 363 = <span class="frac"><span class="num">1331 &minus; 1089</span><span class="den">3</span></span></div>
  <div class="math-line">= <span class="frac"><span class="num">242</span><span class="den">3</span></span> = 80,667 &approx; 80,7 m</div>
</div>`,
            explainHtml: `<p>Để giữ độ chính xác tuyệt đối, quy đồng mẫu <code>3</code> trước khi chia: <code>363 = 1089/3</code>, rồi lấy <code>1331 &minus; 1089 = 242</code>. Chia <code>242/3 = 80,667</code> rồi mới làm tròn 3 chữ số có nghĩa là <strong>80,7 m</strong>.</p>`
          },
          {
            title: "Bước 5 — Kết luận, phân biệt Vị trí / Quãng đường &amp; kiểm chứng chéo",
            html: `<div class="math-lines">
  <div class="math-line"><strong>Đáp số:</strong> &nbsp; v(6) = 0 m/s; &nbsp;&nbsp; vị trí s(11) = 80,7 m</div>
  <div class="math-line"><strong>Kiểm chứng đạo hàm ngược:</strong> &nbsp; ds/dt = t<sup>2</sup> &minus; 6t = v(t); &nbsp; dv/dt = 2t &minus; 6 = a(t) (khớp!)</div>
  <div class="math-line"><strong>Lưu ý thêm (Quãng đường):</strong> &nbsp; s(6) = <span class="frac"><span class="num">216</span><span class="den">3</span></span> &minus; 108 = &minus;36,0 m &rArr; S = |&minus;36| + |80,667 &minus; (&minus;36)| = 152,67 &approx; 153 m</div>
</div>`,
            explainHtml: `<p>Trong khoảng <code>0 &lt; t &lt; 6 s</code>, <code>v(t) &lt; 0</code> nên chất điểm đi lùi đến <code>s = &minus;36 m</code> rồi đổi chiều tiến về <code>+80,7 m</code>. Đề hỏi <strong>vị trí</strong> nên đáp số là <strong>80,7 m</strong> (không phải 153 m!).</p>`
          }
        ],
        answer: "<span class=\"math\">v(6) = 0 m/s; &nbsp; vị trí s(11) = 80,7 m</span>",
        trap: "Nhầm lẫn giữa Vị trí (80,7 m) và Tổng quãng đường (153 m)."
      },
      {
        id: "C5-2",
        title: "Chuyển động chậm dần a = \u22126t đến khi dừng",
        topic: "Chuyển động thẳng",
        unitSystem: "SI",
        statement: "Chất điểm có tốc độ ban đầu <span class=\"math\">v<sub>0</sub> = 27 m/s</span>, giảm tốc với <span class=\"math\">a = &minus;6t m/s<sup>2</sup></span>. Xác định khoảng cách đi được cho đến khi dừng lại.",
        steps: [
          {
            title: "Bước 1 — Đọc đề, chốt hệ đơn vị &amp; điều kiện ban đầu",
            html: `<div class="math-lines">
  <div class="math-line">Hệ đơn vị: SI (m, s) &nbsp;|&nbsp; Gia tốc: a(t) = &minus;6t (m/s<sup>2</sup>)</div>
  <div class="math-line">Điều kiện đầu (t = 0): &nbsp; v<sub>0</sub> = +27 m/s; &nbsp;&nbsp; s<sub>0</sub> = 0 m</div>
  <div class="math-line">Điều kiện dừng lại: &nbsp; v(t<sub>dừng</sub>) = 0 &rArr; tìm s(t<sub>dừng</sub>)</div>
</div>`,
            explainHtml: `<p>Chọn chiều dương <code>+s</code> trùng chiều vận tốc ban đầu để <code>v<sub>0</sub> = +27 m/s &gt; 0</code>. Dấu trừ trong <code>a = &minus;6t</code> thể hiện chất điểm đang bị phanh (giảm tốc).</p>`
          },
          {
            title: "Bước 2 — Nhận dạng chuyển động &amp; chọn phương pháp giải",
            html: `<p>Gia tốc <span class="math">a(t) = &minus;6t</span> thay đổi theo <span class="math">t</span> nên không phải chuyển động chậm dần đều. Bắt buộc lấy tích phân <span class="math">a(t)</span> để tìm <span class="math">v(t)</span>, giải <span class="math">v(t) = 0</span> ra thời điểm dừng <span class="math">t<sub>dừng</sub></span>, rồi tích phân <span class="math">v(t)</span> để tính <span class="math">s(t<sub>dừng</sub>)</span>.</p>`,
            explainHtml: `<p>Nếu vội dùng <code>v<sup>2</sup> &minus; v<sub>0</sub><sup>2</sup> = 2as</code> sẽ không biết thay <code>a</code> nào vì gia tốc biến thiên tuyến tính theo thời gian.</p>`
          },
          {
            title: "Bước 3 — Bảng kê đại lượng động học &amp; công thức gốc",
            html: `<div class="force-table-wrap">
  <table class="force-table">
    <thead>
      <tr>
        <th>Đại lượng</th>
        <th>Công thức tích phân</th>
        <th>Hằng số / Cận đầu</th>
        <th>Biểu thức tổng quát</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Vận tốc v(t)</strong></td>
        <td>v &minus; v<sub>0</sub> = &int;<sub>0</sub><sup>t</sup> (&minus;6t)&middot;dt</td>
        <td>v<sub>0</sub> = 27 m/s</td>
        <td class="num-col">27 &minus; 3t<sup>2</sup> (m/s)</td>
      </tr>
      <tr>
        <td><strong>Vị trí s(t)</strong></td>
        <td>s &minus; s<sub>0</sub> = &int;<sub>0</sub><sup>t</sup> v(t)&middot;dt</td>
        <td>s<sub>0</sub> = 0 m</td>
        <td class="num-col">27t &minus; t<sup>3</sup> (m)</td>
      </tr>
    </tbody>
  </table>
</div>`,
            explainHtml: `<p>Đừng quên cộng vận tốc ban đầu <code>v<sub>0</sub> = 27 m/s</code> ở vế phải khi tính <code>v(t)</code>; quên số hạng này sẽ làm vận tốc âm ngay từ đầu.</p>`
          },
          {
            title: "Bước 4 — Thiết lập phương trình, thế số &amp; biến đổi từng dòng",
            html: `<div class="math-lines">
  <div class="math-line">v(t) = 27 + &int;<sub>0</sub><sup>t</sup> (&minus;6t)&middot;dt = 27 &minus; 3t<sup>2</sup> (m/s)</div>
  <div class="math-line">Cho v = 0: &nbsp; 27 &minus; 3t<sup>2</sup> = 0 &rArr; t<sup>2</sup> = <span class="frac"><span class="num">27</span><span class="den">3</span></span> = 9 &rArr; t = 3,00 s (chọn t &gt; 0)</div>
  <div class="math-line">s(t) = &int;<sub>0</sub><sup>t</sup> (27 &minus; 3t<sup>2</sup>)&middot;dt = 27t &minus; t<sup>3</sup> (m)</div>
  <div class="math-line">Thay t = 3 s: &nbsp; s(3) = 27(3) &minus; 3<sup>3</sup> = 81 &minus; 27 = 54,0 m</div>
</div>`,
            explainHtml: `<p>Nghiệm <code>t = &minus;3 s</code> bị loại vì thời gian vật lý xét từ <code>t &ge; 0</code>. Tích phân của <code>&minus;3t<sup>2</sup></code> đúng bằng <code>&minus;t<sup>3</sup></code> (đạo hàm lại <code>&minus;3t<sup>2</sup></code>).</p>`
          },
          {
            title: "Bước 5 — Kết luận, kiểm tra dấu vận tốc &amp; kiểm chứng chéo",
            html: `<div class="math-lines">
  <div class="math-line"><strong>Đáp số:</strong> &nbsp; Khoảng cách đi được s = 54,0 m</div>
  <div class="math-line"><strong>Kiểm tra đổi chiều:</strong> &nbsp; Với 0 &le; t &lt; 3 s, v(t) = 27 &minus; 3t<sup>2</sup> &gt; 0 (không đổi chiều) &rArr; S = s(3) = 54,0 m</div>
  <div class="math-line"><strong>Kiểm chứng đạo hàm ngược:</strong> &nbsp; ds/dt = 27 &minus; 3t<sup>2</sup> = v(t); &nbsp; dv/dt = &minus;6t = a(t) (khớp!)</div>
</div>`,
            explainHtml: `<p>Vì vận tốc luôn dương suốt quá trình <code>0 &le; t &lt; 3 s</code> rồi mới chạm <code>0</code> tại <code>t = 3 s</code>, chất điểm không quay đầu nên khoảng cách đi được bằng đúng tọa độ <code>s(3) = 54,0 m</code>.</p>`
          }
        ],
        answer: "<span class=\"math\">s = 54,0 m</span>",
        trap: "Không được áp dụng công thức v<sup>2</sup> &minus; v<sub>0</sub><sup>2</sup> = 2as vì gia tốc không phải hằng số."
      },
      {
        id: "C5-3",
        title: "Chuyển động cong 3D từ vị trí đầu (3, 2, 5) ft",
        topic: "Đề-các 3D",
        unitSystem: "US",
        statement: "Chất điểm ban đầu đứng yên tại <span class=\"math\">(3 ft, 2 ft, 5 ft)</span>, chịu gia tốc <span class=\"math\"><span class=\"vec\">a</span> = {16t<span class=\"vec\">i</span> + 12t<sup>2</sup><span class=\"vec\">k</span>} ft/s<sup>2</sup></span>. Tìm vị trí <span class=\"math\">(x, y, z)</span> tại <span class=\"math\">t = 1 s</span>.",
        steps: [
          {
            title: "Bước 1 — Đọc đề, chốt hệ đơn vị &amp; điều kiện ban đầu",
            html: `<div class="math-lines">
  <div class="math-line">Hệ đơn vị: US Customary (ft, s) — giữ nguyên đơn vị ft (bài không cần g)</div>
  <div class="math-line">Vị trí đầu (t = 0): &nbsp; (x<sub>0</sub>, y<sub>0</sub>, z<sub>0</sub>) = (3, 2, 5) ft</div>
  <div class="math-line">Vận tốc đầu (t = 0): &nbsp; v<sub>x0</sub> = 0; &nbsp; v<sub>y0</sub> = 0; &nbsp; v<sub>z0</sub> = 0</div>
</div>`,
            explainHtml: `<p>Chú ý véctơ gia tốc <strong>không có thành phần <span class="vec">j</span></strong>, nghĩa là <code>a<sub>y</sub> = 0</code>. Tọa độ ban đầu <code>(3, 2, 5) ft</code> là hằng số tích phân bắt buộc phải cộng vào ở mỗi trục.</p>`
          },
          {
            title: "Bước 2 — Nhận dạng chuyển động &amp; tách 3 trục Đề-các độc lập",
            html: `<p>Trong hệ tọa độ Đề-các 3D <span class="math">(Oxyz)</span>, chuyển động theo 3 trục là <strong>hoàn toàn độc lập</strong>. Ta tách véctơ <span class="math"><span class="vec">a</span></span> thành 3 phương trình vô hướng theo <span class="math">x, y, z</span> và tích phân hai lần từng trục theo thời gian <span class="math">t</span>.</p>`,
            explainHtml: `<p>Tách 3 phương trình giúp tránh nhầm lẫn hệ số giữa <code>i, j, k</code> và đảm bảo không bỏ sót thành phần <code>y</code> tưởng như "biến mất" trong đề.</p>`
          },
          {
            title: "Bước 3 — Bảng kê 3 trục tọa độ &amp; quy luật tích phân",
            html: `<div class="force-table-wrap">
  <table class="force-table">
    <thead>
      <tr>
        <th>Trục</th>
        <th>a(t) (ft/s<sup>2</sup>)</th>
        <th>v(t) = v<sub>0</sub> + &int;a&middot;dt (ft/s)</th>
        <th>Tọa độ đầu</th>
        <th>Hàm tọa độ (ft)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>x (<span class="vec">i</span>)</strong></td>
        <td class="num-col">16t</td>
        <td class="num-col">8t<sup>2</sup></td>
        <td class="num-col">x<sub>0</sub> = 3</td>
        <td class="num-col">3 + (8/3)t<sup>3</sup></td>
      </tr>
      <tr>
        <td><strong>y (<span class="vec">j</span>)</strong></td>
        <td class="num-col">0</td>
        <td class="num-col">0</td>
        <td class="num-col">y<sub>0</sub> = 2</td>
        <td class="num-col">2</td>
      </tr>
      <tr>
        <td><strong>z (<span class="vec">k</span>)</strong></td>
        <td class="num-col">12t<sup>2</sup></td>
        <td class="num-col">4t<sup>3</sup></td>
        <td class="num-col">z<sub>0</sub> = 5</td>
        <td class="num-col">5 + t<sup>4</sup></td>
      </tr>
    </tbody>
  </table>
</div>`,
            explainHtml: `<p>Nhìn bảng thấy ngay: ở trục <code>y</code>, gia tốc và vận tốc đầu đều bằng 0 nhưng chất điểm vẫn đứng cố định tại mặt phẳng <code>y = 2 ft</code> chứ không phải <code>y = 0</code>.</p>`
          },
          {
            title: "Bước 4 — Thiết lập phương trình, thế số &amp; biến đổi từng dòng",
            html: `<div class="math-lines">
  <div class="math-line">v<sub>x</sub> = &int;<sub>0</sub><sup>t</sup> 16t&middot;dt = 8t<sup>2</sup> &rArr; x(t) = 3 + &int;<sub>0</sub><sup>t</sup> 8t<sup>2</sup>&middot;dt = 3 + <span class="frac"><span class="num">8</span><span class="den">3</span></span>t<sup>3</sup></div>
  <div class="math-line">v<sub>y</sub> = 0 &rArr; y(t) = 2 + 0 = 2,00 ft</div>
  <div class="math-line">v<sub>z</sub> = &int;<sub>0</sub><sup>t</sup> 12t<sup>2</sup>&middot;dt = 4t<sup>3</sup> &rArr; z(t) = 5 + &int;<sub>0</sub><sup>t</sup> 4t<sup>3</sup>&middot;dt = 5 + t<sup>4</sup></div>
  <div class="math-line">Tại t = 1 s: &nbsp; x(1) = 3 + <span class="frac"><span class="num">8</span><span class="den">3</span></span>(1<sup>3</sup>) = <span class="frac"><span class="num">17</span><span class="den">3</span></span> = 5,667 &approx; 5,67 ft</div>
  <div class="math-line">y(1) = 2,00 ft; &nbsp;&nbsp; z(1) = 5 + 1<sup>4</sup> = 6,00 ft</div>
</div>`,
            explainHtml: `<p>Với <code>t = 1 s</code>, lũy thừa của <code>1</code> vẫn bằng <code>1</code> nên kiểm tra phân số <code>3 + 8/3 = 17/3 = 5,667 ft</code> rất nhanh trước khi làm tròn <code>5,67 ft</code>.</p>`
          },
          {
            title: "Bước 5 — Kết luận &amp; kiểm chứng chéo bằng đạo hàm ngược",
            html: `<div class="math-lines">
  <div class="math-line"><strong>Đáp số:</strong> &nbsp; (x, y, z) = (5,67; 2,00; 6,00) ft</div>
  <div class="math-line"><strong>Kiểm chứng đạo hàm:</strong> &nbsp; <span class="dot-sym">x</span> = 8t<sup>2</sup> &rArr; <span class="ddot-sym">x</span> = 16t; &nbsp; <span class="dot-sym">y</span> = 0 &rArr; <span class="ddot-sym">y</span> = 0; &nbsp; <span class="dot-sym">z</span> = 4t<sup>3</sup> &rArr; <span class="ddot-sym">z</span> = 12t<sup>2</sup> (khớp!)</div>
  <div class="math-line"><strong>Kiểm tra t = 0:</strong> &nbsp; (x(0), y(0), z(0)) = (3; 2; 5) ft (đúng giả thiết!)</div>
</div>`,
            explainHtml: `<p>Đạo hàm ngược 2 lần kiểm tra hệ số và thay <code>t = 0</code> kiểm tra hằng số tích phân — hai phép thử mất chưa tới 5 giây nhưng loại sạch 100% lỗi sai số học.</p>`
          }
        ],
        answer: "<span class=\"math\">(x, y, z) = (5,67; 2,00; 6,00) ft</span>",
        trap: "Rất dễ quên cộng tọa độ ban đầu (3, 2, 5) dẫn đến y = 0."
      },
      {
        id: "C5-4",
        title: "Từ véctơ vận tốc 3D tìm gia tốc &amp; tọa độ tại t = 2 s",
        topic: "Đề-các 3D",
        unitSystem: "SI",
        statement: "Vận tốc cho bởi <span class=\"math\"><span class=\"vec\">v</span> = {16t<sup>2</sup><span class=\"vec\">i</span> + 4t<sup>3</sup><span class=\"vec\">j</span> + (5t + 2)<span class=\"vec\">k</span>} m/s</span>. Tại <span class=\"math\">t = 0</span> chất điểm ở gốc tọa độ. Tìm độ lớn gia tốc và tọa độ <span class=\"math\">(x, y, z)</span> khi <span class=\"math\">t = 2 s</span>.",
        steps: [
          {
            title: "Bước 1 — Đọc đề, chốt hệ đơn vị &amp; điều kiện ban đầu",
            html: `<div class="math-lines">
  <div class="math-line">Hệ đơn vị: SI (m, s) &nbsp;|&nbsp; Cho sẵn: <span class="vec">v</span>(t) = {16t<sup>2</sup><span class="vec">i</span> + 4t<sup>3</sup><span class="vec">j</span> + (5t + 2)<span class="vec">k</span>} m/s</div>
  <div class="math-line">Vị trí đầu (t = 0): &nbsp; (x<sub>0</sub>, y<sub>0</sub>, z<sub>0</sub>) = (0, 0, 0) m</div>
  <div class="math-line">Thời điểm xét: &nbsp; t = 2 s &rArr; tìm độ lớn a và (x, y, z)</div>
</div>`,
            explainHtml: `<p>Chú ý đề bài cho <strong>vận tốc <span class="vec">v</span>(t)</strong> (nằm ở "bậc giữa"): muốn đi lên gia tốc <span class="vec">a</span> thì <strong>đạo hàm</strong>, muốn đi xuống tọa độ <span class="vec">r</span> thì <strong>tích phân</strong>.</p>`
          },
          {
            title: "Bước 2 — Nhận dạng &amp; chọn phương pháp tách trục 3D",
            html: `<p>Tách véctơ <span class="math"><span class="vec">v</span>(t)</span> thành 3 thành phần Đề-các độc lập: lấy <span class="math">a<sub>i</sub> = dv<sub>i</sub>/dt</span> để tìm gia tốc, lấy <span class="math">r<sub>i</sub> = &int;<sub>0</sub><sup>t</sup> v<sub>i</sub>&middot;dt</span> để tìm vị trí, rồi tổng hợp độ lớn <span class="math">a = <span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">a<sub>x</sub><sup>2</sup> + a<sub>y</sub><sup>2</sup> + a<sub>z</sub><sup>2</sup></span></span></span>.</p>`,
            explainHtml: `<p>Dùng hai chiều tính toán ngược nhau (đạo hàm vs. tích phân) trong cùng một bài rất dễ nhầm ở hạng tử <code>5t + 2</code>, nên ta bắt buộc tách bảng rõ ràng ở Bước 3.</p>`
          },
          {
            title: "Bước 3 — Bảng kê 3 thành phần (Đạo hàm &harr; Tích phân)",
            html: `<div class="force-table-wrap">
  <table class="force-table">
    <thead>
      <tr>
        <th>Trục</th>
        <th>a(t) = dv/dt (m/s<sup>2</sup>)</th>
        <th>v(t) đề cho (m/s)</th>
        <th>r(t) = &int;v&middot;dt (m)</th>
        <th>Tại t = 2 s</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>x (<span class="vec">i</span>)</strong></td>
        <td class="num-col">32t</td>
        <td class="num-col">16t<sup>2</sup></td>
        <td class="num-col">(16/3)t<sup>3</sup></td>
        <td>a<sub>x</sub> = 64; &nbsp; x = 42,67</td>
      </tr>
      <tr>
        <td><strong>y (<span class="vec">j</span>)</strong></td>
        <td class="num-col">12t<sup>2</sup></td>
        <td class="num-col">4t<sup>3</sup></td>
        <td class="num-col">t<sup>4</sup></td>
        <td>a<sub>y</sub> = 48; &nbsp; y = 16,00</td>
      </tr>
      <tr>
        <td><strong>z (<span class="vec">k</span>)</strong></td>
        <td class="num-col">5</td>
        <td class="num-col">5t + 2</td>
        <td class="num-col">2,5t<sup>2</sup> + 2t</td>
        <td>a<sub>z</sub> = 5; &nbsp; z = 14,00</td>
      </tr>
    </tbody>
  </table>
</div>`,
            explainHtml: `<p>So sánh cột <code>a(t)</code> và <code>r(t)</code> của trục <code>z</code>: đạo hàm <code>(5t + 2)</code> mất số <code>2</code> chỉ còn <code>5</code>; tích phân <code>(5t + 2)</code> sinh thêm <code>+2t</code> thành <code>2,5t<sup>2</sup> + 2t</code>.</p>`
          },
          {
            title: "Bước 4 — Thiết lập phương trình, thế số &amp; biến đổi từng dòng",
            html: `<div class="math-lines">
  <div class="math-line">Tại t = 2 s: &nbsp; a<sub>x</sub> = 32(2) = 64 m/s<sup>2</sup>; &nbsp; a<sub>y</sub> = 12(2<sup>2</sup>) = 48 m/s<sup>2</sup>; &nbsp; a<sub>z</sub> = 5 m/s<sup>2</sup></div>
  <div class="math-line">a = <span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">64<sup>2</sup> + 48<sup>2</sup> + 5<sup>2</sup></span></span> = <span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">4096 + 2304 + 25</span></span> = <span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">6425</span></span> = 80,156 &approx; 80,2 m/s<sup>2</sup></div>
  <div class="math-line">x(2) = <span class="frac"><span class="num">16</span><span class="den">3</span></span>(2<sup>3</sup>) = <span class="frac"><span class="num">128</span><span class="den">3</span></span> = 42,667 &approx; 42,7 m</div>
  <div class="math-line">y(2) = 2<sup>4</sup> = 16,0 m; &nbsp;&nbsp; z(2) = 2,5(2<sup>2</sup>) + 2(2) = 10 + 4 = 14,0 m</div>
</div>`,
            explainHtml: `<p>Mẹo nhẩm nhanh kiểm tra: <code>(64; 48) = 16&times;(4; 3)</code> nên <code>&radic;(64<sup>2</sup> + 48<sup>2</sup>) = 80</code>. Cộng thêm thành phần vuông góc nhỏ <code>a<sub>z</sub> = 5</code> thì <code>a = &radic;(80<sup>2</sup> + 5<sup>2</sup>) = &radic;6425 &approx; 80,2 m/s<sup>2</sup></code>.</p>`
          },
          {
            title: "Bước 5 — Kết luận &amp; kiểm chứng chéo",
            html: `<div class="math-lines">
  <div class="math-line"><strong>Đáp số:</strong> &nbsp; a = 80,2 m/s<sup>2</sup>; &nbsp;&nbsp; (x, y, z) = (42,7; 16,0; 14,0) m</div>
  <div class="math-line"><strong>Kiểm chứng chéo:</strong> &nbsp; d/dt[(16/3)t<sup>3</sup>] = 16t<sup>2</sup>; &nbsp; d/dt[t<sup>4</sup>] = 4t<sup>3</sup>; &nbsp; d/dt[2,5t<sup>2</sup> + 2t] = 5t + 2 (khớp <span class="vec">v</span>!)</div>
</div>`,
            explainHtml: `<p>Kiểm tra nhanh thêm điều kiện <code>t = 0</code>: <code>(x(0), y(0), z(0)) = (0, 0, 0)</code> đúng gốc tọa độ đề bài yêu cầu.</p>`
          }
        ],
        answer: "<span class=\"math\">a = 80,2 m/s<sup>2</sup>; &nbsp; (x, y, z) = (42,7; 16,0; 14,0) m</span>",
        trap: "Đạo hàm (5t + 2) ra 5, còn tích phân ra 2,5t<sup>2</sup> + 2t — không nhầm lẫn chiều phép tính."
      },
      {
        id: "C5-5",
        title: "Tên lửa bay theo quỹ đạo parabol (y \u2212 40)\u00B2 = 160x",
        topic: "Đạo hàm quỹ đạo",
        unitSystem: "SI",
        statement: "Tên lửa từ độ cao 40 m đi vào quỹ đạo parabol <span class=\"math\">(y &minus; 40)<sup>2</sup> = 160x</span> (m). Thành phần vận tốc đứng không đổi <span class=\"math\">v<sub>y</sub> = 180 m/s</span>. Tính độ lớn vận tốc và gia tốc khi đạt độ cao <span class=\"math\">y = 80 m</span>.",
        steps: [
          {
            title: "Bước 1 — Đọc đề, chốt hệ đơn vị &amp; dữ kiện ràng buộc",
            html: `<div class="math-lines">
  <div class="math-line">Hệ đơn vị: SI (m, s) &nbsp;|&nbsp; Quỹ đạo: (y &minus; 40)<sup>2</sup> = 160x</div>
  <div class="math-line">Vận tốc đứng không đổi: &nbsp; <span class="dot-sym">y</span> = v<sub>y</sub> = 180 m/s &rArr; <span class="ddot-sym">y</span> = a<sub>y</sub> = 0 m/s<sup>2</sup></div>
  <div class="math-line">Vị trí xét: &nbsp; y = 80 m &rArr; x = <span class="frac"><span class="num">(80 &minus; 40)<sup>2</sup></span><span class="den">160</span></span> = 10,0 m</div>
</div>`,
            explainHtml: `<p>Vì thành phần vận tốc đứng <code>v<sub>y</sub></code> <strong>không đổi</strong> theo thời gian nên đạo hàm bậc hai <code>a<sub>y</sub> = dv<sub>y</sub>/dt = 0</code>. Tuy vậy tên lửa vẫn đang bẻ cong sang phải nên <code>v<sub>x</sub></code> và <code>a<sub>x</sub></code> chắc chắn khác 0!</p>`
          },
          {
            title: "Bước 2 — Nhận dạng &amp; chọn phương pháp đạo hàm hàm hợp (Chain Rule)",
            html: `<p>Đề cho phương trình liên hệ hình học <span class="math">F(x, y) = 0</span> chứ không cho <span class="math">x(t), y(t)</span> riêng rẽ. Do đó ta áp dụng <strong>quy tắc đạo hàm hàm hợp (Chain Rule)</strong> hai vế theo thời gian <span class="math">t</span>: bậc 1 liên hệ <span class="math">(v<sub>x</sub>, v<sub>y</sub>)</span>, bậc 2 liên hệ <span class="math">(a<sub>x</sub>, a<sub>y</sub>)</span>.</p>`,
            explainHtml: `<p>Cách viết ký hiệu chấm đạo hàm theo thời gian (<span class="dot-sym">x</span> = v<sub>x</sub>, <span class="dot-sym">y</span> = v<sub>y</sub>) giúp ta không bao giờ quên nhân thêm <code>dy/dt</code> khi đạo hàm <code>(y &minus; 40)<sup>2</sup></code>.</p>`
          },
          {
            title: "Bước 3 — Bảng kê các thành phần vận tốc &amp; gia tốc",
            html: `<div class="force-table-wrap">
  <table class="force-table">
    <thead>
      <tr>
        <th>Thành phần</th>
        <th>Biểu thức tổng quát</th>
        <th>Giá trị tại y = 80 m</th>
        <th>Đơn vị</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>v<sub>y</sub> (<span class="dot-sym">y</span>)</strong></td>
        <td>Hằng số (đề bài)</td>
        <td class="num-col">180,0</td>
        <td>m/s</td>
      </tr>
      <tr>
        <td><strong>v<sub>x</sub> (<span class="dot-sym">x</span>)</strong></td>
        <td>(y &minus; 40)&middot;v<sub>y</sub> / 80</td>
        <td class="num-col">90,0</td>
        <td>m/s</td>
      </tr>
      <tr>
        <td><strong>a<sub>y</sub> (<span class="ddot-sym">y</span>)</strong></td>
        <td>dv<sub>y</sub>/dt = 0</td>
        <td class="num-col">0</td>
        <td>m/s<sup>2</sup></td>
      </tr>
      <tr>
        <td><strong>a<sub>x</sub> (<span class="ddot-sym">x</span>)</strong></td>
        <td>[v<sub>y</sub><sup>2</sup> + (y &minus; 40)&middot;a<sub>y</sub>] / 80</td>
        <td class="num-col">405,0</td>
        <td>m/s<sup>2</sup></td>
      </tr>
    </tbody>
  </table>
</div>`,
            explainHtml: `<p>Chú ý phép đạo hàm tích ở bước tìm <code>a<sub>x</sub></code>: <code>d[(y &minus; 40)&middot;<span class="dot-sym">y</span>]/dt = <span class="dot-sym">y</span>&middot;<span class="dot-sym">y</span> + (y &minus; 40)&middot;<span class="ddot-sym">y</span></code>. Dù <code>a<sub>y</sub> = 0</code> nhưng số hạng <code>v<sub>y</sub><sup>2</sup></code> vẫn còn nguyên!</p>`
          },
          {
            title: "Bước 4 — Thiết lập phương trình, thế số &amp; biến đổi từng dòng",
            html: `<div class="math-lines">
  <div class="math-line">Đạo hàm bậc 1: &nbsp; 2(y &minus; 40)&middot;<span class="dot-sym">y</span> = 160&middot;<span class="dot-sym">x</span> &rArr; v<sub>x</sub> = <span class="frac"><span class="num">(y &minus; 40)&middot;v<sub>y</sub></span><span class="den">80</span></span></div>
  <div class="math-line">Tại y = 80 m: &nbsp; v<sub>x</sub> = <span class="frac"><span class="num">(80 &minus; 40) &times; 180</span><span class="den">80</span></span> = <span class="frac"><span class="num">40 &times; 180</span><span class="den">80</span></span> = 90,0 m/s</div>
  <div class="math-line">Độ lớn v = <span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">v<sub>x</sub><sup>2</sup> + v<sub>y</sub><sup>2</sup></span></span> = <span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">90<sup>2</sup> + 180<sup>2</sup></span></span> = <span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">40500</span></span> = 201,25 &approx; 201 m/s</div>
  <div class="math-line">Đạo hàm bậc 2: &nbsp; a<sub>x</sub> = <span class="frac"><span class="num">1</span><span class="den">80</span></span>[v<sub>y</sub><sup>2</sup> + (y &minus; 40)&middot;a<sub>y</sub>] = <span class="frac"><span class="num">180<sup>2</sup> + 0</span><span class="den">80</span></span> = <span class="frac"><span class="num">32400</span><span class="den">80</span></span> = 405 m/s<sup>2</sup></div>
  <div class="math-line">Độ lớn a = <span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">405<sup>2</sup> + 0<sup>2</sup></span></span> = 405 m/s<sup>2</sup></div>
</div>`,
            explainHtml: `<p>Nhận xét thú vị: khi tên lửa lên cao, <code>v<sub>y</sub> = 180 m/s</code> không đổi nhưng độ dốc parabol thoai thoải dần, nên thành phần vận tốc ngang <code>v<sub>x</sub></code> phải tăng tốc liên tục với gia tốc <code>a<sub>x</sub> = 405 m/s<sup>2</sup></code>.</p>`
          },
          {
            title: "Bước 5 — Kết luận &amp; kiểm chứng chéo bằng tiếp tuyến quỹ đạo",
            html: `<div class="math-lines">
  <div class="math-line"><strong>Đáp số:</strong> &nbsp; v = 201 m/s; &nbsp;&nbsp; a = 405 m/s<sup>2</sup></div>
  <div class="math-line"><strong>Kiểm chứng hướng tiếp tuyến:</strong> &nbsp; Từ x = <span class="frac"><span class="num">(y &minus; 40)<sup>2</sup></span><span class="den">160</span></span> &rArr; <span class="frac"><span class="num">dx</span><span class="den">dy</span></span> = <span class="frac"><span class="num">y &minus; 40</span><span class="den">80</span></span> = <span class="frac"><span class="num">40</span><span class="den">80</span></span> = 0,5</div>
  <div class="math-line">Tỷ số vận tốc: &nbsp; <span class="frac"><span class="num">v<sub>x</sub></span><span class="den">v<sub>y</sub></span></span> = <span class="frac"><span class="num">90</span><span class="den">180</span></span> = 0,5 (véctơ <span class="vec">v</span> tiếp xúc đúng parabol!)</div>
</div>`,
            explainHtml: `<p>Véctơ vận tốc luôn tiếp tuyến với quỹ đạo nên <code>v<sub>x</sub>/v<sub>y</sub></code> bắt buộc phải bằng <code>dx/dy</code> tại <code>y = 80 m</code>. Kết quả đều ra đúng <code>0,5</code>.</p>`
          }
        ],
        answer: "<span class=\"math\">v = 201 m/s; &nbsp; a = 405 m/s<sup>2</sup></span>",
        trap: "Quên nhân hệ số 2 hoặc quy tắc hàm hợp khi đạo hàm (y &minus; 40)<sup>2</sup> theo thời gian t."
      },
      {
        id: "C5-6",
        title: "Vòi phun nước chữa cháy (Ném xiên hệ Anh)",
        topic: "Ném xiên",
        unitSystem: "US",
        statement: "Xác định độ cao h trên tường mà anh lính chữa cháy phun nước tới được, biết <span class=\"math\">&theta; = 40&deg;</span>, <span class=\"math\">v<sub>C</sub> = 48 ft/s</span>, mũi phun cao 3 ft so với mặt đất và cách tường 15 ft.",
        steps: [
          {
            title: "Bước 1 — Đọc đề, chốt hệ đơn vị Anh (g = 32,2 ft/s<sup>2</sup>) &amp; điều kiện đầu",
            html: `<div class="math-lines">
  <div class="math-line">Hệ đơn vị: <strong>US Customary (ft, s) &rArr; bắt buộc dùng g = 32,2 ft/s<sup>2</sup></strong></div>
  <div class="math-line">Tọa độ mũi phun C (gốc O ở mặt đất ngay dưới C): &nbsp; x<sub>0</sub> = 0; &nbsp; y<sub>0</sub> = 3,00 ft</div>
  <div class="math-line">Vị trí tường A: &nbsp; x<sub>A</sub> = 15,0 ft; &nbsp; y<sub>A</sub> = h = ? (ft)</div>
</div>`,
            explainHtml: `<p>Đây là bẫy kinh điển nhất khi thi: đề cho <code>ft</code> và <code>ft/s</code> mà lấy nhầm <code>g = 9,81</code> sẽ sai toàn bộ đáp số! Đặt gốc <code>O</code> dưới mặt đất giúp <code>y<sub>A</sub></code> tính ra chính là độ cao <code>h</code> so với mặt đất.</p>`
          },
          {
            title: "Bước 2 — Nhận dạng chuyển động ném xiên &amp; chọn hệ trục Oxy",
            html: `<p>Bỏ qua sức cản không khí, tia nước là <strong>chuyển động ném xiên</strong> với <span class="math">a<sub>x</sub> = 0</span> (thẳng đều theo phương ngang) và <span class="math">a<sub>y</sub> = &minus;g = &minus;32,2 ft/s<sup>2</sup></span> (rơi tự do theo phương đứng). Dùng hệ trục vuông góc <span class="math">+x</span> hướng sang tường, <span class="math">+y</span> hướng thẳng đứng lên.</p>`,
            explainHtml: `<p>Hai phương ngang và đứng hoàn toàn độc lập, liên kết với nhau duy nhất qua thời gian bay <code>t</code>. Tìm <code>t</code> từ phương ngang rồi thế ngay vào phương đứng.</p>`
          },
          {
            title: "Bước 3 — Bảng kê thông số chiếu vận tốc &amp; phương trình theo trục",
            html: `<div class="force-table-wrap">
  <table class="force-table">
    <thead>
      <tr>
        <th>Trục</th>
        <th>Tọa độ đầu</th>
        <th>Vận tốc đầu (ft/s)</th>
        <th>Gia tốc (ft/s<sup>2</sup>)</th>
        <th>Phương trình chuyển động</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Ngang Ox</strong></td>
        <td class="num-col">x<sub>0</sub> = 0</td>
        <td class="num-col">48cos40&deg; = 36,770</td>
        <td class="num-col">a<sub>x</sub> = 0</td>
        <td>x = 36,770&middot;t</td>
      </tr>
      <tr>
        <td><strong>Đứng Oy</strong></td>
        <td class="num-col">y<sub>0</sub> = 3,00</td>
        <td class="num-col">48sin40&deg; = 30,854</td>
        <td class="num-col">a<sub>y</sub> = &minus;32,2</td>
        <td>y = 3 + 30,854&middot;t &minus; 16,1&middot;t<sup>2</sup></td>
      </tr>
    </tbody>
  </table>
</div>`,
            explainHtml: `<p>Góc <code>40&deg;</code> kề phương ngang nên thành phần ngang dùng <code>cos40&deg;</code>, thành phần đứng dùng <code>sin40&deg;</code>. Chú ý giữ ít nhất 5 chữ số có nghĩa cho <code>v<sub>Cx</sub>, v<sub>Cy</sub></code> để tránh sai số tích lũy khi bình phương thời gian <code>t</code>.</p>`
          },
          {
            title: "Bước 4 — Thiết lập phương trình, thế số &amp; biến đổi từng dòng",
            html: `<div class="math-lines">
  <div class="math-line">Phương ngang (x<sub>A</sub> = 15 ft): &nbsp; t = <span class="frac"><span class="num">15</span><span class="den">48cos40&deg;</span></span> = <span class="frac"><span class="num">15</span><span class="den">36,7701</span></span> = 0,40794 s</div>
  <div class="math-line">Phương đứng: &nbsp; h = y<sub>0</sub> + (v<sub>C</sub>sin40&deg;)&middot;t &minus; &frac12;g&middot;t<sup>2</sup></div>
  <div class="math-line">h = 3 + 30,8538(0,40794) &minus; &frac12;(32,2)(0,40794)<sup>2</sup></div>
  <div class="math-line">h = 3 + 12,5865 &minus; 2,6793 = 12,907 &approx; 12,9 ft</div>
</div>`,
            explainHtml: `<p>Ý nghĩa 3 số hạng: <code>3 ft</code> là độ cao xuất phát của mũi phun, <code>+12,59 ft</code> là phần tia nước bay vọt lên nếu không có trọng lực, và <code>&minus;2,68 ft</code> là độ tụt xuống do trọng lực kéo trong <code>0,408 s</code>.</p>`
          },
          {
            title: "Bước 5 — Kết luận &amp; kiểm chứng chéo bằng phương trình quỹ đạo",
            html: `<div class="math-lines">
  <div class="math-line"><strong>Đáp số:</strong> &nbsp; h = 12,9 ft (tính từ mặt đất)</div>
  <div class="math-line"><strong>Kiểm chứng quỹ đạo y(x):</strong> &nbsp; h = 3 + x&middot;tan&theta; &minus; <span class="frac"><span class="num">g&middot;x<sup>2</sup></span><span class="den">2(v<sub>C</sub>cos&theta;)<sup>2</sup></span></span></div>
  <div class="math-line">= 3 + 15tan40&deg; &minus; <span class="frac"><span class="num">32,2 &times; 15<sup>2</sup></span><span class="den">2(36,7701)<sup>2</sup></span></span> = 3 + 12,5865 &minus; 2,6793 = 12,907 ft (khớp!)</div>
</div>`,
            explainHtml: `<p>Hai công thức hoàn toàn độc lập (qua thời gian <code>t</code> và khử <code>t</code> thành quỹ đạo parabol) cho cùng kết quả đến chữ số thập phân thứ 3 (<code>12,907 ft</code>).</p>`
          }
        ],
        answer: "<span class=\"math\">h = 12,9 ft</span>",
        trap: "Hai lỗi hay gặp nhất: lấy nhầm g = 9,81 và quên cộng chiều cao 3 ft của mũi phun."
      },
      {
        id: "C5-7",
        title: "Máy bay phản lực (Hệ tọa độ tự nhiên n-t)",
        topic: "Hệ tự nhiên (n, t)",
        unitSystem: "US",
        statement: "Máy bay có tốc độ <span class=\"math\">v = 400 ft/s</span> và gia tốc <span class=\"math\">a = 70 ft/s<sup>2</sup></span> hợp tiếp tuyến quỹ đạo góc <span class=\"math\">60&deg;</span>. Tìm tốc độ tăng vận tốc và bán kính cong <span class=\"math\">&rho;</span>.",
        steps: [
          {
            title: "Bước 1 — Đọc đề, chốt hệ đơn vị &amp; dữ kiện",
            html: `<div class="math-lines">
  <div class="math-line">Hệ đơn vị: US Customary (ft, s) &nbsp;|&nbsp; Tốc độ tức thời: v = 400 ft/s</div>
  <div class="math-line">Độ lớn gia tốc toàn phần: a = 70 ft/s<sup>2</sup>; &nbsp;&nbsp; góc hợp với tiếp tuyến (+t): &theta; = 60&deg;</div>
  <div class="math-line">Yêu cầu: &nbsp; tốc độ tăng vận tốc (<span class="dot-sym">v</span> = a<sub>t</sub>) và bán kính cong &rho;</div>
</div>`,
            explainHtml: `<p>Cụm từ <strong>"tốc độ tăng của vận tốc"</strong> trong cơ học luôn chỉ đạo hàm độ lớn vận tốc <code>dv/dt = a<sub>t</sub></code>, không phải gia tốc toàn phần <code>a = 70 ft/s<sup>2</sup></code>.</p>`
          },
          {
            title: "Bước 2 — Nhận dạng &amp; dựng hệ trục tự nhiên (n, t)",
            html: `<p>Khi bài cho độ lớn vận tốc, độ lớn gia tốc và hỏi <strong>bán kính cong &rho;</strong>, phương pháp nhanh nhất là <strong>hệ tọa độ tự nhiên (n, t)</strong> gắn tại máy bay: trục <span class="math">+t</span> hướng dọc theo véctơ <span class="math"><span class="vec">v</span></span>; trục <span class="math">+n</span> vuông góc <span class="math">+t</span> hướng vào tâm cong. Véctơ <span class="math"><span class="vec">a</span></span> nằm giữa <span class="math">+t</span> và <span class="math">+n</span>, lệch <span class="math">60&deg;</span> so với <span class="math">+t</span>.</p>`,
            explainHtml: `<p>Trong hệ tự nhiên, vận tốc <strong>chỉ có 1 thành phần</strong> dọc <code>+t</code>; toàn bộ phần làm máy bay bẻ cong quỹ đạo nằm trọn trong thành phần pháp tuyến <code>a<sub>n</sub> = v<sup>2</sup>/&rho;</code>.</p>`
          },
          {
            title: "Bước 3 — Bảng kê phân tích gia tốc trên trục (t, n)",
            html: `<div class="force-table-wrap">
  <table class="force-table">
    <thead>
      <tr>
        <th>Trục</th>
        <th>Ý nghĩa vật lý</th>
        <th>Phép chiếu</th>
        <th>Giá trị</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>+t (tiếp tuyến)</strong></td>
        <td>Tốc độ tăng độ lớn v</td>
        <td>a<sub>t</sub> = a&middot;cos60&deg;</td>
        <td class="num-col">35,0 ft/s<sup>2</sup></td>
      </tr>
      <tr>
        <td><strong>+n (pháp tuyến)</strong></td>
        <td>Làm đổi hướng véctơ <span class="vec">v</span></td>
        <td>a<sub>n</sub> = a&middot;sin60&deg;</td>
        <td class="num-col">60,622 ft/s<sup>2</sup></td>
      </tr>
    </tbody>
  </table>
</div>`,
            explainHtml: `<p>Góc <code>60&deg;</code> kề trực tiếp trục tiếp tuyến <code>+t</code> nên chiếu lên <code>+t</code> dùng <code>cos60&deg;</code>, chiếu lên <code>+n</code> dùng <code>sin60&deg;</code>.</p>`
          },
          {
            title: "Bước 4 — Thiết lập phương trình, thế số &amp; biến đổi từng dòng",
            html: `<div class="math-lines">
  <div class="math-line">a<sub>t</sub> = <span class="dot-sym">v</span> = 70&middot;cos60&deg; = 70(0,5) = 35,0 ft/s<sup>2</sup></div>
  <div class="math-line">a<sub>n</sub> = 70&middot;sin60&deg; = 70(0,86603) = 60,622 ft/s<sup>2</sup></div>
  <div class="math-line">Từ a<sub>n</sub> = <span class="frac"><span class="num">v<sup>2</sup></span><span class="den">&rho;</span></span> &rArr; &rho; = <span class="frac"><span class="num">v<sup>2</sup></span><span class="den">a<sub>n</sub></span></span> = <span class="frac"><span class="num">400<sup>2</sup></span><span class="den">60,6218</span></span> = <span class="frac"><span class="num">160000</span><span class="den">60,6218</span></span> = 2639,3 &approx; 2640 ft</div>
</div>`,
            explainHtml: `<p>Giữ đủ 5 chữ số có nghĩa ở <code>a<sub>n</sub> = 60,622</code> trước khi chia <code>160000</code> để ra chính xác <code>2639,3 ft</code>, sau đó làm tròn 3 chữ số có nghĩa là <strong>2640 ft</strong> (máy bay bay nhanh nên bán kính vòng lượn rất lớn).</p>`
          },
          {
            title: "Bước 5 — Kết luận &amp; kiểm chứng chéo",
            html: `<div class="math-lines">
  <div class="math-line"><strong>Đáp số:</strong> &nbsp; <span class="dot-sym">v</span> = 35,0 ft/s<sup>2</sup>; &nbsp;&nbsp; &rho; = 2640 ft</div>
  <div class="math-line"><strong>Kiểm chứng Pytago:</strong> &nbsp; a = <span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">35,0<sup>2</sup> + 60,622<sup>2</sup></span></span> = <span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">1225 + 3675</span></span> = <span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">4900</span></span> = 70,0 ft/s<sup>2</sup> (khớp!)</div>
</div>`,
            explainHtml: `<p>Số liệu khớp tuyệt đối: <code>a<sub>t</sub><sup>2</sup> + a<sub>n</sub><sup>2</sup> = 4900 = 70<sup>2</sup></code>.</p>`
          }
        ],
        answer: "<span class=\"math\"><span class=\"dot-sym\">v</span> = 35,0 ft/s<sup>2</sup>; &nbsp; &rho; = 2640 ft</span>",
        trap: "Nhầm a toàn phần (70) là tốc độ tăng vận tốc; thực tế tốc độ tăng độ lớn vận tốc chỉ là a<sub>t</sub>."
      },
      {
        id: "C5-8",
        title: "Đầu xe lửa ở E (Hệ tự nhiên n-t)",
        topic: "Hệ tự nhiên (n, t)",
        unitSystem: "SI",
        statement: "Đầu xe lửa tại E có <span class=\"math\">v = 20 m/s</span> và gia tốc <span class=\"math\">a = 14 m/s<sup>2</sup></span> hợp tiếp tuyến góc <span class=\"math\">75&deg;</span>. Tìm tốc độ tăng vận tốc và bán kính cong <span class=\"math\">&rho;</span>.",
        steps: [
          {
            title: "Bước 1 — Đọc đề, chốt hệ đơn vị &amp; dữ kiện",
            html: `<div class="math-lines">
  <div class="math-line">Hệ đơn vị: SI (m, s) &nbsp;|&nbsp; Vận tốc tại E: v = 20 m/s</div>
  <div class="math-line">Gia tốc toàn phần: a = 14 m/s<sup>2</sup>; &nbsp;&nbsp; góc kẹp với tiếp tuyến (+t): &theta; = 75&deg;</div>
  <div class="math-line">Yêu cầu: &nbsp; tốc độ tăng vận tốc (<span class="dot-sym">v</span> = a<sub>t</sub>) và bán kính cong &rho;</div>
</div>`,
            explainHtml: `<p>Góc <code>75&deg;</code> khá lớn (gần <code>90&deg;</code>) báo hiệu phần lớn gia tốc dùng để <strong>bẻ cong quỹ đạo</strong> (<code>a<sub>n</sub></code> lớn), chỉ một phần nhỏ làm tàu chạy nhanh hơn (<code>a<sub>t</sub></code> nhỏ).</p>`
          },
          {
            title: "Bước 2 — Nhận dạng &amp; dựng hệ trục tự nhiên (n, t) tại E",
            html: `<p>Đặt trục <span class="math">+t</span> cùng chiều đầu tàu đi tới (<span class="math">v = 20 m/s</span>), trục <span class="math">+n</span> vuông góc <span class="math">+t</span> hướng vào tâm cong đường ray. Véctơ <span class="math"><span class="vec">a</span></span> hợp với <span class="math">+t</span> góc <span class="math">75&deg;</span> hướng vào trong khúc cua.</p>`,
            explainHtml: `<p>Quy tắc luôn đúng với mọi đường cong: trục <code>+n</code> bắt buộc hướng về <strong>phía lõm</strong> (tâm cong) của đường ray vì gia tốc hướng tâm <code>a<sub>n</sub> = v<sup>2</sup>/&rho;</code> luôn không âm.</p>`
          },
          {
            title: "Bước 3 — Bảng kê phân tích gia tốc trên trục (t, n)",
            html: `<div class="force-table-wrap">
  <table class="force-table">
    <thead>
      <tr>
        <th>Trục</th>
        <th>Công thức chiếu</th>
        <th>Giá trị trung gian</th>
        <th>Làm tròn 3 CS</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>+t (tiếp tuyến)</strong></td>
        <td>a<sub>t</sub> = 14&middot;cos75&deg;</td>
        <td class="num-col">3,6235 m/s<sup>2</sup></td>
        <td class="num-col">3,62 m/s<sup>2</sup></td>
      </tr>
      <tr>
        <td><strong>+n (pháp tuyến)</strong></td>
        <td>a<sub>n</sub> = 14&middot;sin75&deg;</td>
        <td class="num-col">13,5230 m/s<sup>2</sup></td>
        <td class="num-col">13,5 m/s<sup>2</sup></td>
      </tr>
    </tbody>
  </table>
</div>`,
            explainHtml: `<p>Cẩn thận kiểm tra lại trên hình gốc: góc <code>75&deg;</code> kẹp giữa <strong>đường tiếp tuyến</strong> và véctơ <code>a</code> nên <code>a<sub>t</sub></code> dùng <code>cos75&deg;</code> và <code>a<sub>n</sub></code> dùng <code>sin75&deg;</code>.</p>`
          },
          {
            title: "Bước 4 — Thiết lập phương trình, thế số &amp; biến đổi từng dòng",
            html: `<div class="math-lines">
  <div class="math-line">a<sub>t</sub> = <span class="dot-sym">v</span> = 14&middot;cos75&deg; = 3,6235 &approx; 3,62 m/s<sup>2</sup></div>
  <div class="math-line">a<sub>n</sub> = 14&middot;sin75&deg; = 13,5230 m/s<sup>2</sup></div>
  <div class="math-line">&rho; = <span class="frac"><span class="num">v<sup>2</sup></span><span class="den">a<sub>n</sub></span></span> = <span class="frac"><span class="num">20<sup>2</sup></span><span class="den">13,5230</span></span> = <span class="frac"><span class="num">400</span><span class="den">13,5230</span></span> = 29,579 &approx; 29,6 m</div>
</div>`,
            explainHtml: `<p>Nếu lỡ lấy <code>a<sub>n</sub></code> đã làm tròn sớm (<code>13,5</code>) thì <code>400/13,5 = 29,63</code> (bắt đầu lệch số thập phân). Giữ giá trị chính xác <code>13,5230</code> cho đáp số chuẩn <code>29,579 &approx; 29,6 m</code>.</p>`
          },
          {
            title: "Bước 5 — Kết luận &amp; kiểm chứng chéo",
            html: `<div class="math-lines">
  <div class="math-line"><strong>Đáp số:</strong> &nbsp; <span class="dot-sym">v</span> = 3,62 m/s<sup>2</sup>; &nbsp;&nbsp; &rho; = 29,6 m</div>
  <div class="math-line"><strong>Kiểm chứng Pytago:</strong> &nbsp; a = <span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">3,6235<sup>2</sup> + 13,5230<sup>2</sup></span></span> = <span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">13,130 + 182,870</span></span> = <span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">196,0</span></span> = 14,0 m/s<sup>2</sup> (khớp!)</div>
</div>`,
            explainHtml: `<p>Hai thành phần vuông góc tổng hợp lại cho đúng độ lớn <code>14,0 m/s<sup>2</sup></code> như đề bài.</p>`
          }
        ],
        answer: "<span class=\"math\"><span class=\"dot-sym\">v</span> = 3,62 m/s<sup>2</sup>; &nbsp; &rho; = 29,6 m</span>",
        trap: "Nhầm góc 75&deg; so với +n thay vì so với +t (trên hình góc 75&deg; kẹp giữa đường tiếp tuyến và véctơ a)."
      },
      {
        id: "C5-9",
        title: "Ô tô tăng tốc đều trên đường cong \u03C1 = 300 m",
        topic: "Hệ tự nhiên (n, t)",
        unitSystem: "SI",
        statement: "Ô tô đi trên đường cong bán kính <span class=\"math\">&rho; = 300 m</span>, vận tốc tăng đều từ <span class=\"math\">15 m/s</span> đến <span class=\"math\">27 m/s</span> trong <span class=\"math\">3 s</span>. Tìm độ lớn gia tốc tại thời điểm <span class=\"math\">v = 20 m/s</span>.",
        steps: [
          {
            title: "Bước 1 — Đọc đề, chốt hệ đơn vị &amp; dữ kiện",
            html: `<div class="math-lines">
  <div class="math-line">Hệ đơn vị: SI (m, s) &nbsp;|&nbsp; Bán kính cong: &rho; = 300 m</div>
  <div class="math-line">Tăng tốc đều: &nbsp; v<sub>1</sub> = 15 m/s &rarr; v<sub>2</sub> = 27 m/s trong &Delta;t = 3 s</div>
  <div class="math-line">Thời điểm cần tìm gia tốc toàn phần a: &nbsp; khi v = 20 m/s</div>
</div>`,
            explainHtml: `<p>Đề đưa cả 3 vận tốc (<code>15, 27, 20 m/s</code>): cặp <code>(15, 27)</code> dùng để tính tốc độ tăng đều <code>a<sub>t</sub></code>, còn <code>20 m/s</code> là vận tốc tức thời để tính <code>a<sub>n</sub></code>.</p>`
          },
          {
            title: "Bước 2 — Nhận dạng cụm từ \"tăng đều\" &amp; chọn hệ tự nhiên (n, t)",
            html: `<p>Trên đường cong bán kính <span class="math">&rho; = 300 m</span>, dùng hệ tọa độ tự nhiên <span class="math">(n, t)</span>. Cụm từ <strong>"vận tốc tăng đều"</strong> có nghĩa gia tốc tiếp tuyến <span class="math">a<sub>t</sub> = hằng số</span> trong suốt khoảng <span class="math">&Delta;t = 3 s</span>, còn gia tốc pháp tuyến <span class="math">a<sub>n</sub> = v<sup>2</sup>/&rho;</span> thay đổi theo từng giá trị <span class="math">v</span>.</p>`,
            explainHtml: `<p>Nhiều bạn nghĩ "tăng đều" là gia tốc toàn phần <code>a</code> không đổi — sai! Vì ô tô đang ôm cua nên <code>a<sub>n</sub> = v<sup>2</sup>/&rho;</code> tăng dần khi xe chạy nhanh hơn.</p>`
          },
          {
            title: "Bước 3 — Bảng kê hai thành phần gia tốc tại v = 20 m/s",
            html: `<div class="force-table-wrap">
  <table class="force-table">
    <thead>
      <tr>
        <th>Thành phần</th>
        <th>Công thức áp dụng</th>
        <th>Phụ thuộc v?</th>
        <th>Giá trị tại v = 20 m/s</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>a<sub>t</sub> (tiếp tuyến)</strong></td>
        <td>(v<sub>2</sub> &minus; v<sub>1</sub>) / &Delta;t</td>
        <td>Không (hằng số)</td>
        <td class="num-col">4,00 m/s<sup>2</sup></td>
      </tr>
      <tr>
        <td><strong>a<sub>n</sub> (pháp tuyến)</strong></td>
        <td>v<sup>2</sup> / &rho;</td>
        <td>Có (dùng v = 20)</td>
        <td class="num-col">1,3333 m/s<sup>2</sup></td>
      </tr>
    </tbody>
  </table>
</div>`,
            explainHtml: `<p>Đường cong khá thoải (<code>&rho; = 300 m</code>) nên ở tốc độ <code>20 m/s</code>, thành phần hướng tâm <code>a<sub>n</sub> = 1,33 m/s<sup>2</sup></code> nhỏ hơn hẳn gia tốc đạp ga <code>a<sub>t</sub> = 4,00 m/s<sup>2</sup></code>.</p>`
          },
          {
            title: "Bước 4 — Thiết lập phương trình, thế số &amp; biến đổi từng dòng",
            html: `<div class="math-lines">
  <div class="math-line">a<sub>t</sub> = <span class="frac"><span class="num">27 &minus; 15</span><span class="den">3</span></span> = <span class="frac"><span class="num">12</span><span class="den">3</span></span> = 4,00 m/s<sup>2</sup></div>
  <div class="math-line">a<sub>n</sub> = <span class="frac"><span class="num">20<sup>2</sup></span><span class="den">300</span></span> = <span class="frac"><span class="num">400</span><span class="den">300</span></span> = 1,3333 m/s<sup>2</sup></div>
  <div class="math-line">a = <span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">a<sub>t</sub><sup>2</sup> + a<sub>n</sub><sup>2</sup></span></span> = <span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">4,00<sup>2</sup> + 1,3333<sup>2</sup></span></span> = <span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">16 + 1,7778</span></span> = <span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">17,7778</span></span> = 4,2164 &approx; 4,22 m/s<sup>2</sup></div>
</div>`,
            explainHtml: `<p>Hai véctơ <code>a<sub>t</sub></code> và <code>a<sub>n</sub></code> luôn vuông góc nhau nên tổng hợp độ lớn bằng định lý Pytago.</p>`
          },
          {
            title: "Bước 5 — Kết luận &amp; kiểm chứng thời điểm đạt v = 20 m/s",
            html: `<div class="math-lines">
  <div class="math-line"><strong>Đáp số:</strong> &nbsp; a = 4,22 m/s<sup>2</sup></div>
  <div class="math-line"><strong>Kiểm chứng thời điểm:</strong> &nbsp; t = <span class="frac"><span class="num">20 &minus; 15</span><span class="den">4,00</span></span> = 1,25 s &isin; [0; 3 s] (nằm hợp lý trong khoảng tăng tốc!)</div>
</div>`,
            explainHtml: `<p>Thời điểm <code>t = 1,25 s</code> nằm gọn trong khoảng <code>[0; 3 s]</code> nên việc dùng <code>a<sub>t</sub> = 4,00 m/s<sup>2</sup></code> tại thời điểm này hoàn toàn hợp lệ.</p>`
          }
        ],
        answer: "<span class=\"math\">a = 4,22 m/s<sup>2</sup></span>",
        trap: "Dùng nhầm 27 m/s để tính a<sub>n</sub> thay vì 20 m/s."
      }
    ]
  },
  {
    id: "ch6",
    code: "Chương 6",
    title: "Động học Vật rắn & Chuyển động Phức hợp",
    subtitle: "10 bài tập PDF chuẩn TLU/Hibbeler (6-1 \u2192 6-10) + 3 bài mở rộng Lăn không trượt, Gia tốc & Coriolis (6-11 \u2192 6-13)",
    theoryHtml: `
      <div class="lecture-section">
        <h3>1. Bức tranh tổng quan &amp; Bản chất vật lý</h3>
        <p>Vật rắn không chỉ là một điểm — nó có thể <strong>vừa tịnh tiến vừa xoay</strong>. Chương 6 nâng cấp từ &ldquo;1 điểm&rdquo; lên &ldquo;cả cơ cấu thanh, bánh răng, bánh xe&rdquo; bằng 3 tầng tư duy rõ ràng: (1) <strong>Quay quanh trục cố định</strong> (đĩa, bánh răng); (2) <strong>Chuyển động song phẳng</strong> (thanh nối, bánh xe lăn không trượt — có thể giải bằng véctơ tương đối hoặc tìm nhanh Tâm vận tốc tức thời IC); (3) <strong>Chuyển động phức hợp</strong> (con trượt chạy dọc thanh đang quay &rarr; sinh thêm <em>gia tốc Coriolis</em>).</p>
        <div class="lecture-callout">
          <strong>Bản chất của gia tốc Coriolis:</strong> Nếu bạn đi bộ thẳng từ tâm ra mép một bàn xoay đang quay, bàn xoay không chỉ kéo bạn đi ngang — mỗi bước xa tâm hơn, vòng tròn dưới chân bạn chạy nhanh hơn nên chân bạn bị giật lệch sang một bên. Cú &ldquo;giật lệch&rdquo; đó chính là <strong>gia tốc Coriolis <span class="math">a<sub>C</sub> = 2&omega;v<sub>r</sub></span></strong>!
        </div>
      </div>

      <div class="lecture-section">
        <h3>2. Giải mã Thông số, Ký hiệu &amp; Quy ước dấu</h3>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Ký hiệu</th><th>Tên gọi</th><th>Đơn vị (SI / US)</th><th>Ý nghĩa &amp; Quy ước dấu</th></tr></thead>
            <tbody>
              <tr><td><strong>&omega;, rpm</strong></td><td>Vận tốc góc</td><td>rad/s</td><td>1 rpm = 2&pi;/60 rad/s; quay CCW là +<span class="vec">k</span>, CW là &minus;<span class="vec">k</span></td></tr>
              <tr><td><strong>&alpha;</strong></td><td>Gia tốc góc</td><td>rad/s<sup>2</sup></td><td>&alpha; = d&omega;/dt; cùng chiều &omega; &rArr; quay nhanh dần</td></tr>
              <tr><td><strong><span class="vec">r</span><sub>B/A</sub></strong></td><td>Véctơ vị trí tương đối</td><td>m / ft, in</td><td>Mũi tên hướng <em>từ A đến B</em> (<span class="vec">r</span><sub>B</sub> &minus; <span class="vec">r</span><sub>A</sub>)</td></tr>
              <tr><td><strong>IC (Tâm I)</strong></td><td>Tâm vận tốc tức thời</td><td>Điểm hình học</td><td>Điểm có v<sub>I</sub> = 0; chú ý gia tốc a<sub>I</sub> thường <strong>khác 0</strong>!</td></tr>
              <tr><td><strong>v<sub>a</sub>, v<sub>e</sub>, v<sub>r</sub></strong></td><td>Vận tốc tuyệt đối / theo / tương đối</td><td>m/s / ft/s</td><td>v<sub>a</sub> = v<sub>e</sub> + v<sub>r</sub>; v<sub>e</sub> là vận tốc điểm trùng khớp gắn trên thanh quay</td></tr>
              <tr><td><strong>a<sub>C</sub></strong></td><td>Gia tốc Coriolis</td><td>m/s<sup>2</sup> / ft/s<sup>2</sup></td><td>a<sub>C</sub> = 2&omega;v<sub>r</sub>; chiều = xoay v<sub>r</sub> một góc 90&deg; theo chiều quay &omega;</td></tr>
              <tr><td><strong>e<sub>r</sub>, e<sub>&theta;</sub></strong></td><td>Hệ trục cực gắn thanh</td><td>Véctơ đơn vị</td><td>+e<sub>r</sub> dọc thanh ra xa O; +e<sub>&theta;</sub> vuông góc theo chiều CCW</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="lecture-section">
        <h3>3. Giảng giải 3 Tầng Công thức &amp; Ví dụ nhanh</h3>
        <ul>
          <li><strong>Tầng 1 — Quay cố định &amp; Ăn khớp:</strong> Mọi điểm ở bán kính <span class="math">r</span> có <span class="math">v<sub>P</sub> = &omega;r</span>, <span class="math">a<sub>t</sub> = &alpha;r</span>, <span class="math">a<sub>n</sub> = &omega;<sup>2</sup>r</span>. Hai bánh răng ăn khớp ngoài có cùng tốc độ dài tại điểm tiếp xúc (<span class="math">&omega;<sub>A</sub>r<sub>A</sub> = &omega;<sub>B</sub>r<sub>B</sub></span>) và quay <em>ngược chiều nhau</em>; hai vành gắn đồng trục có cùng <span class="math">&omega;</span> và <em>cùng chiều</em>.</li>
          <li><strong>Tầng 2 — Chuyển động song phẳng bằng Tâm vận tốc tức thời IC (cách giải chính của lớp):</strong> Với bài tìm vận tốc thanh nối, con trượt (<em>6-4 &rarr; 6-8, 6-10</em>), ta dùng <strong>Quy trình 3 bước Tâm IC</strong> thay vì tích có hướng <span class="vec">i</span>, <span class="vec">j</span>, <span class="vec">k</span>:
            <ol>
              <li><em>Bước A:</em> Tính vận tốc điểm khớp nối B quay quanh chốt cố định A: <span class="math">v<sub>B</sub> = &omega;<sub>AB</sub>&middot;r<sub>B/A</sub></span>, hướng vuông góc thanh AB.</li>
              <li><em>Bước B:</em> Từ B kẻ đường <span class="math">&perp; <span class="vec">v</span><sub>B</sub></span> (thường trùng ngay thanh AB!), từ C kẻ đường <span class="math">&perp; <span class="vec">v</span><sub>C</sub></span> &rarr; giao điểm là <strong>Tâm IC</strong>. Tìm 3 góc trong tam giác <strong>IC&ndash;B&ndash;C</strong> rồi áp dụng <strong>định lý hàm số sin</strong> (hoặc tam giác vuông cân) để tính <span class="math">r<sub>B/IC</sub></span>, <span class="math">r<sub>C/IC</sub></span>.</li>
              <li><em>Bước C:</em> Suy ra ngay <span class="math">&omega;<sub>BC</sub> = v<sub>B</sub> / r<sub>B/IC</sub></span> và <span class="math">v<sub>C</sub> = &omega;<sub>BC</sub>&middot;r<sub>C/IC</sub></span> (nhìn chiều mũi tên để kết luận CW/CCW).</li>
            </ol>
            <em>Lưu ý:</em> Dạng véctơ đầy đủ <span class="math"><span class="vec">v</span><sub>B</sub> = <span class="vec">v</span><sub>A</sub> + <span class="vec">&omega;</span>&times;<span class="vec">r</span><sub>B/A</sub></span> và <span class="math"><span class="vec">a</span><sub>B</sub> = <span class="vec">a</span><sub>A</sub> + <span class="vec">&alpha;</span>&times;<span class="vec">r</span><sub>B/A</sub> &minus; &omega;<sup>2</sup><span class="vec">r</span><sub>B/A</sub></span> chủ yếu dùng cho bài toán <strong>gia tốc</strong> (<em>6-11, 6-12</em>) vì Tâm IC <em>không</em> dùng để tính gia tốc.</li>
          <li><strong>Tầng 3 — Chuyển động phức hợp (Coriolis):</strong> <span class="math"><span class="vec">a</span><sub>a</sub> = <span class="vec">a</span><sub>e</sub><sup>n</sup> + <span class="vec">a</span><sub>e</sub><sup>t</sup> + <span class="vec">a</span><sub>r</sub> + <span class="vec">a</span><sub>C</sub></span>. Quy tắc 2 giây xác định chiều <span class="vec">a</span><sub>C</sub>: <em>đặt bút theo mũi tên <span class="vec">v</span><sub>r</sub>, xoay 90&deg; theo đúng chiều mũi tên của <span class="vec">&omega;</span></em>.</li>
        </ul>
        <div class="lecture-example">
          <strong>Ví dụ nhanh (Coriolis &amp; bánh xe):</strong> Thanh OA quay CCW với <span class="math">&omega; = 4 rad/s</span>, con trượt chạy ra xa O (<span class="math">+e<sub>r</sub></span>) với <span class="math">v<sub>r</sub> = 1,5 m/s</span>. Xoay <span class="math">+e<sub>r</sub></span> góc <span class="math">90&deg;</span> theo CCW được <span class="math">+e<sub>&theta;</sub></span> &rArr; <span class="math">a<sub>C</sub> = 2(4)(1,5) = 12,0 m/s<sup>2</sup></span> hướng theo <span class="math">+e<sub>&theta;</sub></span> (xem <em>Bài 6-13</em>). Với bánh xe lăn không trượt, điểm tiếp đất C có <span class="math">v<sub>C</sub> = 0</span> nhưng <span class="math">a<sub>C</sub> = &omega;<sup>2</sup>R = 30,0 m/s<sup>2</sup></span> hướng thẳng lên (<em>Bài 6-11</em>).
        </div>
      </div>

      <div class="lecture-section">
        <h3>4. Quy trình nhận dạng &amp; Bẫy mất điểm Chương 6</h3>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Cơ cấu đề bài</th><th>Phương pháp nhanh nhất</th><th>Luyện ngay</th></tr></thead>
            <tbody>
              <tr><td>Đĩa quay, puli nâng vật, bánh răng</td><td>Quay cố định + v<sub>P</sub> chung điểm tiếp xúc</td><td>6-1 &rarr; 6-3, 6-9</td></tr>
              <tr><td>Cơ cấu 2 thanh + con trượt, hỏi &omega;, v</td><td>Tâm vận tốc tức thời IC hoặc <span class="vec">v</span><sub>B</sub> = <span class="vec">v</span><sub>A</sub> + <span class="vec">&omega;</span>&times;<span class="vec">r</span><sub>B/A</sub></td><td>6-4, 6-5, 6-7, 6-8, 6-10</td></tr>
              <tr><td>Đĩa kẹp 2 tấm phẳng / bánh xe lăn</td><td>Tỷ lệ tam giác vận tốc tìm IC; cộng gia tốc theo tâm O</td><td>6-6, 6-11</td></tr>
              <tr><td>Thanh tựa tường / hỏi gia tốc thanh</td><td>Đạo hàm/chiếu 2 phương <span class="vec">a</span><sub>B</sub> = <span class="vec">a</span><sub>A</sub> + ...</td><td>6-12</td></tr>
              <tr><td>Con trượt chạy trên thanh đang quay</td><td>Hệ trục cực (e<sub>r</sub>, e<sub>&theta;</sub>) + gia tốc Coriolis 2&omega;v<sub>r</sub></td><td>6-13</td></tr>
            </tbody>
          </table>
        </div>
        <p><strong>Bẫy hay gặp:</strong> (1) Với khối B treo bằng dây quấn puli (<em>Bài 6-2</em>), B đi <em>thẳng đứng</em> nên <span class="math">a<sub>B</sub> = a<sub>t</sub> = &alpha;r</span> (KHÔNG cộng <span class="math">a<sub>n</sub></span>!); (2) Nhầm dùng Tâm IC để tính <em>gia tốc</em>; (3) Quên số <strong>2</strong> trong công thức <span class="math">a<sub>C</sub> = 2&omega;v<sub>r</sub></span> hoặc xoay sai chiều <span class="math">&omega;</span>.</p>
      </div>
    `,
    problems: [
      {
        id: "6-1",
        title: "Đĩa quay có vận tốc góc biến thiên theo thời gian",
        topic: "Quay cố định",
        unitSystem: "SI",
        statement: "Vận tốc góc của một đĩa xác định bởi <span class=\"math\">&omega; = (5t<sup>2</sup> + 2) rad/s</span>, <span class=\"math\">t</span> tính bằng giây. Xác định độ lớn vận tốc và gia tốc của điểm A trên vành đĩa khi <span class=\"math\">t = 0,5 s</span>. <em>(Ghi chú: file PDF thiếu hình, lấy bán kính <span class=\"math\">r = 0,8 m</span> theo bài gốc giáo trình Hibbeler 16-1; kèm biểu thức tổng quát theo <span class=\"math\">r</span>.)</em>",
        steps: [
          {
            title: "Bước 1 — Đọc đề, chốt hệ đơn vị &amp; bán kính điểm A",
            html: `<div class="math-lines">
  <div class="math-line">Hệ đơn vị: SI (m, rad, s) &nbsp;|&nbsp; &omega;(t) = 5t<sup>2</sup> + 2 (rad/s); &nbsp; thời điểm xét: t = 0,5 s</div>
  <div class="math-line">Bán kính điểm A trên vành (Hibbeler 16-1): &nbsp; r = 0,8 m</div>
  <div class="math-line">Yêu cầu: &nbsp; độ lớn vận tốc v<sub>A</sub> và độ lớn gia tốc a<sub>A</sub> tại t = 0,5 s</div>
</div>`,
            explainHtml: `<p>Vì <span class="math">&omega;(t)</span> chứa <span class="math">t<sup>2</sup></span> nên đây là chuyển động quay <strong>không đều</strong> (<span class="math">&alpha;</span> thay đổi theo thời gian). Tuyệt đối không dùng công thức gia tốc góc hằng <span class="math">&omega; = &omega;<sub>0</sub> + &alpha;t</span> mà phải lấy đạo hàm <span class="math">&alpha; = d&omega;/dt</span>.</p>`
          },
          {
            title: "Bước 2 — Đạo hàm tìm quy luật gia tốc góc &amp; phân tích thành phần gia tốc",
            html: `<p>Tại điểm A chuyển động tròn bán kính <span class="math">r</span> quanh tâm O cố định, véctơ vận tốc luôn tiếp tuyến quỹ đạo (<span class="math">v<sub>A</sub> = &omega;r</span>). Véctơ gia tốc tách thành 2 thành phần vuông góc nhau theo hệ trục tự nhiên <span class="math">(t, n)</span>: gia tốc tiếp tuyến <span class="math">a<sub>t</sub> = &alpha;r</span> (đổi độ lớn vận tốc) và gia tốc pháp tuyến <span class="math">a<sub>n</sub> = &omega;<sup>2</sup>r</span> (luôn hướng vào tâm O).</p>
<div class="math-lines">
  <div class="math-line">&alpha;(t) = <span class="frac"><span class="num">d&omega;</span><span class="den">dt</span></span> = <span class="frac"><span class="num">d</span><span class="den">dt</span></span>(5t<sup>2</sup> + 2) = 10t (rad/s<sup>2</sup>)</div>
</div>`,
            explainHtml: `<p>Do <span class="math">a<sub>t</sub> &perp; a<sub>n</sub></span> nên độ lớn gia tốc toàn phần luôn tính bằng định lý Pytago: <code>a<sub>A</sub> = &radic;(a<sub>t</sub><sup>2</sup> + a<sub>n</sub><sup>2</sup>)</code>.</p>`
          },
          {
            title: "Bước 3 — Bảng kê đại lượng góc &amp; đại lượng dài tại t = 0,5 s",
            html: `<div class="force-table-wrap">
  <table class="force-table">
    <thead>
      <tr>
        <th>Đại lượng</th>
        <th>Công thức tổng quát</th>
        <th>Theo bán kính r</th>
        <th>Với r = 0,8 m</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>&omega;(0,5)</strong></td>
        <td>5t<sup>2</sup> + 2</td>
        <td class="num-col">3,25 rad/s</td>
        <td class="num-col">3,25 rad/s</td>
      </tr>
      <tr>
        <td><strong>&alpha;(0,5)</strong></td>
        <td>10t</td>
        <td class="num-col">5,00 rad/s<sup>2</sup></td>
        <td class="num-col">5,00 rad/s<sup>2</sup></td>
      </tr>
      <tr>
        <td><strong>v<sub>A</sub></strong></td>
        <td>&omega;&middot;r</td>
        <td class="num-col">3,25&middot;r</td>
        <td class="num-col">2,60 m/s</td>
      </tr>
      <tr>
        <td><strong>a<sub>t</sub></strong></td>
        <td>&alpha;&middot;r</td>
        <td class="num-col">5,00&middot;r</td>
        <td class="num-col">4,00 m/s<sup>2</sup></td>
      </tr>
      <tr>
        <td><strong>a<sub>n</sub></strong></td>
        <td>&omega;<sup>2</sup>&middot;r</td>
        <td class="num-col">10,5625&middot;r</td>
        <td class="num-col">8,45 m/s<sup>2</sup></td>
      </tr>
    </tbody>
  </table>
</div>`,
            explainHtml: `<p>Cột <strong>"Theo bán kính r"</strong> giúp bạn đổi ngay đáp số nếu trên lớp thầy/cô cho giá trị <span class="math">r</span> khác 0,8 m: chỉ cần nhân <span class="math">r</span> với <code>3,25</code> (ra <code>v<sub>A</sub></code>) và <code>11,69</code> (ra <code>a<sub>A</sub></code>).</p>`
          },
          {
            title: "Bước 4 — Thế số &amp; biến đổi từng dòng",
            html: `<div class="math-lines">
  <div class="math-line">Tại t = 0,5 s: &nbsp; &omega; = 5(0,5)<sup>2</sup> + 2 = 1,25 + 2 = 3,25 rad/s; &nbsp;&nbsp; &alpha; = 10(0,5) = 5,00 rad/s<sup>2</sup></div>
  <div class="math-line">Vận tốc điểm A: &nbsp; v<sub>A</sub> = &omega;&middot;r = 3,25 &times; 0,8 = 2,60 m/s</div>
  <div class="math-line">Gia tốc tiếp tuyến: &nbsp; a<sub>t</sub> = &alpha;&middot;r = 5,00 &times; 0,8 = 4,00 m/s<sup>2</sup></div>
  <div class="math-line">Gia tốc pháp tuyến: &nbsp; a<sub>n</sub> = &omega;<sup>2</sup>&middot;r = (3,25)<sup>2</sup> &times; 0,8 = 10,5625 &times; 0,8 = 8,45 m/s<sup>2</sup></div>
  <div class="math-line">Gia tốc toàn phần: &nbsp; a<sub>A</sub> = <span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">4,00<sup>2</sup> + 8,45<sup>2</sup></span></span> = <span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">16,00 + 71,4025</span></span> = <span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">87,4025</span></span> = 9,3489 &approx; 9,35 m/s<sup>2</sup></div>
</div>`,
            explainHtml: `<p>Giữ đủ 4 chữ số thập phân (<code>10,5625</code> và <code>71,4025</code>) ở bước trung gian rồi mới làm tròn <strong>3 chữ số có nghĩa</strong> ở đáp số cuối <code>9,35 m/s<sup>2</sup></code>.</p>`
          },
          {
            title: "Bước 5 — Kết luận &amp; kiểm chứng chéo",
            html: `<div class="math-lines">
  <div class="math-line"><strong>Đáp số (r = 0,8 m):</strong> &nbsp; v<sub>A</sub> = 2,60 m/s; &nbsp;&nbsp; a<sub>A</sub> = 9,35 m/s<sup>2</sup> &nbsp; (tổng quát: v<sub>A</sub> = 3,25r; &nbsp; a<sub>A</sub> = 11,69r)</div>
  <div class="math-line"><strong>Kiểm chứng a<sub>n</sub>:</strong> &nbsp; a<sub>n</sub> = <span class="frac"><span class="num">v<sub>A</sub><sup>2</sup></span><span class="den">r</span></span> = <span class="frac"><span class="num">2,60<sup>2</sup></span><span class="den">0,8</span></span> = <span class="frac"><span class="num">6,76</span><span class="den">0,8</span></span> = 8,45 m/s<sup>2</sup> (khớp tuyệt đối!)</div>
  <div class="math-line"><strong>Kiểm chứng tỷ lệ r:</strong> &nbsp; <span class="frac"><span class="num">a<sub>A</sub></span><span class="den">r</span></span> = <span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">5<sup>2</sup> + 3,25<sup>4</sup></span></span> = 11,686 &approx; 9,3489 / 0,8 (khớp!)</div>
</div>`,
            explainHtml: `<p>Kiểm tra chéo <code>v<sub>A</sub><sup>2</sup>/r = 8,45</code> xác nhận đồng thời cả <code>&omega;</code>, <code>v<sub>A</sub></code> và <code>a<sub>n</sub></code> đều không sai.</p>`
          }
        ],
        answer: "<span class=\"math\">v<sub>A</sub> = 2,60 m/s; &nbsp; a<sub>A</sub> = 9,35 m/s<sup>2</sup> &nbsp; (với r = 0,8 m; tổng quát: 3,25r và 11,69r)</span>",
        trap: "Dùng nhầm công thức gia tốc hằng &omega; = &omega;<sub>0</sub> + &alpha;t thay vì đạo hàm, hoặc quên cộng Pytago giữa a<sub>t</sub> và a<sub>n</sub>."
      },
      {
        id: "6-2",
        title: "Đĩa A truyền động thả dây kéo khối B",
        topic: "Quay cố định &amp; Dây",
        unitSystem: "SI",
        statement: "Một môtơ truyền cho đĩa A (<span class=\"math\">r = 0,15 m</span>) gia tốc góc <span class=\"math\">&alpha;<sub>A</sub> = (0,6t<sup>2</sup> + 0,75) rad/s<sup>2</sup></span> (chiều CW), <span class=\"math\">t</span> tính bằng giây. Nếu vận tốc góc ban đầu là <span class=\"math\">&omega;<sub>0</sub> = 6 rad/s</span> (CW), xác định độ lớn vận tốc và gia tốc của khối B khi <span class=\"math\">t = 2 s</span>.",
        steps: [
          {
            title: "Bước 1 — Đọc đề, chốt hệ đơn vị &amp; chiều quay dương",
            html: `<div class="math-lines">
  <div class="math-line">Hệ đơn vị: SI (m, rad, s) &nbsp;|&nbsp; Bán kính đĩa A: r = 0,15 m; &nbsp; thời điểm xét: t = 2,00 s</div>
  <div class="math-line">Chọn chiều CW (theo chiều &omega;<sub>0</sub> và &alpha;<sub>A</sub>) là dương &rArr; khối B đi thẳng xuống (+y hướng xuống)</div>
  <div class="math-line">Điều kiện đầu tại t = 0: &nbsp; &omega;<sub>0</sub> = 6,00 rad/s; &nbsp;&nbsp; &alpha;<sub>A</sub>(t) = 0,6t<sup>2</sup> + 0,75 (rad/s<sup>2</sup>)</div>
</div>`,
            explainHtml: `<p>Sợi dây thả ra từ phía bên phải đĩa A nên khi đĩa quay <strong>cùng chiều kim đồng hồ (CW)</strong>, đoạn dây thẳng đứng sẽ tụt xuống và kéo khối B đi xuống.</p>`
          },
          {
            title: "Bước 2 — Thiết lập quan hệ tích phân &amp; ràng buộc dây không giãn",
            html: `<p>Vì <span class="math">&alpha;<sub>A</sub></span> phụ thuộc thời gian <span class="math">t</span> nên ta phải <strong>tích phân</strong> để tìm <span class="math">&omega;<sub>A</sub>(t)</span>. Khối B chuyển động tịnh tiến thẳng đứng gắn với dây không trượt trên vành đĩa A nên:</p>
<div class="math-lines">
  <div class="math-line">&omega;<sub>A</sub>(t) = &omega;<sub>0</sub> + &int;<sub>0</sub><sup>t</sup> (0,6&tau;<sup>2</sup> + 0,75)&thinsp;d&tau; = 6 + 0,2t<sup>3</sup> + 0,75t</div>
  <div class="math-line">v<sub>B</sub> = &omega;<sub>A</sub>&middot;r; &nbsp;&nbsp;&nbsp; a<sub>B</sub> = a<sub>t</sub> = &alpha;<sub>A</sub>&middot;r &nbsp; (KHÔNG cộng a<sub>n</sub> vì B đi thẳng!)</div>
</div>`,
            explainHtml: `<p>Đây là lỗi kinh điển nhất ở dạng trống tời: điểm trên vành đĩa có gia tốc pháp tuyến <code>a<sub>n</sub> = &omega;<sup>2</sup>r</code> hướng vào tâm đĩa, nhưng <strong>sợi dây đi thẳng xuống</strong> chỉ chịu sự thay đổi độ dài do thành phần <strong>tiếp tuyến <code>a<sub>t</sub> = &alpha;r</code></strong>.</p>`
          },
          {
            title: "Bước 3 — Bảng kê đại lượng đĩa A &amp; khối B tại t = 2 s",
            html: `<div class="force-table-wrap">
  <table class="force-table">
    <thead>
      <tr>
        <th>Khâu</th>
        <th>Đại lượng</th>
        <th>Biểu thức tại t = 2 s</th>
        <th>Kết quả</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Đĩa A</strong></td>
        <td>&alpha;<sub>A</sub>(2)</td>
        <td>0,6(2<sup>2</sup>) + 0,75</td>
        <td class="num-col">3,15 rad/s<sup>2</sup></td>
      </tr>
      <tr>
        <td><strong>Đĩa A</strong></td>
        <td>&omega;<sub>A</sub>(2)</td>
        <td>6 + 0,2(2<sup>3</sup>) + 0,75(2)</td>
        <td class="num-col">9,10 rad/s</td>
      </tr>
      <tr>
        <td><strong>Khối B</strong></td>
        <td>v<sub>B</sub></td>
        <td>&omega;<sub>A</sub>&middot;r = 9,10 &times; 0,15</td>
        <td class="num-col">1,365 m/s</td>
      </tr>
      <tr>
        <td><strong>Khối B</strong></td>
        <td>a<sub>B</sub> (= a<sub>t</sub>)</td>
        <td>&alpha;<sub>A</sub>&middot;r = 3,15 &times; 0,15</td>
        <td class="num-col">0,4725 m/s<sup>2</sup></td>
      </tr>
    </tbody>
  </table>
</div>`,
            explainHtml: `<p>Nhớ cộng đúng điều kiện ban đầu <code>&omega;<sub>0</sub> = 6 rad/s</code> vào tích phân; nếu quên <code>6</code> sẽ hụt ngay <code>6 &times; 0,15 = 0,90 m/s</code> ở vận tốc khối B.</p>`
          },
          {
            title: "Bước 4 — Thế số &amp; biến đổi từng dòng",
            html: `<div class="math-lines">
  <div class="math-line">&omega;<sub>A</sub>(2) = 6 + 0,2(8) + 0,75(2) = 6 + 1,6 + 1,5 = 9,10 rad/s (CW)</div>
  <div class="math-line">&alpha;<sub>A</sub>(2) = 0,6(4) + 0,75 = 2,4 + 0,75 = 3,15 rad/s<sup>2</sup> (CW)</div>
  <div class="math-line">v<sub>B</sub> = &omega;<sub>A</sub>&middot;r = 9,10 &times; 0,15 = 1,365 &approx; 1,37 m/s (hướng xuống)</div>
  <div class="math-line">a<sub>B</sub> = &alpha;<sub>A</sub>&middot;r = 3,15 &times; 0,15 = 0,4725 &approx; 0,473 m/s<sup>2</sup> (hướng xuống)</div>
</div>`,
            explainHtml: `<p>Lưu ý cách làm tròn số có nghĩa theo chuẩn Hibbeler: <code>1,365 &rarr; 1,37</code> và <code>0,4725 &rarr; 0,473</code> (làm tròn lên khi chữ số thứ 4 là <code>5</code>).</p>`
          },
          {
            title: "Bước 5 — Kết luận &amp; kiểm chứng chéo bằng đạo hàm v<sub>B</sub>(t)",
            html: `<div class="math-lines">
  <div class="math-line"><strong>Đáp số:</strong> &nbsp; v<sub>B</sub> = 1,37 m/s; &nbsp;&nbsp; a<sub>B</sub> = 0,473 m/s<sup>2</sup> (đều hướng thẳng xuống)</div>
  <div class="math-line"><strong>Kiểm chứng:</strong> &nbsp; v<sub>B</sub>(t) = 0,15(6 + 0,2t<sup>3</sup> + 0,75t) = 0,9 + 0,03t<sup>3</sup> + 0,1125t</div>
  <div class="math-line">a<sub>B</sub>(t) = dv<sub>B</sub>/dt = 0,09t<sup>2</sup> + 0,1125 &rArr; a<sub>B</sub>(2) = 0,09(4) + 0,1125 = 0,4725 m/s<sup>2</sup> (khớp!)</div>
</div>`,
            explainHtml: `<p>Kiểm chứng bằng đạo hàm trực tiếp biểu thức <code>v<sub>B</sub>(t)</code> cũng xác nhận 100% không tồn tại thành phần <code>a<sub>n</sub></code> trong gia tốc khối B.</p>`
          }
        ],
        answer: "<span class=\"math\">v<sub>B</sub> = 1,37 m/s; &nbsp; a<sub>B</sub> = 0,473 m/s<sup>2</sup> (hướng xuống)</span>",
        trap: "Cộng nhầm thành phần hướng tâm a<sub>n</sub> = &omega;<sup>2</sup>r vào gia tốc khối B đi thẳng đứng, hoặc quên cộng &omega;<sub>0</sub> = 6 rad/s."
      },
      {
        id: "6-3",
        title: "Hai bánh răng ăn khớp ngoài (gia tốc góc biến thiên)",
        topic: "Truyền động bánh răng",
        unitSystem: "SI",
        statement: "Một môtơ tạo cho bánh răng A (<span class=\"math\">r<sub>A</sub> = 0,05 m</span>) gia tốc góc <span class=\"math\">&alpha;<sub>A</sub> = 4t<sup>3</sup> rad/s<sup>2</sup></span> (chiều CW), <span class=\"math\">t</span> tính bằng giây. Nếu ban đầu <span class=\"math\">(&omega;<sub>A</sub>)<sub>0</sub> = 20 rad/s</span> (CW), xác định vận tốc góc của bánh răng B (<span class=\"math\">r<sub>B</sub> = 0,15 m</span>) tại <span class=\"math\">t = 2 s</span>.",
        steps: [
          {
            title: "Bước 1 — Đọc đề, chốt hệ đơn vị &amp; thông số 2 bánh răng",
            html: `<div class="math-lines">
  <div class="math-line">Hệ đơn vị: SI (m, rad, s) &nbsp;|&nbsp; r<sub>A</sub> = 0,05 m; &nbsp;&nbsp; r<sub>B</sub> = 0,15 m; &nbsp;&nbsp; t = 2,00 s</div>
  <div class="math-line">Bánh chủ động A: &nbsp; (&omega;<sub>A</sub>)<sub>0</sub> = 20,0 rad/s (CW); &nbsp;&nbsp; &alpha;<sub>A</sub>(t) = 4t<sup>3</sup> rad/s<sup>2</sup> (CW)</div>
  <div class="math-line">Yêu cầu: &nbsp; &omega;<sub>B</sub> (độ lớn và chiều quay) tại t = 2,00 s</div>
</div>`,
            explainHtml: `<p>Cả <span class="math">(&omega;<sub>A</sub>)<sub>0</sub></span> và <span class="math">&alpha;<sub>A</sub></span> đều theo chiều kim đồng hồ (CW) trên hình nên bánh răng A đang <strong>quay nhanh dần</strong> theo chiều CW.</p>`
          },
          {
            title: "Bước 2 — Tích phân tìm &omega;<sub>A</sub>(t) &amp; điều kiện ăn khớp ngoài",
            html: `<p>Tại điểm tiếp xúc P của hai bánh răng <strong>ăn khớp ngoài</strong>, vận tốc dài tiếp tuyến của hai vành răng bằng nhau và <strong>hai bánh quay ngược chiều nhau</strong> (A quay CW &rArr; B quay CCW):</p>
<div class="math-lines">
  <div class="math-line">&omega;<sub>A</sub>(t) = (&omega;<sub>A</sub>)<sub>0</sub> + &int;<sub>0</sub><sup>t</sup> 4&tau;<sup>3</sup>&thinsp;d&tau; = 20 + t<sup>4</sup> (rad/s)</div>
  <div class="math-line">v<sub>P</sub> = &omega;<sub>A</sub>&middot;r<sub>A</sub> = &omega;<sub>B</sub>&middot;r<sub>B</sub> &rArr; &omega;<sub>B</sub> = &omega;<sub>A</sub>&middot;<span class="frac"><span class="num">r<sub>A</sub></span><span class="den">r<sub>B</sub></span></span></div>
</div>`,
            explainHtml: `<p>Vì bán kính bánh B lớn gấp <strong>3 lần</strong> bán kính bánh A (<code>0,15 / 0,05 = 3</code>), nên tốc độ góc bánh B luôn <strong>bằng 1/3</strong> tốc độ góc bánh A.</p>`
          },
          {
            title: "Bước 3 — Bảng kê truyền động tại t = 2 s",
            html: `<div class="force-table-wrap">
  <table class="force-table">
    <thead>
      <tr>
        <th>Bánh răng</th>
        <th>Bán kính r</th>
        <th>Chiều quay</th>
        <th>&omega; tại t = 2 s</th>
        <th>v<sub>P</sub> tại điểm khớp</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Bánh A (chủ động)</strong></td>
        <td class="num-col">0,05 m</td>
        <td>CW</td>
        <td class="num-col">36,0 rad/s</td>
        <td class="num-col">1,80 m/s (lên)</td>
      </tr>
      <tr>
        <td><strong>Bánh B (bị động)</strong></td>
        <td class="num-col">0,15 m</td>
        <td>CCW</td>
        <td class="num-col">12,0 rad/s</td>
        <td class="num-col">1,80 m/s (lên)</td>
      </tr>
    </tbody>
  </table>
</div>`,
            explainHtml: `<p>Tại điểm P bên phải bánh A, khi A quay CW thì răng của A đi <strong>lên</strong> (hay <em>kiểm tra hình:</em> A quay CW nên cạnh phải đi xuống!). Dù bạn lấy chiều đi của điểm khớp, bánh B bên phải luôn bị kéo quay <strong>CCW</strong> (ngược chiều A).</p>`
          },
          {
            title: "Bước 4 — Thế số &amp; biến đổi từng dòng",
            html: `<div class="math-lines">
  <div class="math-line">Tại t = 2 s: &nbsp; &omega;<sub>A</sub>(2) = 20 + 2<sup>4</sup> = 20 + 16 = 36,0 rad/s (CW)</div>
  <div class="math-line">Truyền động ăn khớp ngoài A &rarr; B:</div>
  <div class="math-line">&omega;<sub>B</sub> = &omega;<sub>A</sub>&middot;<span class="frac"><span class="num">r<sub>A</sub></span><span class="den">r<sub>B</sub></span></span> = 36,0 &times; <span class="frac"><span class="num">0,05</span><span class="den">0,15</span></span> = <span class="frac"><span class="num">36,0</span><span class="den">3</span></span> = 12,0 rad/s (CCW)</div>
</div>`,
            explainHtml: `<p>Phân số <code>0,05 / 0,15 = 1/3</code> rất đẹp, ra số nguyên chính xác <code>12,0 rad/s</code>.</p>`
          },
          {
            title: "Bước 5 — Kết luận &amp; kiểm chứng chéo",
            html: `<div class="math-lines">
  <div class="math-line"><strong>Đáp số:</strong> &nbsp; &omega;<sub>B</sub> = 12,0 rad/s (ngược chiều kim đồng hồ, CCW)</div>
  <div class="math-line"><strong>Kiểm chứng vận tốc dài tại P:</strong> &nbsp; &omega;<sub>A</sub>r<sub>A</sub> = 36(0,05) = 1,80 m/s = &omega;<sub>B</sub>r<sub>B</sub> = 12(0,15) (khớp!)</div>
</div>`,
            explainHtml: `<p>Tích <code>&omega;&middot;r</code> ở cả hai bánh đều bằng <code>1,80 m/s</code>, chứng minh hai răng không bị trượt lên nhau.</p>`
          }
        ],
        answer: "<span class=\"math\">&omega;<sub>B</sub> = 12,0 rad/s (CCW)</span>",
        trap: "Quên kết luận chiều quay ngược chiều (CCW) của bánh bị động, hoặc nhầm nguyên hàm của 4t<sup>3</sup> thành 12t<sup>2</sup>."
      },
      {
        id: "6-4",
        title: "Cơ cấu máy tiện (con trượt C chạy ngang)",
        topic: "Vận tốc song phẳng",
        unitSystem: "SI",
        statement: "Cơ cấu máy tiện có lưỡi tiện gắn vào con trượt C chạy ngang. Biết thanh <span class=\"math\">AB = 300 mm</span>, <span class=\"math\">BC = 125 mm</span> (nghiêng 45&deg; lên-trái từ B). Xác định vận tốc của con trượt C khi <span class=\"math\">&theta; = 60&deg;</span> nếu thanh AB quay chiều CW với <span class=\"math\">&omega;<sub>AB</sub> = 4 rad/s</span>.",
        steps: [
          {
            title: "Bước 1 — Tìm vận tốc điểm B (quay quanh bản lề A)",
            html: `<div class="math-lines">
  <div class="math-line">Đổi sang mét (SI): &nbsp; L<sub>AB</sub> = 300 mm = 0,300 m; &nbsp;&nbsp; L<sub>BC</sub> = 125 mm = 0,125 m</div>
  <div class="math-line">Thanh AB quay CW với &omega;<sub>AB</sub> = 4,00 rad/s quanh chốt cố định A:</div>
  <div class="math-line">v<sub>B</sub> = &omega;<sub>AB</sub>&middot;r<sub>B/A</sub> = 4,00 &times; 0,300 = 1,20 m/s</div>
  <div class="math-line">Phương &amp; chiều <span class="vec">v</span><sub>B</sub>: vuông góc AB, hướng xuống-phải (hợp phương ngang 30&deg;)</div>
</div>`,
            explainHtml: `<p>Vì thanh AB hợp góc <code>60&deg;</code> với phương ngang và quay <strong>CW</strong>, mũi tên <code><span class="vec">v</span><sub>B</sub></code> quay theo chiều kim đồng hồ quanh A nên chúc xuống phải góc <code>90&deg; &minus; 60&deg; = 30&deg;</code> dưới đường ngang. <em>(Lưu ý: nếu vở ghi vẽ nhầm &omega;<sub>AB</sub> quay CCW thì chỉ ngược chiều mũi tên v<sub>B</sub>, &omega;<sub>BC</sub>, v<sub>C</sub> — vị trí Tâm IC, các góc tam giác và toàn bộ độ lớn không đổi.)</em></p>`
          },
          {
            title: "Bước 2 — Dựng Tâm vận tốc tức thời IC của thanh BC",
            html: `<p>Ta kẻ 2 đường thẳng lần lượt vuông góc với 2 véctơ vận tốc <span class="math"><span class="vec">v</span><sub>B</sub></span> và <span class="math"><span class="vec">v</span><sub>C</sub></span> của hai đầu thanh BC:</p>
<div class="math-lines">
  <div class="math-line">Qua B: &nbsp; đường &perp; <span class="vec">v</span><sub>B</sub> &nbsp; <strong>chính là đường thẳng AB</strong> (nghiêng 60&deg; so với phương ngang)</div>
  <div class="math-line">Qua C: &nbsp; con trượt C đi ngang &rArr; đường &perp; <span class="vec">v</span><sub>C</sub> là <strong>đường thẳng đứng</strong> qua C</div>
  <div class="math-line">Giao điểm hai đường này là <strong>Tâm IC</strong> &rArr; tạo thành tam giác <strong>IC&ndash;B&ndash;C</strong></div>
</div>`,
            explainHtml: `<p>Bật nút <strong>Trục &amp; IC</strong> trên hình để nhìn rõ tam giác tô màu <code>IC&ndash;B&ndash;C</code>: không cần đặt hệ trục <code>i, j, k</code> hay tính tích có hướng gì cả!</p>`
          },
          {
            title: "Bước 3 — Xác định 3 góc tam giác IC–B–C &amp; dùng Định lý hàm số sin",
            html: `<div class="force-table-wrap">
  <table class="force-table">
    <thead>
      <tr>
        <th>Đỉnh</th>
        <th>Góc trong</th>
        <th>Cách suy ra từ hình vẽ</th>
        <th>Cạnh đối diện</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>IC</strong></td>
        <td class="num-col">30&deg;</td>
        <td>Giữa đường đứng &perp; v<sub>C</sub> và đường AB (90&deg; &minus; 60&deg;)</td>
        <td>BC = 0,125 m</td>
      </tr>
      <tr>
        <td><strong>C</strong></td>
        <td class="num-col">45&deg;</td>
        <td>Giữa đường đứng &perp; v<sub>C</sub> và thanh CB nghiêng 45&deg;</td>
        <td>r<sub>B/IC</sub></td>
      </tr>
      <tr>
        <td><strong>B</strong></td>
        <td class="num-col">105&deg;</td>
        <td>Tổng 3 góc tam giác: 180&deg; &minus; 30&deg; &minus; 45&deg;</td>
        <td>r<sub>C/IC</sub></td>
      </tr>
    </tbody>
  </table>
</div>
<div class="math-lines">
  <div class="math-line"><span class="frac"><span class="num">BC</span><span class="den">sin30&deg;</span></span> = <span class="frac"><span class="num">r<sub>B/IC</sub></span><span class="den">sin45&deg;</span></span> = <span class="frac"><span class="num">r<sub>C/IC</sub></span><span class="den">sin105&deg;</span></span> &nbsp; (tỷ số chung = <span class="frac"><span class="num">0,125</span><span class="den">0,5</span></span> = 0,250 m)</div>
  <div class="math-line">r<sub>B/IC</sub> = 0,250 &times; sin45&deg; = 0,17678 m; &nbsp;&nbsp; r<sub>C/IC</sub> = 0,250 &times; sin105&deg; = 0,24148 m</div>
</div>`,
            explainHtml: `<p>Kiểm tra nhanh tổng 3 góc: <code>30&deg; + 45&deg; + 105&deg; = 180&deg;</code>. Đừng nhầm <code>sin105&deg; = 0,9659</code> (góc tù vẫn lấy đúng <code>sin</code> dương).</p>`
          },
          {
            title: "Bước 4 — Tính &omega;<sub>BC</sub> và vận tốc con trượt v<sub>C</sub>",
            html: `<div class="math-lines">
  <div class="math-line">&omega;<sub>BC</sub> = <span class="frac"><span class="num">v<sub>B</sub></span><span class="den">r<sub>B/IC</sub></span></span> = <span class="frac"><span class="num">1,20</span><span class="den">0,17678</span></span> = 6,7882 &approx; 6,79 rad/s (CW)</div>
  <div class="math-line">v<sub>C</sub> = &omega;<sub>BC</sub>&middot;r<sub>C/IC</sub> = 6,7882 &times; 0,24148 = 1,6392 &approx; 1,64 m/s (sang phải)</div>
</div>`,
            explainHtml: `<p><strong>Cách đọc chiều quay tại IC:</strong> B nằm phía trên-phải của IC mà mũi tên <code><span class="vec">v</span><sub>B</sub></code> đi xuống-phải &rArr; cả thanh BC đang xoay <strong>CW quanh IC</strong>. Kéo theo điểm C (nằm thẳng phía trên IC) chắc chắn phải chuyển động <strong>sang phải</strong>.</p>`
          },
          {
            title: "Bước 5 — Kết luận &amp; kiểm chứng hình chiếu dọc thanh BC",
            html: `<div class="math-lines">
  <div class="math-line"><strong>Đáp số:</strong> &nbsp; v<sub>C</sub> = 1,64 m/s (hướng ngang sang phải); &nbsp;&nbsp; &omega;<sub>BC</sub> = 6,79 rad/s (CW)</div>
  <div class="math-line"><strong>Kiểm chứng dọc thanh BC:</strong> &nbsp; v<sub>B</sub>&middot;cos15&deg; = 1,20 &times; 0,9659 = 1,159 m/s; &nbsp;&nbsp; v<sub>C</sub>&middot;cos45&deg; = 1,6392 &times; 0,7071 = 1,159 m/s (khớp!)</div>
</div>`,
            explainHtml: `<p>Hình chiếu của <code>v<sub>B</sub></code> (góc <code>15&deg;</code> so với phương BC) và <code>v<sub>C</sub></code> (góc <code>45&deg;</code> so với phương BC) dọc theo thanh BC đều bằng đúng <strong>1,159 m/s</strong>, xác nhận thanh không co giãn.</p>`
          }
        ],
        answer: "<span class=\"math\">v<sub>C</sub> = 1,64 m/s (sang phải); &nbsp; &omega;<sub>BC</sub> = 6,79 rad/s (CW)</span>",
        trap: "Nhầm góc tại IC là 60&deg; (góc hợp bởi đường đứng và đường AB nghiêng 60&deg; là 90&deg; &minus; 60&deg; = 30&deg;) hoặc quên đổi mm sang m."
      },
      {
        id: "6-5",
        title: "Cơ cấu con trượt trên rãnh nghiêng 45° (Hibbeler 16-56)",
        topic: "Vận tốc song phẳng",
        unitSystem: "US",
        statement: "Con trượt C chuyển động lên phía trên rãnh nghiêng 45&deg; với vận tốc <span class=\"math\">v<sub>C</sub> = 4 ft/s</span>. Biết <span class=\"math\">AB = 1 ft</span> (thẳng đứng) và <span class=\"math\">BC = 1 ft</span> (nằm ngang). Xác định vận tốc góc của thanh AB, thanh BC và vận tốc điểm B tại vị trí hình 16-56.",
        steps: [
          {
            title: "Bước 1 — Đọc đề &amp; xác định phương v<sub>B</sub>, v<sub>C</sub>",
            html: `<div class="math-lines">
  <div class="math-line">Hệ đơn vị: US (ft, s) &nbsp;|&nbsp; L<sub>AB</sub> = 1,00 ft (thẳng đứng); &nbsp;&nbsp; L<sub>BC</sub> = 1,00 ft (nằm ngang)</div>
  <div class="math-line">Điểm C: &nbsp; v<sub>C</sub> = 4,00 ft/s, đi lên-phải dọc rãnh nghiêng 45&deg;</div>
  <div class="math-line">Điểm B: &nbsp; quay quanh A (thanh AB đứng) &rArr; <span class="vec">v</span><sub>B</sub> vuông góc AB, tức <strong>nằm ngang</strong></div>
</div>`,
            explainHtml: `<p>Bài này đề cho sẵn toàn bộ đơn vị <code>ft</code> và <code>ft/s</code> nên giữ nguyên hệ Anh, không đổi sang mét.</p>`
          },
          {
            title: "Bước 2 — Dựng Tâm vận tốc tức thời IC của thanh BC",
            html: `<p>Kẻ hai đường vuông góc với hai vận tốc <span class="math"><span class="vec">v</span><sub>B</sub></span> và <span class="math"><span class="vec">v</span><sub>C</sub></span>:</p>
<div class="math-lines">
  <div class="math-line">Qua B: &nbsp; đường &perp; <span class="vec">v</span><sub>B</sub> là <strong>đường thẳng đứng kéo dài AB</strong></div>
  <div class="math-line">Qua C: &nbsp; đường &perp; <span class="vec">v</span><sub>C</sub> nghiêng <strong>45&deg; lên-trái</strong> (vuông góc rãnh trượt)</div>
  <div class="math-line">Hai đường cắt nhau tại <strong>Tâm IC</strong> nằm ngay phía trên B!</div>
</div>`,
            explainHtml: `<p>Vì thanh BC nằm ngang còn đường qua B thẳng đứng nên góc tại B bằng đúng <strong>90&deg;</strong> — tam giác <code>IC&ndash;B&ndash;C</code> cực kỳ dễ tính, không cần hàm sin!</p>`
          },
          {
            title: "Bước 3 — Bảng kê tam giác vuông cân IC–B–C",
            html: `<div class="force-table-wrap">
  <table class="force-table">
    <thead>
      <tr>
        <th>Yếu tố tam giác IC–B–C</th>
        <th>Giá trị</th>
        <th>Cách suy ra</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Góc tại B, C, IC</strong></td>
        <td class="num-col">90&deg;, 45&deg;, 45&deg;</td>
        <td>Tam giác vuông cân tại B</td>
      </tr>
      <tr>
        <td><strong>Cạnh BC</strong></td>
        <td class="num-col">1,00 ft</td>
        <td>Đề bài cho</td>
      </tr>
      <tr>
        <td><strong>r<sub>B/IC</sub> (đoạn IC&ndash;B)</strong></td>
        <td class="num-col">1,00 ft</td>
        <td>IC&ndash;B = BC&middot;tan45&deg; = 1,00 ft</td>
      </tr>
      <tr>
        <td><strong>r<sub>C/IC</sub> (đoạn IC&ndash;C)</strong></td>
        <td class="num-col">&radic;2 = 1,4142 ft</td>
        <td>Pytago: &radic;(1<sup>2</sup> + 1<sup>2</sup>)</td>
      </tr>
    </tbody>
  </table>
</div>`,
            explainHtml: `<p>Tất cả kích thước chỉ là <code>1</code> và <code>&radic;2</code> — bài toán giải xong trong 3 phép tính ngắn gọn đúng như bài chép tay!</p>`
          },
          {
            title: "Bước 4 — Tính &omega;<sub>BC</sub>, v<sub>B</sub> và &omega;<sub>AB</sub>",
            html: `<div class="math-lines">
  <div class="math-line">&omega;<sub>BC</sub> = <span class="frac"><span class="num">v<sub>C</sub></span><span class="den">r<sub>C/IC</sub></span></span> = <span class="frac"><span class="num">4,00</span><span class="den"><span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">2</span></span></span></span> = 2<span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">2</span></span> &approx; 2,83 rad/s (CCW)</div>
  <div class="math-line">v<sub>B</sub> = &omega;<sub>BC</sub>&middot;r<sub>B/IC</sub> = 2<span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">2</span></span> &times; 1,00 = 2<span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">2</span></span> &approx; 2,83 ft/s (ngang sang phải)</div>
  <div class="math-line">&omega;<sub>AB</sub> = <span class="frac"><span class="num">v<sub>B</sub></span><span class="den">r<sub>B/A</sub></span></span> = <span class="frac"><span class="num">2<span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">2</span></span></span><span class="den">1,00</span></span> = 2<span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">2</span></span> &approx; 2,83 rad/s (CW)</div>
</div>`,
            explainHtml: `<p><strong>Đọc chiều quay:</strong> C nằm dưới-phải IC mà <code><span class="vec">v</span><sub>C</sub></code> đi lên-phải &rArr; thanh BC quay <strong>CCW</strong> quanh IC &rArr; B (dưới IC) bị kéo <strong>sang phải</strong> &rArr; thanh AB quay <strong>CW</strong> quanh bản lề A.</p>`
          },
          {
            title: "Bước 5 — Kết luận &amp; kiểm chứng hình chiếu dọc thanh BC",
            html: `<div class="math-lines">
  <div class="math-line"><strong>Đáp số:</strong> &nbsp; v<sub>B</sub> = 2,83 ft/s (sang phải); &nbsp; &omega;<sub>AB</sub> = 2,83 rad/s (CW); &nbsp; &omega;<sub>BC</sub> = 2,83 rad/s (CCW)</div>
  <div class="math-line"><strong>Kiểm chứng dọc thanh BC:</strong> &nbsp; v<sub>B</sub> = 2<span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">2</span></span> ft/s; &nbsp;&nbsp; v<sub>C</sub>&middot;cos45&deg; = 4 &times; <span class="frac"><span class="num"><span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">2</span></span></span><span class="den">2</span></span> = 2<span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">2</span></span> ft/s (khớp!)</div>
</div>`,
            explainHtml: `<p>Cả hai đầu thanh BC có cùng vận tốc dọc thanh <code>2&radic;2 ft/s</code>, khẳng định độ chính xác tuyệt đối.</p>`
          }
        ],
        answer: "<span class=\"math\">v<sub>B</sub> = 2,83 ft/s (phải); &nbsp; &omega;<sub>AB</sub> = 2,83 rad/s (CW); &nbsp; &omega;<sub>BC</sub> = 2,83 rad/s (CCW)</span>",
        trap: "Nhầm chiều quay của thanh AB thành CCW (điểm B phía trên A đi sang phải là quay CW)."
      },
      {
        id: "6-6",
        title: "Đĩa lăn không trượt giữa hai tấm ngược chiều",
        topic: "Lăn không trượt",
        unitSystem: "SI",
        statement: "Đĩa có bán kính <span class=\"math\">r</span> được giới hạn lăn không trượt tại hai điểm tiếp xúc A (trên) và B (dưới). Tấm trên chuyển động sang trái với vận tốc <span class=\"math\">v</span>, tấm dưới chuyển động sang phải với vận tốc <span class=\"math\">2v</span>. Xác định vận tốc góc <span class=\"math\">&omega;</span> của đĩa.",
        steps: [
          {
            title: "Bước 1 — Ghi nhận vận tốc tại 2 điểm tiếp xúc A và B",
            html: `<div class="math-lines">
  <div class="math-line">Điểm tiếp xúc trên A: &nbsp; v<sub>A</sub> = v (nằm ngang sang trái)</div>
  <div class="math-line">Điểm tiếp xúc dưới B: &nbsp; v<sub>B</sub> = 2v (nằm ngang sang phải)</div>
  <div class="math-line">Khoảng cách dọc đường kính AB: &nbsp; r<sub>A/IC</sub> + r<sub>B/IC</sub> = 2r</div>
</div>`,
            explainHtml: `<p>Vì đĩa <strong>lăn không trượt</strong> nên vận tốc của điểm vành đĩa trùng đúng với vận tốc tấm phẳng tiếp xúc. Hai mũi tên <code>v<sub>A</sub></code> và <code>v<sub>B</sub></code> song song và <strong>ngược chiều nhau</strong> nên đĩa chắc chắn quay <strong>CCW</strong>.</p>`
          },
          {
            title: "Bước 2 — Dựng Tâm IC bằng cách nối 2 đầu mút véctơ v<sub>A</sub>, v<sub>B</sub>",
            html: `<p>Khi hai véctơ vận tốc song song ngược chiều nhau, đường thẳng nối <strong>đầu mút của <span class="math"><span class="vec">v</span><sub>A</sub></span> và đầu mút của <span class="math"><span class="vec">v</span><sub>B</sub></span></strong> cắt đường kính AB đúng tại <strong>Tâm IC</strong> (nơi <span class="math">v<sub>IC</sub> = 0</span>):</p>
<div class="math-lines">
  <div class="math-line">v<sub>A</sub> = &omega;&middot;r<sub>A/IC</sub>; &nbsp;&nbsp;&nbsp; v<sub>B</sub> = &omega;&middot;r<sub>B/IC</sub></div>
  <div class="math-line">Cộng 2 vế: &nbsp; v<sub>A</sub> + v<sub>B</sub> = &omega;(r<sub>A/IC</sub> + r<sub>B/IC</sub>) = 2r&middot;&omega;</div>
</div>`,
            explainHtml: `<p>Đây là mẹo cực nhanh trong vở bài chép tay: <strong>cộng thẳng hai vế</strong> để khử hai ẩn bán kính <code>r<sub>A/IC</sub></code> và <code>r<sub>B/IC</sub></code>, chỉ còn lại tổng đường kính <code>2r</code>!</p>`
          },
          {
            title: "Bước 3 — Bảng kê phân bố vận tốc tuyến tính trên đường kính AB",
            html: `<div class="force-table-wrap">
  <table class="force-table">
    <thead>
      <tr>
        <th>Điểm</th>
        <th>Khoảng cách tới IC</th>
        <th>Vận tốc</th>
        <th>Chiều</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>A (đỉnh trên)</strong></td>
        <td class="num-col">r<sub>A/IC</sub> = 2r/3</td>
        <td class="num-col">v</td>
        <td>Sang trái</td>
      </tr>
      <tr>
        <td><strong>IC (tâm tức thời)</strong></td>
        <td class="num-col">0</td>
        <td class="num-col">0</td>
        <td>Đứng yên tức thời</td>
      </tr>
      <tr>
        <td><strong>O (tâm đĩa)</strong></td>
        <td class="num-col">r/3</td>
        <td class="num-col">v/2</td>
        <td>Sang phải</td>
      </tr>
      <tr>
        <td><strong>B (đáy dưới)</strong></td>
        <td class="num-col">r<sub>B/IC</sub> = 4r/3</td>
        <td class="num-col">2v</td>
        <td>Sang phải</td>
      </tr>
    </tbody>
  </table>
</div>`,
            explainHtml: `<p>Do hai tam giác vuông tại A và B đồng dạng với nhau nên <code>r<sub>A/IC</sub> / r<sub>B/IC</sub> = v<sub>A</sub> / v<sub>B</sub> = 1 / 2</code> &rArr; IC nằm lệch lên phía trên tâm O, chia đường kính <code>2r</code> thành <code>2r/3</code> và <code>4r/3</code>.</p>`
          },
          {
            title: "Bước 4 — Thế số tìm &omega; và chiều quay",
            html: `<div class="math-lines">
  <div class="math-line">v + 2v = 2r&middot;&omega; &rArr; 3v = 2r&middot;&omega;</div>
  <div class="math-line">&omega; = <span class="frac"><span class="num">3v</span><span class="den">2r</span></span> &nbsp; (ngược chiều kim đồng hồ, CCW)</div>
  <div class="math-line">Mở rộng (vận tốc tâm O): &nbsp; v<sub>O</sub> = &omega;&middot;r<sub>O/IC</sub> = <span class="frac"><span class="num">3v</span><span class="den">2r</span></span> &times; <span class="frac"><span class="num">r</span><span class="den">3</span></span> = <span class="frac"><span class="num">v</span><span class="den">2</span></span> (sang phải)</div>
</div>`,
            explainHtml: `<p>Tâm IC nằm giữa A và B nên khi hai điểm biên chạy <strong>ngược chiều</strong>, ta phải <strong>cộng độ lớn</strong> <code>v + 2v = 3v</code> (không được trừ!).</p>`
          },
          {
            title: "Bước 5 — Kết luận &amp; kiểm chứng chéo hai tỷ lệ",
            html: `<div class="math-lines">
  <div class="math-line"><strong>Đáp số:</strong> &nbsp; &omega; = <span class="frac"><span class="num">3v</span><span class="den">2r</span></span> (CCW) &nbsp; [mở rộng: v<sub>O</sub> = <span class="frac"><span class="num">v</span><span class="den">2</span></span> sang phải; r<sub>A/IC</sub> = <span class="frac"><span class="num">2r</span><span class="den">3</span></span>, r<sub>B/IC</sub> = <span class="frac"><span class="num">4r</span><span class="den">3</span></span>]</div>
  <div class="math-line"><strong>Kiểm chứng:</strong> &nbsp; <span class="frac"><span class="num">v</span><span class="den">2r/3</span></span> = <span class="frac"><span class="num">3v</span><span class="den">2r</span></span> = <span class="frac"><span class="num">2v</span><span class="den">4r/3</span></span> (khớp tuyệt đối!)</div>
</div>`,
            explainHtml: `<p>Cả hai tỷ lệ <code>v<sub>A</sub>/r<sub>A/IC</sub></code> và <code>v<sub>B</sub>/r<sub>B/IC</sub></code> đều bằng đúng <code>3v/(2r)</code>.</p>`
          }
        ],
        answer: "<span class=\"math\">&omega; = <span class=\"frac\"><span class=\"num\">3v</span><span class=\"den\">2r</span></span> (CCW)</span>",
        trap: "Trừ nhầm (2v &minus; v)/(2r) = v/(2r) vì quên v<sub>A</sub> và v<sub>B</sub> chạy ngược chiều nên phải cộng độ lớn."
      },
      {
        id: "6-7",
        title: "Cơ cấu thanh gãy khúc (Hibbeler 16-92)",
        topic: "Vận tốc song phẳng",
        unitSystem: "US",
        statement: "Xác định vận tốc góc của thanh AB tại vị trí như hình 16-92 (<span class=\"math\">AB = 5 in.</span> nghiêng 45&deg; xuống-phải từ A; <span class=\"math\">BC = 4 in.</span> nghiêng 30&deg; lên-phải từ B), nếu con trượt C chuyển động thẳng đứng lên trên với <span class=\"math\">v<sub>C</sub> = 12 in/s</span>.",
        steps: [
          {
            title: "Bước 1 — Đọc đề &amp; xác định phương v<sub>B</sub>, v<sub>C</sub>",
            html: `<div class="math-lines">
  <div class="math-line">Hệ đơn vị: US (in., s) &nbsp;|&nbsp; AB = 5,00 in. (nghiêng 45&deg; xuống-phải từ A)</div>
  <div class="math-line">BC = 4,00 in. (nghiêng 30&deg; lên-phải từ B)</div>
  <div class="math-line">Con trượt C: &nbsp; v<sub>C</sub> = 12,0 in/s, đi thẳng đứng hướng lên</div>
  <div class="math-line">Điểm B: &nbsp; quay quanh A nên <span class="vec">v</span><sub>B</sub> &perp; AB (nghiêng 45&deg; lên-phải hoặc xuống-trái)</div>
</div>`,
            explainHtml: `<p>Giữ nguyên đơn vị <code>in.</code> và <code>in/s</code> xuyên suốt bài vì mọi chiều dài thanh đều ở đơn vị <code>in.</code>.</p>`
          },
          {
            title: "Bước 2 — Dựng Tâm vận tốc tức thời IC của thanh BC",
            html: `<p>Kẻ hai đường vuông góc với hai vận tốc <span class="math"><span class="vec">v</span><sub>B</sub></span> và <span class="math"><span class="vec">v</span><sub>C</sub></span> của thanh BC:</p>
<div class="math-lines">
  <div class="math-line">Qua B: &nbsp; đường &perp; <span class="vec">v</span><sub>B</sub> <strong>trùng đúng thanh AB</strong> (đi lên-trái góc 45&deg;)</div>
  <div class="math-line">Qua C: &nbsp; con trượt C đi thẳng đứng &rArr; đường &perp; <span class="vec">v</span><sub>C</sub> là <strong>đường nằm ngang</strong> qua C</div>
  <div class="math-line">Hai đường cắt nhau tại <strong>Tâm IC</strong> nằm ngay <strong>giữa đoạn AB</strong>!</div>
</div>`,
            explainHtml: `<p>Tâm IC nằm ngay trên thanh AB ở bên trên B — nối IC&ndash;B&ndash;C là được ngay tam giác <code>45&deg;&ndash;105&deg;&ndash;30&deg;</code> quen thuộc như bài 6-4!</p>`
          },
          {
            title: "Bước 3 — Xác định 3 góc tam giác IC–B–C &amp; dùng Định lý hàm số sin",
            html: `<div class="force-table-wrap">
  <table class="force-table">
    <thead>
      <tr>
        <th>Đỉnh</th>
        <th>Góc trong</th>
        <th>Cách suy ra từ hình vẽ</th>
        <th>Cạnh đối diện</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>IC</strong></td>
        <td class="num-col">45&deg;</td>
        <td>Giữa đường ngang &perp; v<sub>C</sub> và thanh AB (45&deg;)</td>
        <td>BC = 4,00 in.</td>
      </tr>
      <tr>
        <td><strong>C</strong></td>
        <td class="num-col">30&deg;</td>
        <td>Giữa đường ngang &perp; v<sub>C</sub> và thanh BC (30&deg;)</td>
        <td>r<sub>B/IC</sub></td>
      </tr>
      <tr>
        <td><strong>B</strong></td>
        <td class="num-col">105&deg;</td>
        <td>Tổng 3 góc tam giác: 180&deg; &minus; 45&deg; &minus; 30&deg;</td>
        <td>r<sub>C/IC</sub></td>
      </tr>
    </tbody>
  </table>
</div>
<div class="math-lines">
  <div class="math-line"><span class="frac"><span class="num">BC</span><span class="den">sin45&deg;</span></span> = <span class="frac"><span class="num">r<sub>C/IC</sub></span><span class="den">sin105&deg;</span></span> = <span class="frac"><span class="num">r<sub>B/IC</sub></span><span class="den">sin30&deg;</span></span> &nbsp; (tỷ số chung = <span class="frac"><span class="num">4,00</span><span class="den">0,70711</span></span> = 5,6569 in.)</div>
  <div class="math-line">r<sub>C/IC</sub> = 5,6569 &times; sin105&deg; = 5,4641 in.; &nbsp;&nbsp; r<sub>B/IC</sub> = 5,6569 &times; sin30&deg; = 2,8284 in.</div>
</div>`,
            explainHtml: `<p>Giữ đủ 4 chữ số thập phân (<code>5,4641</code> và <code>2,8284</code>) ở bước trung gian để tránh bị lệch thành <code>1,25</code> như khi làm tròn quá sớm.</p>`
          },
          {
            title: "Bước 4 — Tính &omega;<sub>BC</sub>, v<sub>B</sub> và &omega;<sub>AB</sub>",
            html: `<div class="math-lines">
  <div class="math-line">&omega;<sub>BC</sub> = <span class="frac"><span class="num">v<sub>C</sub></span><span class="den">r<sub>C/IC</sub></span></span> = <span class="frac"><span class="num">12,0</span><span class="den">5,4641</span></span> = 2,1962 &approx; 2,20 rad/s (CCW)</div>
  <div class="math-line">v<sub>B</sub> = &omega;<sub>BC</sub>&middot;r<sub>B/IC</sub> = 2,1962 &times; 2,8284 = 6,2117 &approx; 6,21 in/s (lên-phải 45&deg;)</div>
  <div class="math-line">&omega;<sub>AB</sub> = <span class="frac"><span class="num">v<sub>B</sub></span><span class="den">r<sub>B/A</sub></span></span> = <span class="frac"><span class="num">6,2117</span><span class="den">5,00</span></span> = 1,2423 &approx; 1,24 rad/s (CCW)</div>
</div>`,
            explainHtml: `<p><strong>Đọc chiều quay:</strong> C ở bên phải IC và đi <strong>lên</strong> &rArr; thanh BC quay <strong>CCW</strong> quanh IC &rArr; điểm B (ở dưới-phải IC) bị kéo đi <strong>lên-phải 45&deg;</strong> &rArr; thanh AB quay <strong>CCW</strong> quanh bản lề A (mũi tên xanh cong ngược chiều kim đồng hồ trên hình!).</p>`
          },
          {
            title: "Bước 5 — Kết luận &amp; kiểm chứng hình chiếu dọc thanh BC",
            html: `<div class="math-lines">
  <div class="math-line"><strong>Đáp số:</strong> &nbsp; &omega;<sub>AB</sub> = 1,24 rad/s (CCW) &nbsp; [thêm: &omega;<sub>BC</sub> = 2,20 rad/s (CCW); &nbsp; v<sub>B</sub> = 6,21 in/s]</div>
  <div class="math-line"><strong>Kiểm chứng dọc thanh BC:</strong> &nbsp; v<sub>B</sub>&middot;cos15&deg; = 6,2117 &times; 0,9659 = 6,000 in/s; &nbsp;&nbsp; v<sub>C</sub>&middot;sin30&deg; = 12,0 &times; 0,5 = 6,000 in/s (khớp!)</div>
</div>`,
            explainHtml: `<p>Góc giữa <code><span class="vec">v</span><sub>B</sub></code> (lên-phải 45&deg;) và thanh BC (lên-phải 30&deg;) là <code>15&deg;</code>; hai hình chiếu dọc thanh đều bằng đúng <strong>6,000 in/s</strong>.</p>`
          }
        ],
        answer: "<span class=\"math\">&omega;<sub>AB</sub> = 1,24 rad/s (CCW) &nbsp; [&omega;<sub>BC</sub> = 2,20 rad/s (CCW)]</span>",
        trap: "Làm tròn r<sub>C/IC</sub> quá sớm (dễ ra lệch 1,25 thay vì 1,24 rad/s) hoặc nhầm chiều quay &omega;<sub>AB</sub> sang CW."
      },
      {
        id: "6-8",
        title: "Vòng đệm C trượt trên thanh cố định nghiêng 45°",
        topic: "Vận tốc song phẳng",
        unitSystem: "SI",
        statement: "Cho biết thanh AB (<span class=\"math\">500 mm</span>, nghiêng 60&deg;) quay CW với <span class=\"math\">&omega;<sub>AB</sub> = 4 rad/s</span>. Thanh CB (<span class=\"math\">350 mm</span>) đang nằm ngang ở thời điểm xét. Xác định vận tốc vòng đệm C (trượt dọc thanh nghiêng 45&deg;) và vận tốc góc thanh CB.",
        steps: [
          {
            title: "Bước 1 — Tìm vận tốc điểm B (quay quanh bản lề A)",
            html: `<div class="math-lines">
  <div class="math-line">Đổi sang mét (SI): &nbsp; L<sub>AB</sub> = 500 mm = 0,500 m; &nbsp;&nbsp; L<sub>CB</sub> = 350 mm = 0,350 m</div>
  <div class="math-line">Thanh AB quay CW với &omega;<sub>AB</sub> = 4,00 rad/s: &nbsp; v<sub>B</sub> = &omega;<sub>AB</sub>&middot;r<sub>B/A</sub> = 4,00 &times; 0,500 = 2,00 m/s</div>
  <div class="math-line">Phương &amp; chiều <span class="vec">v</span><sub>B</sub>: vuông góc AB, hướng xuống-phải (hợp phương ngang 30&deg;)</div>
</div>`,
            explainHtml: `<p>Thanh AB nghiêng <code>60&deg;</code> và quay CW nên <code><span class="vec">v</span><sub>B</sub></code> chúc xuống-phải <code>30&deg;</code> dưới phương ngang. <em>(Lưu ý: nếu đề in gõ nhầm &omega;<sub>AB</sub> thay vì &omega;<sub>CB</sub>, cần hiểu đề hỏi vận tốc góc thanh CB.)</em></p>`
          },
          {
            title: "Bước 2 — Dựng Tâm vận tốc tức thời IC của thanh CB",
            html: `<p>Kẻ hai đường vuông góc với <span class="math"><span class="vec">v</span><sub>B</sub></span> và <span class="math"><span class="vec">v</span><sub>C</sub></span> của hai đầu thanh ngang CB:</p>
<div class="math-lines">
  <div class="math-line">Qua B: &nbsp; đường &perp; <span class="vec">v</span><sub>B</sub> <strong>trùng ngay thanh AB</strong> (nghiêng 60&deg; xuống-trái)</div>
  <div class="math-line">Qua C: &nbsp; vòng đệm C trượt dọc thanh 45&deg; &rArr; đường &perp; <span class="vec">v</span><sub>C</sub> nghiêng <strong>45&deg; xuống-phải</strong></div>
  <div class="math-line">Giao điểm là <strong>Tâm IC</strong> nằm ngay phía dưới thanh CB!</div>
</div>`,
            explainHtml: `<p>Tam giác <code>IC&ndash;B&ndash;C</code> nằm ngay phía dưới thanh ngang CB, rất trực quan khi bật lớp <strong>Trục &amp; IC</strong>.</p>`
          },
          {
            title: "Bước 3 — Xác định 3 góc tam giác IC–B–C &amp; dùng Định lý hàm số sin",
            html: `<div class="force-table-wrap">
  <table class="force-table">
    <thead>
      <tr>
        <th>Đỉnh</th>
        <th>Góc trong</th>
        <th>Cách suy ra từ hình vẽ</th>
        <th>Cạnh đối diện</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>C</strong></td>
        <td class="num-col">45&deg;</td>
        <td>Giữa thanh ngang CB và đường xuống-phải 45&deg;</td>
        <td>r<sub>B/IC</sub></td>
      </tr>
      <tr>
        <td><strong>B</strong></td>
        <td class="num-col">60&deg;</td>
        <td>Giữa thanh ngang CB và thanh AB nghiêng 60&deg;</td>
        <td>r<sub>C/IC</sub></td>
      </tr>
      <tr>
        <td><strong>IC</strong></td>
        <td class="num-col">75&deg;</td>
        <td>Tổng 3 góc tam giác: 180&deg; &minus; 45&deg; &minus; 60&deg;</td>
        <td>CB = 0,350 m</td>
      </tr>
    </tbody>
  </table>
</div>
<div class="math-lines">
  <div class="math-line"><span class="frac"><span class="num">CB</span><span class="den">sin75&deg;</span></span> = <span class="frac"><span class="num">r<sub>B/IC</sub></span><span class="den">sin45&deg;</span></span> = <span class="frac"><span class="num">r<sub>C/IC</sub></span><span class="den">sin60&deg;</span></span> &nbsp; (tỷ số chung = <span class="frac"><span class="num">0,350</span><span class="den">0,96593</span></span> = 0,36235 m)</div>
  <div class="math-line">r<sub>B/IC</sub> = 0,36235 &times; sin45&deg; = 0,25622 m; &nbsp;&nbsp; r<sub>C/IC</sub> = 0,36235 &times; sin60&deg; = 0,31380 m</div>
</div>`,
            explainHtml: `<p>Nhớ kiểm tra tổng 3 góc: <code>45&deg; + 60&deg; + 75&deg; = 180&deg;</code>; cạnh <code>CB = 0,350 m</code> đối diện góc lớn nhất <code>75&deg;</code> nên cũng là cạnh dài nhất trong tam giác.</p>`
          },
          {
            title: "Bước 4 — Tính &omega;<sub>CB</sub> và vận tốc vòng đệm v<sub>C</sub>",
            html: `<div class="math-lines">
  <div class="math-line">&omega;<sub>CB</sub> = <span class="frac"><span class="num">v<sub>B</sub></span><span class="den">r<sub>B/IC</sub></span></span> = <span class="frac"><span class="num">2,00</span><span class="den">0,25622</span></span> = 7,8059 &approx; 7,81 rad/s (CW)</div>
  <div class="math-line">v<sub>C</sub> = &omega;<sub>CB</sub>&middot;r<sub>C/IC</sub> = 7,8059 &times; 0,31380 = 2,4495 &approx; 2,45 m/s (lên-phải 45&deg;)</div>
</div>`,
            explainHtml: `<p><strong>Đọc chiều quay:</strong> B nằm trên-phải của IC và đi xuống-phải &rArr; thanh CB quay <strong>CW</strong> quanh IC &rArr; điểm C (ở trên-trái IC) bị kéo đi <strong>lên-phải 45&deg;</strong> dọc thanh cố định.</p>`
          },
          {
            title: "Bước 5 — Kết luận &amp; kiểm chứng hình chiếu dọc thanh CB",
            html: `<div class="math-lines">
  <div class="math-line"><strong>Đáp số:</strong> &nbsp; v<sub>C</sub> = 2,45 m/s (lên-phải 45&deg;); &nbsp;&nbsp; &omega;<sub>CB</sub> = 7,81 rad/s (CW)</div>
  <div class="math-line"><strong>Kiểm chứng dọc thanh CB:</strong> &nbsp; v<sub>B</sub>&middot;cos30&deg; = 2,00 &times; 0,8660 = 1,732 m/s; &nbsp;&nbsp; v<sub>C</sub>&middot;cos45&deg; = 2,4495 &times; 0,7071 = 1,732 m/s (khớp!)</div>
</div>`,
            explainHtml: `<p>Thành phần ngang của cả <code>v<sub>B</sub></code> và <code>v<sub>C</sub></code> đều bằng đúng <strong>1,732 m/s</strong>, xác nhận thanh ngang CB hoàn toàn không co giãn.</p>`
          }
        ],
        answer: "<span class=\"math\">v<sub>C</sub> = 2,45 m/s (lên-phải 45&deg;); &nbsp; &omega;<sub>CB</sub> = 7,81 rad/s (CW)</span>",
        trap: "Nhầm góc tại B là 30&deg; (góc hợp bởi thanh ngang CB và thanh AB nghiêng 60&deg; là góc so le trong = 60&deg;) hoặc quên đổi mm sang m."
      },
      {
        id: "6-9",
        title: "Hệ bánh răng ghép 3 bánh (A – B kép – C)",
        topic: "Truyền động bánh răng",
        unitSystem: "US",
        statement: "Nếu bánh răng A (<span class=\"math\">r<sub>A</sub> = 4 in.</span>) quay theo chiều kim đồng hồ với vận tốc góc <span class=\"math\">&omega;<sub>A</sub> = 3 rad/s</span>, xác định vận tốc góc của bánh răng B và C. Biết bánh răng B là một bộ phận kép đồng trục có hai bán kính <span class=\"math\">2 in.</span> và <span class=\"math\">5 in.</span>, bánh răng C có bán kính <span class=\"math\">3 in.</span>.",
        steps: [
          {
            title: "Bước 1 — Đọc đề &amp; nhận diện cặp nào ăn khớp với nhau",
            html: `<div class="math-lines">
  <div class="math-line">Hệ đơn vị: US (in., rad, s) &nbsp;|&nbsp; r<sub>A</sub> = 4 in.; &nbsp; &omega;<sub>A</sub> = 3,00 rad/s (CW)</div>
  <div class="math-line">Bánh kép B: vành ngoài r<sub>B,ngoài</sub> = 5 in. khớp A; &nbsp; vành trong r<sub>B,trong</sub> = 2 in. khớp C</div>
  <div class="math-line">Bánh C: r<sub>C</sub> = 3 in. &nbsp;|&nbsp; Yêu cầu: &omega;<sub>B</sub> và &omega;<sub>C</sub> (kèm chiều quay)</div>
</div>`,
            explainHtml: `<p>Quan sát kỹ hình PDF: bánh A ăn khớp với <strong>vành lớn 5 in.</strong> của B, còn bánh C ăn khớp với <strong>vành nhỏ 2 in.</strong> gắn liền đồng trục trên B. Không được nhầm 5 in. với 2 in.!</p>`
          },
          {
            title: "Bước 2 — Quy tắc truyền động qua từng cặp ăn khớp &amp; đồng trục",
            html: `<p>Mỗi cặp ăn khớp ngoài giữ nguyên vận tốc dài tại điểm tiếp xúc và <strong>đảo chiều quay</strong>. Hai vành của bánh B gắn cứng làm một khối nên có <strong>cùng tốc độ góc &omega;<sub>B</sub> và cùng chiều quay</strong>:</p>
<div class="math-lines">
  <div class="math-line">Cặp 1 (A–B ngoài): &nbsp; &omega;<sub>A</sub>r<sub>A</sub> = &omega;<sub>B</sub>r<sub>B,ngoài</sub> &nbsp; (A CW &rArr; B CCW)</div>
  <div class="math-line">Cặp 2 (B trong–C): &nbsp; &omega;<sub>B</sub>r<sub>B,trong</sub> = &omega;<sub>C</sub>r<sub>C</sub> &nbsp; (B CCW &rArr; C CW)</div>
</div>`,
            explainHtml: `<p>Quy luật đếm chiều nhanh: có <strong>2 lần ăn khớp ngoài</strong> nên chiều quay đổi dấu 2 lần: <code>CW &rarr; CCW &rarr; CW</code>.</p>`
          },
          {
            title: "Bước 3 — Bảng kê truyền động toàn bộ hệ 3 bánh",
            html: `<div class="force-table-wrap">
  <table class="force-table">
    <thead>
      <tr>
        <th>Khâu</th>
        <th>Bán kính làm việc</th>
        <th>Chiều quay</th>
        <th>&omega; (rad/s)</th>
        <th>v tiếp xúc (in/s)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Bánh A</strong></td>
        <td class="num-col">4 in.</td>
        <td>CW</td>
        <td class="num-col">3,00</td>
        <td class="num-col">v<sub>1</sub> = 12,0</td>
      </tr>
      <tr>
        <td><strong>Bánh B (vành ngoài)</strong></td>
        <td class="num-col">5 in.</td>
        <td>CCW</td>
        <td class="num-col">2,40</td>
        <td class="num-col">v<sub>1</sub> = 12,0</td>
      </tr>
      <tr>
        <td><strong>Bánh B (vành trong)</strong></td>
        <td class="num-col">2 in.</td>
        <td>CCW</td>
        <td class="num-col">2,40</td>
        <td class="num-col">v<sub>2</sub> = 4,80</td>
      </tr>
      <tr>
        <td><strong>Bánh C</strong></td>
        <td class="num-col">3 in.</td>
        <td>CW</td>
        <td class="num-col">1,60</td>
        <td class="num-col">v<sub>2</sub> = 4,80</td>
      </tr>
    </tbody>
  </table>
</div>`,
            explainHtml: `<p>Tất cả bán kính đều cùng đơn vị <code>in.</code> nên lập tỷ số trực tiếp không cần đổi sang <code>ft</code> hay <code>m</code>.</p>`
          },
          {
            title: "Bước 4 — Tính từng bước &omega;<sub>B</sub> và &omega;<sub>C</sub>",
            html: `<div class="math-lines">
  <div class="math-line">Cặp A &rarr; B ngoài: &nbsp; &omega;<sub>B</sub> = &omega;<sub>A</sub>&middot;<span class="frac"><span class="num">r<sub>A</sub></span><span class="den">r<sub>B,ngoài</sub></span></span> = 3,00 &times; <span class="frac"><span class="num">4</span><span class="den">5</span></span> = 2,40 rad/s (CCW)</div>
  <div class="math-line">Cặp B trong &rarr; C: &nbsp; &omega;<sub>C</sub> = &omega;<sub>B</sub>&middot;<span class="frac"><span class="num">r<sub>B,trong</sub></span><span class="den">r<sub>C</sub></span></span> = 2,40 &times; <span class="frac"><span class="num">2</span><span class="den">3</span></span> = 1,60 rad/s (CW)</div>
</div>`,
            explainHtml: `<p>Chú ý cả hai cặp đều giảm tốc (<code>4/5 &lt; 1</code> và <code>2/3 &lt; 1</code>) nên tổng tỷ số truyền từ A sang C là <code>(4/5)(2/3) = 8/15</code>.</p>`
          },
          {
            title: "Bước 5 — Kết luận &amp; kiểm chứng chéo",
            html: `<div class="math-lines">
  <div class="math-line"><strong>Đáp số:</strong> &nbsp; &omega;<sub>B</sub> = 2,40 rad/s (CCW); &nbsp;&nbsp; &omega;<sub>C</sub> = 1,60 rad/s (CW)</div>
  <div class="math-line"><strong>Kiểm chứng:</strong> &nbsp; &omega;<sub>C</sub> = &omega;<sub>A</sub>&middot;<span class="frac"><span class="num">4 &times; 2</span><span class="den">5 &times; 3</span></span> = 3 &times; <span class="frac"><span class="num">8</span><span class="den">15</span></span> = 1,60 rad/s (khớp tuyệt đối!)</div>
</div>`,
            explainHtml: `<p>Vận tốc dài ở cả 2 cặp khớp đều cân bằng chính xác (<code>12,0 in/s</code> và <code>4,80 in/s</code>).</p>`
          }
        ],
        answer: "<span class=\"math\">&omega;<sub>B</sub> = 2,40 rad/s (CCW); &nbsp; &omega;<sub>C</sub> = 1,60 rad/s (CW)</span>",
        trap: "Dùng nhầm 1 bán kính cho bánh kép B hoặc lấy vận tốc dài v<sub>1</sub> = 12 in/s truyền thẳng sang bánh C."
      },
      {
        id: "6-10",
        title: "Cơ cấu thanh vuông góc (Tâm I trùng bản lề A)",
        topic: "Tâm vận tốc tức thời",
        unitSystem: "SI",
        statement: "Khi con chạy C ở vị trí như hình vẽ (<span class=\"math\">AB = 1,5 m</span> nghiêng 45&deg; lên-phải, <span class=\"math\">BC = 1,5 m</span> nghiêng 45&deg; xuống-phải, con chạy C trượt thẳng đứng), thanh nối AB quay thuận chiều kim đồng hồ với <span class=\"math\">&omega;<sub>AB</sub> = 2 rad/s</span>. Xác định vận tốc của con chạy C tại thời điểm đó.",
        steps: [
          {
            title: "Bước 1 — Tìm vận tốc điểm B (quay quanh bản lề A)",
            html: `<div class="math-lines">
  <div class="math-line">Hệ đơn vị: SI (m, rad, s) &nbsp;|&nbsp; AB = BC = 1,50 m; &nbsp;&nbsp; &ang;ABC = 180&deg; &minus; 45&deg; &minus; 45&deg; = 90&deg;</div>
  <div class="math-line">Thanh AB quay CW với &omega;<sub>AB</sub> = 2,00 rad/s: &nbsp; v<sub>B</sub> = &omega;<sub>AB</sub>&middot;r<sub>B/A</sub> = 2,00 &times; 1,50 = 3,00 m/s</div>
  <div class="math-line">Phương &amp; chiều <span class="vec">v</span><sub>B</sub>: vuông góc AB, hướng xuống-phải 45&deg; (nằm dọc theo thanh BC!)</div>
</div>`,
            explainHtml: `<p>Vì <code>AB &perp; BC</code> nên mũi tên <code><span class="vec">v</span><sub>B</sub></code> (vuông góc AB) lại <strong>nằm trùng đúng dọc theo thanh BC</strong> — đây là điểm đặc biệt giúp bài giải gọn cực kỳ!</p>`
          },
          {
            title: "Bước 2 — Dựng Tâm vận tốc tức thời IC của thanh BC",
            html: `<p>Kẻ hai đường vuông góc với hai vận tốc <span class="math"><span class="vec">v</span><sub>B</sub></span> và <span class="math"><span class="vec">v</span><sub>C</sub></span> của hai đầu thanh BC:</p>
<div class="math-lines">
  <div class="math-line">Qua B: &nbsp; đường &perp; <span class="vec">v</span><sub>B</sub> <strong>chính là thanh AB</strong></div>
  <div class="math-line">Qua C: &nbsp; con chạy C đi thẳng đứng &rArr; đường &perp; <span class="vec">v</span><sub>C</sub> là <strong>đường nằm ngang CA</strong></div>
  <div class="math-line">Hai đường cắt nhau ngay tại bản lề <strong>A</strong> &rArr; <strong>Tâm IC &equiv; A</strong>!</div>
</div>`,
            explainHtml: `<p>Khi <code>IC &equiv; A</code>, tại đúng khoảnh khắc này cả thanh BC quay tức thời quanh chính bản lề cố định A.</p>`
          },
          {
            title: "Bước 3 — Bảng kê tam giác vuông cân A–B–C",
            html: `<div class="force-table-wrap">
  <table class="force-table">
    <thead>
      <tr>
        <th>Yếu tố tam giác A–B–C</th>
        <th>Giá trị</th>
        <th>Cách suy ra</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Góc tại B, A, C</strong></td>
        <td class="num-col">90&deg;, 45&deg;, 45&deg;</td>
        <td>Tam giác vuông cân tại B</td>
      </tr>
      <tr>
        <td><strong>r<sub>B/IC</sub> (= đoạn AB)</strong></td>
        <td class="num-col">1,50 m</td>
        <td>Đề bài cho</td>
      </tr>
      <tr>
        <td><strong>r<sub>C/IC</sub> (= đoạn AC)</strong></td>
        <td class="num-col">1,5&radic;2 = 2,1213 m</td>
        <td>Pytago: &radic;(1,5<sup>2</sup> + 1,5<sup>2</sup>)</td>
      </tr>
    </tbody>
  </table>
</div>`,
            explainHtml: `<p>Không cần đặt trục <code>Ox, Oy</code> hay tích có hướng — chỉ cần đọc đúng 2 khoảng cách từ <code>IC &equiv; A</code> đến <code>B</code> và <code>C</code>.</p>`
          },
          {
            title: "Bước 4 — Tính &omega;<sub>BC</sub> và vận tốc con chạy v<sub>C</sub>",
            html: `<div class="math-lines">
  <div class="math-line">&omega;<sub>BC</sub> = <span class="frac"><span class="num">v<sub>B</sub></span><span class="den">r<sub>B/IC</sub></span></span> = <span class="frac"><span class="num">3,00</span><span class="den">1,50</span></span> = 2,00 rad/s (CW)</div>
  <div class="math-line">v<sub>C</sub> = &omega;<sub>BC</sub>&middot;r<sub>C/IC</sub> = 2,00 &times; 1,5<span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">2</span></span> = 3<span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">2</span></span> &approx; 4,24 m/s (thẳng đứng xuống dưới)</div>
</div>`,
            explainHtml: `<p><strong>Đọc chiều quay:</strong> Thanh BC quay <strong>CW</strong> quanh <code>IC &equiv; A</code>; vì C nằm bên phải A nên con chạy C bị kéo đi <strong>thẳng đứng xuống dưới</strong>.</p>`
          },
          {
            title: "Bước 5 — Kết luận &amp; kiểm chứng hình chiếu dọc thanh BC",
            html: `<div class="math-lines">
  <div class="math-line"><strong>Đáp số:</strong> &nbsp; v<sub>C</sub> = 4,24 m/s (thẳng đứng hướng xuống); &nbsp;&nbsp; &omega;<sub>BC</sub> = 2,00 rad/s (CW)</div>
  <div class="math-line"><strong>Kiểm chứng dọc thanh BC:</strong> &nbsp; v<sub>B</sub> = 3,00 m/s; &nbsp;&nbsp; v<sub>C</sub>&middot;cos45&deg; = 3<span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">2</span></span> &times; <span class="frac"><span class="num"><span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">2</span></span></span><span class="den">2</span></span> = 3,00 m/s (khớp!)</div>
</div>`,
            explainHtml: `<p>Hai đầu B và C có cùng vận tốc dọc thanh <code>3,00 m/s</code>, khẳng định độ chính xác tuyệt đối.</p>`
          }
        ],
        answer: "<span class=\"math\">v<sub>C</sub> = 4,24 m/s (xuống); &nbsp; &omega;<sub>BC</sub> = 2,00 rad/s (CW)</span>",
        trap: "Nhầm con chạy C đi lên hoặc không nhận ra IC &equiv; A làm giải vòng vèo tốn thời gian."
      },
      {
        id: "6-11",
        title: "(Mở rộng) Bánh xe lăn không trượt trên sàn ngang",
        topic: "Lăn không trượt",
        unitSystem: "SI",
        statement: "Bánh xe bán kính <span class=\"math\">R = 0,30 m</span> lăn không trượt sang phải với <span class=\"math\">v<sub>O</sub> = 3 m/s</span>, <span class=\"math\">a<sub>O</sub> = 1,5 m/s<sup>2</sup></span>. Tìm &omega;, &alpha; và vận tốc, gia tốc tại đỉnh A, điểm tiếp xúc C và biên phải B.",
        steps: [
          {
            title: "Bước 1 — Đọc đề, chốt hệ đơn vị &amp; hệ trục Oxy tại tâm O",
            html: `<div class="math-lines">
  <div class="math-line">Hệ đơn vị: SI (m, s) &nbsp;|&nbsp; R = 0,30 m; &nbsp; <span class="vec">v</span><sub>O</sub> = 3,00<span class="vec">i</span> m/s; &nbsp; <span class="vec">a</span><sub>O</sub> = 1,50<span class="vec">i</span> m/s<sup>2</sup></div>
  <div class="math-line">Quy ước: +x sang phải (<span class="vec">i</span>), +y lên (<span class="vec">j</span>), CCW là +<span class="vec">k</span> &rArr; quay CW mang dấu âm (&minus;<span class="vec">k</span>)</div>
</div>`,
            explainHtml: `<p>Bánh xe lăn sang phải trên sàn ngang thì vành bánh phải quay <strong>cùng chiều kim đồng hồ (CW)</strong>. Trong hệ trục chuẩn tay phải <code>(i, j, k)</code>, CW tương ứng <code>&omega;<sub>z</sub> &lt; 0</code> và <code>&alpha;<sub>z</sub> &lt; 0</code>.</p>`
          },
          {
            title: "Bước 2 — Điều kiện lăn không trượt &amp; công thức chuyển động song phẳng",
            html: `<p>Vì bánh xe <strong>lăn không trượt</strong> trên sàn phẳng, tâm O đi ngang nên <span class="math">&omega; = v<sub>O</sub>/R</span> và <span class="math">&alpha; = a<sub>O</sub>/R</span> (cùng chiều CW). Với mọi điểm P trên bánh xe, ta dùng công thức tương đối so với tâm O:</p>
<div class="math-lines">
  <div class="math-line"><span class="vec">v</span><sub>P</sub> = <span class="vec">v</span><sub>O</sub> + <span class="vec">&omega;</span>&times;<span class="vec">r</span><sub>P/O</sub>; &nbsp;&nbsp;&nbsp; <span class="vec">a</span><sub>P</sub> = <span class="vec">a</span><sub>O</sub> + <span class="vec">&alpha;</span>&times;<span class="vec">r</span><sub>P/O</sub> &minus; &omega;<sup>2</sup><span class="vec">r</span><sub>P/O</sub></div>
</div>`,
            explainHtml: `<p>Nhớ mẹo tích có hướng 2D: <code>(c<span class="vec">k</span>)&times;(x<span class="vec">i</span> + y<span class="vec">j</span>) = (&minus;cy)<span class="vec">i</span> + (cx)<span class="vec">j</span></code>. Áp dụng đều cho 3 điểm A, C, B thì không bao giờ sai dấu!</p>`
          },
          {
            title: "Bước 3 — Bảng kê tọa độ &amp; thành phần tại 3 điểm A, C, B",
            html: `<div class="force-table-wrap">
  <table class="force-table">
    <thead>
      <tr>
        <th>Điểm</th>
        <th><span class="vec">r</span><sub>P/O</sub> (m)</th>
        <th><span class="vec">v</span><sub>P</sub> (m/s)</th>
        <th><span class="vec">a</span><sub>P</sub> (m/s<sup>2</sup>)</th>
        <th>Độ lớn a<sub>P</sub></th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>C (tiếp đất)</strong></td>
        <td>(0; &minus;0,30)</td>
        <td class="num-col">(0; 0)</td>
        <td class="num-col">(0; +30,0)</td>
        <td class="num-col">30,0 m/s<sup>2</sup></td>
      </tr>
      <tr>
        <td><strong>A (đỉnh cao)</strong></td>
        <td>(0; +0,30)</td>
        <td class="num-col">(+6,00; 0)</td>
        <td class="num-col">(+3,00; &minus;30,0)</td>
        <td class="num-col">30,1 m/s<sup>2</sup></td>
      </tr>
      <tr>
        <td><strong>B (biên phải)</strong></td>
        <td>(+0,30; 0)</td>
        <td class="num-col">(+3,00; &minus;3,00)</td>
        <td class="num-col">(&minus;28,5; &minus;1,50)</td>
        <td class="num-col">28,5 m/s<sup>2</sup></td>
      </tr>
    </tbody>
  </table>
</div>`,
            explainHtml: `<p>Nhìn dòng C: thành phần gia tốc tiếp tuyến <code>&minus;1,5<span class="vec">i</span></code> triệt tiêu đúng <code>a<sub>O</sub> = +1,5<span class="vec">i</span></code>, nhưng thành phần hướng tâm <code>&minus;&omega;<sup>2</sup><span class="vec">r</span><sub>C/O</sub> = +30<span class="vec">j</span></code> vẫn còn nguyên hướng thẳng lên tâm O!</p>`
          },
          {
            title: "Bước 4 — Thiết lập phương trình, thế số &amp; biến đổi từng dòng",
            html: `<div class="math-lines">
  <div class="math-line">&omega; = <span class="frac"><span class="num">3,00</span><span class="den">0,30</span></span> = 10,0 rad/s (CW, <span class="vec">&omega;</span> = &minus;10<span class="vec">k</span>); &nbsp;&nbsp; &alpha; = <span class="frac"><span class="num">1,50</span><span class="den">0,30</span></span> = 5,00 rad/s<sup>2</sup> (CW, <span class="vec">&alpha;</span> = &minus;5<span class="vec">k</span>)</div>
  <div class="math-line"><strong>Điểm C(0; &minus;0,3):</strong> &nbsp; <span class="vec">v</span><sub>C</sub> = 3<span class="vec">i</span> + (&minus;10<span class="vec">k</span>)&times;(&minus;0,3<span class="vec">j</span>) = 3<span class="vec">i</span> &minus; 3<span class="vec">i</span> = 0</div>
  <div class="math-line"><span class="vec">a</span><sub>C</sub> = 1,5<span class="vec">i</span> + (&minus;5<span class="vec">k</span>)&times;(&minus;0,3<span class="vec">j</span>) &minus; 10<sup>2</sup>(&minus;0,3<span class="vec">j</span>) = (1,5 &minus; 1,5)<span class="vec">i</span> + 30<span class="vec">j</span> = +30,0<span class="vec">j</span> m/s<sup>2</sup></div>
  <div class="math-line"><strong>Điểm A(0; +0,3):</strong> &nbsp; <span class="vec">v</span><sub>A</sub> = 3<span class="vec">i</span> + 3<span class="vec">i</span> = +6,00<span class="vec">i</span> m/s; &nbsp; <span class="vec">a</span><sub>A</sub> = (1,5 + 1,5)<span class="vec">i</span> &minus; 30<span class="vec">j</span> = 3,00<span class="vec">i</span> &minus; 30,0<span class="vec">j</span> &rArr; a<sub>A</sub> = <span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">3<sup>2</sup> + 30<sup>2</sup></span></span> = 30,15 &approx; 30,1 m/s<sup>2</sup></div>
  <div class="math-line"><strong>Điểm B(+0,3; 0):</strong> &nbsp; <span class="vec">v</span><sub>B</sub> = 3<span class="vec">i</span> &minus; 3<span class="vec">j</span> &rArr; v<sub>B</sub> = 3<span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">2</span></span> = 4,24 m/s; &nbsp; <span class="vec">a</span><sub>B</sub> = (1,5 &minus; 30)<span class="vec">i</span> &minus; 1,5<span class="vec">j</span> = &minus;28,5<span class="vec">i</span> &minus; 1,5<span class="vec">j</span> &rArr; a<sub>B</sub> = <span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">28,5<sup>2</sup> + 1,5<sup>2</sup></span></span> = 28,54 &approx; 28,5 m/s<sup>2</sup></div>
</div>`,
            explainHtml: `<p>Mọi số hạng <code>&minus;&omega;<sup>2</sup><span class="vec">r</span><sub>P/O</sub></code> luôn hướng từ P <strong>vào tâm O</strong> với độ lớn <code>10<sup>2</sup> &times; 0,30 = 30,0 m/s<sup>2</sup></code>.</p>`
          },
          {
            title: "Bước 5 — Kết luận &amp; kiểm chứng bằng Tâm vận tốc tức thời I",
            html: `<div class="math-lines">
  <div class="math-line"><strong>Đáp số:</strong> &nbsp; v<sub>C</sub> = 0, a<sub>C</sub> = 30,0 m/s<sup>2</sup> (lên); &nbsp; v<sub>A</sub> = 6,00 m/s, a<sub>A</sub> = 30,1 m/s<sup>2</sup>; &nbsp; v<sub>B</sub> = 4,24 m/s, a<sub>B</sub> = 28,5 m/s<sup>2</sup></div>
  <div class="math-line"><strong>Kiểm chứng Tâm I &equiv; C:</strong> &nbsp; v<sub>A</sub> = &omega;&middot;AC = 10(0,60) = 6,00 m/s; &nbsp; v<sub>B</sub> = &omega;&middot;BC = 10(0,30<span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">2</span></span>) = 4,24 m/s (khớp!)</div>
</div>`,
            explainHtml: `<p>Vì <code>v<sub>C</sub> = 0</code> nên C là Tâm vận tốc tức thời: vận tốc của mọi điểm tỷ lệ thuận với khoảng cách tới C (<code>AC = 2R</code> nên <code>v<sub>A</sub> = 2v<sub>O</sub></code>, còn <code>a<sub>C</sub></code> vẫn khác 0!).</p>`
          }
        ],
        answer: "<span class=\"math\">v<sub>C</sub>=0, a<sub>C</sub>=30,0 m/s<sup>2</sup> (lên); v<sub>A</sub>=6,00 m/s, a<sub>A</sub>=30,1 m/s<sup>2</sup>; v<sub>B</sub>=4,24 m/s, a<sub>B</sub>=28,5 m/s<sup>2</sup></span>",
        trap: "Tưởng nhầm điểm tiếp xúc C có v<sub>C</sub> = 0 nên gia tốc a<sub>C</sub> cũng bằng 0."
      },
      {
        id: "6-12",
        title: "(Mở rộng) Phân tích gia tốc song phẳng (Thanh trượt AB)",
        topic: "Gia tốc song phẳng",
        unitSystem: "SI",
        statement: "Thanh AB dài <span class=\"math\">L = 2 m</span> trượt có đầu A tựa tường đứng, đầu B trượt sang phải trên sàn với <span class=\"math\">v<sub>B</sub> = 4 m/s</span> không đổi (<span class=\"math\">a<sub>B</sub> = 0</span>) tại góc <span class=\"math\">&theta; = 30&deg;</span>. Tìm gia tốc góc &alpha;<sub>AB</sub> và gia tốc a<sub>A</sub>.",
        steps: [
          {
            title: "Bước 1 — Đọc đề &amp; giải nhanh vận tốc góc bằng Tâm I",
            html: `<div class="math-lines">
  <div class="math-line">Hệ đơn vị: SI (m, s) &nbsp;|&nbsp; L = 2,00 m; &nbsp; &theta; = 30&deg; &rArr; A(0; 1,00), &nbsp; B(<span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">3</span></span>; 0)</div>
  <div class="math-line">Tâm I(<span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">3</span></span>; 1,00) &rArr; r<sub>B/I</sub> = 1,00 m &rArr; &omega;<sub>AB</sub> = v<sub>B</sub>/r<sub>B/I</sub> = 4,00 rad/s (CCW); &nbsp; v<sub>A</sub> = 4<span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">3</span></span> m/s (xuống)</div>
  <div class="math-line">Giả thiết gia tốc: &nbsp; <span class="vec">a</span><sub>B</sub> = 0; &nbsp;&nbsp; đầu A chỉ chạy dọc trục y &rArr; a<sub>Ax</sub> = 0, &nbsp; <span class="vec">a</span><sub>A</sub> = a<sub>Ay</sub><span class="vec">j</span></div>
</div>`,
            explainHtml: `<p>Muốn giải bài toán <strong>gia tốc song phẳng</strong>, bước bắt buộc trước đó luôn là biết chính xác <code>&omega;<sub>AB</sub></code> từ bài toán vận tốc (vì có số hạng <code>&minus;&omega;<sub>AB</sub><sup>2</sup><span class="vec">r</span><sub>A/B</sub></code>).</p>`
          },
          {
            title: "Bước 2 — Chọn gốc B &amp; thiết lập phương trình gia tốc tương đối",
            html: `<p>Chọn điểm đã biết rõ gia tốc là <strong>B</strong> (<span class="math"><span class="vec">a</span><sub>B</sub> = 0</span>) làm gốc, đặt ẩn <span class="math"><span class="vec">&alpha;</span><sub>AB</sub> = &alpha;<sub>AB</sub><span class="vec">k</span></span> (giả sử CCW dương) và <span class="math"><span class="vec">a</span><sub>A</sub> = a<sub>Ay</sub><span class="vec">j</span></span>. Viết phương trình:</p>
<div class="math-lines">
  <div class="math-line"><span class="vec">a</span><sub>A</sub> = <span class="vec">a</span><sub>B</sub> + <span class="vec">&alpha;</span><sub>AB</sub>&times;<span class="vec">r</span><sub>A/B</sub> &minus; &omega;<sub>AB</sub><sup>2</sup><span class="vec">r</span><sub>A/B</sub></div>
  <div class="math-line">Trong đó véctơ từ B sang A: &nbsp; <span class="vec">r</span><sub>A/B</sub> = <span class="vec">r</span><sub>A</sub> &minus; <span class="vec">r</span><sub>B</sub> = &minus;<span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">3</span></span><span class="vec">i</span> + 1<span class="vec">j</span> (m)</div>
</div>`,
            explainHtml: `<p>Rất hay nhầm chiều <code><span class="vec">r</span><sub>A/B</sub></code>: đọc là "<strong>vị trí A đối với B</strong>", tức mũi tên xuất phát từ <code>B</code> hướng tới <code>A</code>, nên lấy tọa độ <code>A &minus; B</code>.</p>`
          },
          {
            title: "Bước 3 — Bảng kê từng số hạng gia tốc theo 2 trục (Ox, Oy)",
            html: `<div class="force-table-wrap">
  <table class="force-table">
    <thead>
      <tr>
        <th>Số hạng</th>
        <th>Biểu thức véctơ</th>
        <th>Thành phần x (<span class="vec">i</span>)</th>
        <th>Thành phần y (<span class="vec">j</span>)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong><span class="vec">a</span><sub>B</sub></strong></td>
        <td>0 (đề cho v<sub>B</sub> không đổi)</td>
        <td class="num-col">0</td>
        <td class="num-col">0</td>
      </tr>
      <tr>
        <td><strong><span class="vec">&alpha;</span><sub>AB</sub>&times;<span class="vec">r</span><sub>A/B</sub></strong></td>
        <td>&alpha;<sub>AB</sub><span class="vec">k</span>&times;(&minus;&radic;3<span class="vec">i</span> + <span class="vec">j</span>)</td>
        <td class="num-col">&minus;&alpha;<sub>AB</sub></td>
        <td class="num-col">&minus;&radic;3&middot;&alpha;<sub>AB</sub></td>
      </tr>
      <tr>
        <td><strong>&minus;&omega;<sub>AB</sub><sup>2</sup><span class="vec">r</span><sub>A/B</sub></strong></td>
        <td>&minus;16(&minus;&radic;3<span class="vec">i</span> + <span class="vec">j</span>)</td>
        <td class="num-col">+16&radic;3</td>
        <td class="num-col">&minus;16</td>
      </tr>
      <tr>
        <td><strong>Vế trái <span class="vec">a</span><sub>A</sub></strong></td>
        <td>a<sub>Ay</sub><span class="vec">j</span></td>
        <td class="num-col">0</td>
        <td class="num-col">a<sub>Ay</sub></td>
      </tr>
    </tbody>
  </table>
</div>`,
            explainHtml: `<p>Nhìn bảng dấu: phương <code>Ox</code> chỉ chứa đúng <strong>1 ẩn</strong> <code>&alpha;<sub>AB</sub></code> nên giải ra trước ngay lập tức; sau đó thế vào phương <code>Oy</code> tìm <code>a<sub>Ay</sub></code>.</p>`
          },
          {
            title: "Bước 4 — Cân bằng từng thành phần &amp; biến đổi từng dòng",
            html: `<div class="math-lines">
  <div class="math-line">Chiếu Ox: &nbsp; 0 = &minus;&alpha;<sub>AB</sub> + 16<span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">3</span></span> &rArr; &alpha;<sub>AB</sub> = +16<span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">3</span></span> = 27,71 &approx; 27,7 rad/s<sup>2</sup> (CCW)</div>
  <div class="math-line">Chiếu Oy: &nbsp; a<sub>Ay</sub> = &minus;<span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">3</span></span>&middot;&alpha;<sub>AB</sub> &minus; 16 = &minus;<span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">3</span></span>(16<span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">3</span></span>) &minus; 16 = &minus;48 &minus; 16 = &minus;64,0 m/s<sup>2</sup></div>
</div>`,
            explainHtml: `<p>Dấu dương của <code>&alpha;<sub>AB</sub></code> chứng tỏ giả sử CCW đúng. Dấu âm của <code>a<sub>Ay</sub></code> cho biết đầu A đang gia tốc mạnh <strong>64,0 m/s<sup>2</sup> thẳng xuống dưới</strong>.</p>`
          },
          {
            title: "Bước 5 — Kết luận &amp; kiểm chứng chéo bằng đạo hàm ràng buộc",
            html: `<div class="math-lines">
  <div class="math-line"><strong>Đáp số:</strong> &nbsp; &alpha;<sub>AB</sub> = 27,7 rad/s<sup>2</sup> (CCW); &nbsp;&nbsp; a<sub>A</sub> = 64,0 m/s<sup>2</sup> (hướng xuống)</div>
  <div class="math-line"><strong>Kiểm chứng ràng buộc x<sub>B</sub><sup>2</sup> + y<sub>A</sub><sup>2</sup> = L<sup>2</sup>:</strong> &nbsp; Đạo hàm 2 lần &rArr; v<sub>Bx</sub><sup>2</sup> + x<sub>B</sub>a<sub>Bx</sub> + v<sub>Ay</sub><sup>2</sup> + y<sub>A</sub>a<sub>Ay</sub> = 0</div>
  <div class="math-line">4<sup>2</sup> + 0 + (&minus;4<span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">3</span></span>)<sup>2</sup> + 1&middot;a<sub>Ay</sub> = 0 &rArr; 16 + 48 + a<sub>Ay</sub> = 0 &rArr; a<sub>Ay</sub> = &minus;64,0 m/s<sup>2</sup> (khớp tuyệt đối!)</div>
</div>`,
            explainHtml: `<p>Kiểm chứng bằng phương trình hình học thuần túy cho đúng <code>&minus;64,0 m/s<sup>2</sup></code> không lệch một chữ số nào.</p>`
          }
        ],
        answer: "<span class=\"math\">&alpha;<sub>AB</sub> = 27,7 rad/s<sup>2</sup> (CCW); &nbsp; a<sub>A</sub> = 64,0 m/s<sup>2</sup> (hướng xuống)</span>",
        trap: "Thiếu dấu trừ ở số hạng gia tốc hướng tâm &minus;&omega;<sup>2</sup><span class=\"vec\">r</span><sub>A/B</sub>."
      },
      {
        id: "6-13",
        title: "(Mở rộng) Chuyển động phức hợp &amp; Coriolis (Con trượt đi ra)",
        topic: "Coriolis",
        unitSystem: "SI",
        statement: "Thanh OA quay CCW với <span class=\"math\">&omega; = 4 rad/s</span>, <span class=\"math\">&alpha; = 2 rad/s<sup>2</sup></span>. Con trượt M ở <span class=\"math\">r = 0,5 m</span> trượt dọc thanh đi ra xa O với <span class=\"math\">v<sub>r</sub> = 1,5 m/s</span>, <span class=\"math\">a<sub>r</sub> = 3 m/s<sup>2</sup></span>. Tìm v<sub>a</sub> và a<sub>a</sub>.",
        steps: [
          {
            title: "Bước 1 — Đọc đề, chốt hệ đơn vị &amp; tách hai chuyển động",
            html: `<div class="math-lines">
  <div class="math-line">Hệ đơn vị: SI (m, rad, s) &nbsp;|&nbsp; Bán kính tức thời: r = 0,50 m</div>
  <div class="math-line"><strong>Chuyển động theo (thanh OA quay CCW):</strong> &nbsp; &omega; = 4,00 rad/s; &nbsp; &alpha; = 2,00 rad/s<sup>2</sup></div>
  <div class="math-line"><strong>Chuyển động tương đối (con trượt M đi ra xa O):</strong> &nbsp; v<sub>r</sub> = 1,50 m/s; &nbsp; a<sub>r</sub> = 3,00 m/s<sup>2</sup></div>
</div>`,
            explainHtml: `<p>Nhận diện ngay dấu hiệu bài toán <strong>chuyển động phức hợp có gia tốc Coriolis</strong>: có một con trượt (M) chuyển động tương đối trên một vật khác đang quay (thanh OA).</p>`
          },
          {
            title: "Bước 2 — Chọn hệ trục cực gắn thanh &amp; quy tắc xoay 90&deg; Coriolis",
            html: `<p>Gắn hệ trục trực chuẩn <span class="math">(<span class="vec">e</span><sub>r</sub>, <span class="vec">e</span><sub>&theta;</sub>)</span> tại M: <span class="math">+<span class="vec">e</span><sub>r</sub></span> hướng dọc thanh ra xa O, <span class="math">+<span class="vec">e</span><sub>&theta;</sub></span> vuông góc hướng theo chiều quay <strong>CCW</strong>. Chiều gia tốc Coriolis <span class="math"><span class="vec">a</span><sub>C</sub> = 2<span class="vec">&omega;</span>&times;<span class="vec">v</span><sub>r</sub></span> xác định nhanh bằng cách <strong>xoay <span class="vec">v</span><sub>r</sub> (<span class="math">+<span class="vec">e</span><sub>r</sub></span>) một góc 90&deg; theo chiều quay CCW &rArr; hướng <span class="math">+<span class="vec">e</span><sub>&theta;</sub></span></strong>.</p>`,
            explainHtml: `<p>Với bài toán phẳng, hệ trục <code>(<span class="vec">e</span><sub>r</sub>, <span class="vec">e</span><sub>&theta;</sub>)</code> luôn gọn gấp đôi trục <code>(x, y)</code> vì góc giữa thanh và phương ngang không cần biết trước!</p>`
          },
          {
            title: "Bước 3 — Bảng kê 2 thành phần vận tốc &amp; 4 thành phần gia tốc",
            html: `<div class="force-table-wrap">
  <table class="force-table">
    <thead>
      <tr>
        <th>Thành phần</th>
        <th>Công thức</th>
        <th>Trục <span class="vec">e</span><sub>r</sub> (ra xa O)</th>
        <th>Trục <span class="vec">e</span><sub>&theta;</sub> (theo CCW)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong><span class="vec">v</span><sub>r</sub></strong> (tương đối)</td>
        <td>v<sub>r</sub> dọc thanh</td>
        <td class="num-col">+1,50</td>
        <td class="num-col">0</td>
      </tr>
      <tr>
        <td><strong><span class="vec">v</span><sub>e</sub></strong> (theo)</td>
        <td>&omega;&middot;r</td>
        <td class="num-col">0</td>
        <td class="num-col">+2,00</td>
      </tr>
      <tr>
        <td><strong><span class="vec">a</span><sub>e</sub><sup>n</sup></strong> (hướng tâm)</td>
        <td>&minus;&omega;<sup>2</sup>&middot;r (về O)</td>
        <td class="num-col">&minus;8,00</td>
        <td class="num-col">0</td>
      </tr>
      <tr>
        <td><strong><span class="vec">a</span><sub>e</sub><sup>t</sup></strong> (tiếp tuyến)</td>
        <td>+&alpha;&middot;r (theo CCW)</td>
        <td class="num-col">0</td>
        <td class="num-col">+1,00</td>
      </tr>
      <tr>
        <td><strong><span class="vec">a</span><sub>r</sub></strong> (tương đối)</td>
        <td>a<sub>r</sub> dọc thanh</td>
        <td class="num-col">+3,00</td>
        <td class="num-col">0</td>
      </tr>
      <tr>
        <td><strong><span class="vec">a</span><sub>C</sub></strong> (Coriolis)</td>
        <td>2&omega;&middot;v<sub>r</sub> (xoay 90&deg; CCW)</td>
        <td class="num-col">0</td>
        <td class="num-col">+12,0</td>
      </tr>
      <tr>
        <td><strong>Tổng <span class="vec">a</span><sub>a</sub></strong></td>
        <td>Cộng theo từng cột</td>
        <td class="num-col"><strong>&minus;5,00</strong></td>
        <td class="num-col"><strong>+13,0</strong></td>
      </tr>
    </tbody>
  </table>
</div>`,
            explainHtml: `<p>Lập bảng đủ <strong>4 số hạng gia tốc</strong> đảm bảo không bao giờ bỏ sót <code>a<sub>C</sub></code> hay quên dấu trừ của <code>a<sub>e</sub><sup>n</sup></code> khi thanh đang quay nhanh.</p>`
          },
          {
            title: "Bước 4 — Thiết lập phương trình, thế số &amp; biến đổi từng dòng",
            html: `<div class="math-lines">
  <div class="math-line">Vận tốc: &nbsp; v<sub>e</sub> = 4(0,5) = 2,00 m/s &rArr; v<sub>a</sub> = <span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">1,50<sup>2</sup> + 2,00<sup>2</sup></span></span> = <span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">6,25</span></span> = 2,50 m/s</div>
  <div class="math-line">Gia tốc: &nbsp; a<sub>e</sub><sup>n</sup> = &minus;4<sup>2</sup>(0,5) = &minus;8,00; &nbsp; a<sub>e</sub><sup>t</sup> = +2(0,5) = +1,00; &nbsp; a<sub>r</sub> = +3,00 (m/s<sup>2</sup>)</div>
  <div class="math-line">Coriolis: &nbsp; a<sub>C</sub> = 2&omega;v<sub>r</sub> = 2(4)(1,5) = +12,0 m/s<sup>2</sup> (theo +<span class="vec">e</span><sub>&theta;</sub>)</div>
  <div class="math-line">Tổng hợp: &nbsp; a<sub>a,r</sub> = 3,00 &minus; 8,00 = &minus;5,00; &nbsp;&nbsp; a<sub>a,&theta;</sub> = 1,00 + 12,0 = +13,0 (m/s<sup>2</sup>)</div>
  <div class="math-line">a<sub>a</sub> = <span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">(&minus;5,00)<sup>2</sup> + 13,0<sup>2</sup></span></span> = <span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">25 + 169</span></span> = <span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">194</span></span> = 13,93 &approx; 13,9 m/s<sup>2</sup></div>
</div>`,
            explainHtml: `<p>Chú ý gia tốc Coriolis <code>12,0 m/s<sup>2</sup></code> chiếm tỷ trọng lớn nhất trong 4 thành phần — nếu quên hệ số <code>2</code> trong <code>2&omega;v<sub>r</sub></code> thì đáp số sẽ sai hoàn toàn!</p>`
          },
          {
            title: "Bước 5 — Kết luận &amp; kiểm chứng chéo bằng tọa độ cực",
            html: `<div class="math-lines">
  <div class="math-line"><strong>Đáp số:</strong> &nbsp; v<sub>a</sub> = 2,50 m/s; &nbsp; a<sub>C</sub> = 12,0 m/s<sup>2</sup> (+<span class="vec">e</span><sub>&theta;</sub>); &nbsp; a<sub>a</sub> = 13,9 m/s<sup>2</sup></div>
  <div class="math-line"><strong>Kiểm chứng tọa độ cực:</strong> &nbsp; a<sub>r</sub> = <span class="ddot-sym">r</span> &minus; r<span class="dot-sym">&theta;</span><sup>2</sup> = 3 &minus; 0,5(4<sup>2</sup>) = &minus;5,00 m/s<sup>2</sup></div>
  <div class="math-line">a<sub>&theta;</sub> = r<span class="ddot-sym">&theta;</span> + 2<span class="dot-sym">r</span><span class="dot-sym">&theta;</span> = 0,5(2) + 2(1,5)(4) = 1 + 12 = +13,0 m/s<sup>2</sup> (khớp tuyệt đối!)</div>
</div>`,
            explainHtml: `<p>Hai công thức hoàn toàn tương đương: số hạng <code>2<span class="dot-sym">r</span><span class="dot-sym">&theta;</span></code> trong tọa độ cực chính là gia tốc Coriolis <code>2&omega;v<sub>r</sub></code>.</p>`
          }
        ],
        answer: "<span class=\"math\">v<sub>a</sub> = 2,50 m/s; &nbsp; a<sub>C</sub> = 12,0 m/s<sup>2</sup> (+<span class=\"vec\">e</span><sub>&theta;</sub>); &nbsp; a<sub>a</sub> = 13,9 m/s<sup>2</sup></span>",
        trap: "Rất hay quên nhân số 2 trong a<sub>C</sub> = 2&omega;v<sub>r</sub>."
      }
    ]
  }
];
