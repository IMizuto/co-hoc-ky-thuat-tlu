(function () {
  const GLOSSARY = [
    /* === CHUNG & HỆ ĐƠN VỊ === */
    {
      sym: "SI ↔ US",
      html: "SI &harr; US",
      name: "Hai hệ đơn vị kỹ thuật chuẩn",
      unitSi: "m, kg, N, s",
      unitUs: "ft, slug, lb, s",
      meaning: "Hệ SI dùng trong giáo trình Việt Nam; hệ Anh (US Customary) dùng trong nhiều bài gốc R.C. Hibbeler. Luôn đồng nhất 1 hệ trong suốt một phép tính.",
      signRule: "1 ft = 0,3048 m; 1 in = 1/12 ft; 1 mi = 5280 ft; 1 lb = 4,44822 N; 1 kip = 1000 lb.",
      group: "Chung & Hệ đơn vị"
    },
    {
      sym: "g",
      html: "g",
      name: "Gia tốc trọng trường chuẩn",
      unitSi: "9,81 m/s<sup>2</sup>",
      unitUs: "32,2 ft/s<sup>2</sup>",
      meaning: "Gia tốc rơi tự do gần mặt đất theo quy ước Hibbeler & Bộ môn Cơ học Kỹ thuật TLU.",
      signRule: "Luôn hướng thẳng đứng xuống dưới; khi trục +y hướng lên thì a<sub>y</sub> = &minus;g.",
      group: "Chung & Hệ đơn vị"
    },
    {
      sym: "m",
      html: "m",
      name: "Khối lượng",
      unitSi: "kg (1 tấn = 1000 kg)",
      unitUs: "slug (1 slug = 14,5939 kg)",
      meaning: "Đo mức quán tính (lượng vật chất) của vật, không đổi theo vị trí trong không gian.",
      signRule: "Luôn dương; khác với trọng lượng W (là lực).",
      group: "Chung & Hệ đơn vị"
    },
    {
      sym: "W",
      html: "W",
      name: "Trọng lượng",
      unitSi: "N, kN",
      unitUs: "lb, kip",
      meaning: "Lực hút của Trái Đất lên vật: W = m&middot;g. Đề cho kg hoặc tấn thì phải nhân 9,81; đề cho lb thì đã là lực.",
      signRule: "Luôn đặt tại trọng tâm, hướng thẳng đứng xuống dưới.",
      group: "Chung & Hệ đơn vị"
    },
    {
      sym: "G",
      html: "G",
      name: "Hằng số vạn vật hấp dẫn",
      unitSi: "66,73 &times; 10<sup>&minus;12</sup> m<sup>3</sup>/(kg&middot;s<sup>2</sup>)",
      unitUs: "34,4 &times; 10<sup>&minus;9</sup> ft<sup>4</sup>/(lb&middot;s<sup>4</sup>)",
      meaning: "Hệ số tỷ lệ trong định luật hấp dẫn Newton F = G&middot;m<sub>1</sub>m<sub>2</sub>/r<sup>2</sup>.",
      signRule: "Lực hấp dẫn giữa hai vật luôn là lực hút dọc đường nối hai tâm.",
      group: "Chung & Hệ đơn vị"
    },
    {
      sym: "p",
      html: "p",
      name: "Áp suất / Ứng suất phẳng",
      unitSi: "Pa (N/m<sup>2</sup>), kPa",
      unitUs: "lb/ft<sup>2</sup>, psi (lb/in<sup>2</sup>)",
      meaning: "Độ lớn lực phân bố trên một đơn vị diện tích vuông góc.",
      signRule: "Đổi ft<sup>2</sup> &rarr; m<sup>2</sup> phải bình phương (0,3048)<sup>2</sup>; 1 lb/ft<sup>2</sup> = 47,88 Pa.",
      group: "Chung & Hệ đơn vị"
    },
    {
      sym: "3 CS",
      html: "3 CS",
      name: "Chữ số có nghĩa (sig figs)",
      unitSi: "Quy ước trình bày",
      unitUs: "Quy ước trình bày",
      meaning: "Các bước trung gian giữ ít nhất 4&ndash;5 chữ số có nghĩa để tránh sai số tích lũy; đáp số cuối làm tròn 3 chữ số có nghĩa.",
      signRule: "Ví dụ: 12,907 ft &rarr; 12,9 ft; 2639,3 ft &rarr; 2640 ft.",
      group: "Chung & Hệ đơn vị"
    },

    /* === TĨNH HỌC (CH. 1–3) === */
    {
      sym: "F, FR",
      html: "<span class=\"vec\">F</span>, <span class=\"vec\">F</span><sub>R</sub>",
      name: "Lực và Hợp lực",
      unitSi: "N, kN",
      unitUs: "lb, kip",
      meaning: "Lực là đại lượng véctơ có điểm đặt, phương, chiều và độ lớn. Hợp lực F<sub>R</sub> là một lực duy nhất có tác dụng tương đương cả hệ lực.",
      signRule: "Viết đậm/mũi tên cho véctơ; viết thường (F, F<sub>R</sub>) cho độ lớn không âm.",
      group: "Tĩnh học (Ch. 1–3)"
    },
    {
      sym: "Fx, Fy",
      html: "F<sub>x</sub>, F<sub>y</sub>",
      name: "Hình chiếu đại số của lực",
      unitSi: "N, kN",
      unitUs: "lb, kip",
      meaning: "Hai thành phần vuông góc khi tách lực xiên dọc theo trục ngang x và trục đứng y.",
      signRule: "+x sang phải, +y hướng lên. Mũi tên hướng trái thì F<sub>x</sub> &lt; 0; hướng xuống thì F<sub>y</sub> &lt; 0.",
      group: "Tĩnh học (Ch. 1–3)"
    },
    {
      sym: "θ, α, φ",
      html: "&theta;, &alpha;, &phi;",
      name: "Góc định hướng & góc kẹp",
      unitSi: "độ (&deg;) hoặc rad",
      unitUs: "độ (&deg;) hoặc rad",
      meaning: "&theta; thường là góc đo từ +x ngược chiều kim đồng hồ (CCW); &alpha; hay dùng cho góc nhọn phụ arctan(|F<sub>Ry</sub>/F<sub>Rx</sub>|); &phi; là góc kẹp hai lực hoặc góc đo từ trục nghiêng x'.",
      signRule: "Góc kề cạnh nào thì chiếu cạnh đó nhân cos; góc đối cạnh nào thì nhân sin.",
      group: "Tĩnh học (Ch. 1–3)"
    },
    {
      sym: "a-b-c",
      html: "a&ndash;b&ndash;c",
      name: "Tam giác tỷ lệ chỉ phương",
      unitSi: "Không đơn vị",
      unitUs: "Không đơn vị",
      meaning: "Tam giác vuông nhỏ (thường 3-4-5, 5-12-13, 1-1-&radic;2) thay cho góc độ: a là cạnh ngang, b là cạnh đứng, c = &radic;(a<sup>2</sup>+b<sup>2</sup>) là cạnh huyền.",
      signRule: "|F<sub>x</sub>| = F&middot;(a/c) và |F<sub>y</sub>| = F&middot;(b/c) — không cần bấm arctan.",
      group: "Tĩnh học (Ch. 1–3)"
    },
    {
      sym: "CCW / CW",
      html: "CCW / CW",
      name: "Chiều quay mômen phẳng",
      unitSi: "Quy ước dấu",
      unitUs: "Quy ước dấu",
      meaning: "CCW (Counter-Clockwise) là ngược chiều kim đồng hồ; CW (Clockwise) là cùng chiều kim đồng hồ.",
      signRule: "Chuẩn TLU &amp; Hibbeler: CCW mang dấu dương (+), CW mang dấu âm (&minus;).",
      group: "Tĩnh học (Ch. 1–3)"
    },
    {
      sym: "MO",
      html: "M<sub>O</sub>",
      name: "Mômen lực đối với điểm O",
      unitSi: "N&middot;m, kN&middot;m",
      unitUs: "lb&middot;ft, lb&middot;in",
      meaning: "Đo xu hướng làm vật quay quanh tâm O: M<sub>O</sub> = F&middot;d = &Delta;x&middot;F<sub>y</sub> &minus; &Delta;y&middot;F<sub>x</sub> (định lý Varignon).",
      signRule: "Lực đi qua O có tay đòn d = 0 nên M<sub>O</sub> = 0; CCW dương (+), CW âm (&minus;).",
      group: "Tĩnh học (Ch. 1–3)"
    },
    {
      sym: "MC",
      html: "M<sub>C</sub>",
      name: "Mômen ngẫu lực",
      unitSi: "N&middot;m, kN&middot;m",
      unitUs: "lb&middot;ft, lb&middot;in",
      meaning: "Tác dụng quay thuần túy tạo bởi hai lực song song, cùng độ lớn F, ngược chiều, cách nhau khoảng vuông góc d: M<sub>C</sub> = F&middot;d.",
      signRule: "Là véctơ tự do: mômen ngẫu giống hệt nhau khi lấy đối với mọi điểm bất kỳ trên vật.",
      group: "Tĩnh học (Ch. 1–3)"
    },
    {
      sym: "Δx, Δy, d",
      html: "&Delta;x, &Delta;y, d",
      name: "Độ lệch tọa độ & cánh tay đòn",
      unitSi: "m, mm",
      unitUs: "ft, in",
      meaning: "&Delta;x = x &minus; x<sub>O</sub>, &Delta;y = y &minus; y<sub>O</sub> là tọa độ điểm đặt lực so với tâm lấy mômen O; d là khoảng cách vuông góc từ O tới giá lực.",
      signRule: "Lực nằm ngang chỉ có tay đòn đứng (&Delta;y); lực thẳng đứng chỉ có tay đòn ngang (&Delta;x).",
      group: "Tĩnh học (Ch. 1–3)"
    },
    {
      sym: "FBD",
      html: "FBD",
      name: "Sơ đồ vật tự do (Free-Body Diagram)",
      unitSi: "Phương pháp vẽ",
      unitUs: "Phương pháp vẽ",
      meaning: "Bản vẽ tách riêng vật thể khỏi mọi gối đỡ/dây cáp rồi thay bằng toàn bộ tải ngoài, trọng lượng và phản lực liên kết đúng phương.",
      signRule: "Mọi phương trình cân bằng đều chỉ đúng sau khi vẽ đúng và đủ FBD.",
      group: "Tĩnh học (Ch. 1–3)"
    },
    {
      sym: "T",
      html: "T",
      name: "Lực căng dây cáp",
      unitSi: "N, kN",
      unitUs: "lb, kip",
      meaning: "Phản lực truyền dọc theo sợi dây mềm không giãn (chỉ chịu kéo, không chịu nén).",
      signRule: "Luôn vẽ mũi tên hướng ra xa nút/vật dọc theo dây. Qua puli nhẵn thì lực căng T hai nhánh bằng nhau.",
      group: "Tĩnh học (Ch. 1–3)"
    },
    {
      sym: "NA",
      html: "N<sub>A</sub>",
      name: "Phản lực pháp tuyến tại gối tựa / con chạy",
      unitSi: "N, kN",
      unitUs: "lb, kip",
      meaning: "Phản lực xuất hiện tại gối con lăn, mặt tựa nhẵn hoặc con chạy trên thanh/rãnh nhẵn (1 ẩn lực).",
      signRule: "Luôn vuông góc (&perp;) với mặt tiếp xúc hoặc rãnh trượt; nếu mặt dốc 30&deg; thì N<sub>A</sub> nghiêng 30&deg; so với phương đứng.",
      group: "Tĩnh học (Ch. 1–3)"
    },
    {
      sym: "Ax, Ay, MA",
      html: "A<sub>x</sub>, A<sub>y</sub>, M<sub>A</sub>",
      name: "Phản lực khớp bản lề & ngàm cứng",
      unitSi: "N (kN) và N&middot;m (kN&middot;m)",
      unitUs: "lb (kip) và lb&middot;ft",
      meaning: "Khớp bản lề 2D chặn 2 tịnh tiến nên sinh 2 ẩn (A<sub>x</sub>, A<sub>y</sub>). Ngàm cứng 2D chặn cả quay nên sinh 3 ẩn (A<sub>x</sub>, A<sub>y</sub>, M<sub>A</sub>).",
      signRule: "Nếu giải ra giá trị âm, nghĩa là chiều thực tế ngược lại chiều đã giả sử trên FBD (không cần vẽ lại toàn bộ).",
      group: "Tĩnh học (Ch. 1–3)"
    },

    /* === ĐỘNG HỌC (CH. 5–6) === */
    {
      sym: "t",
      html: "t",
      name: "Thời gian chuyển động",
      unitSi: "s",
      unitUs: "s",
      meaning: "Biến độc lập đo khoảng thời gian kể từ mốc t = 0 (thường là lúc bắt đầu khảo sát hoặc xuất phát).",
      signRule: "Luôn lấy nghiệm t &ge; 0 trong các bài toán cơ học thực tế.",
      group: "Động học (Ch. 5–6)"
    },
    {
      sym: "s, s0",
      html: "s, s<sub>0</sub>",
      name: "Vị trí / tọa độ cong và vị trí đầu",
      unitSi: "m",
      unitUs: "ft, in",
      meaning: "s là vị trí đại số dọc quỹ đạo tính từ gốc O; s<sub>0</sub> là vị trí ban đầu tại t = 0. Phân biệt với quãng đường đi được S<sub>T</sub> (luôn cộng trị tuyệt đối từng chặng).",
      signRule: "Khi vận tốc đổi dấu (v = 0), phải tách tích phân từng khoảng để tính tổng quãng đường S<sub>T</sub>.",
      group: "Động học (Ch. 5–6)"
    },
    {
      sym: "v, v0",
      html: "v, v<sub>0</sub>",
      name: "Vận tốc và vận tốc ban đầu",
      unitSi: "m/s",
      unitUs: "ft/s, in/s",
      meaning: "Đạo hàm bậc 1 của vị trí theo thời gian: v = ds/dt. Véctơ vận tốc luôn tiếp tuyến với quỹ đạo chuyển động.",
      signRule: "Đổi đơn vị nhanh: 1 m/s = 3,6 km/h; 60 mi/h = 88,0 ft/s = 26,8 m/s.",
      group: "Động học (Ch. 5–6)"
    },
    {
      sym: "a",
      html: "a",
      name: "Gia tốc toàn phần",
      unitSi: "m/s<sup>2</sup>",
      unitUs: "ft/s<sup>2</sup>, in/s<sup>2</sup>",
      meaning: "Tốc độ thay đổi của véctơ vận tốc theo thời gian: a = dv/dt = v&middot;dv/ds (trên đường thẳng).",
      signRule: "Nếu a phụ thuộc t, v hoặc s (không hằng), tuyệt đối KHÔNG dùng công thức v = v<sub>0</sub> + at.",
      group: "Động học (Ch. 5–6)"
    },
    {
      sym: "x-dot, x-ddot",
      html: "<span class=\"dot-sym\">x</span>, <span class=\"ddot-sym\">x</span>",
      name: "Ký hiệu Newton cho đạo hàm theo t",
      unitSi: "m/s và m/s<sup>2</sup>",
      unitUs: "ft/s và ft/s<sup>2</sup>",
      meaning: "Một chấm trên đầu là đạo hàm bậc 1 theo thời gian (<span class=\"dot-sym\">x</span> = dx/dt = v<sub>x</sub>); hai chấm là đạo hàm bậc 2 (<span class=\"ddot-sym\">x</span> = d<sup>2</sup>x/dt<sup>2</sup> = a<sub>x</sub>).",
      signRule: "Áp dụng tương tự cho <span class=\"dot-sym\">y</span>, <span class=\"ddot-sym\">y</span>, <span class=\"dot-sym\">z</span>, <span class=\"ddot-sym\">z</span> và tốc độ <span class=\"dot-sym\">v</span> = a<sub>t</sub>.",
      group: "Động học (Ch. 5–6)"
    },
    {
      sym: "i, j, k",
      html: "<span class=\"vec\">i</span>, <span class=\"vec\">j</span>, <span class=\"vec\">k</span>",
      name: "Véctơ đơn vị hệ Đề-các 3D",
      unitSi: "Không đơn vị (độ dài = 1)",
      unitUs: "Không đơn vị (độ dài = 1)",
      meaning: "Lần lượt chỉ chiều dương trục +x, +y, +z theo quy tắc bàn tay phải (<span class=\"vec\">i</span>&times;<span class=\"vec\">j</span> = <span class=\"vec\">k</span>).",
      signRule: "Trong bài phẳng Oxy, quay CCW mang dấu +<span class=\"vec\">k</span>, quay CW mang dấu &minus;<span class=\"vec\">k</span>.",
      group: "Động học (Ch. 5–6)"
    },
    {
      sym: "n, t, ρ",
      html: "n, t, &rho;",
      name: "Hệ tọa độ tự nhiên & bán kính cong",
      unitSi: "&rho;: m",
      unitUs: "&rho;: ft",
      meaning: "Trục +t tiếp tuyến cùng chiều vận tốc v; trục +n vuông góc hướng về tâm cong C; &rho; là bán kính đường tròn mật tiếp tại điểm xét.",
      signRule: "Bán kính cong tính từ công thức &rho; = v<sup>2</sup>/a<sub>n</sub> (luôn dương).",
      group: "Động học (Ch. 5–6)"
    },
    {
      sym: "at, an",
      html: "a<sub>t</sub>, a<sub>n</sub>",
      name: "Gia tốc tiếp tuyến và pháp tuyến",
      unitSi: "m/s<sup>2</sup>",
      unitUs: "ft/s<sup>2</sup>, in/s<sup>2</sup>",
      meaning: "a<sub>t</sub> = <span class=\"dot-sym\">v</span> làm thay đổi <em>độ lớn</em> vận tốc; a<sub>n</sub> = v<sup>2</sup>/&rho; làm đổi <em>hướng</em> vận tốc (luôn hướng vào tâm cong).",
      signRule: "Gia tốc toàn phần a = &radic;(a<sub>t</sub><sup>2</sup> + a<sub>n</sub><sup>2</sup>). Vật đi chậm dần thì a<sub>t</sub> &lt; 0.",
      group: "Động học (Ch. 5–6)"
    },
    {
      sym: "ω, rpm",
      html: "&omega;, rpm",
      name: "Vận tốc góc (và vòng/phút)",
      unitSi: "rad/s",
      unitUs: "rad/s",
      meaning: "Tốc độ quay của vật rắn quanh trục: &omega; = d&theta;/dt. Điểm cách tâm quay cố định bán kính r có tốc độ v = &omega;&middot;r.",
      signRule: "Đổi rpm: 1 rpm = 2&pi;/60 rad/s. Quay CCW dương (+<span class=\"vec\">k</span>), quay CW âm (&minus;<span class=\"vec\">k</span>).",
      group: "Động học (Ch. 5–6)"
    },
    {
      sym: "α (góc)",
      html: "&alpha; (góc)",
      name: "Gia tốc góc của vật rắn",
      unitSi: "rad/s<sup>2</sup>",
      unitUs: "rad/s<sup>2</sup>",
      meaning: "Tốc độ thay đổi của vận tốc góc: &alpha; = d&omega;/dt = &omega;&middot;d&omega;/d&theta;.",
      signRule: "Cùng chiều &omega; thì quay nhanh dần; ngược chiều &omega; thì quay chậm dần.",
      group: "Động học (Ch. 5–6)"
    },
    {
      sym: "r, R",
      html: "r, R, <span class=\"vec\">r</span><sub>B/A</sub>",
      name: "Bán kính & véctơ vị trí tương đối",
      unitSi: "m, mm",
      unitUs: "ft, in",
      meaning: "r, R là bán kính bánh xe/đĩa quay. <span class=\"vec\">r</span><sub>B/A</sub> = <span class=\"vec\">r</span><sub>B</sub> &minus; <span class=\"vec\">r</span><sub>A</sub> là véctơ vẽ từ gốc A hướng đến điểm B.",
      signRule: "Chú ý thứ tự chỉ số B/A nghĩa là &ldquo;vị trí B nhìn từ A&rdquo;.",
      group: "Động học (Ch. 5–6)"
    },
    {
      sym: "IC (Tâm I)",
      html: "IC (Tâm I)",
      name: "Tâm vận tốc tức thời",
      unitSi: "Vị trí hình học",
      unitUs: "Vị trí hình học",
      meaning: "Điểm (trên vật hoặc trên phần mở rộng) có vận tốc tức thời v<sub>I</sub> = 0. Tại đúng khoảnh khắc đó vật quay thuần túy quanh I: v<sub>P</sub> = &omega;&middot;r<sub>P/I</sub>.",
      signRule: "Lưu ý bẫy: v<sub>I</sub> = 0 nhưng gia tốc a<sub>I</sub> thường KHÁC 0 (ví dụ điểm tiếp đất bánh xe lăn có a<sub>C</sub> = &omega;<sup>2</sup>R hướng lên).",
      group: "Động học (Ch. 5–6)"
    },
    {
      sym: "va, ve, vr",
      html: "v<sub>a</sub>, v<sub>e</sub>, v<sub>r</sub>",
      name: "3 vận tốc trong chuyển động phức hợp",
      unitSi: "m/s",
      unitUs: "ft/s",
      meaning: "v<sub>a</sub> (tuyệt đối): nhìn từ mặt đất đứng yên. v<sub>e</sub> (theo): vận tốc điểm trùng khớp gắn trên vật quay (&omega;&middot;r). v<sub>r</sub> (tương đối): vận tốc trượt dọc theo rãnh/thanh quay.",
      signRule: "Hệ thức cộng: <span class=\"vec\">v</span><sub>a</sub> = <span class=\"vec\">v</span><sub>e</sub> + <span class=\"vec\">v</span><sub>r</sub>.",
      group: "Động học (Ch. 5–6)"
    },
    {
      sym: "aC, er, eθ",
      html: "a<sub>C</sub>, <span class=\"vec\">e</span><sub>r</sub>, <span class=\"vec\">e</span><sub>&theta;</sub>",
      name: "Gia tốc Coriolis & hệ trục cực quay",
      unitSi: "a<sub>C</sub>: m/s<sup>2</sup>",
      unitUs: "a<sub>C</sub>: ft/s<sup>2</sup>",
      meaning: "Hệ trục (e<sub>r</sub>, e<sub>&theta;</sub>) gắn chặt lên thanh quay: +e<sub>r</sub> dọc thanh ra xa O, +e<sub>&theta;</sub> vuông góc theo chiều CCW. Gia tốc Coriolis <span class=\"vec\">a</span><sub>C</sub> = 2<span class=\"vec\">&omega;</span>&times;<span class=\"vec\">v</span><sub>r</sub> xuất hiện khi con trượt vừa trượt vừa bị quay.",
      signRule: "Độ lớn phẳng a<sub>C</sub> = 2&omega;v<sub>r</sub>. Chiều: lấy véctơ <span class=\"vec\">v</span><sub>r</sub> xoay 90&deg; theo đúng chiều quay <span class=\"vec\">&omega;</span>.",
      group: "Động học (Ch. 5–6)"
    }
  ];

  window.TLU_GLOSSARY = GLOSSARY;
})();
