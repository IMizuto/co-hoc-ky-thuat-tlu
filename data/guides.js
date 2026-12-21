window.TLU_GUIDES = {
  thinkingFlow: [
    {
      branch: "Tĩnh học (Hệ đứng yên / Cân bằng)",
      items: [
        "Đề chỉ hỏi lực tổng hợp, góc phương vị, mômen quanh 1 điểm hoặc ngẫu lực &rarr; <strong>Chương 2</strong> (Chiếu lực x, y; định lý Varignon M<sub>O</sub> = &Delta;x&middot;F<sub>y</sub> &minus; &Delta;y&middot;F<sub>x</sub>).",
        "Đề hỏi lực căng dây, phản lực tại gối bản lề, con lăn, con chạy, ngàm &rarr; <strong>Chương 3</strong> (Vẽ FBD + 3 phương trình &sum;F<sub>x</sub> = 0, &sum;F<sub>y</sub> = 0, &sum;M<sub>O</sub> = 0)."
      ]
    },
    {
      branch: "Động học (Hệ chuyển động theo thời gian t)",
      items: [
        "Chỉ xét 1 chất điểm chạy trên đường thẳng, quỹ đạo parabol y(x), ném xiên hoặc đường cong bán kính &rho; &rarr; <strong>Chương 5</strong> (Tích phân/đạo hàm thẳng, Đề-các 3D, hoặc trục tự nhiên n-t).",
        "Vật rắn có kích thước quay quanh trục, ăn khớp bánh răng, bánh xe lăn không trượt, thanh nối bản lề &rarr; <strong>Chương 6A/6B</strong> (Tâm vận tốc tức thời I, phương trình vận tốc/gia tốc song phẳng).",
        "Có con trượt hoặc hạt chạy dọc theo thanh/rãnh <strong>đang quay</strong> &rarr; <strong>Chương 6C</strong> (Chuyển động phức hợp + gia tốc <strong>Coriolis</strong> <span class=\"vec\">a</span><sub>C</sub> = 2<span class=\"vec\">&omega;</span>&times;<span class=\"vec\">v</span><sub>r</sub>)."
      ]
    }
  ],
  presentationSteps: [
    {
      title: "Bước 1 — Đọc đề, đồng bộ đơn vị & kiểm tra g",
      desc: "Tóm tắt giả thiết. Nếu đề dùng <strong>ft, lb</strong> giữ nguyên hệ Anh và chọn <strong>g = 32,2 ft/s<sup>2</sup></strong>. Nếu đề dùng <strong>m, kg, N</strong> chọn <strong>g = 9,81 m/s<sup>2</sup></strong>. Đổi khối lượng (kg) sang trọng lượng W = m&middot;g; chú ý lb đã là lực."
    },
    {
      title: "Bước 2 — Vẽ sơ đồ giải phóng liên kết (FBD) hoặc Sơ đồ động học",
      desc: "Tách riêng vật khảo sát; xóa gối đỡ, sàn, dây treo và thay bằng ẩn phản lực đúng phương (Bảng 3-1/3-2). Với Động học, vẽ rõ đường vuông góc vận tốc để tìm Tâm I, hoặc vẽ trục tự nhiên (+t, +n), hoặc cặp trục cực (e<sub>r</sub>, e<sub>&theta;</sub>)."
    },
    {
      title: "Bước 3 — Chọn hệ trục tự do & Tâm lấy mômen tối ưu",
      desc: "Đặt tâm mômen tại giao điểm của nhiều ẩn nhất (thường là khớp bản lề) để khử 2 ẩn ngay. Khi có mặt nghiêng hoặc lực vuông góc thanh, xoay trục tự do (x', y') theo thanh để giảm phép chiếu lượng giác."
    },
    {
      title: "Bước 4 — Thiết lập phương trình & tính toán",
      desc: "Viết rõ công thức tổng quát trước khi thế số. Giữ ít nhất 4&ndash;5 chữ số có nghĩa ở bước trung gian; kết quả cuối cùng làm tròn <strong>3 chữ số có nghĩa</strong> kèm đơn vị đầy đủ."
    },
    {
      title: "Bước 5 — Kết luận chiều thực & kiểm chứng chéo",
      desc: "Nếu phản lực giải ra dấu âm (&minus;), kết luận độ lớn dương và ghi rõ <em>chiều thực ngược chiều giả sử</em>. Thế ngược đáp số vào một phương trình mômen khác (hoặc phương trình hình chiếu dọc thanh) để tự xác minh 0 sai số."
    }
  ],
  axesStrategies: [
    {
      situation: "Vật có khớp bản lề A (2 ẩn) + con lăn B (1 ẩn)",
      choice: "Đặt tâm lấy mômen tại <strong>A</strong> (&sum;M<sub>A</sub> = 0)",
      benefit: "Triệt tiêu ngay A<sub>x</sub>, A<sub>y</sub>; tìm ra phản lực con lăn chỉ trong 1 phương trình."
    },
    {
      situation: "Lực đặt vuông góc với thanh nghiêng (như Bài 3-10: 6 kN)",
      choice: "Lấy cánh tay đòn trực tiếp dọc theo thanh (0,4 m)",
      benefit: "Không cần tách 6 kN thành F<sub>x</sub>, F<sub>y</sub> trong phương trình mômen."
    },
    {
      situation: "Lực đo từ trục nghiêng x' hoặc góc ở trục y (Bài 2-1, 2-4)",
      choice: "Chọn hệ trục tự do (x', y') hoặc đổi về góc hợp với +x trước khi chiếu",
      benefit: "Tránh nhầm sin/cos và nhớ trừ góc trục x' khi kết luận."
    },
    {
      situation: "Chuyển động trên đường cong bán kính &rho; (Bài C5-7, C5-8)",
      choice: "Hệ trục tự nhiên (+t theo chiều <span class=\"vec\">v</span>, +n hướng vào tâm cong)",
      benefit: "Tách ngay a<sub>t</sub> = <span class=\"dot-sym\">v</span> và a<sub>n</sub> = v<sup>2</sup>/&rho;."
    },
    {
      situation: "Con trượt chuyển động trên thanh đang quay (Bài 6-13)",
      choice: "Hệ trục cực (<span class=\"vec\">e</span><sub>r</sub> dọc thanh, <span class=\"vec\">e</span><sub>&theta;</sub> theo chiều quay)",
      benefit: "Áp dụng ngay quy tắc xoay <span class=\"vec\">v</span><sub>r</sub> một góc 90&deg; theo chiều &omega; để ra chiều <span class=\"vec\">a</span><sub>C</sub>."
    }
  ],
  sampleIds: ["3-8", "6-13"],
  supports: [
    { id: "2D-1", group: "2D", name: "Dây cáp", unknowns: 1, reaction: "1 lực căng T dọc phương dây, luôn hướng kéo ra khỏi vật.", tip: "Chỉ chịu kéo, không bao giờ đẩy.", svgType: "cable" },
    { id: "2D-2", group: "2D", name: "Thanh không trọng lượng", unknowns: 1, reaction: "1 lực F dọc theo trục thanh nối.", tip: "Có thể chịu kéo hoặc chịu nén.", svgType: "link" },
    { id: "2D-3", group: "2D", name: "Tựa con lăn", unknowns: 1, reaction: "1 lực pháp tuyến N vuông góc mặt tựa tại điểm tiếp xúc.", tip: "Nếu mặt tựa nghiêng góc &theta;, N hợp phương đứng góc &theta;.", svgType: "roller" },
    { id: "2D-4", group: "2D", name: "Con lăn / trục trong rãnh nhẵn", unknowns: 1, reaction: "1 lực vuông góc với đường tâm rãnh trượt.", tip: "Có thể đẩy theo một trong hai phía vuông góc rãnh.", svgType: "slot" },
    { id: "2D-5", group: "2D", name: "Thanh trượt", unknowns: 1, reaction: "1 lực vuông góc với mặt tựa tại điểm tiếp xúc.", tip: "Tương đương con lăn một phía.", svgType: "rocker" },
    { id: "2D-6", group: "2D", name: "Tiếp xúc mặt phẳng không ma sát", unknowns: 1, reaction: "1 lực pháp tuyến vuông góc mặt tiếp xúc, hướng đẩy vào vật.", tip: "Luôn vuông góc mặt phẳng tiếp xúc.", svgType: "smooth" },
    { id: "2D-7", group: "2D", name: "Trục liên kết ống trượt nhẵn", unknowns: 1, reaction: "1 lực vuông góc với thanh trượt.", tip: "Ống trượt tự do dọc thanh và quay quanh chốt.", svgType: "collar" },
    { id: "2D-8", group: "2D", name: "Bản lề (Khớp trụ phẳng)", unknowns: 2, reaction: "2 thành phần vuông góc F<sub>x</sub>, F<sub>y</sub> (hoặc hợp lực F và góc &phi;).", tip: "Chặn tịnh tiến theo mọi phương, cho phép xoay tự do.", svgType: "pin" },
    { id: "2D-9", group: "2D", name: "Thanh gắn chặt ống trượt nhẵn", unknowns: 2, reaction: "1 lực vuông góc thanh trượt + 1 mômen ngẫu lực M.", tip: "Trượt dọc thanh được nhưng không thể xoay.", svgType: "fixedcollar" },
    { id: "2D-10", group: "2D", name: "Liên kết ngàm phẳng", unknowns: 3, reaction: "2 lực thành phần F<sub>x</sub>, F<sub>y</sub> + 1 mômen ngẫu lực M.", tip: "Khóa cứng cả 3 bậc tự do trong mặt phẳng.", svgType: "fixed2d" },
    { id: "3D-1", group: "3D", name: "Dây cáp (3D)", unknowns: 1, reaction: "1 lực căng dọc phương sợi dây trong không gian.", tip: "Hướng từ vật dọc theo dây về điểm neo.", svgType: "cable" },
    { id: "3D-2", group: "3D", name: "Tựa mặt nhẵn (3D)", unknowns: 1, reaction: "1 lực pháp tuyến vuông góc mặt phẳng tựa.", tip: "Chặn dịch chuyển theo pháp tuyến mặt tựa.", svgType: "smooth" },
    { id: "3D-3", group: "3D", name: "Con lăn (3D)", unknowns: 1, reaction: "1 lực vuông góc mặt phẳng tựa.", tip: "Giống tựa mặt nhẵn 3D.", svgType: "roller" },
    { id: "3D-4", group: "3D", name: "Bản lề cầu", unknowns: 3, reaction: "3 lực thành phần F<sub>x</sub>, F<sub>y</sub>, F<sub>z</sub>.", tip: "Chặn 3 tịnh tiến, xoay tự do quanh cả 3 trục.", svgType: "ball" },
    { id: "3D-5", group: "3D", name: "Ngõng trục một chiều", unknowns: 4, reaction: "2 lực vuông góc trục (F<sub>x</sub>, F<sub>z</sub>) + 2 mômen (M<sub>x</sub>, M<sub>z</sub>).", tip: "Cho phép trượt dọc trục y và quay quanh trục y.", svgType: "journal" },
    { id: "3D-6", group: "3D", name: "Ngõng trục một chiều với trục vuông", unknowns: 5, reaction: "2 lực (F<sub>x</sub>, F<sub>z</sub>) + 3 mômen (M<sub>x</sub>, M<sub>y</sub>, M<sub>z</sub>).", tip: "Tiết diện vuông ngăn xoay quanh trục y.", svgType: "squarejournal" },
    { id: "3D-7", group: "3D", name: "Ổ chặn một chiều", unknowns: 5, reaction: "3 lực (F<sub>x</sub>, F<sub>y</sub>, F<sub>z</sub>) + 2 mômen (M<sub>x</sub>, M<sub>z</sub>).", tip: "Chặn dọc trục y nhưng vẫn quay quanh trục y.", svgType: "thrust" },
    { id: "3D-8", group: "3D", name: "Chốt trơn nhẵn (3D)", unknowns: 5, reaction: "3 lực (F<sub>x</sub>, F<sub>y</sub>, F<sub>z</sub>) + 2 mômen (M<sub>x</sub>, M<sub>z</sub>).", tip: "Chỉ cho quay quanh đúng 1 trục chốt.", svgType: "pin3d" },
    { id: "3D-9", group: "3D", name: "Bản lề một chiều (3D)", unknowns: 5, reaction: "3 lực (F<sub>x</sub>, F<sub>y</sub>, F<sub>z</sub>) + 2 mômen (M<sub>x</sub>, M<sub>z</sub>).", tip: "Chỉ cho phép mở/gập quanh trục bản lề.", svgType: "hinge3d" },
    { id: "3D-10", group: "3D", name: "Ngàm không gian", unknowns: 6, reaction: "3 lực (F<sub>x</sub>, F<sub>y</sub>, F<sub>z</sub>) + 3 mômen (M<sub>x</sub>, M<sub>y</sub>, M<sub>z</sub>).", tip: "Khóa cứng hoàn toàn cả 6 bậc tự do 3D.", svgType: "fixed3d" }
  ],
  traps: [
    { id: 1, title: "Nhầm gia tốc trọng trường g giữa hệ SI và hệ Anh", desc: "Bài dùng ft, lb bắt buộc lấy g = 32,2 ft/s<sup>2</sup> (tuyệt đối không lấy 9,81). Đặc biệt lb đã là đơn vị lực nên không nhân thêm 32,2.", refView: "ch5", refProblem: "C5-6" },
    { id: 2, title: "Đo góc từ trục +y thay vì +x", desc: "Khi góc vẽ kề trục đứng y (như 30&deg; ở Bài 2-1, 45&deg; ở Bài 2-2), chiếu lên x dùng sin và chiếu lên y dùng cos.", refView: "ch2", refProblem: "2-1" },
    { id: 3, title: "Bấm arctan(F<sub>y</sub>/F<sub>x</sub>) quên kiểm tra góc phần tư", desc: "Nếu F<sub>x</sub> &lt; 0 (góc phần tư II hoặc III), máy tính cho góc âm hoặc góc nhỏ; phải cộng/trừ 180&deg; theo bảng dấu.", refView: "ch2", refProblem: "2-2" },
    { id: 4, title: "Quên đổi gốc đo góc về trục x' hoặc chiều CW", desc: "Đọc kỹ câu hỏi: Bài 2-4 đo CCW từ trục x' (trừ 30&deg;); Bài 2-5 đo cùng chiều kim đồng hồ (CW) từ +x.", refView: "ch2", refProblem: "2-4" },
    { id: 5, title: "Nhân thêm cánh tay đòn cho mômen ngẫu lực", desc: "Ngẫu lực cho sẵn (600 lb&middot;ft, 800 lb&middot;ft) là véctơ tự do, cộng thẳng vào &sum;M và không xuất hiện trong &sum;F<sub>x</sub>, &sum;F<sub>y</sub>.", refView: "ch3", refProblem: "3-4" },
    { id: 6, title: "Quên lực căng thứ 2 của dây cáp vắt qua puli", desc: "Sợi dây liên tục vòng qua puli tác dụng lên dầm ở cả hai điểm neo với cùng độ lớn lực căng T.", refView: "ch3", refProblem: "3-7" },
    { id: 7, title: "Dùng công thức chuyển động đều cho gia tốc biến thiên", desc: "Thấy a = 2t &minus; 6 hoặc a = &minus;6t thì không được dùng v = v<sub>0</sub> + a&middot;t; bắt buộc lấy tích phân.", refView: "ch5", refProblem: "C5-1" },
    { id: 8, title: "Nhầm lẫn giữa Vị trí (s) và Tổng quãng đường (S)", desc: "Khi v(t) đổi dấu (v = 0 tại t = 6 s ở C5-1), vị trí s(11) = 80,7 m còn quãng đường đi được là 153 m.", refView: "ch5", refProblem: "C5-1" },
    { id: 9, title: "Quên cộng tọa độ ban đầu (x<sub>0</sub>, y<sub>0</sub>, z<sub>0</sub>) khi tích phân", desc: "Chất điểm xuất phát tại (3, 2, 5) ft hay vòi phun cao 3 ft so với đất phải cộng hằng số vị trí đầu vào kết quả.", refView: "ch5", refProblem: "C5-3" },
    { id: 10, title: "Nghĩ điểm tiếp xúc C lăn không trượt có a<sub>C</sub> = 0", desc: "Tại điểm tiếp xúc sàn, v<sub>C</sub> = 0 nhưng gia tốc a<sub>C</sub> = &omega;<sup>2</sup>R hướng thẳng đứng lên tâm bánh xe.", refView: "ch6", refProblem: "6-11" },
    { id: 11, title: "Đoán mò chiều gia tốc Coriolis", desc: "Không mặc định a<sub>C</sub> dương: luôn xoay véctơ <span class=\"vec\">v</span><sub>r</sub> một góc 90&deg; theo đúng chiều quay của &omega;.", refView: "ch6", refProblem: "6-13" },
    { id: 12, title: "Quên hệ số 2 trong công thức Coriolis", desc: "Độ lớn gia tốc Coriolis trong bài toán phẳng là <strong>2</strong>&omega;v<sub>r</sub>, rất hay thiếu số 2 khi bấm máy nhanh.", refView: "ch6", refProblem: "6-13" }
  ],
  quiz: [
    {
      q: "1. Trong bài toán ném xiên có khoảng cách cho bằng ft và vận tốc bằng ft/s (như Bài C5-6), giá trị gia tốc trọng trường g nào là đúng?",
      options: ["g = 9,81 m/s<sup>2</sup>", "g = 32,2 ft/s<sup>2</sup>", "g = 10 ft/s<sup>2</sup>", "g = 9,81 ft/s<sup>2</sup>"],
      answerIndex: 1,
      explain: "Hệ đơn vị Anh (US Customary: ft, lb) bắt buộc dùng g = 32,2 ft/s<sup>2</sup>."
    },
    {
      q: "2. Hợp lực có F<sub>Rx</sub> = &minus;162,8 N và F<sub>Ry</sub> = &minus;520,9 N nằm ở góc phần tư nào và tính góc CCW từ +x ra sao?",
      options: ["Góc phần tư II: 180&deg; &minus; &alpha;", "Góc phần tư III: 180&deg; + &alpha;", "Góc phần tư IV: 360&deg; &minus; &alpha;", "Góc phần tư I: &alpha;"],
      answerIndex: 1,
      explain: "Cả F<sub>Rx</sub> &lt; 0 và F<sub>Ry</sub> &lt; 0 nên véctơ ở góc phần tư III; góc CCW từ +x bằng 180&deg; + arctan(|F<sub>Ry</sub>/F<sub>Rx</sub>|)."
    },
    {
      q: "3. Khi giải phóng liên kết cho 'Bản lề (khớp trụ phẳng)' trong bài toán 2D, cần đặt tối thiểu bao nhiêu ẩn phản lực?",
      options: ["1 ẩn vuông góc mặt tựa", "2 ẩn (F<sub>x</sub>, F<sub>y</sub>)", "3 ẩn (F<sub>x</sub>, F<sub>y</sub>, M)", "5 ẩn"],
      answerIndex: 1,
      explain: "Bản lề phẳng chặn tịnh tiến 2 phương x, y và cho phép quay tự do nên có 2 ẩn số (F<sub>x</sub>, F<sub>y</sub>)."
    },
    {
      q: "4. Liên kết 'Ngõng trục một chiều' (không có trục vuông) trong không gian 3D có bao nhiêu ẩn phản lực?",
      options: ["3 ẩn", "4 ẩn", "5 ẩn", "6 ẩn"],
      answerIndex: 1,
      explain: "Ngõng trục một chiều (Bảng 3-2) tự do trượt dọc trục y và quay quanh trục y, nên có 4 ẩn (F<sub>x</sub>, F<sub>z</sub>, M<sub>x</sub>, M<sub>z</sub>)."
    },
    {
      q: "5. Trên dầm có đặt một ngẫu lực 600 lb&middot;ft (CW). Khi viết phương trình cân bằng lực &sum;F<sub>y</sub> = 0, ngẫu lực này góp bao nhiêu?",
      options: ["+600 lb", "&minus;600 lb", "0 (không xuất hiện trong phương trình lực)", "600 chia cho chiều dài dầm"],
      answerIndex: 2,
      explain: "Ngẫu lực gồm 2 lực bằng nhau ngược chiều nên tổng hình chiếu lực luôn bằng 0; nó chỉ xuất hiện trong phương trình mômen &sum;M = 0."
    },
    {
      q: "6. Một chất điểm có a = 2t &minus; 6 (m/s<sup>2</sup>), v<sub>0</sub> = 0. Kết luận nào đúng?",
      options: ["Áp dụng được ngay s = &frac12;&middot;a&middot;t<sup>2</sup>", "Chất điểm đổi chiều chuyển động tại t = 6 s", "Tại t = 6 s, vận tốc bằng 6 m/s", "Quãng đường đi được luôn bằng vị trí s(t)"],
      answerIndex: 1,
      explain: "v(t) = t<sup>2</sup> &minus; 6t bằng 0 tại t = 6 s và đổi dấu từ âm sang dương, nên chất điểm đổi chiều tại t = 6 s."
    },
    {
      q: "7. Bánh xe bán kính R lăn không trượt với vận tốc góc &omega;. Vận tốc v<sub>C</sub> và gia tốc a<sub>C</sub> tại điểm C tiếp xúc sàn bằng bao nhiêu?",
      options: ["v<sub>C</sub> = 0 và a<sub>C</sub> = 0", "v<sub>C</sub> = &omega;R và a<sub>C</sub> = 0", "v<sub>C</sub> = 0 và a<sub>C</sub> = &omega;<sup>2</sup>R hướng lên", "v<sub>C</sub> = 2&omega;R và a<sub>C</sub> = &omega;<sup>2</sup>R hướng xuống"],
      answerIndex: 2,
      explain: "Điểm tiếp xúc C là Tâm vận tốc tức thời (v<sub>C</sub> = 0), nhưng vẫn có gia tốc hướng tâm a<sub>C</sub> = &omega;<sup>2</sup>R hướng thẳng lên tâm bánh."
    },
    {
      q: "8. Nếu phương của v<sub>A</sub> và v<sub>B</sub> trên thanh cứng AB song song nhau, còn hai đường vuông góc với v<sub>A</sub>, v<sub>B</sub> không trùng nhau (cách nhau khác 0), Tâm vận tốc tức thời I ở đâu?",
      options: ["Tại trung điểm AB", "Tại vô cực (thanh tịnh tiến tức thời, &omega; = 0)", "Tại điểm A", "Không xác định được vận tốc"],
      answerIndex: 1,
      explain: "Hai đường vuông góc song song cắt nhau ở vô cực &rArr; &omega; = 0 và mọi điểm trên thanh có cùng véctơ vận tốc (thanh chuyển động tịnh tiến tức thời tại vị trí đó)."
    },
    {
      q: "9. Một đĩa quay CÙNG chiều kim đồng hồ (CW). Hạt P trượt dọc bán kính hướng TỪ NGOÀI VÀO TÂM. Chiều gia tốc Coriolis a<sub>C</sub> hướng về đâu?",
      options: ["Hướng dọc bán kính ra ngoài", "Vuông góc bán kính theo chiều CW", "Vuông góc bán kính theo chiều CCW (ngược chiều quay đĩa)", "Bằng 0"],
      answerIndex: 2,
      explain: "Véctơ v<sub>r</sub> hướng vào tâm; xoay v<sub>r</sub> một góc 90&deg; theo chiều CW của &omega; thì mũi tên hướng ngược chiều quay (theo +e<sub>&theta;</sub>, chiều CCW)."
    },
    {
      q: "10. Khi tính toán bài tập có lực tập trung 6 kN đặt vuông góc với thanh xiên tại điểm cách khớp B đoạn 0,4 m (Bài 3-10), cách lấy mômen quanh B nhanh nhất là:",
      options: ["Chiếu 6 kN ra Ox, Oy rồi nhân tọa độ x, y của B", "Lấy trực tiếp 6 &times; 0,4 vì cánh tay đòn vuông góc đã là 0,4 m", "Đổi sang đơn vị lb và ft", "Bỏ qua lực 6 kN"],
      answerIndex: 1,
      explain: "Vì lực 6 kN vuông góc với thanh nên khoảng cách từ B đến đường tác dụng của nó đúng bằng 0,4 m."
    }
  ]
};
