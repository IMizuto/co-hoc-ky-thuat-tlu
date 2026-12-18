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
          { title: "Bước 1 — Xác định điều kiện ban đầu", html: "<p><span class=\"math\">t = 0 &rArr; v<sub>0</sub> = 0, s<sub>0</sub> = 0</span>. Gia tốc biến thiên theo t nên bắt buộc lấy tích phân.</p>" },
          { title: "Bước 2 — Tìm vận tốc v(t) &amp; tính tại t = 6 s", html: "<span class=\"math-block\">v(t) = &int;<sub>0</sub><sup>t</sup> (2t &minus; 6)dt = t<sup>2</sup> &minus; 6t (m/s) &rArr; v(6) = 6<sup>2</sup> &minus; 6(6) = 0 m/s</span>" },
          { title: "Bước 3 — Tìm vị trí s(t) &amp; tính tại t = 11 s", html: "<span class=\"math-block\">s(t) = &int;<sub>0</sub><sup>t</sup> (t<sup>2</sup> &minus; 6t)dt = <span class=\"frac\"><span class=\"num\">t<sup>3</sup></span><span class=\"den\">3</span></span> &minus; 3t<sup>2</sup> &rArr; s(11) = <span class=\"frac\"><span class=\"num\">1331</span><span class=\"den\">3</span></span> &minus; 363 = <span class=\"frac\"><span class=\"num\">242</span><span class=\"den\">3</span></span> = 80,67 &approx; 80,7 m</span>" },
          { title: "Bước 4 — Phân biệt Vị trí và Quãng đường", html: "<p>Tại t = 6 s chất điểm đổi chiều (<span class=\"math\">s(6) = &minus;36 m</span>). Nếu hỏi <em>quãng đường</em> sẽ là <span class=\"math\">36 + (80,67 + 36) = 153 m</span>; đề hỏi <em>vị trí</em> nên đáp án là <span class=\"math\">80,7 m</span>.</p>" }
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
          { title: "Bước 1 — Điều kiện ban đầu", html: "<p><span class=\"math\">t = 0: v<sub>0</sub> = 27 m/s, s<sub>0</sub> = 0</span>.</p>" },
          { title: "Bước 2 — Tìm thời điểm dừng lại (v = 0)", html: "<span class=\"math-block\">v(t) = 27 + &int;<sub>0</sub><sup>t</sup> (&minus;6t)dt = 27 &minus; 3t<sup>2</sup> = 0 &rArr; t = 3,00 s</span>" },
          { title: "Bước 3 — Tích phân tìm khoảng cách s(3)", html: "<span class=\"math-block\">s(t) = &int;<sub>0</sub><sup>t</sup> (27 &minus; 3t<sup>2</sup>)dt = 27t &minus; t<sup>3</sup> &rArr; s(3) = 27(3) &minus; 3<sup>3</sup> = 81 &minus; 27 = 54,0 m</span>" },
          { title: "Bước 4 — Kiểm tra dấu vận tốc", html: "<p>Trong khoảng <span class=\"math\">0 &le; t &le; 3 s</span>, v luôn dương nên không đổi chiều.</p>" }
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
          { title: "Bước 1 — Ghi đủ tọa độ &amp; vận tốc đầu", html: "<p><span class=\"math\">(x<sub>0</sub>, y<sub>0</sub>, z<sub>0</sub>) = (3, 2, 5) ft</span>; <span class=\"math\">v<sub>x0</sub> = v<sub>y0</sub> = v<sub>z0</sub> = 0</span>.</p>" },
          { title: "Bước 2 — Tích phân tìm hàm vận tốc", html: "<span class=\"math-block\">v<sub>x</sub> = 8t<sup>2</sup>; &nbsp; v<sub>y</sub> = 0; &nbsp; v<sub>z</sub> = 4t<sup>3</sup> (ft/s)</span>" },
          { title: "Bước 3 — Tích phân tìm tọa độ (cộng vị trí đầu)", html: "<span class=\"math-block\">x(t) = 3 + <span class=\"frac\"><span class=\"num\">8</span><span class=\"den\">3</span></span>t<sup>3</sup>; &nbsp; y(t) = 2; &nbsp; z(t) = 5 + t<sup>4</sup></span><span class=\"math-block\">t = 1 s &rArr; x = 3 + <span class=\"frac\"><span class=\"num\">8</span><span class=\"den\">3</span></span> = 5,67 ft; &nbsp; y = 2,00 ft; &nbsp; z = 6,00 ft</span>" },
          { title: "Bước 4 — Kết luận", html: "<p>Kiểm tra: do <span class=\"math\">a<sub>y</sub> = 0, v<sub>y0</sub> = 0</span> nên tọa độ y giữ nguyên 2,00 ft.</p>" }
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
          { title: "Bước 1 — Đọc rõ: đề cho v(t) nên tìm a bằng ĐẠO HÀM, tìm r bằng TÍCH PHÂN", html: "<p>Điều kiện đầu: <span class=\"math\">(x<sub>0</sub>, y<sub>0</sub>, z<sub>0</sub>) = (0, 0, 0)</span>.</p>" },
          { title: "Bước 2 — Đạo hàm tìm gia tốc tại t = 2 s", html: "<span class=\"math-block\">a<sub>x</sub> = 32t = 64; &nbsp; a<sub>y</sub> = 12t<sup>2</sup> = 48; &nbsp; a<sub>z</sub> = 5 (m/s<sup>2</sup>)</span><span class=\"math-block\">a = <span class=\"sqrt\"><span class=\"sqrt-sign\">&radic;</span><span class=\"sqrt-body\">64<sup>2</sup> + 48<sup>2</sup> + 5<sup>2</sup></span></span> = <span class=\"sqrt\"><span class=\"sqrt-sign\">&radic;</span><span class=\"sqrt-body\">6425</span></span> = 80,16 &approx; 80,2 m/s<sup>2</sup></span>" },
          { title: "Bước 3 — Tích phân tìm tọa độ tại t = 2 s", html: "<span class=\"math-block\">x = <span class=\"frac\"><span class=\"num\">16</span><span class=\"den\">3</span></span>(2<sup>3</sup>) = 42,67 &approx; 42,7 m; &nbsp; y = 2<sup>4</sup> = 16,0 m; &nbsp; z = 2,5(2<sup>2</sup>) + 2(2) = 14,0 m</span>" },
          { title: "Bước 4 — Kết luận", html: "<p>Ghi đủ 3 thành phần tọa độ kèm đơn vị m.</p>" }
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
          { title: "Bước 1 — Khai thác v<sub>y</sub> = hằng số", html: "<p><span class=\"math\"><span class=\"dot-sym\">y</span> = v<sub>y</sub> = 180 m/s &rArr; a<sub>y</sub> = <span class=\"ddot-sym\">y</span> = 0</span>.</p>" },
          { title: "Bước 2 — Đạo hàm bậc 1 phương trình quỹ đạo", html: "<span class=\"math-block\">2(y &minus; 40)<span class=\"dot-sym\">y</span> = 160<span class=\"dot-sym\">x</span> &rArr; v<sub>x</sub> = <span class=\"frac\"><span class=\"num\">(y &minus; 40)v<sub>y</sub></span><span class=\"den\">80</span></span></span><span class=\"math-block\">Tại y = 80 m: &nbsp; v<sub>x</sub> = <span class=\"frac\"><span class=\"num\">40 &times; 180</span><span class=\"den\">80</span></span> = 90,0 m/s &rArr; v = <span class=\"sqrt\"><span class=\"sqrt-sign\">&radic;</span><span class=\"sqrt-body\">90<sup>2</sup> + 180<sup>2</sup></span></span> = 201,25 &approx; 201 m/s</span>" },
          { title: "Bước 3 — Đạo hàm bậc 2 tìm a<sub>x</sub>", html: "<span class=\"math-block\">a<sub>x</sub> = <span class=\"frac\"><span class=\"num\">1</span><span class=\"den\">80</span></span>[<span class=\"dot-sym\">y</span>&middot;v<sub>y</sub> + (y &minus; 40)a<sub>y</sub>] = <span class=\"frac\"><span class=\"num\">180<sup>2</sup></span><span class=\"den\">80</span></span> = 405 m/s<sup>2</sup></span><span class=\"math-block\">a = <span class=\"sqrt\"><span class=\"sqrt-sign\">&radic;</span><span class=\"sqrt-body\">405<sup>2</sup> + 0<sup>2</sup></span></span> = 405 m/s<sup>2</sup></span>" },
          { title: "Bước 4 — Kết luận", html: "<p>Dù v<sub>y</sub> không đổi, v<sub>x</sub> vẫn tăng đều theo chiều cao nên tên lửa có gia tốc ngang 405 m/s<sup>2</sup>.</p>" }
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
          { title: "Bước 1 — Chốt hệ đơn vị US (Cảnh báo g = 32,2 ft/s<sup>2</sup>)", html: "<p>Đơn vị là ft và ft/s nên <strong>bắt buộc dùng g = 32,2 ft/s<sup>2</sup></strong>.</p>" },
          { title: "Bước 2 — Đặt hệ trục O tại mặt đất dưới mũi phun", html: "<p><span class=\"math\">x<sub>0</sub> = 0, y<sub>0</sub> = 3 ft, x<sub>A</sub> = 15 ft</span>. Vận tốc đầu: <span class=\"math\">v<sub>Cx</sub> = 48cos40&deg; = 36,770 ft/s</span>, <span class=\"math\">v<sub>Cy</sub> = 48sin40&deg; = 30,854 ft/s</span>.</p>" },
          { title: "Bước 3 — Tính thời gian bay &amp; độ cao h", html: "<span class=\"math-block\">t = <span class=\"frac\"><span class=\"num\">15</span><span class=\"den\">48cos40&deg;</span></span> = 0,40794 s</span><span class=\"math-block\">h = 3 + 48sin40&deg;(0,40794) &minus; &frac12;(32,2)(0,40794)<sup>2</sup> = 3 + 12,5865 &minus; 2,6793 = 12,907 &approx; 12,9 ft</span>" },
          { title: "Bước 4 — Kiểm chứng bằng phương trình quỹ đạo", html: "<p><span class=\"math\">h = 3 + 15tan40&deg; &minus; <span class=\"frac\"><span class=\"num\">32,2&times;15<sup>2</sup></span><span class=\"den\">2(48cos40&deg;)<sup>2</sup></span></span> = 12,907 ft</span> (trùng khớp).</p>" }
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
          { title: "Bước 1 — Vẽ trục tự do (+t, +n)", html: "<p>Trục +t dọc theo vận tốc 400 ft/s; trục +n hướng vuông góc vào tâm cong. Gia tốc 70 ft/s<sup>2</sup> nằm giữa +t và +n, tạo với +t góc 60&deg;.</p>" },
          { title: "Bước 2 — Chiếu gia tốc lên +t và +n", html: "<span class=\"math-block\">a<sub>t</sub> = <span class=\"dot-sym\">v</span> = 70cos60&deg; = 35,0 ft/s<sup>2</sup>; &nbsp;&nbsp; a<sub>n</sub> = 70sin60&deg; = 60,622 ft/s<sup>2</sup></span>" },
          { title: "Bước 3 — Tính bán kính cong &rho;", html: "<span class=\"math-block\">&rho; = <span class=\"frac\"><span class=\"num\">v<sup>2</sup></span><span class=\"den\">a<sub>n</sub></span></span> = <span class=\"frac\"><span class=\"num\">400<sup>2</sup></span><span class=\"den\">60,622</span></span> = 2639,3 &approx; 2640 ft</span>" },
          { title: "Bước 4 — Kết luận", html: "<p>Tốc độ tăng vận tốc chính là a<sub>t</sub> = 35,0 ft/s<sup>2</sup>.</p>" }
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
          { title: "Bước 1 — Dựng trục (+t, +n) tại E", html: "<p>+t cùng chiều v = 20 m/s, +n hướng vào tâm đường ray.</p>" },
          { title: "Bước 2 — Chiếu a lên t và n", html: "<span class=\"math-block\">a<sub>t</sub> = <span class=\"dot-sym\">v</span> = 14cos75&deg; = 3,6235 &approx; 3,62 m/s<sup>2</sup>; &nbsp;&nbsp; a<sub>n</sub> = 14sin75&deg; = 13,5230 m/s<sup>2</sup></span>" },
          { title: "Bước 3 — Tính bán kính cong &rho;", html: "<span class=\"math-block\">&rho; = <span class=\"frac\"><span class=\"num\">20<sup>2</sup></span><span class=\"den\">13,5230</span></span> = 29,579 &approx; 29,6 m</span>" },
          { title: "Bước 4 — Kết luận", html: "<p>Kiểm chứng: <span class=\"math\"><span class=\"sqrt\"><span class=\"sqrt-sign\">&radic;</span><span class=\"sqrt-body\">3,6235<sup>2</sup> + 13,5230<sup>2</sup></span></span> = 14,0 m/s<sup>2</sup></span>.</p>" }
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
          { title: "Bước 1 — Ý nghĩa cụm từ 'tăng đều'", html: "<p>Tốc độ tăng đều theo thời gian &rArr; gia tốc tiếp tuyến <span class=\"math\">a<sub>t</sub> = hằng số</span>.</p>" },
          { title: "Bước 2 — Tính a<sub>t</sub> và a<sub>n</sub> tại v = 20 m/s", html: "<span class=\"math-block\">a<sub>t</sub> = <span class=\"frac\"><span class=\"num\">27 &minus; 15</span><span class=\"den\">3</span></span> = 4,00 m/s<sup>2</sup>; &nbsp;&nbsp; a<sub>n</sub> = <span class=\"frac\"><span class=\"num\">20<sup>2</sup></span><span class=\"den\">300</span></span> = 1,3333 m/s<sup>2</sup></span>" },
          { title: "Bước 3 — Tổng hợp độ lớn gia tốc", html: "<span class=\"math-block\">a = <span class=\"sqrt\"><span class=\"sqrt-sign\">&radic;</span><span class=\"sqrt-body\">4,00<sup>2</sup> + 1,3333<sup>2</sup></span></span> = 4,2164 &approx; 4,22 m/s<sup>2</sup></span>" },
          { title: "Bước 4 — Kết luận", html: "<p>Thế đúng vận tốc tức thời 20 m/s (không dùng 27 m/s).</p>" }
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
        <li><strong>Quay cố định:</strong> <span class="math">v<sub>P</sub> = &omega;r</span>, <span class="math">a<sub>t</sub> = &alpha;r</span>, <span class="math">a<sub>n</sub> = &omega;<sup>2</sup>r</span>; đổi tốc độ: <span class="math">1 rpm = <span class="frac"><span class="num\">2&pi;</span><span class="den\">60</span></span> rad/s</span>. Ăn khớp bánh răng: <span class="math">&omega;<sub>A</sub>r<sub>A</sub> = &omega;<sub>B</sub>r<sub>B</sub></span>.</li>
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
          { title: "Bước 1 — Chuyển động quay biến đổi đều", html: "<p><span class=\"math\">&alpha; = 3 rad/s<sup>2</sup></span> không đổi nên áp dụng công thức quay đều biến đổi.</p>" },
          { title: "Bước 2 — Tính &omega;, &theta; và số vòng", html: "<span class=\"math-block\">&omega; = 2 + 3(4) = 14,0 rad/s; &nbsp; &theta; = 2(4) + &frac12;(3)(4<sup>2</sup>) = 32,0 rad &rArr; N = <span class=\"frac\"><span class=\"num\">32</span><span class=\"den\">2&pi;</span></span> = 5,09 vòng</span>" },
          { title: "Bước 3 — Tính v<sub>P</sub>, a<sub>t</sub>, a<sub>n</sub>, a<sub>P</sub>", html: "<span class=\"math-block\">v<sub>P</sub> = 14(0,25) = 3,50 m/s; &nbsp; a<sub>t</sub> = 3(0,25) = 0,750 m/s<sup>2</sup>; &nbsp; a<sub>n</sub> = 14<sup>2</sup>(0,25) = 49,0 m/s<sup>2</sup></span><span class=\"math-block\">a<sub>P</sub> = <span class=\"sqrt\"><span class=\"sqrt-sign\">&radic;</span><span class=\"sqrt-body\">0,75<sup>2</sup> + 49<sup>2</sup></span></span> = 49,01 &approx; 49,0 m/s<sup>2</sup></span>" },
          { title: "Bước 4 — Nhận xét", html: "<p>Gia tốc pháp tuyến rất lớn so với tiếp tuyến nên độ lớn gia tốc xấp xỉ a<sub>n</sub>.</p>" }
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
          { title: "Bước 1 — Tìm &omega;<sub>A</sub> tại t = 3 s", html: "<p><span class=\"math\">&omega;<sub>A</sub> = 0 + 4(3) = 12,0 rad/s (CCW)</span>.</p>" },
          { title: "Bước 2 — Truyền động ăn khớp ngoài A &rarr; B", html: "<span class=\"math-block\">&omega;<sub>B</sub> = 12(<span class=\"frac\"><span class=\"num\">0,10</span><span class=\"den\">0,25</span></span>) = 4,80 rad/s (CW); &nbsp;&nbsp; &alpha;<sub>B</sub> = 4(<span class=\"frac\"><span class=\"num\">0,10</span><span class=\"den\">0,25</span></span>) = 1,60 rad/s<sup>2</sup> (CW)</span>" },
          { title: "Bước 3 — Đồng trục B = C &amp; Vật M đi thẳng", html: "<span class=\"math-block\">v<sub>M</sub> = &omega;<sub>B</sub>r<sub>C</sub> = 4,80(0,15) = 0,720 m/s; &nbsp;&nbsp; a<sub>M</sub> = &alpha;<sub>B</sub>r<sub>C</sub> = 1,60(0,15) = 0,240 m/s<sup>2</sup></span>" },
          { title: "Bước 4 — Bẫy cần tránh", html: "<p>Vật M đi thẳng đứng theo dây nên gia tốc a<sub>M</sub> chỉ bằng gia tốc tiếp tuyến &alpha;<sub>B</sub>r<sub>C</sub> (không cộng &omega;<sup>2</sup>r<sub>C</sub>).</p>" }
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
          { title: "Bước 1 — Điều kiện lăn không trượt (quay CW)", html: "<span class=\"math-block\">&omega; = <span class=\"frac\"><span class=\"num\">3</span><span class=\"den\">0,30</span></span> = 10,0 rad/s (CW); &nbsp;&nbsp; &alpha; = <span class=\"frac\"><span class=\"num\">1,5</span><span class=\"den\">0,30</span></span> = 5,00 rad/s<sup>2</sup> (CW)</span>" },
          { title: "Bước 2 — Tại điểm tiếp xúc C (0, &minus;0,3)", html: "<span class=\"math-block\"><span class=\"vec\">v</span><sub>C</sub> = 0; &nbsp;&nbsp; <span class=\"vec\">a</span><sub>C</sub> = 1,5<span class=\"vec\">i</span> + (&minus;5<span class=\"vec\">k</span>)&times;(&minus;0,3<span class=\"vec\">j</span>) &minus; 10<sup>2</sup>(&minus;0,3<span class=\"vec\">j</span>) = +30,0<span class=\"vec\">j</span> m/s<sup>2</sup></span>" },
          { title: "Bước 3 — Tại đỉnh A (0, +0,3) và biên phải B (+0,3, 0)", html: "<span class=\"math-block\"><span class=\"vec\">v</span><sub>A</sub> = 6,00<span class=\"vec\">i</span> m/s; &nbsp; <span class=\"vec\">a</span><sub>A</sub> = 3,00<span class=\"vec\">i</span> &minus; 30,0<span class=\"vec\">j</span> &rArr; a<sub>A</sub> = 30,1 m/s<sup>2</sup></span><span class=\"math-block\"><span class=\"vec\">v</span><sub>B</sub> = 3<span class=\"vec\">i</span> &minus; 3<span class=\"vec\">j</span> (4,24 m/s); &nbsp; <span class=\"vec\">a</span><sub>B</sub> = &minus;28,5<span class=\"vec\">i</span> &minus; 1,5<span class=\"vec\">j</span> &rArr; a<sub>B</sub> = 28,5 m/s<sup>2</sup></span>" },
          { title: "Bước 4 — Ghi nhớ vàng", html: "<p>Tại điểm tiếp xúc C, vận tốc bằng 0 nhưng <strong>gia tốc vẫn là &omega;<sup>2</sup>R = 30,0 m/s<sup>2</sup> hướng lên tâm O</strong>!</p>" }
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
          { title: "Bước 1 — Dựng đường vuông góc tìm Tâm I", html: "<p>Qua A kẻ ngang (vuông góc tường), qua B kẻ đứng (vuông góc sàn) &rarr; cắt nhau tại <span class=\"math\">I(<span class=\"sqrt\"><span class=\"sqrt-sign\">&radic;</span><span class=\"sqrt-body\">3</span></span>, 1)</span>.</p>" },
          { title: "Bước 2 — Tính tay đòn đến Tâm I", html: "<span class=\"math-block\">r<sub>B/I</sub> = 2sin30&deg; = 1,00 m; &nbsp; r<sub>A/I</sub> = 2cos30&deg; = <span class=\"sqrt\"><span class=\"sqrt-sign\">&radic;</span><span class=\"sqrt-body\">3</span></span> = 1,732 m; &nbsp; r<sub>M/I</sub> = <span class=\"frac\"><span class=\"num\">L</span><span class=\"den\">2</span></span> = 1,00 m</span>" },
          { title: "Bước 3 — Tính &omega;<sub>AB</sub>, v<sub>A</sub>, v<sub>M</sub>", html: "<span class=\"math-block\">&omega;<sub>AB</sub> = <span class=\"frac\"><span class=\"num\">4</span><span class=\"den\">1,00</span></span> = 4,00 rad/s (CCW); &nbsp; v<sub>A</sub> = 4<span class=\"sqrt\"><span class=\"sqrt-sign\">&radic;</span><span class=\"sqrt-body\">3</span></span> = 6,93 m/s (xuống); &nbsp; v<sub>M</sub> = 4,00 m/s</span>" },
          { title: "Bước 4 — Kiểm chứng chiếu dọc thanh", html: "<p><span class=\"math\">v<sub>A</sub>sin30&deg; = 2<span class=\"sqrt\"><span class=\"sqrt-sign\">&radic;</span><span class=\"sqrt-body\">3</span></span> = v<sub>B</sub>cos30&deg;</span> (khớp tuyệt đối).</p>" }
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
          { title: "Bước 1 — Tìm vận tốc khớp A", html: "<p><span class=\"math\">v<sub>A</sub> = &omega;<sub>OA</sub>&middot;r = 10 &times; 0,20 = 2,00 m/s</span> (hướng ngang sang trái).</p>" },
          { title: "Bước 2 — Vẽ đường vuông góc tìm Tâm I", html: "<p>Đường vuông góc với <span class=\"math\"><span class=\"vec\">v</span><sub>A</sub></span> (thẳng đứng qua A) và đường vuông góc với <span class=\"math\"><span class=\"vec\">v</span><sub>B</sub></span> (thẳng đứng qua B) <strong>song song nhau</strong> &rArr; Tâm I ở vô cực (&infin;).</p>" },
          { title: "Bước 3 — Kết luận ngay &amp; kiểm chứng véctơ", html: "<span class=\"math-block\">&omega;<sub>AB</sub> = 0 rad/s; &nbsp;&nbsp; v<sub>B</sub> = v<sub>A</sub> = 2,00 m/s (sang trái)</span>" },
          { title: "Bước 4 — Lưu ý", html: "<p>Khi I ở &infin;, thanh AB tịnh tiến tức thời (nhưng gia tốc góc &alpha;<sub>AB</sub> vẫn có thể khác 0).</p>" }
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
          { title: "Bước 1 — Véctơ vị trí từ B sang A", html: "<p><span class=\"math\"><span class=\"vec\">r</span><sub>A/B</sub> = &minus;<span class=\"sqrt\"><span class=\"sqrt-sign\">&radic;</span><span class=\"sqrt-body\">3</span></span><span class=\"vec\">i</span> + 1<span class=\"vec\">j</span> (m)</span>; đầu A chạy dọc trục y nên <span class=\"math\">a<sub>Ax</sub> = 0</span>.</p>" },
          { title: "Bước 2 — Phương trình gia tốc song phẳng", html: "<span class=\"math-block\">a<sub>Ay</sub><span class=\"vec\">j</span> = 0 + &alpha;<sub>AB</sub><span class=\"vec\">k</span>&times;(&minus;<span class=\"sqrt\"><span class=\"sqrt-sign\">&radic;</span><span class=\"sqrt-body\">3</span></span><span class=\"vec\">i</span> + <span class=\"vec\">j</span>) &minus; 4<sup>2</sup>(&minus;<span class=\"sqrt\"><span class=\"sqrt-sign\">&radic;</span><span class=\"sqrt-body\">3</span></span><span class=\"vec\">i</span> + <span class=\"vec\">j</span>)</span><span class=\"math-block\">= (&minus;&alpha;<sub>AB</sub> + 16<span class=\"sqrt\"><span class=\"sqrt-sign\">&radic;</span><span class=\"sqrt-body\">3</span></span>)<span class=\"vec\">i</span> + (&minus;<span class=\"sqrt\"><span class=\"sqrt-sign\">&radic;</span><span class=\"sqrt-body\">3</span></span>&alpha;<sub>AB</sub> &minus; 16)<span class=\"vec\">j</span></span>" },
          { title: "Bước 3 — Cân bằng từng thành phần", html: "<span class=\"math-block\">Ox: &minus;&alpha;<sub>AB</sub> + 16<span class=\"sqrt\"><span class=\"sqrt-sign\">&radic;</span><span class=\"sqrt-body\">3</span></span> = 0 &rArr; &alpha;<sub>AB</sub> = 27,71 &approx; 27,7 rad/s<sup>2</sup> (CCW)</span><span class=\"math-block\">Oy: a<sub>Ay</sub> = &minus;<span class=\"sqrt\"><span class=\"sqrt-sign\">&radic;</span><span class=\"sqrt-body\">3</span></span>(16<span class=\"sqrt\"><span class=\"sqrt-sign\">&radic;</span><span class=\"sqrt-body\">3</span></span>) &minus; 16 = &minus;64,0 m/s<sup>2</sup> (64,0 m/s<sup>2</sup> xuống)</span>" },
          { title: "Bước 4 — Kiểm chứng đạo hàm x<sub>B</sub><sup>2</sup> + y<sub>A</sub><sup>2</sup> = L<sup>2</sup>", html: "<p><span class=\"math\">4<sup>2</sup> + 0 + (&minus;4<span class=\"sqrt\"><span class=\"sqrt-sign\">&radic;</span><span class=\"sqrt-body\">3</span></span>)<sup>2</sup> + 1&middot;a<sub>Ay</sub> = 0 &rArr; a<sub>Ay</sub> = &minus;64,0 m/s<sup>2</sup></span> (khớp tuyệt đối).</p>" }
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
          { title: "Bước 1 — Chọn trục cực tự do (<span class=\"vec\">e</span><sub>r</sub>, <span class=\"vec\">e</span><sub>&theta;</sub>) tại M", html: "<p><span class=\"math\"><span class=\"vec\">e</span><sub>r</sub></span> hướng ra xa O; <span class=\"math\"><span class=\"vec\">e</span><sub>&theta;</sub></span> hướng theo chiều quay CCW.</p>" },
          { title: "Bước 2 — Tính vận tốc tuyệt đối v<sub>a</sub>", html: "<span class=\"math-block\">v<sub>r</sub> = 1,5 m/s (<span class=\"vec\">e</span><sub>r</sub>); &nbsp; v<sub>e</sub> = &omega;r = 2,00 m/s (<span class=\"vec\">e</span><sub>&theta;</sub>) &rArr; v<sub>a</sub> = <span class=\"sqrt\"><span class=\"sqrt-sign\">&radic;</span><span class=\"sqrt-body\">1,5<sup>2</sup> + 2<sup>2</sup></span></span> = 2,50 m/s</span>" },
          { title: "Bước 3 — Tính 4 thành phần gia tốc &amp; Coriolis", html: "<span class=\"math-block\">a<sub>e</sub><sup>n</sup> = &minus;&omega;<sup>2</sup>r = &minus;8,00 m/s<sup>2</sup> (<span class=\"vec\">e</span><sub>r</sub>); &nbsp; a<sub>e</sub><sup>t</sup> = +&alpha;r = +1,00 m/s<sup>2</sup> (<span class=\"vec\">e</span><sub>&theta;</sub>); &nbsp; a<sub>r</sub> = +3,00 m/s<sup>2</sup> (<span class=\"vec\">e</span><sub>r</sub>)</span><span class=\"math-block\">a<sub>C</sub> = 2&omega;v<sub>r</sub> = 2(4)(1,5) = +12,0 m/s<sup>2</sup> (xoay <span class=\"vec\">v</span><sub>r</sub> 90&deg; CCW &rArr; hướng +<span class=\"vec\">e</span><sub>&theta;</sub>)</span>" },
          { title: "Bước 4 — Tổng hợp gia tốc tuyệt đối a<sub>a</sub>", html: "<span class=\"math-block\">a<sub>a,r</sub> = 3 &minus; 8 = &minus;5,00; &nbsp; a<sub>a,&theta;</sub> = 1 + 12 = +13,0 &rArr; a<sub>a</sub> = <span class=\"sqrt\"><span class=\"sqrt-sign\">&radic;</span><span class=\"sqrt-body\">(&minus;5)<sup>2</sup> + 13<sup>2</sup></span></span> = 13,93 &approx; 13,9 m/s<sup>2</sup></span>" }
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
          { title: "Bước 1 — Gắn hệ trục tức thời tại P", html: "<p>Lấy <span class=\"math\"><span class=\"vec\">e</span><sub>r</sub> &equiv; <span class=\"vec\">i</span></span> (ra ngoài), <span class=\"math\"><span class=\"vec\">e</span><sub>&theta;</sub> &equiv; <span class=\"vec\">j</span></span> (CCW). Do quay CW nên <span class=\"math\"><span class=\"vec\">&omega;</span> = &minus;5<span class=\"vec\">k</span></span>; do đi vào tâm nên <span class=\"math\"><span class=\"vec\">v</span><sub>r</sub> = &minus;2<span class=\"vec\">i</span> m/s</span>.</p>" },
          { title: "Bước 2 — Vận tốc tuyệt đối v<sub>a</sub>", html: "<span class=\"math-block\"><span class=\"vec\">v</span><sub>e</sub> = (&minus;5<span class=\"vec\">k</span>)&times;(0,4<span class=\"vec\">i</span>) = &minus;2,00<span class=\"vec\">j</span> m/s &rArr; v<sub>a</sub> = <span class=\"sqrt\"><span class=\"sqrt-sign\">&radic;</span><span class=\"sqrt-body\">(&minus;2)<sup>2</sup> + (&minus;2)<sup>2</sup></span></span> = 2<span class=\"sqrt\"><span class=\"sqrt-sign\">&radic;</span><span class=\"sqrt-body\">2</span></span> = 2,83 m/s</span>" },
          { title: "Bước 3 — Xoay 90&deg; tìm chiều gia tốc Coriolis", html: "<p>Véctơ <span class=\"math\"><span class=\"vec\">v</span><sub>r</sub></span> chỉ vào tâm (&minus;<span class=\"math\"><span class=\"vec\">i</span></span>). Xoay <span class=\"math\"><span class=\"vec\">v</span><sub>r</sub></span> đi 90&deg; theo chiều quay <strong>CW</strong> của đĩa &rArr; mũi tên chỉ thẳng lên (+<span class=\"math\"><span class=\"vec\">j</span></span>)!</p><span class=\"math-block\"><span class=\"vec\">a</span><sub>C</sub> = 2(&minus;5<span class=\"vec\">k</span>)&times;(&minus;2<span class=\"vec\">i</span>) = +20,0<span class=\"vec\">j</span> m/s<sup>2</sup></span>" },
          { title: "Bước 4 — Tổng hợp gia tốc tuyệt đối a<sub>a</sub>", html: "<span class=\"math-block\"><span class=\"vec\">a</span><sub>e</sub><sup>n</sup> = &minus;5<sup>2</sup>(0,4)<span class=\"vec\">i</span> = &minus;10,0<span class=\"vec\">i</span> m/s<sup>2</sup> &rArr; <span class=\"vec\">a</span><sub>a</sub> = &minus;10,0<span class=\"vec\">i</span> + 20,0<span class=\"vec\">j</span> &rArr; a<sub>a</sub> = <span class=\"sqrt\"><span class=\"sqrt-sign\">&radic;</span><span class=\"sqrt-body\">(&minus;10)<sup>2</sup> + 20<sup>2</sup></span></span> = 22,4 m/s<sup>2</sup></span>" }
        ],
        answer: "<span class=\"math\">v<sub>a</sub> = 2,83 m/s; &nbsp; <span class=\"vec\">a</span><sub>C</sub> = +20,0<span class=\"vec\">j</span> m/s<sup>2</sup>; &nbsp; a<sub>a</sub> = 22,4 m/s<sup>2</sup></span>",
        trap: "Cả chiều quay (CW) và chiều trượt (vào tâm) đều đảo ngược so với 6-7 nên dấu của a<sub>C</sub> lại hướng lên (+j)!"
      }
    ]
  }
];
