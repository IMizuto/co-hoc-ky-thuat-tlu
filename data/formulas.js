(function () {
  const FORMULAS = [
    /* === CHƯƠNG 1 === */
    {
      id: "unit-conv",
      chapter: "Chương 1",
      name: "Quy đổi Đơn vị SI \u2194 Hệ Anh (US)",
      formulaHtml: `
        <div>1 ft = 12 in = 0,3048 m &nbsp;|&nbsp; 1 mi = 5280 ft</div>
        <div>1 lb = 4,44822 N &nbsp;|&nbsp; 1 lb&middot;ft = 1,35582 N&middot;m</div>
        <div>1 lb/ft<sup>2</sup> = <span class="frac"><span class="num">4,44822 N</span><span class="den">(0,3048 m)<sup>2</sup></span></span> = 47,88 Pa</div>
      `,
      variables: [
        "<strong>ft, in, mi:</strong> foot, inch, dặm (đơn vị dài hệ Anh)",
        "<strong>lb:</strong> pound-force (đơn vị lực hệ Anh, 1 kip = 1000 lb)",
        "<strong>slug:</strong> đơn vị khối lượng hệ Anh (1 slug = 14,5939 kg)"
      ],
      whenToUse: "Khi đề bài cho lẫn lộn đơn vị hoặc yêu cầu đổi từ ft, lb, mi/h sang m, N, kPa, m/s.",
      memoryTip: "Đổi diện tích ft<sup>2</sup> &rarr; m<sup>2</sup> bắt buộc bình phương (0,3048)<sup>2</sup>. Nếu bài dùng thuần ft &amp; lb thì giữ nguyên, không cần đổi sang SI giữa chừng."
    },
    {
      id: "weight",
      chapter: "Chương 1",
      name: "Trọng lượng & Gia tốc trọng trường g",
      formulaHtml: `
        <div>W = m &middot; g</div>
        <div>g = 9,81 m/s<sup>2</sup> (SI) &nbsp;|&nbsp; g = 32,2 ft/s<sup>2</sup> (US)</div>
      `,
      variables: [
        "<strong>W:</strong> trọng lượng (N hoặc lb), luôn hướng thẳng đứng xuống dưới",
        "<strong>m:</strong> khối lượng (kg hoặc slug)",
        "<strong>g:</strong> gia tốc trọng trường theo đúng hệ đơn vị của đề"
      ],
      whenToUse: "Khi đề cho khối lượng bằng kg (hoặc tấn) cần đổi sang lực N, hoặc tìm khối lượng slug từ trọng lượng lb.",
      memoryTip: "Thấy <strong>kg</strong> &rArr; nhân 9,81 thành N. Thấy <strong>lb</strong> &rArr; bản thân đã là lực, tuyệt đối không nhân thêm 32,2!"
    },
    {
      id: "gravity",
      chapter: "Chương 1",
      name: "Định luật Vạn vật Hấp dẫn",
      formulaHtml: `
        <div>F = G &middot; <span class="frac"><span class="num">m<sub>1</sub> &middot; m<sub>2</sub></span><span class="den">r<sup>2</sup></span></span></div>
        <div>G = 66,73 &times; 10<sup>&minus;12</sup> m<sup>3</sup>/(kg&middot;s<sup>2</sup>)</div>
      `,
      variables: [
        "<strong>m<sub>1</sub>, m<sub>2</sub>:</strong> khối lượng hai vật (kg)",
        "<strong>r:</strong> khoảng cách giữa hai tâm khối lượng (m)",
        "<strong>G:</strong> hằng số hấp dẫn vũ trụ"
      ],
      whenToUse: "Tính lực hút hấp dẫn giữa hai vật thể hoặc so sánh với trọng lượng do Trái Đất tác dụng.",
      memoryTip: "Nhớ đổi khoảng cách về mét và bình phương r ở mẫu số."
    },
    {
      id: "parallelogram",
      chapter: "Chương 1",
      name: "Quy tắc Hình bình hành & Định lý Hàm Cos",
      formulaHtml: `
        <div>F<sub>R</sub> = <span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">F<sub>1</sub><sup>2</sup> + F<sub>2</sub><sup>2</sup> + 2F<sub>1</sub>F<sub>2</sub>cos&phi;</span></span></div>
        <div>Tam giác lực: c<sup>2</sup> = a<sup>2</sup> + b<sup>2</sup> &minus; 2ab&middot;cosC</div>
      `,
      variables: [
        "<strong>F<sub>1</sub>, F<sub>2</sub>:</strong> độ lớn hai lực đồng quy",
        "<strong>&phi;:</strong> góc kẹp giữa hai véctơ <span class=\"vec\">F</span><sub>1</sub> và <span class=\"vec\">F</span><sub>2</sub> khi đặt chung gốc",
        "<strong>C:</strong> góc trong tam giác lực (C = 180&deg; &minus; &phi;)"
      ],
      whenToUse: "Tổng hợp đúng 2 lực đồng quy khi biết độ lớn và góc kẹp giữa chúng.",
      memoryTip: "Chung gốc dùng dấu <strong>+ 2F<sub>1</sub>F<sub>2</sub>cos&phi;</strong>; nối đuôi trong tam giác dùng <strong>&minus; 2ab&middot;cos(180&deg; &minus; &phi;)</strong> (kết quả y hệt nhau)."
    },
    {
      id: "sine-law",
      chapter: "Chương 1",
      name: "Định lý Hàm Sin trong Tam giác Lực",
      formulaHtml: `
        <div><span class="frac"><span class="num">F<sub>u</sub></span><span class="den">sin&alpha;</span></span> = <span class="frac"><span class="num">F<sub>v</sub></span><span class="den">sin&beta;</span></span> = <span class="frac"><span class="num">F</span><span class="den">sin&gamma;</span></span></div>
      `,
      variables: [
        "<strong>F<sub>u</sub>, F<sub>v</sub>, F:</strong> 3 cạnh của tam giác lực khép kín",
        "<strong>&alpha;, &beta;, &gamma;:</strong> 3 góc đối diện tương ứng với 3 cạnh (&alpha; + &beta; + &gamma; = 180&deg;)"
      ],
      whenToUse: "Tìm góc của hợp lực hoặc phân tích 1 lực dọc theo hai trục nghiêng (u, v) không vuông góc nhau.",
      memoryTip: "Mỗi cạnh chia cho sin của <strong>góc đối diện</strong> cạnh đó trong tam giác lực."
    },

    /* === CHƯƠNG 2 === */
    {
      id: "force-proj",
      chapter: "Chương 2",
      name: "Chiếu Véctơ Lực lên Hệ trục Oxy",
      formulaHtml: `
        <div>F<sub>x</sub> = &plusmn;F&middot;cos&theta;<sub>x</sub> &nbsp;|&nbsp; F<sub>y</sub> = &plusmn;F&middot;sin&theta;<sub>x</sub></div>
        <div>Nếu góc &alpha; đo từ trục y: F<sub>x</sub> = &plusmn;F&middot;sin&alpha;, F<sub>y</sub> = &plusmn;F&middot;cos&alpha;</div>
      `,
      variables: [
        "<strong>&theta;<sub>x</sub>:</strong> góc nhọn giữa véctơ lực và trục ngang x",
        "<strong>&alpha;:</strong> góc nhọn giữa véctơ lực và trục đứng y",
        "<strong>&plusmn;:</strong> xác định trực tiếp theo chiều mũi tên trên góc phần tư"
      ],
      whenToUse: "Tách mọi lực xiên thành hai thành phần vuông góc F<sub>x</sub>, F<sub>y</sub> để cộng tổng hợp lực hoặc viết phương trình cân bằng.",
      memoryTip: "<strong>Kề thì cos, đối thì sin</strong> — luôn kiểm tra góc trên đề bài vẽ sát trục x hay trục y!"
    },
    {
      id: "slope-tri",
      chapter: "Chương 2",
      name: "Chiếu Lực bằng Tam giác Tỷ lệ (a-b-c)",
      formulaHtml: `
        <div>|F<sub>x</sub>| = F &middot; <span class="frac"><span class="num">a</span><span class="den">c</span></span> &nbsp;|&nbsp; |F<sub>y</sub>| = F &middot; <span class="frac"><span class="num">b</span><span class="den">c</span></span> &nbsp;(c = <span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">a<sup>2</sup> + b<sup>2</sup></span></span>)</div>
      `,
      variables: [
        "<strong>a:</strong> cạnh nằm ngang của tam giác nhỏ",
        "<strong>b:</strong> cạnh thẳng đứng của tam giác nhỏ",
        "<strong>c:</strong> cạnh huyền (bộ hay gặp: 3-4-5, 5-12-13, 1-1-&radic;2)"
      ],
      whenToUse: "Khi đề vẽ tam giác nhỏ chỉ phương lực thay cho số đo góc độ.",
      memoryTip: "Tuyệt đối không bấm arctan rồi bấm lại sin/cos; nhân thẳng phân số a/c (ngang) và b/c (đứng) cho chính xác tuyệt đối!"
    },
    {
      id: "resultant-2d",
      chapter: "Chương 2",
      name: "Độ lớn Hợp lực & Bảng Góc phần tư",
      formulaHtml: `
        <div>F<sub>R</sub> = <span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">F<sub>Rx</sub><sup>2</sup> + F<sub>Ry</sub><sup>2</sup></span></span> &nbsp;|&nbsp; &alpha; = arctan<span class="frac"><span class="num">|F<sub>Ry</sub>|</span><span class="den">|F<sub>Rx</sub>|</span></span></div>
        <div>I: &theta;=&alpha; &nbsp;|&nbsp; II: 180&deg;&minus;&alpha; &nbsp;|&nbsp; III: 180&deg;+&alpha; &nbsp;|&nbsp; IV: 360&deg;&minus;&alpha;</div>
      `,
      variables: [
        "<strong>F<sub>Rx</sub> = &sum;F<sub>x</sub>, F<sub>Ry</sub> = &sum;F<sub>y</sub>:</strong> tổng hình chiếu đại số",
        "<strong>&theta;:</strong> góc đo ngược chiều kim đồng hồ (CCW) từ chiều dương +x"
      ],
      whenToUse: "Sau khi đã tính được F<sub>Rx</sub>, F<sub>Ry</sub> và cần tìm độ lớn hợp lực cùng hướng đo từ +x.",
      memoryTip: "Nếu F<sub>Rx</sub> &lt; 0 (góc phần tư II hoặc III), máy tính bỏ túi sẽ không tự cộng 180&deg; — phải tự đối chiếu dấu (F<sub>Rx</sub>, F<sub>Ry</sub>)!"
    },
    {
      id: "rot-axis",
      chapter: "Chương 2",
      name: "Đổi Góc sang Trục Tự do Nghiêng x' / Chiều CW",
      formulaHtml: `
        <div>&phi;<sub>x'</sub> = &phi;<sub>x</sub> &minus; &theta;<sub>trục</sub> &nbsp;|&nbsp; &phi;<sub>CW</sub> = 360&deg; &minus; &theta;<sub>CCW</sub></div>
      `,
      variables: [
        "<strong>&theta;<sub>trục</sub>:</strong> góc nghiêng của trục tự do x' so với +x",
        "<strong>&phi;<sub>x</sub>:</strong> góc của véctơ hợp lực đo CCW từ +x"
      ],
      whenToUse: "Khi đề yêu cầu đo góc tính từ trục nghiêng x' (Bài 2-4) hoặc đo cùng chiều kim đồng hồ CW (Bài 2-5).",
      memoryTip: "Luôn vẽ phác trục +x, trục x' và véctơ hợp lực lên cùng 1 hình để trừ góc trực quan, không bao giờ nhầm."
    },
    {
      id: "varignon",
      chapter: "Chương 2",
      name: "Định lý Varignon (Mômen bằng Tọa độ)",
      formulaHtml: `
        <div>M<sub>O</sub>(<span class="vec">F</span>) = &Delta;x &middot; F<sub>y</sub> &minus; &Delta;y &middot; F<sub>x</sub></div>
        <div>&Delta;x = x &minus; x<sub>O</sub>, &nbsp; &Delta;y = y &minus; y<sub>O</sub> &nbsp; (CCW là +)</div>
      `,
      variables: [
        "<strong>(x<sub>O</sub>, y<sub>O</sub>):</strong> tọa độ tâm lấy mômen",
        "<strong>(x, y):</strong> tọa độ điểm đặt (hoặc điểm trượt trên giá lực)",
        "<strong>F<sub>x</sub>, F<sub>y</sub>:</strong> thành phần đại số của lực"
      ],
      whenToUse: "Tính mômen của lực xiên quanh điểm O hoặc P bất kỳ khi biết tọa độ (x, y) — nhanh và ít sai dấu nhất.",
      memoryTip: "Thay đúng dấu tọa độ (&Delta;x, &Delta;y) và dấu lực (F<sub>x</sub>, F<sub>y</sub>), công thức tự động cho ra dấu + (CCW) hay &minus; (CW)."
    },
    {
      id: "moment-arm",
      chapter: "Chương 2",
      name: "Mômen Hình học (Lực &times; Cánh tay đòn)",
      formulaHtml: `
        <div>M<sub>O</sub> = &plusmn; F &middot; d &nbsp; (CCW: +, &nbsp; CW: &minus;)</div>
      `,
      variables: [
        "<strong>F:</strong> độ lớn lực (hoặc thành phần vuông góc thanh)",
        "<strong>d:</strong> khoảng cách vuông góc ngắn nhất từ tâm O tới đường tác dụng lực"
      ],
      whenToUse: "Khi lực đã vuông góc với thanh hoặc nằm ngang/đứng trên dầm có sẵn khoảng cách vuông góc (như Bài 3-4, 3-10).",
      memoryTip: "Tưởng tượng ghim đinh tại tâm O rồi kéo theo mũi tên lực: xoay ngược kim đồng hồ là +, thuận kim đồng hồ là &minus;."
    },
    {
      id: "couple",
      chapter: "Chương 2",
      name: "Mômen Ngẫu lực & Tính chất Véctơ Tự do",
      formulaHtml: `
        <div>M<sub>C</sub> = &plusmn; F &middot; d &nbsp;|&nbsp; M<sub>C</sub> = <span class="vec">r</span><sub>AB</sub> &times; <span class="vec">F</span><sub>B</sub></div>
      `,
      variables: [
        "<strong>F:</strong> độ lớn mỗi lực trong cặp lực song song, ngược chiều",
        "<strong>d:</strong> khoảng cách vuông góc giữa hai đường tác dụng lực",
        "<strong>Tính bất biến:</strong> M<sub>C</sub> không đổi dù lấy mômen quanh bất kỳ điểm nào"
      ],
      whenToUse: "Tính mômen của hai lực bằng nhau ngược chiều hoặc xử lý ngẫu lực tập trung cho sẵn trên dầm.",
      memoryTip: "Ngẫu lực là <strong>véctơ tự do</strong>: cộng thẳng vào &sum;M (không nhân thêm cánh tay đòn) và góp <strong>0</strong> vào &sum;F<sub>x</sub>, &sum;F<sub>y</sub>."
    },

    /* === CHƯƠNG 3 === */
    {
      id: "eq-particle",
      chapter: "Chương 3",
      name: "Cân bằng Chất điểm (Nút dây 2D)",
      formulaHtml: `
        <div>&sum;F<sub>x</sub> = 0, &nbsp;&nbsp; &sum;F<sub>y</sub> = 0</div>
      `,
      variables: [
        "<strong>Số ẩn tối đa mỗi nút:</strong> 2 ẩn số",
        "<strong>Thứ tự giải:</strong> luôn chọn nút có tối đa 2 ẩn chưa biết để giải trước"
      ],
      whenToUse: "Bài toán hệ dây cáp, nút treo đèn, nút nhổ cột (Bài 3-1, 3-2, 3-3).",
      memoryTip: "Nếu hệ có nhiều nút (như Bài 3-2), bắt đầu từ nút gắn vật nặng đã biết trọng lượng rồi mới lần lượt sang nút kế."
    },
    {
      id: "pulley-rope",
      chapter: "Chương 3",
      name: "Dây cáp qua Puli (Ròng rọc không ma sát)",
      formulaHtml: `
        <div>T<sub>nhánh 1</sub> = T<sub>nhánh 2</sub> = T</div>
      `,
      variables: [
        "<strong>T:</strong> lực căng dọc theo cùng một sợi dây liên tục vắt qua puli nhẵn"
      ],
      whenToUse: "Khi có sợi dây liền vắt qua ròng rọc tác dụng lực lên dầm hoặc kéo cột (Bài 3-3, 3-7).",
      memoryTip: "Chú ý xem sợi dây gắn vào vật khảo sát tại <strong>1 điểm hay 2 điểm</strong>! Ở Bài 3-7 dây gắn tại cả D và B nên tạo 2 lực căng T lên dầm."
    },
    {
      id: "eq-rigid",
      chapter: "Chương 3",
      name: "Hệ Phương trình Cân bằng Vật rắn Phẳng",
      formulaHtml: `
        <div>&sum;M<sub>O</sub> = 0, &nbsp;&nbsp; &sum;F<sub>x</sub> = 0, &nbsp;&nbsp; &sum;F<sub>y</sub> = 0</div>
      `,
      variables: [
        "<strong>Số ẩn tối đa:</strong> 3 ẩn số độc lập",
        "<strong>Tâm O tối ưu:</strong> đặt tại khớp bản lề có 2 ẩn chưa biết để giải thẳng ẩn thứ 3"
      ],
      whenToUse: "Tìm phản lực liên kết tại khớp, con lăn, con chạy, ngàm trên dầm và khung (Bài 3-4 đến 3-10).",
      memoryTip: "Sau khi giải xong, viết nhanh thêm 1 phương trình mômen quanh điểm khác để kiểm chứng tổng bằng 0."
    },
    {
      id: "fbd-supports",
      chapter: "Chương 3",
      name: "Phản lực Liên kết Phẳng (Con lăn / Khớp / Ngàm)",
      formulaHtml: `
        <div>Con lăn / Con chạy: 1 ẩn N &perp; mặt tựa</div>
        <div>Khớp bản lề: 2 ẩn (A<sub>x</sub>, A<sub>y</sub>) &nbsp;|&nbsp; Ngàm: 3 ẩn (A<sub>x</sub>, A<sub>y</sub>, M<sub>A</sub>)</div>
      `,
      variables: [
        "<strong>Mặt nghiêng góc &theta;:</strong> pháp tuyến N hợp phương đứng góc &theta;",
        "<strong>Dấu âm (&minus;):</strong> giữ nguyên độ lớn và đảo ngược chiều so với giả sử trên FBD"
      ],
      whenToUse: "Bước giải phóng liên kết vẽ FBD cho mọi bài toán cân bằng vật rắn.",
      memoryTip: "Khớp bản lề cho quay tự do nên M = 0; chỉ có liên kết <strong>ngàm</strong> (hoặc ống trượt cứng) mới có mômen phản lực M<sub>A</sub>."
    },

    /* === CHƯƠNG 5 === */
    {
      id: "rect-int",
      chapter: "Chương 5",
      name: "Tích phân Chuyển động Thẳng (a-v-s-t)",
      formulaHtml: `
        <div>v &minus; v<sub>0</sub> = &int;<sub>0</sub><sup>t</sup> a(t)dt &nbsp;|&nbsp; s &minus; s<sub>0</sub> = &int;<sub>0</sub><sup>t</sup> v(t)dt</div>
        <div>&frac12;(v<sup>2</sup> &minus; v<sub>0</sub><sup>2</sup>) = &int;<sub>s<sub>0</sub></sub><sup>s</sup> a(s)ds</div>
      `,
      variables: [
        "<strong>v<sub>0</sub>, s<sub>0</sub>:</strong> vận tốc và vị trí tại thời điểm ban đầu t = 0",
        "<strong>a(t):</strong> hàm gia tốc phụ thuộc thời gian"
      ],
      whenToUse: "Khi gia tốc biến thiên theo thời gian, vận tốc hoặc vị trí (Bài C5-1, C5-2).",
      memoryTip: "Thấy chữ t trong biểu thức a là <strong>cấm</strong> dùng công thức gia tốc đều; bắt buộc phải tích phân!"
    },
    {
      id: "pos-vs-dist",
      chapter: "Chương 5",
      name: "Phân biệt Vị trí (s) & Tổng Quãng đường (S)",
      formulaHtml: `
        <div>Vị trí: s(t) &nbsp;|&nbsp; Quãng đường: S = |s(t<sub>đảo</sub>) &minus; s<sub>0</sub>| + |s(t) &minus; s(t<sub>đảo</sub>)|</div>
      `,
      variables: [
        "<strong>t<sub>đảo</sub>:</strong> nghiệm của phương trình v(t) = 0 nơi vận tốc đổi dấu"
      ],
      whenToUse: "Kiểm tra xem chất điểm có quay đầu trong khoảng thời gian khảo sát hay không (Bài C5-1).",
      memoryTip: "Vị trí có thể âm hoặc nhỏ hơn quãng đường. Luôn giải v(t) = 0 trước khi tính quãng đường đi được."
    },
    {
      id: "cart-3d",
      chapter: "Chương 5",
      name: "Động học Đề-các 3D (Đạo hàm & Tích phân từng trục)",
      formulaHtml: `
        <div><span class="vec">v</span> = <span class="frac"><span class="num">d<span class="vec">r</span></span><span class="den">dt</span></span>, &nbsp; <span class="vec">a</span> = <span class="frac"><span class="num">d<span class="vec">v</span></span><span class="den">dt</span></span>, &nbsp; a = <span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">a<sub>x</sub><sup>2</sup> + a<sub>y</sub><sup>2</sup> + a<sub>z</sub><sup>2</sup></span></span></div>
      `,
      variables: [
        "<strong><span class=\"vec\">r</span> = x<span class=\"vec\">i</span> + y<span class=\"vec\">j</span> + z<span class=\"vec\">k</span>:</strong> véctơ vị trí 3D",
        "<strong>Điều kiện đầu:</strong> luôn cộng (x<sub>0</sub>, y<sub>0</sub>, z<sub>0</sub>) khi tích phân từ vận tốc"
      ],
      whenToUse: "Khi đề cho biểu thức véctơ <strong>i, j, k</strong> của vận tốc hoặc gia tốc (Bài C5-3, C5-4).",
      memoryTip: "Chiếu độc lập theo từng trục x, y, z; nhớ kiểm tra kỹ đề cho vị trí ban đầu khác gốc tọa độ (3, 2, 5)!"
    },
    {
      id: "chain-rule",
      chapter: "Chương 5",
      name: "Đạo hàm Hàm hợp Phương trình Quỹ đạo",
      formulaHtml: `
        <div><span class="frac"><span class="num">d</span><span class="den">dt</span></span>[f(y)] = f'(y)&middot;<span class="dot-sym">y</span> &nbsp;|&nbsp; <span class="frac"><span class="num">d</span><span class="den">dt</span></span>[(y &minus; c)<sup>2</sup>] = 2(y &minus; c)<span class="dot-sym">y</span></div>
      `,
      variables: [
        "<strong><span class=\"dot-sym\">x</span> = v<sub>x</sub>, <span class=\"dot-sym\">y</span> = v<sub>y</sub>:</strong> đạo hàm bậc 1 theo thời gian t",
        "<strong><span class=\"ddot-sym\">x</span> = a<sub>x</sub>, <span class=\"ddot-sym\">y</span> = a<sub>y</sub>:</strong> đạo hàm bậc 2 theo thời gian t"
      ],
      whenToUse: "Khi biết phương trình đường cong y(x) hoặc (y &minus; 40)<sup>2</sup> = 160x và biết một thành phần vận tốc (Bài C5-5).",
      memoryTip: "Đạo hàm theo biến t (không phải theo x hay y), nên mỗi lần đạo hàm y<sup>n</sup> phải nhân thêm <span class=\"dot-sym\">y</span> = v<sub>y</sub>!"
    },
    {
      id: "projectile",
      chapter: "Chương 5",
      name: "Phương trình Chuyển động Ném xiên",
      formulaHtml: `
        <div>x = x<sub>0</sub> + (v<sub>0</sub>cos&theta;)t</div>
        <div>y = y<sub>0</sub> + (v<sub>0</sub>sin&theta;)t &minus; <span class="frac"><span class="num">1</span><span class="den">2</span></span>gt<sup>2</sup></div>
      `,
      variables: [
        "<strong>g:</strong> 32,2 ft/s<sup>2</sup> (nếu dùng ft) hoặc 9,81 m/s<sup>2</sup> (nếu dùng m)",
        "<strong>y<sub>0</sub>:</strong> độ cao ban đầu của điểm phóng/vòi phun"
      ],
      whenToUse: "Vật bay tự do trong trọng trường (như tia nước chữa cháy ở Bài C5-6).",
      memoryTip: "Rút t từ phương trình ngang x rồi thế vào phương trình đứng y; nhớ kiểm tra y<sub>0</sub> và g đúng hệ đơn vị!"
    },
    {
      id: "nt-coords",
      chapter: "Chương 5",
      name: "Hệ Tọa độ Tự nhiên (n, t) & Bán kính cong \u03C1",
      formulaHtml: `
        <div>a<sub>t</sub> = <span class="dot-sym">v</span> = a&middot;cos&theta;, &nbsp; a<sub>n</sub> = <span class="frac"><span class="num">v<sup>2</sup></span><span class="den">&rho;</span></span> = a&middot;sin&theta;</div>
        <div>a = <span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">a<sub>t</sub><sup>2</sup> + a<sub>n</sub><sup>2</sup></span></span> &nbsp;|&nbsp; &rho; = <span class="frac"><span class="num">v<sup>2</sup></span><span class="den">a<sub>n</sub></span></span></div>
      `,
      variables: [
        "<strong>+t:</strong> trục tiếp tuyến cùng chiều chuyển động <span class=\"vec\">v</span>",
        "<strong>+n:</strong> trục pháp tuyến vuông góc +t, luôn hướng vào tâm cong",
        "<strong>&rho;:</strong> bán kính cong quỹ đạo tại điểm xét"
      ],
      whenToUse: "Khi chất điểm đi trên đường cong cho bán kính cong &rho; hoặc góc giữa <span class=\"vec\">a</span> và đường tiếp tuyến (Bài C5-7, C5-8, C5-9).",
      memoryTip: "Tốc độ tăng của vận tốc chính là a<sub>t</sub> (không phải a toàn phần!)."
    },

    /* === CHƯƠNG 6 === */
    {
      id: "rot-fixed",
      chapter: "Chương 6",
      name: "Quay quanh Trục cố định (Biến đổi đều & Điểm P)",
      formulaHtml: `
        <div>&omega; = &omega;<sub>0</sub> + &alpha;t, &nbsp; &theta; = &omega;<sub>0</sub>t + &frac12;&alpha;t<sup>2</sup>, &nbsp; N = <span class="frac"><span class="num">&theta;</span><span class="den">2&pi;</span></span></div>
        <div>v<sub>P</sub> = &omega;r, &nbsp; a<sub>t</sub> = &alpha;r, &nbsp; a<sub>n</sub> = &omega;<sup>2</sup>r, &nbsp; a<sub>P</sub> = <span class="sqrt"><span class="sqrt-sign">&radic;</span><span class="sqrt-body">a<sub>t</sub><sup>2</sup> + a<sub>n</sub><sup>2</sup></span></span></div>
      `,
      variables: [
        "<strong>&omega;:</strong> vận tốc góc (rad/s); 1 rpm = 2&pi;/60 rad/s",
        "<strong>&alpha;:</strong> gia tốc góc (rad/s<sup>2</sup>)",
        "<strong>r:</strong> khoảng cách từ điểm P đến tâm quay"
      ],
      whenToUse: "Bánh đà, rô-to, đĩa hoặc thanh quay quanh 1 chốt cố định (Bài 6-1, 6-2, 6-3).",
      memoryTip: "Luôn đổi tốc độ quay về rad/s trước khi tính v<sub>P</sub> và a<sub>n</sub>; số vòng quay N = &theta;/(2&pi;)."
    },
    {
      id: "gear-mesh",
      chapter: "Chương 6",
      name: "Ăn khớp Bánh răng & Đồng trục",
      formulaHtml: `
        <div>Ăn khớp ngoài: &omega;<sub>A</sub>r<sub>A</sub> = &omega;<sub>B</sub>r<sub>B</sub>, &nbsp; &alpha;<sub>A</sub>r<sub>A</sub> = &alpha;<sub>B</sub>r<sub>B</sub> (ngược chiều)</div>
        <div>Đồng trục: &omega;<sub>B</sub> = &omega;<sub>C</sub>, &nbsp; &alpha;<sub>B</sub> = &alpha;<sub>C</sub></div>
      `,
      variables: [
        "<strong>r<sub>A</sub>, r<sub>B</sub>:</strong> bán kính vòng chia hai bánh răng ăn khớp",
        "<strong>Vật treo dây:</strong> v<sub>M</sub> = &omega;r<sub>trống</sub>, a<sub>M</sub> = &alpha;r<sub>trống</sub>"
      ],
      whenToUse: "Hệ truyền động bánh răng, puli đai hoặc trống tời kéo vật thẳng đứng (Bài 6-2, 6-3, 6-9).",
      memoryTip: "Vật M đi thẳng đứng theo dây nên gia tốc của nó chỉ là &alpha;r<sub>trống</sub> (không cộng &omega;<sup>2</sup>r<sub>trống</sub>)."
    },
    {
      id: "roll-noslip",
      chapter: "Chương 6",
      name: "Bánh xe Lăn không trượt trên Sàn ngang",
      formulaHtml: `
        <div>&omega; = <span class="frac"><span class="num">v<sub>O</sub></span><span class="den">R</span></span>, &nbsp; &alpha; = <span class="frac"><span class="num">a<sub>O</sub></span><span class="den">R</span></span></div>
        <div>Điểm tiếp xúc C: &nbsp; v<sub>C</sub> = 0, &nbsp;&nbsp; a<sub>C</sub> = &omega;<sup>2</sup>R (hướng lên tâm O)</div>
      `,
      variables: [
        "<strong>v<sub>O</sub>, a<sub>O</sub>:</strong> vận tốc và gia tốc của tâm bánh xe O",
        "<strong>R:</strong> bán kính bánh xe"
      ],
      whenToUse: "Tìm vận tốc, gia tốc các điểm trên bánh xe hoặc tang trống lăn không trượt (Bài 6-6, 6-11).",
      memoryTip: "Tại điểm tiếp xúc sàn C, v<sub>C</sub> = 0 nhưng gia tốc a<sub>C</sub> KHÔNG bằng 0 mà bằng &omega;<sup>2</sup>R hướng thẳng lên tâm!"
    },
    {
      id: "ic-method",
      chapter: "Chương 6",
      name: "Phương pháp Tâm Vận tốc Tức thời (IC)",
      formulaHtml: `
        <div>&omega; = <span class="frac"><span class="num">v<sub>A</sub></span><span class="den">r<sub>A/I</sub></span></span> = <span class="frac"><span class="num">v<sub>B</sub></span><span class="den">r<sub>B/I</sub></span></span> &nbsp;|&nbsp; v<sub>M</sub> = &omega;&middot;r<sub>M/I</sub></div>
      `,
      variables: [
        "<strong>Tâm I:</strong> giao điểm 2 đường thẳng lần lượt &perp; <span class=\"vec\">v</span><sub>A</sub> tại A và &perp; <span class=\"vec\">v</span><sub>B</sub> tại B",
        "<strong>Trường hợp I = &infin;:</strong> 2 đường vuông góc song song nhau &rArr; &omega; = 0, <span class=\"vec\">v</span><sub>A</sub> = <span class=\"vec\">v</span><sub>B</sub>"
      ],
      whenToUse: "Tìm nhanh vận tốc góc thanh và vận tốc các điểm trên cơ cấu 2D (Bài 6-4 &rarr; 6-10).",
      memoryTip: "Tâm I chỉ dùng để tìm <strong>vận tốc</strong> (v<sub>I</sub> = 0), KHÔNG dùng trực tiếp để tính gia tốc (vì gia tốc tại I khác 0)."
    },
    {
      id: "rel-acc",
      chapter: "Chương 6",
      name: "Phương trình Gia tốc Tương đối (Song phẳng)",
      formulaHtml: `
        <div><span class="vec">a</span><sub>A</sub> = <span class="vec">a</span><sub>B</sub> + <span class="vec">&alpha;</span>&times;<span class="vec">r</span><sub>A/B</sub> &minus; &omega;<sup>2</sup><span class="vec">r</span><sub>A/B</sub></div>
        <div><span class="vec">&alpha;</span>&times;(x<span class="vec">i</span> + y<span class="vec">j</span>) = (&minus;&alpha;y)<span class="vec">i</span> + (&alpha;x)<span class="vec">j</span></div>
      `,
      variables: [
        "<strong><span class=\"vec\">r</span><sub>A/B</sub>:</strong> véctơ từ điểm gốc đã biết B hướng tới điểm cần tìm A",
        "<strong>&minus;&omega;<sup>2</sup><span class=\"vec\">r</span><sub>A/B</sub>:</strong> thành phần pháp tuyến luôn hướng từ A về B"
      ],
      whenToUse: "Tính gia tốc góc &alpha; và gia tốc các điểm trên thanh truyền, thanh trượt (Bài 6-11, 6-12).",
      memoryTip: "Phải tính xong &omega; bằng Tâm I hoặc vận tốc tương đối trước khi thay vào &minus;&omega;<sup>2</sup><span class=\"vec\">r</span><sub>A/B</sub>; đừng quên dấu trừ ở số hạng này."
    },
    {
      id: "coriolis-vel",
      chapter: "Chương 6",
      name: "Định lý Cộng Vận tốc Phức hợp",
      formulaHtml: `
        <div><span class="vec">v</span><sub>a</sub> = <span class="vec">v</span><sub>e</sub> + <span class="vec">v</span><sub>r</sub> &nbsp;|&nbsp; v<sub>e</sub> = &omega;r</div>
      `,
      variables: [
        "<strong><span class=\"vec\">v</span><sub>a</sub>:</strong> vận tốc tuyệt đối (so với đất cố định)",
        "<strong><span class=\"vec\">v</span><sub>e</sub>:</strong> vận tốc theo (vận tốc điểm trùng trên thanh/đĩa quay)",
        "<strong><span class=\"vec\">v</span><sub>r</sub>:</strong> vận tốc tương đối (trượt dọc theo thanh/rãnh)"
      ],
      whenToUse: "Con trượt hoặc hạt nhỏ trượt dọc theo thanh/rãnh đang quay (Bài 6-13).",
      memoryTip: "Gắn ngay cặp trục cực (<span class=\"vec\">e</span><sub>r</sub>, <span class=\"vec\">e</span><sub>&theta;</sub>) tại con trượt: v<sub>r</sub> dọc <span class=\"vec\">e</span><sub>r</sub>, v<sub>e</sub> dọc <span class=\"vec\">e</span><sub>&theta;</sub>."
    },
    {
      id: "coriolis-acc",
      chapter: "Chương 6",
      name: "Định lý Cộng Gia tốc & Gia tốc Coriolis",
      formulaHtml: `
        <div><span class="vec">a</span><sub>a</sub> = <span class="vec">a</span><sub>e</sub><sup>n</sup> + <span class="vec">a</span><sub>e</sub><sup>t</sup> + <span class="vec">a</span><sub>r</sub> + <span class="vec">a</span><sub>C</sub></div>
        <div><span class="vec">a</span><sub>C</sub> = 2<span class="vec">&omega;</span>&times;<span class="vec">v</span><sub>r</sub> &nbsp;&rArr;&nbsp; a<sub>C</sub> = 2&omega;v<sub>r</sub> (phẳng)</div>
      `,
      variables: [
        "<strong>a<sub>e</sub><sup>n</sup> = &omega;<sup>2</sup>r:</strong> luôn hướng từ con trượt về tâm quay O",
        "<strong>a<sub>e</sub><sup>t</sup> = &alpha;r:</strong> vuông góc bán kính, cùng chiều &alpha;",
        "<strong>Chiều <span class=\"vec\">a</span><sub>C</sub>:</strong> xoay véctơ <span class=\"vec\">v</span><sub>r</sub> một góc 90&deg; theo chiều quay của <span class=\"vec\">&omega;</span>"
      ],
      whenToUse: "Tìm gia tốc tuyệt đối của vật trượt trên hệ quy chiếu đang quay (Bài 6-13).",
      memoryTip: "Nhớ đủ <strong>4 số hạng</strong> và hệ số <strong>2</strong> trong 2&omega;v<sub>r</sub>. Luôn dùng quy tắc xoay <span class=\"vec\">v</span><sub>r</sub> đi 90&deg; theo chiều &omega; để không bao giờ ngược dấu!"
    }
  ];

  const FORMULA_MAP = {};
  FORMULAS.forEach((f) => {
    FORMULA_MAP[f.id] = f;
  });

  const STEP_FORMULAS = {
    "1-1": [["unit-conv"], ["unit-conv"], ["unit-conv"], ["unit-conv"], ["unit-conv"]],
    "1-2": [["weight"], ["weight", "unit-conv"], ["weight", "unit-conv"], ["weight", "unit-conv"], ["unit-conv"]],
    "1-3": [["gravity", "weight"], ["gravity"], ["gravity"], ["gravity", "weight"], ["gravity", "weight"]],
    "1-4": [["parallelogram"], ["parallelogram"], ["parallelogram", "sine-law"], ["parallelogram", "sine-law"], ["force-proj", "resultant-2d"]],
    "1-5": [["force-proj"], ["parallelogram"], ["sine-law"], ["sine-law"], ["force-proj"]],

    "2-1": [["force-proj"], ["force-proj"], ["force-proj"], ["resultant-2d", "force-proj"], ["force-proj"]],
    "2-2": [["slope-tri", "force-proj"], ["slope-tri", "force-proj"], ["force-proj"], ["resultant-2d"], ["resultant-2d", "force-proj"]],
    "2-3": [["slope-tri", "force-proj"], ["slope-tri", "force-proj"], ["force-proj"], ["resultant-2d"], ["resultant-2d", "force-proj"]],
    "2-4": [["rot-axis", "slope-tri"], ["force-proj", "slope-tri"], ["force-proj"], ["resultant-2d", "rot-axis"], ["rot-axis", "force-proj"]],
    "2-5": [["slope-tri", "force-proj"], ["slope-tri", "force-proj"], ["force-proj"], ["resultant-2d", "rot-axis"], ["resultant-2d", "force-proj"]],
    "2-6": [["slope-tri", "force-proj"], ["varignon"], ["varignon", "moment-arm"], ["varignon"], ["varignon"]],
    "2-7": [["slope-tri", "force-proj"], ["moment-arm", "varignon"], ["varignon", "moment-arm"], ["varignon"], ["varignon"]],
    "2-8": [["force-proj"], ["couple", "varignon"], ["couple", "varignon"], ["couple"], ["couple", "varignon"]],
    "2-9": [["couple", "moment-arm"], ["moment-arm", "couple"], ["couple", "moment-arm"], ["couple"], ["couple"]],
    "2-10": [["force-proj", "couple"], ["varignon", "couple"], ["varignon", "couple"], ["varignon", "couple"], ["couple"]],

    "3-1": [["weight"], ["fbd-supports", "eq-particle"], ["force-proj", "eq-particle"], ["eq-particle"], ["eq-particle"]],
    "3-2": [["weight"], ["fbd-supports", "eq-particle"], ["force-proj", "slope-tri"], ["eq-particle"], ["eq-particle"]],
    "3-3": [["unit-conv", "weight"], ["pulley-rope", "fbd-supports"], ["slope-tri", "force-proj"], ["eq-particle"], ["eq-particle"]],
    "3-4": [["slope-tri", "couple"], ["fbd-supports"], ["moment-arm", "couple"], ["eq-rigid", "moment-arm"], ["eq-rigid"]],
    "3-5": [["unit-conv"], ["fbd-supports"], ["moment-arm"], ["eq-rigid", "moment-arm"], ["eq-rigid"]],
    "3-6": [["force-proj"], ["fbd-supports"], ["moment-arm"], ["eq-rigid", "moment-arm"], ["eq-rigid", "fbd-supports"]],
    "3-7": [["pulley-rope", "slope-tri", "couple"], ["fbd-supports", "pulley-rope"], ["moment-arm", "couple"], ["eq-rigid", "moment-arm"], ["eq-rigid", "fbd-supports"]],
    "3-8": [["slope-tri", "couple"], ["fbd-supports"], ["force-proj", "moment-arm"], ["eq-rigid", "moment-arm"], ["eq-rigid"]],
    "3-9": [["force-proj"], ["fbd-supports", "slope-tri"], ["moment-arm", "slope-tri"], ["eq-rigid", "moment-arm"], ["eq-rigid"]],
    "3-10": [["force-proj"], ["fbd-supports"], ["moment-arm", "force-proj"], ["eq-rigid", "moment-arm"], ["eq-rigid", "varignon"]],

    "C5-1": [["rect-int"], ["rect-int"], ["rect-int"], ["rect-int"], ["pos-vs-dist"]],
    "C5-2": [["rect-int"], ["rect-int"], ["rect-int"], ["rect-int"], ["pos-vs-dist"]],
    "C5-3": [["cart-3d"], ["cart-3d"], ["cart-3d"], ["cart-3d"], ["cart-3d"]],
    "C5-4": [["cart-3d"], ["cart-3d"], ["cart-3d"], ["cart-3d"], ["cart-3d"]],
    "C5-5": [["chain-rule"], ["chain-rule"], ["chain-rule"], ["chain-rule"], ["chain-rule"]],
    "C5-6": [["weight", "unit-conv"], ["projectile"], ["projectile"], ["projectile"], ["projectile"]],
    "C5-7": [["nt-coords"], ["nt-coords"], ["nt-coords"], ["nt-coords"], ["nt-coords"]],
    "C5-8": [["nt-coords"], ["nt-coords"], ["nt-coords"], ["nt-coords"], ["nt-coords"]],
    "C5-9": [["nt-coords"], ["nt-coords"], ["nt-coords"], ["nt-coords"], ["nt-coords"]],

    "6-1": [["rot-fixed"], ["rot-fixed"], ["rot-fixed"], ["rot-fixed"], ["rot-fixed"]],
    "6-2": [["rot-fixed"], ["rot-fixed", "gear-mesh"], ["gear-mesh"], ["rot-fixed", "gear-mesh"], ["gear-mesh"]],
    "6-3": [["rot-fixed"], ["gear-mesh"], ["gear-mesh"], ["rot-fixed", "gear-mesh"], ["gear-mesh"]],
    "6-4": [["rot-fixed"], ["ic-method"], ["ic-method", "sine-law"], ["ic-method", "rot-fixed"], ["ic-method"]],
    "6-5": [["rot-fixed"], ["ic-method"], ["ic-method"], ["ic-method", "rot-fixed"], ["ic-method"]],
    "6-6": [["roll-noslip"], ["ic-method", "roll-noslip"], ["ic-method"], ["ic-method", "roll-noslip"], ["ic-method"]],
    "6-7": [["rot-fixed"], ["ic-method"], ["ic-method", "sine-law"], ["ic-method", "rot-fixed"], ["ic-method"]],
    "6-8": [["rot-fixed"], ["ic-method"], ["ic-method", "sine-law"], ["ic-method", "rot-fixed"], ["ic-method"]],
    "6-9": [["gear-mesh"], ["gear-mesh"], ["gear-mesh"], ["gear-mesh"], ["gear-mesh"]],
    "6-10": [["rot-fixed"], ["ic-method"], ["ic-method"], ["ic-method", "rot-fixed"], ["ic-method"]],
    "6-11": [["roll-noslip"], ["roll-noslip", "rel-acc"], ["roll-noslip", "rel-acc"], ["rel-acc"], ["ic-method", "roll-noslip"]],
    "6-12": [["ic-method", "rel-acc"], ["rel-acc"], ["rel-acc"], ["rel-acc"], ["chain-rule"]],
    "6-13": [["coriolis-vel"], ["coriolis-vel", "coriolis-acc"], ["coriolis-vel", "coriolis-acc"], ["coriolis-acc"], ["coriolis-acc"]]
  };

  window.TLU_FORMULAS = FORMULAS;
  window.TLU_FORMULA_MAP = FORMULA_MAP;
  window.TLU_STEP_FORMULAS = STEP_FORMULAS;
})();
