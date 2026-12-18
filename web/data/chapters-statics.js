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
          { title: "Bước 1 — Đổi khối lượng sang trọng lượng", html: "<p><span class=\"math\">W = m&middot;g = 4 &times; 9,81 = 39,24 N</span> hướng thẳng xuống tại nút B.</p>" },
          { title: "Bước 2 — Vẽ FBD tách nút B &amp; nút C", html: "<p>Nút B có 2 ẩn <span class=\"math\">T<sub>BA</sub></span> (lên-trái 60&deg;), <span class=\"math\">T<sub>BC</sub></span> (xuống-phải 30&deg;). Nút C có <span class=\"math\">T<sub>CD</sub></span> (lên-phải 30&deg;) và F thẳng xuống.</p>" },
          { title: "Bước 3 — Giải nút B trước, nút C sau", html: "<span class=\"math-block\">&sum;F<sub>x</sub>(B) = &minus;T<sub>BA</sub>cos60&deg; + T<sub>BC</sub>cos30&deg; = 0 &rArr; T<sub>BA</sub> = <span class=\"sqrt\"><span class=\"sqrt-sign\">&radic;</span><span class=\"sqrt-body\">3</span></span>&middot;T<sub>BC</sub></span><span class=\"math-block\">&sum;F<sub>y</sub>(B) = T<sub>BA</sub>sin60&deg; &minus; T<sub>BC</sub>sin30&deg; &minus; 39,24 = 0 &rArr; T<sub>BC</sub> = 39,24 &approx; 39,2 N; &nbsp; T<sub>BA</sub> = 67,97 &approx; 68,0 N</span><span class=\"math-block\">Nút C: &nbsp; T<sub>CD</sub> = T<sub>BC</sub> = 39,2 N; &nbsp;&nbsp; F = 2&middot;T<sub>BC</sub>sin30&deg; = 39,2 N</span>" },
          { title: "Bước 4 — Kiểm chứng", html: "<p>Tất cả lực căng dương &rArr; dây đều chịu kéo hợp lý.</p>" }
        ],
        answer: "<span class=\"math\">T<sub>BC</sub> = T<sub>CD</sub> = F = 39,2 N; &nbsp; T<sub>BA</sub> = 68,0 N</span>",
        trap: "Nhớ giải từ nút B (chỉ có 2 ẩn) trước khi sang nút C."
      },
      {
        id: "3-2",
        title: "Hệ 5 sợi dây treo ống thép 30 kg",
        topic: "Cân bằng chất điểm",
        unitSystem: "SI",
        statement: "Ống có khối lượng <span class=\"math\">30 kg</span> được giữ tại A nhờ 5 sợi dây. Xác định lực trong mỗi sợi dây khi ống ở trạng thái cân bằng.",
        steps: [
          { title: "Bước 1 — Đổi trọng lượng", html: "<p><span class=\"math\">W = 30 &times; 9,81 = 294,3 N &rArr; T<sub>AF</sub> = 294,3 &approx; 294 N</span>.</p>" },
          { title: "Bước 2 — FBD nút A rồi đến nút B", html: "<p>Giải nút A trước (2 ẩn T<sub>AB</sub>, T<sub>AE</sub>), sau đó truyền lực T<sub>AB</sub> lên giải nút B (2 ẩn T<sub>BD</sub>, T<sub>BC</sub>).</p>" },
          { title: "Bước 3 — Tính toán chi tiết", html: "<span class=\"math-block\">Nút A: &nbsp; T<sub>AB</sub> = <span class=\"frac\"><span class=\"num\">294,3</span><span class=\"den\">sin60&deg;</span></span> = 339,83 &approx; 340 N; &nbsp;&nbsp; T<sub>AE</sub> = T<sub>AB</sub>cos60&deg; = 169,91 &approx; 170 N</span><span class=\"math-block\">Nút B: &nbsp; T<sub>BD</sub>(<span class=\"frac\"><span class=\"num\">3</span><span class=\"den\">5</span></span>) = T<sub>AB</sub>sin60&deg; = 294,3 &rArr; T<sub>BD</sub> = 490,5 &approx; 491 N</span><span class=\"math-block\">T<sub>BC</sub> = T<sub>AB</sub>cos60&deg; + T<sub>BD</sub>(<span class=\"frac\"><span class=\"num\">4</span><span class=\"den\">5</span></span>) = 169,91 + 392,4 = 562,31 &approx; 562 N</span>" },
          { title: "Bước 4 — Kiểm tra cân bằng", html: "<p>Kiểm tra phương ngang và đứng tại cả 2 nút đều triệt tiêu về 0.</p>" }
        ],
        answer: "<span class=\"math\">T<sub>AF</sub> = 294 N, T<sub>AB</sub> = 340 N, T<sub>AE</sub> = 170 N, T<sub>BD</sub> = 491 N, T<sub>BC</sub> = 562 N</span>",
        trap: "Đừng bắt đầu từ nút B vì lúc đầu nút B có tới 3 ẩn số."
      },
      {
        id: "3-3",
        title: "Nhổ cột bằng ròng rọc B",
        topic: "Cân bằng chất điểm",
        unitSystem: "US",
        statement: "Cột có thể nhổ lên bởi lực thẳng đứng <span class=\"math\">400 lb</span>. Xác định lực P tác dụng lên dây vòng qua puli B để lôi cột ra khỏi đất.",
        steps: [
          { title: "Bước 1 — Đọc đơn vị US", html: "<p>400 lb đã là đơn vị lực, giữ nguyên hệ lb.</p>" },
          { title: "Bước 2 — FBD tại nút A", html: "<p>Cột kéo xuống 400 lb; dây AB (tỷ lệ đứng 4, ngang 3) có lực căng P nhờ ròng rọc nhẵn; dây AC lên-phải góc 30&deg;.</p>" },
          { title: "Bước 3 — Giải hệ 2 phương trình tại A", html: "<span class=\"math-block\">&sum;F<sub>x</sub> = &minus;<span class=\"frac\"><span class=\"num\">3</span><span class=\"den\">5</span></span>P + T<sub>AC</sub>cos30&deg; = 0 &rArr; T<sub>AC</sub> = 0,69282&middot;P</span><span class=\"math-block\">&sum;F<sub>y</sub> = <span class=\"frac\"><span class=\"num\">4</span><span class=\"den\">5</span></span>P + T<sub>AC</sub>sin30&deg; &minus; 400 = 0 &rArr; (0,8 + 0,6tan30&deg;)P = 400</span><span class=\"math-block\">&rArr; P = 348,92 &approx; 349 lb; &nbsp;&nbsp; T<sub>AC</sub> = 241,74 &approx; 242 lb</span>" },
          { title: "Bước 4 — Kiểm chứng", html: "<p><span class=\"math\">0,8(348,92) + 241,74(0,5) = 400,0 lb</span>.</p>" }
        ],
        answer: "<span class=\"math\">P = 349 lb; &nbsp; T<sub>AC</sub> = 242 lb</span>",
        trap: "Dây qua ròng rọc nhẵn truyền nguyên lực căng P."
      },
      {
        id: "3-4",
        title: "Dầm khớp A, con lăn B, lực 500 lb &amp; ngẫu 600 lb\u00B7ft",
        topic: "Cân bằng vật rắn",
        unitSystem: "US",
        statement: "Xác định các thành phần nằm ngang và thẳng đứng của phản lực tại các liên kết trên dầm dài 15 ft (khớp A ở 0, con lăn B ở 10 ft, lực 500 lb tỷ lệ 3-4-5 tại 5 ft, ngẫu 600 lb&middot;ft CW ở đầu phải).",
        steps: [
          { title: "Bước 1 — Phân tích tải trọng", html: "<p><span class=\"math\">F<sub>x</sub> = +300 lb</span>, <span class=\"math\">F<sub>y</sub> = &minus;400 lb</span>, ngẫu lực <span class=\"math\">&minus;600 lb&middot;ft</span> (CW).</p>" },
          { title: "Bước 2 — FBD &amp; Tâm mômen tại khớp A", html: "<p>Khớp A có 2 ẩn (A<sub>x</sub>, A<sub>y</sub>), con lăn B có 1 ẩn B<sub>y</sub> hướng lên. Lấy mômen quanh A.</p>" },
          { title: "Bước 3 — Giải 3 phương trình", html: "<span class=\"math-block\">&sum;M<sub>A</sub> = B<sub>y</sub>(10) &minus; 400(5) &minus; 600 = 0 &rArr; B<sub>y</sub> = 260 lb (lên)</span><span class=\"math-block\">&sum;F<sub>x</sub> = A<sub>x</sub> + 300 = 0 &rArr; A<sub>x</sub> = &minus;300 lb (300 lb sang trái)</span><span class=\"math-block\">&sum;F<sub>y</sub> = A<sub>y</sub> + 260 &minus; 400 = 0 &rArr; A<sub>y</sub> = 140 lb (lên)</span>" },
          { title: "Bước 4 — Kiểm chứng quanh B", html: "<p><span class=\"math\">&sum;M<sub>B</sub> = &minus;140(10) + 400(5) &minus; 600 = 0</span>.</p>" }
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
          { title: "Bước 1 — Đọc tọa độ đặt lực", html: "<p>Lực ngang 400 N đặt cách đường tâm dầm 0,5 m lên trên nên có cánh tay đòn 0,5 m.</p>" },
          { title: "Bước 2 — FBD &amp; Tâm mômen A", html: "<p>Đặt (A<sub>x</sub>, A<sub>y</sub>) tại A và B<sub>y</sub> tại B.</p>" },
          { title: "Bước 3 — Giải phương trình", html: "<span class=\"math-block\">&sum;M<sub>A</sub> = B<sub>y</sub>(4) &minus; 500(2) &minus; 400(0,5) = 0 &rArr; B<sub>y</sub> = 300 N (lên)</span><span class=\"math-block\">&sum;F<sub>x</sub> = A<sub>x</sub> + 400 = 0 &rArr; A<sub>x</sub> = &minus;400 N (trái); &nbsp;&nbsp; A<sub>y</sub> = 500 &minus; 300 = 200 N (lên)</span>" },
          { title: "Bước 4 — Kiểm chứng quanh B", html: "<p><span class=\"math\">&sum;M<sub>B</sub> = &minus;200(4) + 500(2) &minus; 400(0,5) = 0</span>.</p>" }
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
          { title: "Bước 1 — Tìm tọa độ các điểm đặt lực", html: "<p>Đỉnh khuỷu ở <span class=\"math\">x = 3cos60&deg; = 1,5 m</span>, cao độ <span class=\"math\">h = 3sin60&deg; = 2,5981 m</span>. Ba lực 200 N tại x = 2,5; 3,5; 4,5 m.</p>" },
          { title: "Bước 2 — FBD ngàm A (3 ẩn)", html: "<p>Đặt (A<sub>x</sub>, A<sub>y</sub>, M<sub>A</sub>) tại gốc A(0, 0). Tách lực 400 N: <span class=\"math\">F<sub>4x</sub> = +400cos30&deg;, F<sub>4y</sub> = &minus;400sin30&deg; = &minus;200 N</span>.</p>" },
          { title: "Bước 3 — Giải 3 phương trình", html: "<span class=\"math-block\">A<sub>x</sub> = &minus;400cos30&deg; = &minus;346,41 N (346 N trái); &nbsp; A<sub>y</sub> = 600 + 200 = 800 N (lên)</span><span class=\"math-block\">M<sub>A</sub> = 200(2,5+3,5+4,5) + 200(4,5) + (400cos30&deg;)(3sin60&deg;) = 2100 + 900 + 900 = 3900 N&middot;m</span>" },
          { title: "Bước 4 — Kết luận", html: "<p>M<sub>A</sub> dương nên quay ngược chiều kim đồng hồ (CCW): 3,90 kN&middot;m.</p>" }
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
          { title: "Bước 1 — Phân tích dây vòng qua puli C", html: "<p>Đoạn DC thẳng đứng lên (+T). Đoạn BC có ngang 8 ft, đứng 6 ft (tỷ lệ 3-4-5) hướng lên-trái: <span class=\"math\">(&minus;4/5&middot;T, +3/5&middot;T)</span>.</p>" },
          { title: "Bước 2 — FBD dầm AB", html: "<p>Dây tác dụng lên dầm tại cả D và B với cùng lực căng T. Khớp A có (A<sub>x</sub>, A<sub>y</sub>).</p>" },
          { title: "Bước 3 — Tâm mômen tại A", html: "<span class=\"math-block\">&sum;M<sub>A</sub> = 4T + 12(<span class=\"frac\"><span class=\"num\">3</span><span class=\"den\">5</span></span>T) &minus; 300(8) &minus; 600 = 0 &rArr; 11,2T = 3000 &rArr; T = 267,86 &approx; 268 lb</span><span class=\"math-block\">A<sub>x</sub> = 0,8(267,86) = 214,3 &approx; 214 lb (phải); &nbsp; A<sub>y</sub> = 300 &minus; 1,6(267,86) = &minus;128,6 lb (129 lb xuống)</span>" },
          { title: "Bước 4 — Kết luận", html: "<p>A<sub>y</sub> âm chứng tỏ khớp A kéo dầm hướng xuống 129 lb.</p>" }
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
          { title: "Bước 1 — Phân tích lực 390 lb", html: "<p>Tại (0, 3) ft so với B(0, 0): <span class=\"math\">F<sub>x</sub> = &minus;390(5/13) = &minus;150 lb</span>, <span class=\"math\">F<sub>y</sub> = &minus;390(12/13) = &minus;360 lb</span>. Ngẫu lực +800 lb&middot;ft (CCW).</p>" },
          { title: "Bước 2 — FBD &amp; Hướng phản lực con chạy A", html: "<p>Mặt dốc nghiêng 30&deg; dốc xuống sang phải &rArr; phản lực pháp tuyến <span class=\"math\">N<sub>A</sub></span> hướng <strong>lên-phải</strong>, hợp phương đứng 30&deg;: <span class=\"math\">N<sub>Ax</sub> = +N<sub>A</sub>sin30&deg;</span>, <span class=\"math\">N<sub>Ay</sub> = +N<sub>A</sub>cos30&deg;</span>.</p>" },
          { title: "Bước 3 — Tâm mômen tại khớp B(0, 0)", html: "<span class=\"math-block\">&sum;M<sub>B</sub> = +800 + 150(3) &minus; N<sub>A</sub>cos30&deg;(12) &minus; N<sub>A</sub>sin30&deg;(3) = 0 &rArr; 11,8923N<sub>A</sub> = 1250 &rArr; N<sub>A</sub> = 105,11 &approx; 105 lb</span><span class=\"math-block\">B<sub>x</sub> = 150 &minus; 105,11sin30&deg; = 97,45 &approx; 97,4 lb (phải); &nbsp; B<sub>y</sub> = 360 &minus; 105,11cos30&deg; = 268,97 &approx; 269 lb (lên)</span>" },
          { title: "Bước 4 — Kiểm chứng quanh A", html: "<p><span class=\"math\">+800 &minus; 360(12) + 268,97(12) &minus; 97,45(3) = 0</span>.</p>" }
        ],
        answer: "<span class=\"math\">N<sub>A</sub> = 105 lb; &nbsp; B<sub>x</sub> = 97,4 lb (phải); &nbsp; B<sub>y</sub> = 269 lb (lên)</span>",
        trap: "Nhầm chiều quay ngẫu 800 lb&middot;ft (bài này quay CCW là +800) hoặc quên cánh tay đòn 3 ft của N<sub>Ax</sub>."
      },
      {
        id: "3-9",
        title: "Cần nghiêng 30\u00B0 neo dây cáp CB",
        topic: "Cân bằng vật rắn",
        unitSystem: "SI",
        statement: "Tính lực căng cáp CB (tỷ lệ đứng 3, ngang 4, huyền 5) và phản lực chốt A trên cần nghiêng 30&deg; chịu <span class=\"math\">F<sub>1</sub> = 800 N</span> (cách A 1,5 m) và <span class=\"math\">F<sub>2</sub> = 350 N</span> (tại đầu B cách A 2,5 m).",
        steps: [
          { title: "Bước 1 — Tọa độ các điểm từ chốt A(0, 0)", html: "<p><span class=\"math\">x<sub>D</sub> = 1,5cos30&deg;</span>; <span class=\"math\">x<sub>B</sub> = 2,5cos30&deg;</span>; <span class=\"math\">y<sub>B</sub> = 2,5sin30&deg; = 1,25 m</span>.</p>" },
          { title: "Bước 2 — FBD &amp; Cáp CB", html: "<p>Cáp CB kéo lên-trái: <span class=\"math\">T<sub>x</sub> = &minus;0,8T<sub>CB</sub>, T<sub>y</sub> = +0,6T<sub>CB</sub></span>.</p>" },
          { title: "Bước 3 — Tâm mômen tại A", html: "<span class=\"math-block\">&sum;M<sub>A</sub> = &minus;800(1,5cos30&deg;) &minus; 350(2,5cos30&deg;) + 0,6T<sub>CB</sub>(2,5cos30&deg;) + 0,8T<sub>CB</sub>(2,5sin30&deg;) = 0</span><span class=\"math-block\">2,29904&middot;T<sub>CB</sub> = 1797,00 &rArr; T<sub>CB</sub> = 781,63 &approx; 782 N</span><span class=\"math-block\">A<sub>x</sub> = 0,8(781,63) = 625,3 &approx; 625 N (phải); &nbsp; A<sub>y</sub> = 1150 &minus; 0,6(781,63) = 681,0 &approx; 681 N (lên)</span>" },
          { title: "Bước 4 — Kiểm chứng", html: "<p>Thay vào &sum;M<sub>A</sub> cho tổng mômen triệt tiêu &lt; 10<sup>&minus;10</sup>.</p>" }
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
          { title: "Bước 1 — Tọa độ khớp B so với A(0, 0)", html: "<p><span class=\"math\">x<sub>B</sub> = 1,2 + 1,2cos60&deg; = 1,8 m</span>, <span class=\"math\">y<sub>B</sub> = &minus;1,2sin60&deg; = &minus;1,0392 m</span>.</p>" },
          { title: "Bước 2 — FBD &amp; Mẹo tay đòn cho lực 6 kN", html: "<p>Do lực 6 kN <strong>vuông góc thanh xiên</strong>, tay đòn từ B tới nó chính là <strong>0,4 m</strong> (quay CCW)!</p>" },
          { title: "Bước 3 — Tâm mômen tại B", html: "<span class=\"math-block\">&sum;M<sub>B</sub> = &minus;N<sub>A</sub>(1,8) + 10(1,2) + 6(0,4) = 0 &rArr; 1,8N<sub>A</sub> = 14,4 &rArr; N<sub>A</sub> = 8,00 kN (lên)</span><span class=\"math-block\">B<sub>x</sub> = 6sin60&deg; = 5,196 &approx; 5,20 kN (phải); &nbsp; B<sub>y</sub> = 10 + 6cos60&deg; &minus; 8,00 = 5,00 kN (lên)</span>" },
          { title: "Bước 4 — Kiểm chứng quanh A", html: "<p>Kiểm tra mômen quanh A: <span class=\"math\">&minus;10(0,6) &minus; 3(1,6) &minus; 3,6 + 1,8(5) + 1,0392(5,196) = 0</span>.</p>" }
        ],
        answer: "<span class=\"math\">N<sub>A</sub> = 8,00 kN (lên); &nbsp; B<sub>x</sub> = 5,20 kN (phải); &nbsp; B<sub>y</sub> = 5,00 kN (lên)</span>",
        trap: "Lực 6 kN vuông góc thanh xiên 60&deg; so với ngang nên nó hợp phương đứng góc 60&deg; (F<sub>6x</sub> = &minus;6sin60&deg;, F<sub>6y</sub> = &minus;6cos60&deg;)."
      }
    ]
  }
];
