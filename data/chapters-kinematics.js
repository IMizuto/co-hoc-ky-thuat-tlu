window.TLU_KINEMATICS = [
  {
    id: "ch5",
    code: "Chương 5",
    title: "Động học Chất điểm",
    subtitle: "Chuyển động thẳng, Đề-các 3D, Ném xiên & Hệ tự nhiên (n-t) — 9 bài PDF (C5-1 \u2192 C5-9)",
    theoryHtml: `
      <h3>1. Chuyển động thẳng — Bảng chọn tích phân nhanh</h3>
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th>Đề bài cho</th><th>Công thức dùng ngay</th><th>Lưu ý bắt buộc</th></tr></thead>
          <tbody>
            <tr><td><span class="math">a = f(t)</span></td><td><span class="math">&int;dv = &int;a(t)dt</span> rồi <span class="math">&int;ds = &int;v(t)dt</span></td><td>Không dùng <span class="math">v = v<sub>0</sub> + at</span> khi a phụ thuộc t</td></tr>
            <tr><td><span class="math">a = f(v)</span></td><td><span class="math">dt = dv/a(v)</span> hoặc <span class="math">ds = v&middot;dv/a(v)</span></td><td>Khử t bằng <span class="math">a&middot;ds = v&middot;dv</span></td></tr>
            <tr><td><span class="math">a = f(s)</span></td><td><span class="math">&frac12;(v<sup>2</sup> &minus; v<sub>0</sub><sup>2</sup>) = &int;a(s)ds</span></td><td>Chú ý cộng điều kiện đầu <span class="math">v<sub>0</sub>, s<sub>0</sub></span></td></tr>
          </tbody>
        </table>
      </div>
      <h3>2. Hệ Đề-các 3D, Ném xiên &amp; Hệ tự nhiên (n, t)</h3>
      <ul>
        <li><strong>Đề-các:</strong> <span class="math"><span class="vec">v</span> = <span class="dot-sym">x</span><span class="vec">i</span> + <span class="dot-sym">y</span><span class="vec">j</span> + <span class="dot-sym">z</span><span class="vec">k</span></span>; <span class="math"><span class="vec">a</span> = <span class="ddot-sym">x</span><span class="vec">i</span> + <span class="ddot-sym">y</span><span class="vec">j</span> + <span class="ddot-sym">z</span><span class="vec">k</span></span>. Nếu có quỹ đạo <span class="math">F(x, y) = 0</span>, đạo hàm hai vế theo t (Chain Rule).</li>
        <li><strong>Ném xiên:</strong> <span class="math">x = x<sub>0</sub> + (v<sub>0</sub>cos&theta;)t</span>; <span class="math">y = y<sub>0</sub> + (v<sub>0</sub>sin&theta;)t &minus; &frac12;gt<sup>2</sup></span> (chú ý <span class="math">g = 32,2 ft/s<sup>2</sup></span> nếu dùng ft!).</li>
        <li><strong>Hệ tự nhiên (n, t):</strong> Trục <strong>+t</strong> cùng chiều <span class="math"><span class="vec">v</span></span>; trục <strong>+n</strong> hướng vào tâm cong. <span class="math">a<sub>t</sub> = <span class="dot-sym">v</span></span>, <span class="math">a<sub>n</sub> = v<sup>2</sup>/&rho;</span>, <span class="math">a = <span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">a<sub>t</sub><sup>2</sup> + a<sub>n</sub><sup>2</sup></span></span></span>.</li>
      </ul>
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
    subtitle: "Quay cố định, Lăn không trượt, Tâm I & Gia tốc Coriolis — 8 bài bổ sung (6-1 \u2192 6-8)",
    theoryHtml: `
      <h3>1. Quay quanh trục cố định &amp; Chuyển động song phẳng</h3>
      <ul>
        <li><strong>Quay cố định:</strong> <span class="math">v<sub>P</sub> = &omega;r</span>, <span class="math">a<sub>t</sub> = &alpha;r</span>, <span class="math">a<sub>n</sub> = &omega;<sup>2</sup>r</span>; đổi tốc độ: <span class="math">1 rpm = <span class="frac"><span class="num">2&pi;</span><span class="den">60</span></span> rad/s</span>. Ăn khớp bánh răng: <span class="math">&omega;<sub>A</sub>r<sub>A</sub> = &omega;<sub>B</sub>r<sub>B</sub></span>.</li>
        <li><strong>Song phẳng:</strong> <span class="math"><span class="vec">v</span><sub>B</sub> = <span class="vec">v</span><sub>A</sub> + <span class="vec">&omega;</span>&times;<span class="vec">r</span><sub>B/A</sub></span>; <span class="math"><span class="vec">a</span><sub>B</sub> = <span class="vec">a</span><sub>A</sub> + <span class="vec">&alpha;</span>&times;<span class="vec">r</span><sub>B/A</sub> &minus; &omega;<sup>2</sup><span class="vec">r</span><sub>B/A</sub></span>.</li>
        <li><strong>Tâm vận tốc tức thời (IC):</strong> Dựng 2 đường vuông góc với <span class="math"><span class="vec">v</span><sub>A</sub></span> và <span class="math"><span class="vec">v</span><sub>B</sub></span> &rarr; giao điểm là Tâm I (<span class="math">&omega; = v<sub>A</sub>/r<sub>A/I</sub> = v<sub>B</sub>/r<sub>B/I</sub></span>). Nếu 2 đường vuông góc song song &rArr; I ở &infin; (<span class="math">&omega; = 0</span>, tịnh tiến tức thời).</li>
      </ul>
      <h3>2. Chuyển động Phức hợp &amp; Quy tắc 2 giây tìm chiều Coriolis</h3>
      <span class="math-block"><span class="vec">v</span><sub>a</sub> = <span class="vec">v</span><sub>e</sub> + <span class="vec">v</span><sub>r</sub>; &nbsp;&nbsp;&nbsp; <span class="vec">a</span><sub>a</sub> = <span class="vec">a</span><sub>e</sub><sup>n</sup> + <span class="vec">a</span><sub>e</sub><sup>t</sup> + <span class="vec">a</span><sub>r</sub> + <span class="vec">a</span><sub>C</sub></span>
      <p><strong>Gia tốc Coriolis:</strong> Độ lớn <span class="math">a<sub>C</sub> = 2&omega;v<sub>r</sub></span> (bài toán phẳng). Để xác định chiều: <strong>xoay véctơ <span class="vec">v</span><sub>r</sub> một góc 90&deg; theo đúng chiều quay của <span class="vec">&omega;</span></strong>.</p>
    `,
    problems: [
      {
        id: "6-1",
        title: "Bánh đà quay quanh trục cố định",
        topic: "Quay cố định",
        unitSystem: "SI",
        statement: "Bánh đà quay từ <span class=\"math\">&omega;<sub>0</sub> = 2 rad/s</span> với <span class=\"math\">&alpha; = 3 rad/s<sup>2</sup></span> không đổi trong <span class=\"math\">t = 4 s</span>. Tính &omega;, &theta; (rad và vòng), và vận tốc, gia tốc tại điểm P cách tâm <span class=\"math\">r = 0,25 m</span>.",
        steps: [
          {
            title: "Bước 1 — Đọc đề, chốt hệ đơn vị &amp; dữ kiện ban đầu",
            html: `<div class="math-lines">
  <div class="math-line">Hệ đơn vị: SI (m, rad, s) &nbsp;|&nbsp; &omega;<sub>0</sub> = 2,00 rad/s; &nbsp; &alpha; = 3,00 rad/s<sup>2</sup> (hằng số)</div>
  <div class="math-line">Thời gian khảo sát: t = 4,00 s; &nbsp;&nbsp; bán kính điểm P: r = 0,25 m</div>
  <div class="math-line">Yêu cầu: &omega;, &theta; (rad và vòng), v<sub>P</sub>, a<sub>t</sub>, a<sub>n</sub>, a<sub>P</sub></div>
</div>`,
            explainHtml: `<p>Mọi công thức <code>v = &omega;r</code>, <code>a<sub>t</sub> = &alpha;r</code>, <code>a<sub>n</sub> = &omega;<sup>2</sup>r</code> đều bắt buộc dùng đơn vị góc là <strong>radian</strong> (không dùng độ hay rpm trực tiếp).</p>`
          },
          {
            title: "Bước 2 — Nhận dạng chuyển động quay biến đổi đều quanh trục cố định",
            html: `<p>Vì <span class="math">&alpha; = 3 rad/s<sup>2</sup> = hằng số</span> nên bánh đà <strong>quay nhanh dần đều</strong>. Điểm <span class="math">P</span> vạch đường tròn bán kính <span class="math">r = 0,25 m</span> nên vận tốc tiếp tuyến quỹ đạo, còn gia tốc tách thành 2 thành phần vuông góc: <span class="math">a<sub>t</sub></span> (tiếp tuyến) và <span class="math">a<sub>n</sub></span> (hướng vào tâm O).</p>`,
            explainHtml: `<p>Chú ý sự song song giữa chuyển động thẳng biến đổi đều và quay biến đổi đều: thay <code>(s, v, a)</code> lần lượt bằng <code>(&theta;, &omega;, &alpha;)</code> là được ngay bộ 3 công thức.</p>`
          },
          {
            title: "Bước 3 — Bảng kê đại lượng góc &amp; đại lượng dài tại P (t = 4 s)",
            html: `<div class="force-table-wrap">
  <table class="force-table">
    <thead>
      <tr>
        <th>Nhóm</th>
        <th>Đại lượng</th>
        <th>Công thức</th>
        <th>Kết quả</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Góc</strong></td>
        <td>&omega;, &theta;, N</td>
        <td>&omega;<sub>0</sub> + &alpha;t; &nbsp; &omega;<sub>0</sub>t + &frac12;&alpha;t<sup>2</sup>; &nbsp; &theta;/2&pi;</td>
        <td class="num-col">14,0 rad/s; 32,0 rad; 5,09 vòng</td>
      </tr>
      <tr>
        <td><strong>Dài tại P</strong></td>
        <td>v<sub>P</sub>, a<sub>t</sub></td>
        <td>&omega;&middot;r; &nbsp; &alpha;&middot;r</td>
        <td class="num-col">3,50 m/s; 0,750 m/s<sup>2</sup></td>
      </tr>
      <tr>
        <td><strong>Hướng tâm</strong></td>
        <td>a<sub>n</sub></td>
        <td>&omega;<sup>2</sup>&middot;r</td>
        <td class="num-col">49,0 m/s<sup>2</sup></td>
      </tr>
    </tbody>
  </table>
</div>`,
            explainHtml: `<p>Đổi sang số vòng phải chia cho <code>2&pi;</code> (vì 1 vòng quay đúng bằng <code>2&pi; rad</code>), tuyệt đối không chia cho <code>360</code>.</p>`
          },
          {
            title: "Bước 4 — Thiết lập phương trình, thế số &amp; biến đổi từng dòng",
            html: `<div class="math-lines">
  <div class="math-line">&omega; = &omega;<sub>0</sub> + &alpha;&middot;t = 2 + 3(4) = 14,0 rad/s</div>
  <div class="math-line">&theta; = &omega;<sub>0</sub>&middot;t + &frac12;&alpha;&middot;t<sup>2</sup> = 2(4) + &frac12;(3)(4<sup>2</sup>) = 8 + 24 = 32,0 rad &rArr; N = <span class="frac"><span class="num">32,0</span><span class="den">2&pi;</span></span> = 5,093 &approx; 5,09 vòng</div>
  <div class="math-line">v<sub>P</sub> = &omega;&middot;r = 14(0,25) = 3,50 m/s; &nbsp;&nbsp; a<sub>t</sub> = &alpha;&middot;r = 3(0,25) = 0,750 m/s<sup>2</sup></div>
  <div class="math-line">a<sub>n</sub> = &omega;<sup>2</sup>&middot;r = 14<sup>2</sup>(0,25) = 196(0,25) = 49,0 m/s<sup>2</sup></div>
  <div class="math-line">a<sub>P</sub> = <span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">0,75<sup>2</sup> + 49,0<sup>2</sup></span></span> = <span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">0,5625 + 2401</span></span> = 49,006 &approx; 49,0 m/s<sup>2</sup></div>
</div>`,
            explainHtml: `<p>Khi làm tròn 3 chữ số có nghĩa, vì <code>a<sub>n</sub> = 49,0 m/s<sup>2</sup></code> lớn gấp hơn 65 lần <code>a<sub>t</sub> = 0,750 m/s<sup>2</sup></code> nên <code>a<sub>P</sub> = 49,006</code> làm tròn vẫn là <strong>49,0 m/s<sup>2</sup></strong>.</p>`
          },
          {
            title: "Bước 5 — Kết luận &amp; kiểm chứng chéo",
            html: `<div class="math-lines">
  <div class="math-line"><strong>Đáp số:</strong> &nbsp; &omega; = 14,0 rad/s; &nbsp; &theta; = 32,0 rad (5,09 vòng); &nbsp; v<sub>P</sub> = 3,50 m/s; &nbsp; a<sub>t</sub> = 0,750 m/s<sup>2</sup>; &nbsp; a<sub>n</sub> = 49,0 m/s<sup>2</sup>; &nbsp; a<sub>P</sub> = 49,0 m/s<sup>2</sup></div>
  <div class="math-line"><strong>Kiểm chứng:</strong> &nbsp; &omega;<sup>2</sup> &minus; &omega;<sub>0</sub><sup>2</sup> = 14<sup>2</sup> &minus; 2<sup>2</sup> = 192 = 2&alpha;&theta; = 2(3)(32) (khớp!)</div>
  <div class="math-line"><strong>Kiểm chứng a<sub>n</sub>:</strong> &nbsp; a<sub>n</sub> = v<sub>P</sub><sup>2</sup>/r = 3,5<sup>2</sup>/0,25 = 12,25/0,25 = 49,0 m/s<sup>2</sup> (khớp!)</div>
</div>`,
            explainHtml: `<p>Kiểm tra chéo bằng <code>v<sub>P</sub><sup>2</sup>/r</code> khẳng định ta tính đồng thời đúng cả <code>&omega;</code> lẫn <code>v<sub>P</sub></code> và <code>a<sub>n</sub></code>.</p>`
          }
        ],
        answer: "<span class=\"math\">&omega; = 14,0 rad/s; &theta; = 32,0 rad (5,09 vòng); v<sub>P</sub> = 3,50 m/s; a<sub>P</sub> = 49,0 m/s<sup>2</sup></span>",
        trap: "Đổi số vòng phải chia cho 2&pi;, không chia cho 360."
      },
      {
        id: "6-2",
        title: "Bánh răng ăn khớp ngoài &amp; Trống tời nâng vật M",
        topic: "Truyền động bánh răng",
        unitSystem: "SI",
        statement: "Bánh răng A (<span class=\"math\">r<sub>A</sub> = 0,10 m</span>) khởi động từ nghỉ với <span class=\"math\">&alpha;<sub>A</sub> = 4 rad/s<sup>2</sup></span> (CCW), ăn khớp ngoài bánh B (<span class=\"math\">r<sub>B</sub> = 0,25 m</span>) gắn đồng trục trống C (<span class=\"math\">r<sub>C</sub> = 0,15 m</span>) kéo vật M. Tính &omega;<sub>B</sub>, &alpha;<sub>B</sub>, v<sub>M</sub>, a<sub>M</sub> tại <span class=\"math\">t = 3 s</span>.",
        steps: [
          {
            title: "Bước 1 — Đọc đề, chốt hệ đơn vị &amp; thông số các khâu",
            html: `<div class="math-lines">
  <div class="math-line">Hệ đơn vị: SI (m, rad, s) &nbsp;|&nbsp; r<sub>A</sub> = 0,10 m; &nbsp; r<sub>B</sub> = 0,25 m; &nbsp; r<sub>C</sub> = 0,15 m</div>
  <div class="math-line">Bánh răng A: &nbsp; &omega;<sub>A0</sub> = 0; &nbsp; &alpha;<sub>A</sub> = 4,00 rad/s<sup>2</sup> (CCW) &nbsp;|&nbsp; Thời điểm: t = 3,00 s</div>
  <div class="math-line">Yêu cầu: &nbsp; &omega;<sub>B</sub>, &alpha;<sub>B</sub> (kèm chiều), v<sub>M</sub>, a<sub>M</sub></div>
</div>`,
            explainHtml: `<p>Hệ gồm 3 khâu liên tiếp: <strong>A ăn khớp ngoài B</strong> &rarr; <strong>B đồng trục C</strong> &rarr; <strong>dây cáp quấn trống C kéo thẳng vật M</strong>. Mỗi mối liên kết có một quy tắc truyền động riêng.</p>`
          },
          {
            title: "Bước 2 — Nhận dạng quan hệ truyền động &amp; chiều quay",
            html: `<p>Tại điểm ăn khớp ngoài giữa A và B, vận tốc tiếp xúc và gia tốc tiếp tuyến phải bằng nhau: <span class="math">&omega;<sub>A</sub>r<sub>A</sub> = &omega;<sub>B</sub>r<sub>B</sub></span>, <span class="math">&alpha;<sub>A</sub>r<sub>A</sub> = &alpha;<sub>B</sub>r<sub>B</sub></span> và <strong>hai bánh quay ngược chiều</strong> (A quay CCW &rArr; B quay CW). Trống C gắn cứng cùng trục với B nên <span class="math">&omega;<sub>C</sub> = &omega;<sub>B</sub>, &alpha;<sub>C</sub> = &alpha;<sub>B</sub></span>.</p>`,
            explainHtml: `<p>Bánh B có bán kính lớn hơn A (<code>0,25 m &gt; 0,10 m</code>) nên B sẽ quay <strong>chậm hơn</strong> A theo tỷ lệ <code>0,10/0,25 = 0,4</code> lần.</p>`
          },
          {
            title: "Bước 3 — Bảng kê truyền động từng khâu tại t = 3 s",
            html: `<div class="force-table-wrap">
  <table class="force-table">
    <thead>
      <tr>
        <th>Khâu</th>
        <th>Quan hệ truyền động</th>
        <th>Chiều quay / chạy</th>
        <th>&omega; (rad/s) hoặc v</th>
        <th>&alpha; (rad/s<sup>2</sup>) hoặc a</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Bánh A</strong></td>
        <td>r<sub>A</sub> = 0,10 m (chủ động)</td>
        <td>CCW (+)</td>
        <td class="num-col">&omega;<sub>A</sub> = 12,0</td>
        <td class="num-col">&alpha;<sub>A</sub> = 4,00</td>
      </tr>
      <tr>
        <td><strong>Bánh B</strong></td>
        <td>Ăn khớp ngoài với A</td>
        <td>CW (&minus;)</td>
        <td class="num-col">&omega;<sub>B</sub> = 4,80</td>
        <td class="num-col">&alpha;<sub>B</sub> = 1,60</td>
      </tr>
      <tr>
        <td><strong>Trống C</strong></td>
        <td>Đồng trục với B (r<sub>C</sub> = 0,15 m)</td>
        <td>CW (&minus;)</td>
        <td class="num-col">&omega;<sub>C</sub> = 4,80</td>
        <td class="num-col">&alpha;<sub>C</sub> = 1,60</td>
      </tr>
      <tr>
        <td><strong>Vật M</strong></td>
        <td>Dây không giãn trên C</td>
        <td>Đi thẳng lên</td>
        <td class="num-col">v<sub>M</sub> = 0,720 m/s</td>
        <td class="num-col">a<sub>M</sub> = 0,240 m/s<sup>2</sup></td>
      </tr>
    </tbody>
  </table>
</div>`,
            explainHtml: `<p>Nhìn cột cuối: vật M đi theo đường thẳng đứng nên gia tốc <code>a<sub>M</sub></code> chỉ nhận <strong>thành phần tiếp tuyến</strong> của dây trên vành trống (<code>&alpha;<sub>C</sub>&middot;r<sub>C</sub></code>), không nhận thành phần hướng tâm <code>&omega;<sub>C</sub><sup>2</sup>r<sub>C</sub></code>.</p>`
          },
          {
            title: "Bước 4 — Thiết lập phương trình, thế số &amp; biến đổi từng dòng",
            html: `<div class="math-lines">
  <div class="math-line">Bánh A tại t = 3 s: &nbsp; &omega;<sub>A</sub> = 0 + 4(3) = 12,0 rad/s (CCW)</div>
  <div class="math-line">Ăn khớp A &rarr; B: &nbsp; &omega;<sub>B</sub> = &omega;<sub>A</sub>&middot;<span class="frac"><span class="num">r<sub>A</sub></span><span class="den">r<sub>B</sub></span></span> = 12&middot;<span class="frac"><span class="num">0,10</span><span class="den">0,25</span></span> = 4,80 rad/s (CW)</div>
  <div class="math-line">&alpha;<sub>B</sub> = &alpha;<sub>A</sub>&middot;<span class="frac"><span class="num">r<sub>A</sub></span><span class="den">r<sub>B</sub></span></span> = 4&middot;<span class="frac"><span class="num">0,10</span><span class="den">0,25</span></span> = 1,60 rad/s<sup>2</sup> (CW)</div>
  <div class="math-line">Vật M (qua trống C): &nbsp; v<sub>M</sub> = &omega;<sub>B</sub>&middot;r<sub>C</sub> = 4,80(0,15) = 0,720 m/s</div>
  <div class="math-line">a<sub>M</sub> = &alpha;<sub>B</sub>&middot;r<sub>C</sub> = 1,60(0,15) = 0,240 m/s<sup>2</sup></div>
</div>`,
            explainHtml: `<p>Thử tính trực tiếp: tỷ số truyền <code>0,10/0,25 = 2/5 = 0,4</code>, nhân <code>12 &times; 0,4 = 4,80</code> và <code>4 &times; 0,4 = 1,60</code>.</p>`
          },
          {
            title: "Bước 5 — Kết luận &amp; kiểm chứng chéo tại điểm tiếp xúc",
            html: `<div class="math-lines">
  <div class="math-line"><strong>Đáp số:</strong> &nbsp; &omega;<sub>B</sub> = 4,80 rad/s (CW); &nbsp; &alpha;<sub>B</sub> = 1,60 rad/s<sup>2</sup> (CW); &nbsp; v<sub>M</sub> = 0,720 m/s; &nbsp; a<sub>M</sub> = 0,240 m/s<sup>2</sup></div>
  <div class="math-line"><strong>Kiểm chứng tiếp xúc A–B:</strong> &nbsp; &omega;<sub>A</sub>r<sub>A</sub> = 12(0,10) = 1,20 m/s = &omega;<sub>B</sub>r<sub>B</sub> = 4,80(0,25) (khớp!)</div>
  <div class="math-line"><strong>Kiểm chứng gia tốc tiếp xúc:</strong> &nbsp; &alpha;<sub>A</sub>r<sub>A</sub> = 0,40 m/s<sup>2</sup> = &alpha;<sub>B</sub>r<sub>B</sub> = 1,60(0,25) (khớp!)</div>
</div>`,
            explainHtml: `<p>Tại điểm ăn khớp, hai bánh răng không trượt lên nhau nên cả vận tốc dài lẫn gia tốc tiếp tuyến của điểm tiếp xúc đều trùng khớp tuyệt đối.</p>`
          }
        ],
        answer: "<span class=\"math\">&omega;<sub>B</sub> = 4,80 rad/s (CW); &alpha;<sub>B</sub> = 1,60 rad/s<sup>2</sup>; v<sub>M</sub> = 0,720 m/s; a<sub>M</sub> = 0,240 m/s<sup>2</sup></span>",
        trap: "Cộng nhầm thành phần pháp tuyến của vành trống vào gia tốc vật M."
      },
      {
        id: "6-3",
        title: "Bánh xe lăn không trượt trên sàn ngang",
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
        id: "6-4",
        title: "Tâm vận tốc tức thời I — Thanh trượt tường &amp; sàn",
        topic: "Tâm vận tốc tức thời",
        unitSystem: "SI",
        statement: "Thanh AB dài <span class=\"math\">L = 2 m</span> trượt có đầu A tựa tường đứng, đầu B trượt sang phải trên sàn với <span class=\"math\">v<sub>B</sub> = 4 m/s</span> tại góc <span class=\"math\">&theta; = 30&deg;</span>. Dùng Tâm I tìm &omega;<sub>AB</sub>, v<sub>A</sub> và vận tốc trung điểm M.",
        steps: [
          {
            title: "Bước 1 — Đọc đề, chốt hệ đơn vị &amp; hình học vị trí",
            html: `<div class="math-lines">
  <div class="math-line">Hệ đơn vị: SI (m, s) &nbsp;|&nbsp; Chiều dài thanh: L = 2,00 m; &nbsp; góc với sàn: &theta; = 30&deg;</div>
  <div class="math-line">Vận tốc đầu B: v<sub>B</sub> = 4,00 m/s (ngang sang phải); &nbsp; M là trung điểm AB</div>
  <div class="math-line">Tọa độ (gốc O ở góc tường–sàn): &nbsp; A(0; 1,00), &nbsp; B(<span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">3</span></span>; 0)</div>
</div>`,
            explainHtml: `<p>Đầu A chỉ trượt dọc tường đứng (<code>v<sub>A</sub></code> thẳng đứng xuống); đầu B chỉ trượt dọc sàn ngang (<code>v<sub>B</sub></code> ngang sang phải).</p>`
          },
          {
            title: "Bước 2 — Dựng Tâm vận tốc tức thời I (IC)",
            html: `<p>Tại A kẻ đường <strong>ngang</strong> (vuông góc <span class="math"><span class="vec">v</span><sub>A</sub></span>); tại B kẻ đường <strong>thẳng đứng</strong> (vuông góc <span class="math"><span class="vec">v</span><sub>B</sub></span>). Hai đường cắt nhau tại <span class="math">I(<span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">3</span></span>; 1,00)</span> tạo thành hình chữ nhật <span class="math">OAIB</span>. Vì B sang phải quanh tâm I phía trên, thanh quay <strong>ngược chiều kim đồng hồ (CCW)</strong>.</p>`,
            explainHtml: `<p>Đường nối <code>IM</code> là <strong>trung tuyến ứng cạnh huyền AB</strong> của tam giác vuông <code>AIB</code>, nên ta có ngay <code>r<sub>M/I</sub> = AB/2 = 1,00 m</code> mà không cần tính tọa độ!</p>`
          },
          {
            title: "Bước 3 — Bảng kê khoảng cách từ các điểm đến Tâm I",
            html: `<div class="force-table-wrap">
  <table class="force-table">
    <thead>
      <tr>
        <th>Điểm</th>
        <th>Đoạn tay đòn đến Tâm I</th>
        <th>Giá trị (m)</th>
        <th>Phương chiều vận tốc</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>B (đã biết v<sub>B</sub> = 4)</strong></td>
        <td>r<sub>B/I</sub> = L&middot;sin30&deg;</td>
        <td class="num-col">1,000</td>
        <td>Ngang sang phải (&perp; IB)</td>
      </tr>
      <tr>
        <td><strong>A</strong></td>
        <td>r<sub>A/I</sub> = L&middot;cos30&deg;</td>
        <td class="num-col">1,732</td>
        <td>Thẳng đứng xuống (&perp; IA)</td>
      </tr>
      <tr>
        <td><strong>M (trung điểm)</strong></td>
        <td>r<sub>M/I</sub> = L / 2</td>
        <td class="num-col">1,000</td>
        <td>Vuông góc IM, hướng xuống–phải</td>
      </tr>
    </tbody>
  </table>
</div>`,
            explainHtml: `<p>Khoảng cách từ điểm bất kỳ trên thanh tới I luôn xác định trực tiếp bằng lượng giác trong hình chữ nhật <code>OAIB</code>; kiểm tra nhanh: <code>r<sub>B/I</sub><sup>2</sup> + r<sub>A/I</sub><sup>2</sup> = 1<sup>2</sup> + (&radic;3)<sup>2</sup> = 4 = L<sup>2</sup></code>.</p>`
          },
          {
            title: "Bước 4 — Thiết lập phương trình, thế số &amp; biến đổi từng dòng",
            html: `<div class="math-lines">
  <div class="math-line">&omega;<sub>AB</sub> = <span class="frac"><span class="num">v<sub>B</sub></span><span class="den">r<sub>B/I</sub></span></span> = <span class="frac"><span class="num">4,00</span><span class="den">1,000</span></span> = 4,00 rad/s (CCW)</div>
  <div class="math-line">v<sub>A</sub> = &omega;<sub>AB</sub>&middot;r<sub>A/I</sub> = 4,00 &times; <span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">3</span></span> = 6,928 &approx; 6,93 m/s (hướng xuống)</div>
  <div class="math-line">v<sub>M</sub> = &omega;<sub>AB</sub>&middot;r<sub>M/I</sub> = 4,00 &times; 1,000 = 4,00 m/s</div>
</div>`,
            explainHtml: `<p>Trong phương pháp Tâm I, mọi điểm trên vật cứng có cùng một vận tốc góc <code>&omega;<sub>AB</sub></code> nên chỉ cần nhân trực tiếp khoảng cách tới I.</p>`
          },
          {
            title: "Bước 5 — Kết luận &amp; kiểm chứng chéo bằng hình chiếu dọc thanh",
            html: `<div class="math-lines">
  <div class="math-line"><strong>Đáp số:</strong> &nbsp; &omega;<sub>AB</sub> = 4,00 rad/s (CCW); &nbsp; v<sub>A</sub> = 6,93 m/s (xuống); &nbsp; v<sub>M</sub> = 4,00 m/s</div>
  <div class="math-line"><strong>Kiểm chứng dọc thanh AB:</strong> &nbsp; v<sub>A</sub>sin30&deg; = 4<span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">3</span></span>(0,5) = 2<span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">3</span></span>; &nbsp;&nbsp; v<sub>B</sub>cos30&deg; = 4(<span class="frac"><span class="num"><span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">3</span></span></span><span class="den">2</span></span>) = 2<span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">3</span></span> (khớp!)</div>
</div>`,
            explainHtml: `<p>Thanh AB không co giãn nên hình chiếu vận tốc hai đầu A và B lên phương thanh bắt buộc phải bằng nhau (đều bằng <code>2&radic;3 &approx; 3,464 m/s</code>).</p>`
          }
        ],
        answer: "<span class=\"math\">&omega;<sub>AB</sub> = 4,00 rad/s (CCW); &nbsp; v<sub>A</sub> = 6,93 m/s (xuống); &nbsp; v<sub>M</sub> = 4,00 m/s</span>",
        trap: "Trung tuyến ứng cạnh huyền tam giác vuông AIB bằng nửa cạnh huyền: r<sub>M/I</sub> = L/2 = 1 m."
      },
      {
        id: "6-5",
        title: "Cơ cấu Tay quay \u2013 Thanh truyền (Tâm I ở vô cực)",
        topic: "Tâm I đặc biệt",
        unitSystem: "SI",
        statement: "Tay quay OA (<span class=\"math\">r = 0,20 m</span>) quay đều CCW với <span class=\"math\">&omega;<sub>OA</sub> = 10 rad/s</span>. Thanh truyền AB (<span class=\"math\">L = 0,50 m</span>) nối piston B trượt ngang qua O. Tìm &omega;<sub>AB</sub> và v<sub>B</sub> khi OA dựng thẳng đứng lên trên.",
        steps: [
          {
            title: "Bước 1 — Đọc đề, chốt hệ đơn vị &amp; hình học cơ cấu",
            html: `<div class="math-lines">
  <div class="math-line">Hệ đơn vị: SI (m, s) &nbsp;|&nbsp; OA = r = 0,20 m; &nbsp; AB = L = 0,50 m; &nbsp; &omega;<sub>OA</sub> = 10 rad/s (CCW)</div>
  <div class="math-line">Vị trí xét: OA thẳng đứng lên trên &rArr; A(0; 0,20), &nbsp; B(x<sub>B</sub>; 0)</div>
  <div class="math-line">Theo Pytago: &nbsp; x<sub>B</sub> = <span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">0,50<sup>2</sup> &minus; 0,20<sup>2</sup></span></span> = <span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">0,21</span></span> = 0,4583 m</div>
</div>`,
            explainHtml: `<p>B là piston trượt trên rãnh ngang đi qua O nên tung độ <code>y<sub>B</sub> = 0</code> và véctơ vận tốc <code><span class="vec">v</span><sub>B</sub></code> luôn nằm ngang.</p>`
          },
          {
            title: "Bước 2 — Nhận dạng vị trí đặc biệt (Tâm I ở vô cực)",
            html: `<p>Vì tay quay OA thẳng đứng nên vận tốc <span class="math"><span class="vec">v</span><sub>A</sub></span> nằm ngang sang trái. Đường vuông góc với <span class="math"><span class="vec">v</span><sub>A</sub></span> (thẳng đứng qua A) và đường vuông góc với <span class="math"><span class="vec">v</span><sub>B</sub></span> (thẳng đứng qua B) <strong>song song và cách nhau 0,4583 m &ne; 0</strong>. Do đó Tâm I nằm ở <strong>vô cực (&infin;)</strong> &rArr; thanh AB đang <strong>tịnh tiến tức thời</strong>.</p>`,
            explainHtml: `<p>Phân biệt kỹ hai trường hợp song song: nếu 2 đường vuông góc <em>cách nhau</em> &rArr; I ở vô cực, <code>&omega; = 0</code>, mọi điểm cùng vận tốc. Chỉ khi 2 đường vuông góc <em>trùng nhau</em> mới dùng tam giác đồng dạng!</p>`
          },
          {
            title: "Bước 3 — Bảng kê vận tốc &amp; phương trình ràng buộc các khâu",
            html: `<div class="force-table-wrap">
  <table class="force-table">
    <thead>
      <tr>
        <th>Điểm / Khâu</th>
        <th>Phương chuyển động</th>
        <th>Đường &perp; vận tốc</th>
        <th>Kết luận</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Khớp A (thuộc OA)</strong></td>
        <td>Ngang sang trái</td>
        <td>x = 0 (thẳng đứng)</td>
        <td class="num-col">v<sub>A</sub> = &omega;<sub>OA</sub>&middot;r = 2,00 m/s</td>
      </tr>
      <tr>
        <td><strong>Piston B</strong></td>
        <td>Trượt ngang trục x</td>
        <td>x = 0,4583 m (thẳng đứng)</td>
        <td class="num-col">v<sub>By</sub> = 0</td>
      </tr>
      <tr>
        <td><strong>Thanh truyền AB</strong></td>
        <td>Tịnh tiến tức thời</td>
        <td>Hai đường &perp; song song (&rArr; I &rarr; &infin;)</td>
        <td class="num-col">&omega;<sub>AB</sub> = 0 rad/s</td>
      </tr>
    </tbody>
  </table>
</div>`,
            explainHtml: `<p>Tại khoảnh khắc này, piston B đạt đúng vận tốc cực đại tức thời bằng đúng vận tốc tiếp tuyến của chốt khuỷu A.</p>`
          },
          {
            title: "Bước 4 — Tính toán trực tiếp &amp; thiết lập phương trình véctơ",
            html: `<div class="math-lines">
  <div class="math-line">Vận tốc khớp A: &nbsp; v<sub>A</sub> = &omega;<sub>OA</sub>&middot;r = 10 &times; 0,20 = 2,00 m/s (&rArr; <span class="vec">v</span><sub>A</sub> = &minus;2,00<span class="vec">i</span> m/s)</div>
  <div class="math-line">Từ Tâm I ở &infin;: &nbsp; &omega;<sub>AB</sub> = 0 rad/s; &nbsp;&nbsp; <span class="vec">v</span><sub>B</sub> = <span class="vec">v</span><sub>A</sub> = &minus;2,00<span class="vec">i</span> m/s</div>
</div>`,
            explainHtml: `<p>Lưu ý quan trọng: <code>&omega;<sub>AB</sub> = 0</code> chỉ là <em>tại đúng khoảnh khắc đó</em>; gia tốc góc <code>&alpha;<sub>AB</sub></code> vẫn khác 0 vì thanh chuẩn bị đảo chiều quay!</p>`
          },
          {
            title: "Bước 5 — Kết luận &amp; kiểm chứng bằng phương trình véctơ",
            html: `<div class="math-lines">
  <div class="math-line"><strong>Đáp số:</strong> &nbsp; &omega;<sub>AB</sub> = 0 rad/s; &nbsp;&nbsp; v<sub>B</sub> = 2,00 m/s (hướng ngang sang trái)</div>
  <div class="math-line"><strong>Kiểm chứng véctơ:</strong> &nbsp; <span class="vec">v</span><sub>B</sub> = &minus;2<span class="vec">i</span> + &omega;<sub>AB</sub><span class="vec">k</span>&times;(0,4583<span class="vec">i</span> &minus; 0,20<span class="vec">j</span>) = (&minus;2 + 0,20&omega;<sub>AB</sub>)<span class="vec">i</span> + (0,4583&omega;<sub>AB</sub>)<span class="vec">j</span></div>
  <div class="math-line">Do v<sub>By</sub> = 0 &rArr; 0,4583&omega;<sub>AB</sub> = 0 &rArr; &omega;<sub>AB</sub> = 0 &rArr; v<sub>Bx</sub> = &minus;2,00 m/s (khớp!)</div>
</div>`,
            explainHtml: `<p>Phương pháp véctơ xác nhận hoàn toàn kết luận từ Tâm vận tốc tức thời ở vô cực mà không có bất kỳ mâu thuẫn nào.</p>`
          }
        ],
        answer: "<span class=\"math\">&omega;<sub>AB</sub> = 0; &nbsp; v<sub>B</sub> = 2,00 m/s (sang trái)</span>",
        trap: "Nhầm lẫn giữa 2 đường vuông góc song song trùng nhau với song song cách nhau."
      },
      {
        id: "6-6",
        title: "Phân tích gia tốc song phẳng (Tiếp Bài 6-4)",
        topic: "Gia tốc song phẳng",
        unitSystem: "SI",
        statement: "Trong cấu hình Bài 6-4 (<span class=\"math\">L = 2 m</span>, <span class=\"math\">&theta; = 30&deg;</span>, <span class=\"math\">&omega;<sub>AB</sub> = 4 rad/s</span> CCW), biết <span class=\"math\">v<sub>B</sub> = 4 m/s</span> không đổi (<span class=\"math\">a<sub>B</sub> = 0</span>). Tìm gia tốc góc &alpha;<sub>AB</sub> và gia tốc a<sub>A</sub>.",
        steps: [
          {
            title: "Bước 1 — Đọc đề, kế thừa kết quả vận tốc từ Bài 6-4",
            html: `<div class="math-lines">
  <div class="math-line">Hệ đơn vị: SI (m, s) &nbsp;|&nbsp; L = 2,00 m; &nbsp; &theta; = 30&deg; &rArr; A(0; 1,00), &nbsp; B(<span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">3</span></span>; 0)</div>
  <div class="math-line">Kế thừa Bài 6-4: &nbsp; &omega;<sub>AB</sub> = +4,00 rad/s (CCW); &nbsp; v<sub>A</sub> = 4<span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">3</span></span> m/s (xuống); &nbsp; v<sub>B</sub> = 4,00 m/s (phải)</div>
  <div class="math-line">Giả thiết mới: &nbsp; <span class="vec">a</span><sub>B</sub> = 0; &nbsp;&nbsp; đầu A chỉ chạy dọc trục y &rArr; a<sub>Ax</sub> = 0, &nbsp; <span class="vec">a</span><sub>A</sub> = a<sub>Ay</sub><span class="vec">j</span></div>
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
        id: "6-7",
        title: "Chuyển động phức hợp &amp; Coriolis (Con trượt đi ra)",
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
      },
      {
        id: "6-8",
        title: "Phức hợp &amp; Coriolis (Đĩa quay CW, hạt trượt vào tâm)",
        topic: "Coriolis đảo chiều",
        unitSystem: "SI",
        statement: "Đĩa tròn quay đều <strong>CW</strong> với <span class=\"math\">&omega; = 5 rad/s</span> (<span class=\"math\">&alpha; = 0</span>). Hạt P trượt thẳng hướng tâm <strong>vào phía tâm O</strong> với <span class=\"math\">v<sub>r</sub> = 2 m/s</span> (<span class=\"math\">a<sub>r</sub> = 0</span>). Tại <span class=\"math\">r = 0,4 m</span>, tìm v<sub>a</sub>, <span class=\"math\"><span class=\"vec\">a</span><sub>C</sub></span> và a<sub>a</sub>.",
        steps: [
          {
            title: "Bước 1 — Đọc đề, chốt hệ đơn vị &amp; dấu âm của chiều quay / trượt",
            html: `<div class="math-lines">
  <div class="math-line">Hệ đơn vị: SI (m, rad, s) &nbsp;|&nbsp; Bán kính tức thời: r = 0,40 m</div>
  <div class="math-line"><strong>Đĩa quay đều CW:</strong> &nbsp; <span class="vec">&omega;</span> = &minus;5,00<span class="vec">k</span> rad/s; &nbsp; &alpha; = 0</div>
  <div class="math-line"><strong>Hạt P trượt vào tâm O:</strong> &nbsp; <span class="vec">v</span><sub>r</sub> = &minus;2,00<span class="vec">i</span> m/s; &nbsp; a<sub>r</sub> = 0</div>
</div>`,
            explainHtml: `<p>So với Bài 6-7, bài này <strong>đảo ngược đồng thời cả hai chiều</strong>: đĩa quay CW (âm) và hạt trượt vào trong (âm). Hai dấu trừ nhân với nhau sẽ lại tạo thành dấu cộng!</p>`
          },
          {
            title: "Bước 2 — Gắn trục tức thời tại P &amp; quy tắc xoay 90&deg; CW",
            html: `<p>Tại thời điểm xét, lấy <span class="math"><span class="vec">e</span><sub>r</sub> &equiv; <span class="vec">i</span></span> (từ O ra P) và <span class="math"><span class="vec">e</span><sub>&theta;</sub> &equiv; <span class="vec">j</span></span> (hướng CCW). Để tìm chiều <span class="math"><span class="vec">a</span><sub>C</sub></span>: đặt véctơ <span class="math"><span class="vec">v</span><sub>r</sub></span> hướng sang trái (vào tâm O), <strong>xoay 90&deg; theo đúng chiều CW của đĩa &rArr; mũi tên dựng thẳng đứng lên trên (<span class="math">+<span class="vec">j</span></span>)!</strong></p>`,
            explainHtml: `<p>Mẹo chống sai dấu: nếu chỉ xoay 90&deg; CCW theo thói quen cũ sẽ bị ngược dấu xuống <code>&minus;<span class="vec">j</span></code>. Luôn nhìn mũi tên quay của đĩa trước khi xoay <code><span class="vec">v</span><sub>r</sub></code>.</p>`
          },
          {
            title: "Bước 3 — Bảng kê 2 thành phần vận tốc &amp; 4 thành phần gia tốc",
            html: `<div class="force-table-wrap">
  <table class="force-table">
    <thead>
      <tr>
        <th>Thành phần</th>
        <th>Phép tính véctơ</th>
        <th>Trục <span class="vec">i</span> (ra ngoài)</th>
        <th>Trục <span class="vec">j</span> (CCW)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong><span class="vec">v</span><sub>r</sub></strong></td>
        <td>Trượt vào tâm O</td>
        <td class="num-col">&minus;2,00</td>
        <td class="num-col">0</td>
      </tr>
      <tr>
        <td><strong><span class="vec">v</span><sub>e</sub></strong></td>
        <td>(&minus;5<span class="vec">k</span>)&times;(0,4<span class="vec">i</span>)</td>
        <td class="num-col">0</td>
        <td class="num-col">&minus;2,00</td>
      </tr>
      <tr>
        <td><strong><span class="vec">a</span><sub>e</sub><sup>n</sup></strong></td>
        <td>&minus;5<sup>2</sup>(0,4)<span class="vec">i</span></td>
        <td class="num-col">&minus;10,0</td>
        <td class="num-col">0</td>
      </tr>
      <tr>
        <td><strong><span class="vec">a</span><sub>e</sub><sup>t</sup></strong></td>
        <td>&alpha; = 0</td>
        <td class="num-col">0</td>
        <td class="num-col">0</td>
      </tr>
      <tr>
        <td><strong><span class="vec">a</span><sub>r</sub></strong></td>
        <td>Đều (đề cho a<sub>r</sub> = 0)</td>
        <td class="num-col">0</td>
        <td class="num-col">0</td>
      </tr>
      <tr>
        <td><strong><span class="vec">a</span><sub>C</sub></strong></td>
        <td>2(&minus;5<span class="vec">k</span>)&times;(&minus;2<span class="vec">i</span>)</td>
        <td class="num-col">0</td>
        <td class="num-col">+20,0</td>
      </tr>
      <tr>
        <td><strong>Tổng <span class="vec">a</span><sub>a</sub></strong></td>
        <td>Cộng theo từng cột</td>
        <td class="num-col"><strong>&minus;10,0</strong></td>
        <td class="num-col"><strong>+20,0</strong></td>
      </tr>
    </tbody>
  </table>
</div>`,
            explainHtml: `<p>Kiểm tra tích có hướng: <code><span class="vec">k</span> &times; <span class="vec">i</span> = +<span class="vec">j</span></code>. Do đó <code>2(&minus;5)(&minus;2)(<span class="vec">k</span>&times;<span class="vec">i</span>) = +20,0<span class="vec">j</span></code>, khớp hoàn toàn quy tắc xoay hình học 90&deg;!</p>`
          },
          {
            title: "Bước 4 — Thiết lập phương trình, thế số &amp; biến đổi từng dòng",
            html: `<div class="math-lines">
  <div class="math-line"><span class="vec">v</span><sub>e</sub> = (&minus;5<span class="vec">k</span>)&times;(0,4<span class="vec">i</span>) = &minus;2,00<span class="vec">j</span> m/s &rArr; <span class="vec">v</span><sub>a</sub> = &minus;2,00<span class="vec">i</span> &minus; 2,00<span class="vec">j</span> (m/s)</div>
  <div class="math-line">v<sub>a</sub> = <span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">(&minus;2)<sup>2</sup> + (&minus;2)<sup>2</sup></span></span> = 2<span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">2</span></span> = 2,828 &approx; 2,83 m/s</div>
  <div class="math-line"><span class="vec">a</span><sub>e</sub><sup>n</sup> = &minus;5<sup>2</sup>(0,4)<span class="vec">i</span> = &minus;10,0<span class="vec">i</span> m/s<sup>2</sup>; &nbsp;&nbsp; <span class="vec">a</span><sub>C</sub> = 2(&minus;5<span class="vec">k</span>)&times;(&minus;2<span class="vec">i</span>) = +20,0<span class="vec">j</span> m/s<sup>2</sup></div>
  <div class="math-line"><span class="vec">a</span><sub>a</sub> = &minus;10,0<span class="vec">i</span> + 20,0<span class="vec">j</span> &rArr; a<sub>a</sub> = <span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">(&minus;10)<sup>2</sup> + 20<sup>2</sup></span></span> = <span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">500</span></span> = 10<span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">5</span></span> = 22,36 &approx; 22,4 m/s<sup>2</sup></div>
</div>`,
            explainHtml: `<p>Chú ý dấu của <code>v<sub>e</sub></code> hướng xuống (<code>&minus;2,00<span class="vec">j</span></code>) theo chiều quay CW, nhưng dấu của <code>a<sub>C</sub></code> lại hướng lên (<code>+20,0<span class="vec">j</span></code>) ngược chiều quay đĩa!</p>`
          },
          {
            title: "Bước 5 — Kết luận &amp; kiểm chứng chéo bằng tọa độ cực",
            html: `<div class="math-lines">
  <div class="math-line"><strong>Đáp số:</strong> &nbsp; v<sub>a</sub> = 2,83 m/s; &nbsp; <span class="vec">a</span><sub>C</sub> = +20,0<span class="vec">j</span> m/s<sup>2</sup>; &nbsp; a<sub>a</sub> = 22,4 m/s<sup>2</sup></div>
  <div class="math-line"><strong>Kiểm chứng tọa độ cực:</strong> &nbsp; a<sub>r</sub> = 0 &minus; 0,4(&minus;5)<sup>2</sup> = &minus;10,0 m/s<sup>2</sup></div>
  <div class="math-line">a<sub>&theta;</sub> = 0 + 2(&minus;2)(&minus;5) = +20,0 m/s<sup>2</sup> (khớp tuyệt đối!)</div>
</div>`,
            explainHtml: `<p>Đĩa quay CW và hạt đi vào tâm nên thành phần <code>a<sub>&theta;</sub></code> dương có tác dụng hãm chuyển động quay (bảo toàn mômen động lượng khi vật tiến lại gần tâm quay).</p>`
          }
        ],
        answer: "<span class=\"math\">v<sub>a</sub> = 2,83 m/s; &nbsp; <span class=\"vec\">a</span><sub>C</sub> = +20,0<span class=\"vec\">j</span> m/s<sup>2</sup>; &nbsp; a<sub>a</sub> = 22,4 m/s<sup>2</sup></span>",
        trap: "Cả chiều quay (CW) và chiều trượt (vào tâm) đều đảo ngược so với 6-7 nên dấu của a<sub>C</sub> lại hướng lên (+j)!"
      }
    ]
  }
];
