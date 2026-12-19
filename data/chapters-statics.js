window.TLU_STATICS = [
  {
    id: "ch1",
    code: "Chương 1",
    title: "Khái niệm Cơ bản, Tiên đề Tĩnh học & Hệ đơn vị",
    subtitle: "Nền tảng lý thuyết, quy đổi SI \u2194 Hệ Anh (US) & 5 bài tập bổ sung",
    theoryHtml: `
      <h3>1. Các khái niệm &amp; Định luật nền tảng</h3>
      <ul>
        <li><strong>Chất điểm:</strong> Vật có khối lượng nhưng kích thước không đáng kể (ví dụ: nút dây cáp, điểm treo vật).</li>
        <li><strong>Vật rắn tuyệt đối:</strong> Khoảng cách giữa hai điểm bất kỳ không đổi dưới tác dụng lực.</li>
        <li><strong>Định luật II Newton:</strong> <span class="math"><span class="vec">F</span> = m&middot;<span class="vec">a</span></span>. Trọng lượng gần mặt đất: <span class="math">W = m&middot;g</span> với <strong>g = 9,81 m/s<sup>2</sup></strong> (SI) hoặc <strong>g = 32,2 ft/s<sup>2</sup></strong> (US).</li>
        <li><strong>Vạn vật hấp dẫn:</strong> <span class="math">F = G&middot;<span class="frac"><span class="num">m<sub>1</sub>&middot;m<sub>2</sub></span><span class="den">r<sup>2</sup></span></span></span>, với <span class="math">G = 66,73 &times; 10<sup>&minus;12</sup> m<sup>3</sup>/(kg&middot;s<sup>2</sup>)</span>.</li>
        <li><strong>5 Tiên đề Tĩnh học:</strong> (1) Hai lực cân bằng; (2) Thêm/bớt hệ lực cân bằng &rarr; nguyên lý trượt lực; (3) Hình bình hành lực <span class="math">F<sub>R</sub> = <span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">F<sub>1</sub><sup>2</sup> + F<sub>2</sub><sup>2</sup> + 2F<sub>1</sub>F<sub>2</sub>cos&phi;</span></span></span>; (4) Tác dụng &amp; phản tác dụng; (5) Hóa rắn.</li>
      </ul>
      <h3>2. Bảng đổi đơn vị SI &harr; Hệ Anh &amp; Quy tắc làm tròn</h3>
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th>Đại lượng</th><th>SI</th><th>Hệ Anh (US)</th><th>Hệ số quy đổi chuẩn</th></tr></thead>
          <tbody>
            <tr><td>Chiều dài</td><td>m, mm</td><td>ft, in, mi</td><td>1 ft = 12 in = 0,3048 m; 1 mi = 5280 ft</td></tr>
            <tr><td>Lực</td><td>N, kN</td><td>lb, kip</td><td>1 lb = 4,44822 N; 1 kip = 1000 lb</td></tr>
            <tr><td>Khối lượng</td><td>kg, tấn</td><td>slug</td><td>1 slug = 14,5939 kg</td></tr>
            <tr><td>Mômen</td><td>N&middot;m</td><td>lb&middot;ft</td><td>1 lb&middot;ft = 1,35582 N&middot;m</td></tr>
            <tr><td>Áp suất</td><td>Pa, kPa</td><td>lb/ft<sup>2</sup>, psi</td><td>1 lb/ft<sup>2</sup> = 47,8803 Pa; 1 psi = 6,895 kPa</td></tr>
          </tbody>
        </table>
      </div>
      <p><strong>Quy tắc làm tròn:</strong> Giữ ít nhất 4&ndash;5 chữ số có nghĩa ở bước trung gian; kết quả cuối làm tròn <strong>3 chữ số có nghĩa</strong>.</p>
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
            title: "Bước 1 — Xác định hệ số quy đổi gốc",
            html: "<p>Ghi nhớ 3 hệ số nền tảng: <span class=\"math\">1 ft = 0,3048 m</span>, <span class=\"math\">1 lb = 4,44822 N</span>, <span class=\"math\">1 mi = 5280 ft</span>, <span class=\"math\">1 h = 3600 s</span>.</p>"
          },
          {
            title: "Bước 2 — Đổi vận tốc (câu a)",
            html: "<span class=\"math-block\">v = <span class=\"frac\"><span class=\"num\">60 &times; 5280 ft</span><span class=\"den\">3600 s</span></span> = 88,0 ft/s</span><span class=\"math-block\">v = 88,0 &times; 0,3048 = 26,8224 &approx; 26,8 m/s</span>"
          },
          {
            title: "Bước 3 — Đổi mômen &amp; áp suất (câu b, c)",
            html: "<span class=\"math-block\">M = 450 &times; 4,44822 &times; 0,3048 = 610,12 &approx; 610 N&middot;m</span><span class=\"math-block\">p = <span class=\"frac\"><span class=\"num\">200 &times; 4,44822 N</span><span class=\"den\">(0,3048 m)<sup>2</sup></span></span> = 9576,05 Pa &approx; 9,58 kPa</span>"
          },
          {
            title: "Bước 4 — Kết luận &amp; Kiểm tra thứ nguyên",
            html: "<p>Kiểm tra bậc lũy thừa của đơn vị diện tích ở câu (c): <span class=\"math\">ft<sup>2</sup> &rarr; m<sup>2</sup></span> bắt buộc bình phương <span class=\"math\">(0,3048)<sup>2</sup></span>.</p>"
          }
        ],
        answer: "<span class=\"math\">v = 88,0 ft/s = 26,8 m/s; &nbsp; M = 610 N&middot;m; &nbsp; p = 9,58 kPa</span>",
        trap: "Rất dễ quên bình phương 0,3048 khi đổi ft<sup>2</sup> sang m<sup>2</sup>."
      },
      {
        id: "1-2",
        title: "Trọng lượng và Khối lượng trong 2 hệ đơn vị",
        topic: "Trọng lượng W = mg",
        unitSystem: "SI / US",
        statement: "Cho <span class=\"math\">g = 9,81 m/s<sup>2</sup></span> (SI) và <span class=\"math\">g = 32,2 ft/s<sup>2</sup></span> (US). Tính: (a) Trọng lượng theo N và kN của ống thép <span class=\"math\">m = 30 kg</span>; (b) Trọng lượng theo kN của dầm <span class=\"math\">m = 2,5 tấn</span>; (c) Kiện hàng nặng <span class=\"math\">W = 400 lb</span>: đổi sang N và tìm khối lượng theo kg và slug.",
        steps: [
          {
            title: "Bước 1 — Phân biệt kg (khối lượng) với lb (lực)",
            html: "<p>Kilôgam là khối lượng nên phải nhân <span class=\"math\">g = 9,81 m/s<sup>2</sup></span> để ra lực Newton. Pound (<span class=\"math\">lb</span>) đã là lực trọng lượng sẵn.</p>"
          },
          {
            title: "Bước 2 — Tính trọng lượng câu (a) và (b)",
            html: "<span class=\"math-block\">W<sub>a</sub> = 30 &times; 9,81 = 294,3 N &approx; 294 N = 0,294 kN</span><span class=\"math-block\">m<sub>b</sub> = 2,5 &times; 1000 = 2500 kg &rArr; W<sub>b</sub> = 2500 &times; 9,81 = 24 525 N &approx; 24,5 kN</span>"
          },
          {
            title: "Bước 3 — Đổi W<sub>c</sub> = 400 lb sang N, kg, slug",
            html: "<span class=\"math-block\">W<sub>c</sub> = 400 &times; 4,44822 = 1779,29 N &approx; 1,78 kN</span><span class=\"math-block\">m = <span class=\"frac\"><span class=\"num\">1779,29</span><span class=\"den\">9,81</span></span> = 181,37 &approx; 181 kg; &nbsp;&nbsp; m = <span class=\"frac\"><span class=\"num\">400</span><span class=\"den\">32,2</span></span> = 12,42 &approx; 12,4 slug</span>"
          },
          {
            title: "Bước 4 — Kiểm chứng chéo slug &rarr; kg",
            html: "<p>Thử lại: <span class=\"math\">12,422 slug &times; 14,5939 = 181,3 kg</span> (khớp tuyệt đối).</p>"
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
            title: "Bước 1 — Tóm tắt dữ kiện chuẩn SI",
            html: "<p><span class=\"math\">m<sub>1</sub> = 80 kg, m<sub>2</sub> = 50 kg, r = 0,4 m, G = 66,73 &times; 10<sup>&minus;12</sup> m<sup>3</sup>/(kg&middot;s<sup>2</sup>)</span>.</p>"
          },
          {
            title: "Bước 2 — Tính lực hấp dẫn",
            html: "<span class=\"math-block\">F = G<span class=\"frac\"><span class=\"num\">m<sub>1</sub>m<sub>2</sub></span><span class=\"den\">r<sup>2</sup></span></span> = 66,73&times;10<sup>&minus;12</sup> &times; <span class=\"frac\"><span class=\"num\">80 &times; 50</span><span class=\"den\">0,4<sup>2</sup></span></span> = 1,66825 &times; 10<sup>&minus;6</sup> N &approx; 1,67 &mu;N</span>"
          },
          {
            title: "Bước 3 — Tính trọng lượng W<sub>2</sub> &amp; lập tỷ số",
            html: "<span class=\"math-block\">W<sub>2</sub> = 50 &times; 9,81 = 490,5 N &rArr; <span class=\"frac\"><span class=\"num\">F</span><span class=\"den\">W<sub>2</sub></span></span> = <span class=\"frac\"><span class=\"num\">1,66825&times;10<sup>&minus;6</sup></span><span class=\"den\">490,5</span></span> &approx; 3,40 &times; 10<sup>&minus;9</sup></span>"
          },
          {
            title: "Bước 4 — Ý nghĩa kỹ thuật",
            html: "<p>Lực hấp dẫn giữa các vật thông thường nhỏ hơn hàng tỷ lần so với trọng lực Trái Đất nên bỏ qua trong tính toán kết cấu.</p>"
          }
        ],
        answer: "<span class=\"math\">F = 1,67 &mu;N; &nbsp; W<sub>2</sub> = 490,5 N; &nbsp; F/W<sub>2</sub> = 3,40 &times; 10<sup>&minus;9</sup></span>",
        trap: "Chú ý tiền tố &mu;N = 10<sup>&minus;6</sup> N và bình phương khoảng cách r = 0,4 m."
      },
      {
        id: "1-4",
        title: "Tổng hợp lực bằng Quy tắc Hình bình hành",
        topic: "Hình bình hành lực",
        unitSystem: "SI",
        statement: "Hai lực <span class=\"math\"><span class=\"vec\">F</span><sub>1</sub></span> (<span class=\"math\">300 N</span>) và <span class=\"math\"><span class=\"vec\">F</span><sub>2</sub></span> (<span class=\"math\">400 N</span>) đồng quy tạo với nhau góc <span class=\"math\">&phi; = 60&deg;</span>. Xác định độ lớn hợp lực <span class=\"math\">F<sub>R</sub></span> và góc <span class=\"math\">&alpha;</span> hợp bởi <span class=\"math\"><span class=\"vec\">F</span><sub>R</sub></span> với <span class=\"math\"><span class=\"vec\">F</span><sub>1</sub></span>.",
        steps: [
          {
            title: "Bước 1 — Đọc đề &amp; nhận dạng dạng bài",
            html: "<p>Hai lực đồng quy cho độ lớn và góc kẹp <span class=\"math\">&phi; = 60&deg;</span> &rarr; dùng Quy tắc Hình bình hành (định lý hàm cos &amp; hàm sin).</p>"
          },
          {
            title: "Bước 2 — Dựng tam giác lực",
            html: "<p>Tịnh tiến <span class=\"math\"><span class=\"vec\">F</span><sub>2</sub></span> nối tiếp vào ngọn <span class=\"math\"><span class=\"vec\">F</span><sub>1</sub></span>. Trong tam giác lực tạo thành, góc xen giữa cạnh <span class=\"math\">F<sub>1</sub></span> và cạnh <span class=\"math\">F<sub>2</sub></span> là <span class=\"math\">180&deg; &minus; 60&deg; = 120&deg;</span>.</p>"
          },
          {
            title: "Bước 3 — Tính độ lớn hợp lực &amp; góc &alpha;",
            html: "<span class=\"math-block\">F<sub>R</sub> = <span class=\"sqrt\"><span class=\"sqrt-sign\">&radic;</span><span class=\"sqrt-body\">300<sup>2</sup> + 400<sup>2</sup> + 2(300)(400)cos60&deg;</span></span> = <span class=\"sqrt\"><span class=\"sqrt-sign\">&radic;</span><span class=\"sqrt-body\">370 000</span></span> = 608,28 &approx; 608 N</span><span class=\"math-block\"><span class=\"frac\"><span class=\"num\">sin&alpha;</span><span class=\"den\">400</span></span> = <span class=\"frac\"><span class=\"num\">sin120&deg;</span><span class=\"den\">608,28</span></span> &rArr; sin&alpha; = 0,5695 &rArr; &alpha; = 34,715&deg; &approx; 34,7&deg;</span>"
          },
          {
            title: "Bước 4 — Kiểm chứng bằng tọa độ",
            html: "<p>Đặt <span class=\"math\"><span class=\"vec\">F</span><sub>1</sub></span> dọc +x: <span class=\"math\">F<sub>Rx</sub> = 300 + 400cos60&deg; = 500 N</span>, <span class=\"math\">F<sub>Ry</sub> = 400sin60&deg; = 346,41 N</span> &rArr; <span class=\"math\">arctan(346,41/500) = 34,715&deg;</span> (khớp).</p>"
          }
        ],
        answer: "<span class=\"math\">F<sub>R</sub> = 608 N; &nbsp; &alpha; = 34,7&deg;</span>",
        trap: "Trong tam giác lực góc đối diện cạnh F<sub>R</sub> là 180&deg; &minus; &phi; = 120&deg;, nên dùng dấu + ở công thức tổng quát hoặc dấu &minus; với cos120&deg;."
      },
      {
        id: "1-5",
        title: "Phân tích lực đứng theo hai trục nghiêng u, v",
        topic: "Tam giác lực",
        unitSystem: "SI",
        statement: "Phân tích lực thẳng đứng <span class=\"math\">F = 600 N</span> (hướng xuống) thành hai thành phần dọc theo trục <span class=\"math\">u</span> (hợp phương ngang góc <span class=\"math\">30&deg;</span> xuống-phải) và trục <span class=\"math\">v</span> (hợp phương đứng góc <span class=\"math\">45&deg;</span> xuống-trái).",
        steps: [
          {
            title: "Bước 1 — Xác định góc kẹp giữa lực F và các trục",
            html: "<p>Trục <span class=\"math\">u</span> hợp phương ngang 30&deg; &rArr; hợp phương đứng (hướng xuống của <span class=\"math\"><span class=\"vec\">F</span></span>) góc <span class=\"math\">90&deg; &minus; 30&deg; = 60&deg;</span>. Trục <span class=\"math\">v</span> hợp phương đứng góc <span class=\"math\">45&deg;</span>.</p>"
          },
          {
            title: "Bước 2 — Dựng tam giác lực &amp; đọc 3 góc trong",
            html: "<p>Hai góc kề cạnh <span class=\"math\">F</span> là <span class=\"math\">60&deg;</span> (đối diện <span class=\"math\">F<sub>v</sub></span>) và <span class=\"math\">45&deg;</span> (đối diện <span class=\"math\">F<sub>u</sub></span>). Góc còn lại đối diện <span class=\"math\">F</span> là <span class=\"math\">&gamma; = 180&deg; &minus; 60&deg; &minus; 45&deg; = 75&deg;</span>.</p>"
          },
          {
            title: "Bước 3 — Áp dụng Định lý hàm sin",
            html: "<span class=\"math-block\"><span class=\"frac\"><span class=\"num\">F<sub>u</sub></span><span class=\"den\">sin45&deg;</span></span> = <span class=\"frac\"><span class=\"num\">F<sub>v</sub></span><span class=\"den\">sin60&deg;</span></span> = <span class=\"frac\"><span class=\"num\">600</span><span class=\"den\">sin75&deg;</span></span></span><span class=\"math-block\">F<sub>u</sub> = 600&middot;<span class=\"frac\"><span class=\"num\">sin45&deg;</span><span class=\"den\">sin75&deg;</span></span> = 439,23 &approx; 439 N; &nbsp; F<sub>v</sub> = 600&middot;<span class=\"frac\"><span class=\"num\">sin60&deg;</span><span class=\"den\">sin75&deg;</span></span> = 537,95 &approx; 538 N</span>"
          },
          {
            title: "Bước 4 — Kiểm chứng chiếu ngang &amp; đứng",
            html: "<p>Chiếu ngang: <span class=\"math\">439,23cos30&deg; &minus; 537,95sin45&deg; = 380,38 &minus; 380,38 = 0</span>. Chiếu đứng: <span class=\"math\">&minus;439,23sin30&deg; &minus; 537,95cos45&deg; = &minus;600 N</span>.</p>"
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
      <h3>1. Chiếu lực &amp; Bảng góc phần tư (Tránh sai arctan)</h3>
      <p>Với <span class="math">F<sub>Rx</sub> = &sum;F<sub>x</sub></span>, <span class="math">F<sub>Ry</sub> = &sum;F<sub>y</sub></span>, độ lớn <span class="math">F<sub>R</sub> = <span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">F<sub>Rx</sub><sup>2</sup> + F<sub>Ry</sub><sup>2</sup></span></span></span>. Gọi <span class="math">&alpha; = arctan(|F<sub>Ry</sub>/F<sub>Rx</sub>|)</span>:</p>
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th>Góc phần tư</th><th>Dấu (F<sub>Rx</sub>, F<sub>Ry</sub>)</th><th>Góc &theta; (CCW từ +x)</th></tr></thead>
          <tbody>
            <tr><td>I</td><td>(+, +)</td><td><span class="math">&theta; = &alpha;</span></td></tr>
            <tr><td>II</td><td>(&minus;, +)</td><td><span class="math">&theta; = 180&deg; &minus; &alpha;</span></td></tr>
            <tr><td>III</td><td>(&minus;, &minus;)</td><td><span class="math">&theta; = 180&deg; + &alpha;</span></td></tr>
            <tr><td>IV</td><td>(+, &minus;)</td><td><span class="math">&theta; = 360&deg; &minus; &alpha;</span> (hoặc góc CW bằng <span class="math">&alpha;</span>)</td></tr>
          </tbody>
        </table>
      </div>
      <h3>2. Tam giác tỷ lệ, Varignon &amp; Ngẫu lực</h3>
      <ul>
        <li><strong>Tam giác tỷ lệ (a, b, c):</strong> Chiếu ngang nhân <span class="math">a/c</span>, chiếu đứng nhân <span class="math">b/c</span> (không cần bấm arctan).</li>
        <li><strong>Định lý Varignon (Quy ước CCW là +):</strong> <span class="math">M<sub>O</sub>(<span class="vec">F</span>) = &Delta;x&middot;F<sub>y</sub> &minus; &Delta;y&middot;F<sub>x</sub></span> với <span class="math">&Delta;x = x &minus; x<sub>O</sub>, &Delta;y = y &minus; y<sub>O</sub></span>.</li>
        <li><strong>Ngẫu lực:</strong> <span class="math">M = F&middot;d</span> là <strong>véctơ tự do</strong> — không phụ thuộc tâm lấy mômen và đặt ở đâu trên vật cũng như nhau.</li>
      </ul>
    `,
    problems: [
      {
        id: "2-1",
        title: "Tìm góc \u03B8 để hợp lực hướng dọc +x",
        topic: "Tổng hợp lực",
        unitSystem: "US",
        statement: "Xác định góc <span class=\"math\">&theta;</span> giữa thanh B với trục x nếu véctơ hợp lực của <span class=\"math\"><span class=\"vec\">F</span><sub>A</sub></span> (<span class=\"math\">400 lb</span>) và <span class=\"math\"><span class=\"vec\">F</span><sub>B</sub></span> (<span class=\"math\">500 lb</span>) có chiều theo chiều dương trục x. Khi đó xác định độ lớn của hợp lực.",
        steps: [
          { title: "Bước 1 — Đọc góc &amp; điều kiện bài toán", html: "<p><span class=\"math\"><span class=\"vec\">F</span><sub>A</sub> = 400 lb</span> hợp với trục đứng <strong>+y</strong> góc 30&deg; (góc phần tư I). <span class=\"math\"><span class=\"vec\">F</span><sub>B</sub> = 500 lb</span> hợp trục +x góc <span class=\"math\">&theta;</span> (góc phần tư IV). Hợp lực hướng dọc +x &rArr; <span class=\"math\">F<sub>Ry</sub> = 0</span>.</p>" },
          { title: "Bước 2 — Chiếu các lực lên trục x, y", html: "<span class=\"math-block\">F<sub>Ax</sub> = +400sin30&deg; = 200 lb; &nbsp; F<sub>Ay</sub> = +400cos30&deg; = 346,41 lb</span><span class=\"math-block\">F<sub>Bx</sub> = +500cos&theta;; &nbsp; F<sub>By</sub> = &minus;500sin&theta;</span>" },
          { title: "Bước 3 — Giải &theta; và tính F<sub>R</sub>", html: "<span class=\"math-block\">F<sub>Ry</sub> = 400cos30&deg; &minus; 500sin&theta; = 0 &rArr; sin&theta; = <span class=\"frac\"><span class=\"num\">346,41</span><span class=\"den\">500</span></span> = 0,69282 &rArr; &theta; = 43,854&deg; &approx; 43,9&deg;</span><span class=\"math-block\">F<sub>R</sub> = F<sub>Rx</sub> = 200 + 500cos(43,854&deg;) = 200 + 360,56 = 560,56 &approx; 561 lb</span>" },
          { title: "Bước 4 — Kết luận &amp; Bẫy", html: "<p>Kiểm tra: <span class=\"math\">400cos30&deg; &minus; 500sin(43,854&deg;) = 0</span>. Chú ý góc 30&deg; đo từ trục <strong>+y</strong>.</p>" }
        ],
        answer: "<span class=\"math\">&theta; = 43,9&deg;; &nbsp; F<sub>R</sub> = 561 lb</span>",
        trap: "Đo góc 30&deg; của F<sub>A</sub> từ trục +y nên chiếu lên x phải dùng sin30&deg; và lên y dùng cos30&deg;."
      },
      {
        id: "2-2",
        title: "Hợp lực 3 lực phẳng (Tam giác 3-4-5 & góc từ trục y)",
        topic: "Tổng hợp lực",
        unitSystem: "SI",
        statement: "Xác định độ lớn lực tổng hợp của 3 lực (<span class=\"math\">F<sub>1</sub> = 850 N</span> tỷ lệ 3-4-5, <span class=\"math\">F<sub>2</sub> = 625 N</span> hợp &minus;y góc 30&deg;, <span class=\"math\">F<sub>3</sub> = 750 N</span> hợp +y góc 45&deg;) và phương tính theo chiều CCW từ +x.",
        steps: [
          { title: "Bước 1 — Xác định góc phần tư từng lực", html: "<p><span class=\"math\"><span class=\"vec\">F</span><sub>1</sub></span> ở góc phần tư IV (ngang 4, đứng 3, huyền 5). <span class=\"math\"><span class=\"vec\">F</span><sub>2</sub></span> ở góc phần tư III (hợp &minus;y góc 30&deg;). <span class=\"math\"><span class=\"vec\">F</span><sub>3</sub></span> ở góc phần tư II (hợp +y góc 45&deg;).</p>" },
          { title: "Bước 2 — Chiếu lên x và y", html: "<span class=\"math-block\">F<sub>Rx</sub> = 850(<span class=\"frac\"><span class=\"num\">4</span><span class=\"den\">5</span></span>) &minus; 625sin30&deg; &minus; 750sin45&deg; = 680 &minus; 312,5 &minus; 530,33 = &minus;162,83 N</span><span class=\"math-block\">F<sub>Ry</sub> = &minus;850(<span class=\"frac\"><span class=\"num\">3</span><span class=\"den\">5</span></span>) &minus; 625cos30&deg; + 750cos45&deg; = &minus;510 &minus; 541,27 + 530,33 = &minus;520,94 N</span>" },
          { title: "Bước 3 — Tính độ lớn &amp; góc phần tư III", html: "<span class=\"math-block\">F<sub>R</sub> = <span class=\"sqrt\"><span class=\"sqrt-sign\">&radic;</span><span class=\"sqrt-body\">(&minus;162,83)<sup>2</sup> + (&minus;520,94)<sup>2</sup></span></span> = 545,79 &approx; 546 N</span><span class=\"math-block\">&alpha; = arctan(<span class=\"frac\"><span class=\"num\">520,94</span><span class=\"den\">162,83</span></span>) = 72,64&deg; &rArr; &theta; = 180&deg; + 72,64&deg; = 252,64&deg; &approx; 253&deg;</span>" },
          { title: "Bước 4 — Kết luận", html: "<p>Do F<sub>Rx</sub> &lt; 0 và F<sub>Ry</sub> &lt; 0 nên hợp lực nằm ở góc phần tư III.</p>" }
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
          { title: "Bước 1 — Đọc tọa độ &amp; phương lực", html: "<p>F<sub>1</sub> hướng lên-trái (45&deg;), F<sub>2</sub> hướng xuống-trái (60&deg; từ &minus;y), F<sub>3</sub> hướng thẳng đứng xuống dưới.</p>" },
          { title: "Bước 2 — Chiếu lên x và y", html: "<span class=\"math-block\">F<sub>Rx</sub> = &minus;<span class=\"frac\"><span class=\"num\">60</span><span class=\"den\">&radic;2</span></span> &minus; 70sin60&deg; = &minus;42,426 &minus; 60,622 = &minus;103,05 lb</span><span class=\"math-block\">F<sub>Ry</sub> = +<span class=\"frac\"><span class=\"num\">60</span><span class=\"den\">&radic;2</span></span> &minus; 70cos60&deg; &minus; 50 = 42,426 &minus; 35 &minus; 50 = &minus;42,57 lb</span>" },
          { title: "Bước 3 — Độ lớn &amp; góc CCW", html: "<span class=\"math-block\">F<sub>R</sub> = <span class=\"sqrt\"><span class=\"sqrt-sign\">&radic;</span><span class=\"sqrt-body\">(&minus;103,05)<sup>2</sup> + (&minus;42,57)<sup>2</sup></span></span> = 111,496 &approx; 111 lb</span><span class=\"math-block\">&theta; = 180&deg; + arctan(<span class=\"frac\"><span class=\"num\">42,574</span><span class=\"den\">103,048</span></span>) = 180&deg; + 22,45&deg; = 202,45&deg; &approx; 202&deg;</span>" },
          { title: "Bước 4 — Lưu ý làm tròn", html: "<p>Giá trị chính xác là 111,496 lb &lt; 111,5 nên làm tròn 3 chữ số có nghĩa là 111 lb.</p>" }
        ],
        answer: "<span class=\"math\">F<sub>R</sub> = 111 lb; &nbsp; &theta; = 202&deg;</span> (CCW từ +x)",
        trap: "Nhầm góc 60&deg; của F<sub>2</sub> đo từ &minus;x thay vì đo từ &minus;y."
      },
      {
        id: "2-4",
        title: "Hợp lực 3 lực &amp; đo góc từ trục tự do x'",
        topic: "Trục nghiêng x'",
        unitSystem: "SI",
        statement: "Nếu <span class=\"math\">F<sub>1</sub> = 300 N</span> và <span class=\"math\">&theta; = 10&deg;</span>, xác định độ lớn và phương chiều (CCW từ trục <span class=\"math\">x'</span>) của véctơ lực tổng hợp của ba lực tác dụng lên dầm (<span class=\"math\">F<sub>2</sub> = 200 N</span> dọc +y, <span class=\"math\">F<sub>3</sub> = 180 N</span> tỷ lệ 5-12-13).",
        steps: [
          { title: "Bước 1 — Tìm vị trí trục tự do x' &amp; góc của F<sub>1</sub>", html: "<p>Trục x' hợp trục đứng +y góc 60&deg; &rArr; hợp trục ngang +x góc <span class=\"math\">90&deg; &minus; 60&deg; = 30&deg;</span>. Vì <span class=\"math\"><span class=\"vec\">F</span><sub>1</sub></span> nằm dưới x' góc <span class=\"math\">&theta; = 10&deg;</span>, nên <span class=\"math\"><span class=\"vec\">F</span><sub>1</sub></span> hợp +x góc <span class=\"math\">30&deg; &minus; 10&deg; = 20&deg;</span>.</p>" },
          { title: "Bước 2 — Chiếu lên hệ trục chuẩn Oxy", html: "<span class=\"math-block\">F<sub>Rx</sub> = 300cos20&deg; &minus; 180(<span class=\"frac\"><span class=\"num\">12</span><span class=\"den\">13</span></span>) = 281,91 &minus; 166,15 = +115,75 N</span><span class=\"math-block\">F<sub>Ry</sub> = 300sin20&deg; + 200 + 180(<span class=\"frac\"><span class=\"num\">5</span><span class=\"den\">13</span></span>) = 102,61 + 200 + 69,23 = +371,84 N</span>" },
          { title: "Bước 3 — Tính F<sub>R</sub> và chuyển gốc đo sang trục x'", html: "<span class=\"math-block\">F<sub>R</sub> = <span class=\"sqrt\"><span class=\"sqrt-sign\">&radic;</span><span class=\"sqrt-body\">115,75<sup>2</sup> + 371,84<sup>2</sup></span></span> = 389,44 &approx; 389 N</span><span class=\"math-block\">&phi;<sub>x</sub> = arctan(<span class=\"frac\"><span class=\"num\">371,84</span><span class=\"den\">115,75</span></span>) = 72,71&deg; &rArr; &phi;<sub>x'</sub> = 72,71&deg; &minus; 30&deg; = 42,71&deg; &approx; 42,7&deg;</span>" },
          { title: "Bước 4 — Kết luận", html: "<p>Ghi rõ hướng đo là CCW tính từ trục x'.</p>" }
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
          { title: "Bước 1 — Đọc kỹ chiều đo góc", html: "<p>Đề yêu cầu đo góc theo chiều <strong>cùng chiều kim đồng hồ (CW)</strong> tính từ chiều dương trục +x.</p>" },
          { title: "Bước 2 — Chiếu lên x và y", html: "<span class=\"math-block\">F<sub>Rx</sub> = 50(<span class=\"frac\"><span class=\"num\">4</span><span class=\"den\">5</span></span>) + <span class=\"frac\"><span class=\"num\">40</span><span class=\"den\">&radic;2</span></span> &minus; 20cos60&deg; = 40 + 28,284 &minus; 10 = +58,284 kN</span><span class=\"math-block\">F<sub>Ry</sub> = 50(<span class=\"frac\"><span class=\"num\">3</span><span class=\"den\">5</span></span>) &minus; <span class=\"frac\"><span class=\"num\">40</span><span class=\"den\">&radic;2</span></span> &minus; 20sin60&deg; = 30 &minus; 28,284 &minus; 17,321 = &minus;15,605 kN</span>" },
          { title: "Bước 3 — Độ lớn &amp; góc CW", html: "<span class=\"math-block\">F<sub>R</sub> = <span class=\"sqrt\"><span class=\"sqrt-sign\">&radic;</span><span class=\"sqrt-body\">58,284<sup>2</sup> + (&minus;15,605)<sup>2</sup></span></span> = 60,337 &approx; 60,3 kN</span><span class=\"math-block\">&phi;<sub>CW</sub> = arctan(<span class=\"frac\"><span class=\"num\">15,605</span><span class=\"den\">58,284</span></span>) = 14,989&deg; &approx; 15,0&deg;</span>" },
          { title: "Bước 4 — Kiểm tra góc phần tư", html: "<p>F<sub>Rx</sub> &gt; 0, F<sub>Ry</sub> &lt; 0 &rArr; véctơ nằm dưới trục +x (góc phần tư IV), đúng chiều CW từ +x.</p>" }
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
          { title: "Bước 1 — Đọc tọa độ đặt lực &amp; tách thành phần", html: "<span class=\"math-block\">B(6, 0): &nbsp; F<sub>Bx</sub> = +260(<span class=\"frac\"><span class=\"num\">5</span><span class=\"den\">13</span></span>) = +100 N, &nbsp; F<sub>By</sub> = +260(<span class=\"frac\"><span class=\"num\">12</span><span class=\"den\">13</span></span>) = +240 N</span><span class=\"math-block\">A(2, &minus;5): &nbsp; F<sub>Ax</sub> = +400cos30&deg; = +346,41 N, &nbsp; F<sub>Ay</sub> = +400sin30&deg; = +200 N</span>" },
          { title: "Bước 2 — Tính véctơ vị trí từ tâm P(4, 3)", html: "<p>Từ P đến B: <span class=\"math\">&Delta;x<sub>B</sub> = 2 m, &Delta;y<sub>B</sub> = &minus;3 m</span>. Từ P đến A: <span class=\"math\">&Delta;x<sub>A</sub> = &minus;2 m, &Delta;y<sub>A</sub> = &minus;8 m</span>.</p>" },
          { title: "Bước 3 — Áp dụng Varignon (CCW dương)", html: "<span class=\"math-block\">M<sub>P</sub>(B) = (2)(240) &minus; (&minus;3)(100) = 480 + 300 = +780 N&middot;m</span><span class=\"math-block\">M<sub>P</sub>(A) = (&minus;2)(200) &minus; (&minus;8)(346,41) = &minus;400 + 2771,28 = +2371,28 N&middot;m</span><span class=\"math-block\">M<sub>P</sub> = 780 + 2371,28 = +3151,28 N&middot;m &approx; 3,15 kN&middot;m</span>" },
          { title: "Bước 4 — Kết luận chiều véctơ mômen", html: "<p>Dấu dương &rArr; quay <strong>ngược chiều kim đồng hồ (CCW)</strong>, véctơ hướng theo +z.</p>" }
        ],
        answer: "<span class=\"math\">M<sub>P</sub> = 3,15 kN&middot;m</span> (hoặc <span class=\"math\">3151 N&middot;m</span>), chiều CCW",
        trap: "Tam giác 5-12-13 có cạnh đứng 12, ngang 5 — tránh gán ngược thành F<sub>Bx</sub> = 240."
      },
      {
        id: "2-7",
        title: "Tìm lực F\u2083 biết tổng mômen quanh A bằng 4800 N\u00B7m (CW)",
        topic: "Mômen quanh điểm",
        unitSystem: "SI",
        statement: "Biết mômen tổng hợp của các lực đối với điểm A là <span class=\"math\">4800 N&middot;m</span> theo chiều <strong>CW</strong>. Xác định độ lớn <span class=\"math\">F<sub>3</sub></span> (tại (5, &minus;4) tỷ lệ đứng 4, ngang 3), lấy <span class=\"math\">F<sub>1</sub> = 300 N</span> tại (2, 0), <span class=\"math\">F<sub>2</sub> = 400 N</span> tại (5, 0).",
        steps: [
          { title: "Bước 1 — Đặt gốc tọa độ tại A(0, 0) &amp; quy ước dấu", html: "<p>Quy ước CCW là dương (+) &rArr; <span class=\"math\">M<sub>A</sub> = &minus;4800 N&middot;m</span>.</p>" },
          { title: "Bước 2 — Mômen của F<sub>1</sub> và F<sub>2</sub> quanh A", html: "<p>Thành phần ngang của F<sub>1</sub>, F<sub>2</sub> đi qua A nên mômen bằng 0:</p><span class=\"math-block\">M<sub>A</sub>(F<sub>1</sub>) = 2 &times; (&minus;300cos30&deg;) = &minus;519,62 N&middot;m</span><span class=\"math-block\">M<sub>A</sub>(F<sub>2</sub>) = 5 &times; (+400sin60&deg;) = +1732,05 N&middot;m</span>" },
          { title: "Bước 3 — Mômen của F<sub>3</sub> tại (5, &minus;4) &amp; giải F<sub>3</sub>", html: "<span class=\"math-block\">M<sub>A</sub>(F<sub>3</sub>) = 5(&minus;<span class=\"frac\"><span class=\"num\">4</span><span class=\"den\">5</span></span>F<sub>3</sub>) &minus; (&minus;4)(+<span class=\"frac\"><span class=\"num\">3</span><span class=\"den\">5</span></span>F<sub>3</sub>) = &minus;4F<sub>3</sub> + 2,4F<sub>3</sub> = &minus;1,6F<sub>3</sub></span><span class=\"math-block\">&minus;519,615 + 1732,051 &minus; 1,6F<sub>3</sub> = &minus;4800 &rArr; 1,6F<sub>3</sub> = 6012,44 &rArr; F<sub>3</sub> = 3757,77 &approx; 3758 N</span>" },
          { title: "Bước 4 — Kiểm chứng lại tổng mômen", html: "<p><span class=\"math\">&minus;519,615 + 1732,051 &minus; 1,6(3757,772) = &minus;4800,0 N&middot;m</span> (khớp tuyệt đối).</p>" }
        ],
        answer: "<span class=\"math\">F<sub>3</sub> = 3,76 kN</span> (3758 N)",
        trap: "F<sub>3x</sub> gây mômen CCW (+) còn F<sub>3y</sub> gây mômen CW (&minus;), rất dễ cộng nhầm hai mômen cùng dấu."
      },
      {
        id: "2-8",
        title: "Tính độ lớn và chiều mômen ngẫu lực 5 kN",
        topic: "Ngẫu lực",
        unitSystem: "SI",
        statement: "Xác định độ lớn và chiều của mômen ngẫu tạo bởi hai lực <span class=\"math\">5 kN</span> ngược chiều đặt tại <span class=\"math\">A(&minus;0,5; 4) m</span> và <span class=\"math\">B(2; 1) m</span> (hợp phương đứng 30&deg;).",
        steps: [
          { title: "Bước 1 — Tách thành phần lực tại B(2, 1)", html: "<span class=\"math-block\">F<sub>Bx</sub> = +5sin30&deg; = +2,50 kN; &nbsp; F<sub>By</sub> = +5cos30&deg; = +4,3301 kN</span>" },
          { title: "Bước 2 — Lấy mômen lực tại B quanh A(&minus;0,5; 4)", html: "<p><span class=\"math\">&Delta;x = 2 &minus; (&minus;0,5) = +2,5 m; &nbsp; &Delta;y = 1 &minus; 4 = &minus;3,0 m</span>.</p>" },
          { title: "Bước 3 — Tính mômen ngẫu lực", html: "<span class=\"math-block\">M<sub>C</sub> = (2,5)(4,3301) &minus; (&minus;3,0)(2,50) = 10,8253 + 7,5000 = +18,325 kN&middot;m</span>" },
          { title: "Bước 4 — Kiểm chứng quanh gốc O(0, 0)", html: "<p>Tổng mômen hai lực quanh O vẫn bằng <span class=\"math\">+18,325 kN&middot;m</span> (CCW).</p>" }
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
          { title: "Bước 1 — Phân tích cánh tay đòn từng ngẫu", html: "<p>Với cặp 200 lb nằm ngang, khoảng cách vuông góc là khoảng cách <strong>đứng</strong> 1,5 ft (2 ft là gây nhiễu). Với cặp F, chỉ thành phần ngang <span class=\"math\">Fcos30&deg;</span> tạo ngẫu (tay đòn 1,25 ft).</p>" },
          { title: "Bước 2 — Thiết lập biểu thức mômen (CCW dương)", html: "<span class=\"math-block\">M<sub>1</sub> = +200 &times; 1,5 = +300 lb&middot;ft; &nbsp;&nbsp; M<sub>2</sub> = +1,25&middot;F&middot;cos30&deg;</span>" },
          { title: "Bước 3 — Giải tìm F", html: "<span class=\"math-block\">300 + 1,25&middot;F&middot;cos30&deg; = 450 &rArr; F = <span class=\"frac\"><span class=\"num\">150</span><span class=\"den\">1,25cos30&deg;</span></span> = 80<span class=\"sqrt\"><span class=\"sqrt-sign\">&radic;</span><span class=\"sqrt-body\">3</span></span> = 138,56 &approx; 139 lb</span>" },
          { title: "Bước 4 — Trả lời vị trí tác dụng", html: "<p>Vì mômen ngẫu lực là <strong>véctơ tự do</strong>, ngẫu tổng hợp tác dụng tại <strong>bất kỳ điểm nào trên dầm</strong>.</p>" }
        ],
        answer: "<span class=\"math\">F = 139 lb</span>; tác dụng tại bất kỳ điểm nào trên dầm",
        trap: "Dữ kiện 2 ft nằm song song với phương lực 200 lb nên không phải cánh tay đòn."
      },
      {
        id: "2-10",
        title: "Chứng minh tính bất biến của ngẫu lực (Quanh O và A)",
        topic: "Ngẫu lực",
        unitSystem: "SI",
        statement: "Xác định tổng mômen ngẫu lực tác dụng trên dầm theo 2 cách: (a) tính tổng mômen đối với điểm O, và (b) tính tổng mômen đối với điểm A.",
        steps: [
          { title: "Bước 1 — Xác định tọa độ &amp; hợp lực tại B, A", html: "<p>Chọn gốc O(0, 0): <span class=\"math\">A(&minus;1,8; &minus;0,3) m</span>, <span class=\"math\">B(&minus;3,3; 0) m</span>. Hợp lực tại B: <span class=\"math\">R<sub>Bx</sub> = &minus;8sin45&deg; + 2sin30&deg; = &minus;4,6569 kN</span>; <span class=\"math\">R<sub>By</sub> = 8cos45&deg; + 2cos30&deg; = +7,3889 kN</span>. Tại A có <span class=\"math\"><span class=\"vec\">R</span><sub>A</sub> = &minus;<span class=\"vec\">R</span><sub>B</sub></span>.</p>" },
          { title: "Bước 2 — Cách (a): Tính quanh O(0, 0)", html: "<span class=\"math-block\">M<sub>O</sub> = (&minus;3,3)(7,3889) + [(&minus;1,8)(&minus;7,3889) &minus; (&minus;0,3)(4,6569)] = &minus;24,3834 + 14,6971 = &minus;9,6863 kN&middot;m</span>" },
          { title: "Bước 3 — Cách (b): Tính quanh A(&minus;1,8; &minus;0,3)", html: "<p>Lực tại A có mômen bằng 0; chỉ còn lực tại B với <span class=\"math\">&Delta;x = &minus;1,5 m, &Delta;y = +0,3 m</span>:</p><span class=\"math-block\">M<sub>A</sub> = (&minus;1,5)(7,3889) &minus; (0,3)(&minus;4,6569) = &minus;11,0834 + 1,3971 = &minus;9,6863 kN&middot;m</span>" },
          { title: "Bước 4 — Kết luận", html: "<p>Hai cách ra kết quả giống hệt nhau: <span class=\"math\">9,69 kN&middot;m</span> chiều cùng chiều kim đồng hồ (CW).</p>" }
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
      <h3>1. Phương trình cân bằng &amp; Quy trình FBD 4 bước</h3>
      <ul>
        <li><strong>Chất điểm 2D:</strong> <span class="math">&sum;F<sub>x</sub> = 0, &sum;F<sub>y</sub> = 0</span> (tối đa 2 ẩn/nút).</li>
        <li><strong>Vật rắn 2D:</strong> <span class="math">&sum;F<sub>x</sub> = 0, &sum;F<sub>y</sub> = 0, &sum;M<sub>O</sub> = 0</span> (tối đa 3 ẩn).</li>
        <li><strong>Vẽ FBD 4 bước:</strong> (1) Tách vật; (2) Điền tải ngoài &amp; trọng lượng W = m&middot;g; (3) Thay liên kết bằng ẩn đúng phương (xem mục <em>20 Loại Liên kết</em>); (4) Đặt tâm mômen tại khớp nhiều ẩn nhất.</li>
      </ul>
      <p><strong>Mẹo dấu âm (&minus;):</strong> Nếu ẩn phản lực ra dấu âm, giữ nguyên giá trị tuyệt đối và kết luận <em>chiều thực ngược với chiều đã giả sử trên FBD</em>.</p>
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
