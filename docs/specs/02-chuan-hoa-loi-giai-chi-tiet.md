# Đặc tả Đợt Cải tiến: Chuẩn hóa Lời giải Chi tiết (5 Bước × 2 Lớp)

## 1. Chuẩn trình bày mới (Áp dụng đồng nhất Web & Sổ tay Markdown)
Mỗi bài tập được trình bày theo **5 bước chuẩn TLU × 2 lớp**:
1. **Bước 1 — Đọc đề, Đồng bộ đơn vị & Phân tích tải trọng ngoài:** Tóm tắt dữ kiện, đổi `kg → W = m·g` (hoặc giữ nguyên `lb, ft`), tách lực xiên/tam giác tỷ lệ ra `(F_x, F_y)`.
2. **Bước 2 — Giải phóng liên kết & Vẽ Sơ đồ vật thể tự do (FBD):** Liệt kê từng liên kết theo Bảng 3-1/3-2, nêu rõ số ẩn và chiều giả định.
3. **Bước 3 — Chọn hệ trục, Quy ước dấu & Bảng kê Lực – Cánh tay đòn – Mômen:** Chốt `+x` phải, `+y` lên, `↺ CCW` dương `+`; chọn tâm lấy mômen tối ưu; lập bảng kê `(F_x, F_y)`, cánh tay đòn `d` và chiều quay `(+/−)` (kể cả lực có `d = 0`).
4. **Bước 4 — Lập đủ hệ PT `∑M = 0`, `∑F_x = 0`, `∑F_y = 0` & Giải từng dòng:** Viết phương trình tổng quát trước, thế số từng hạng tử, biến đổi đại số từng dòng (không nhảy bước).
5. **Bước 5 — Kết luận chiều thực & Kiểm chứng chéo:** Đáp số 3 chữ số có nghĩa kèm đơn vị + chiều thực (giải thích dấu âm `−`), thế ngược vào phương trình độc lập ra `= 0`.

**Cấu trúc 2 lớp trong mỗi bước:**
- **Lớp 1 — Bài làm tự luận chuẩn:** Gọn sạch, đúng chuẩn trình bày giấy thi TLU.
- **Lớp 2 — Hộp "Giải thích Vì sao" (mặc định mở + nút bật/tắt gọn):** Giải thích bản chất vật lý, lý do chọn ẩn, cánh tay đòn `d` và dấu CW/CCW.

## 2. Lộ trình 4 Đợt & Tiêu chí nghiệm thu (Converge)

### Đợt 1 — Nền tảng & Mẫu chuẩn Chương 3
- [x] **Bước 1.1:** Khởi tạo đặc tả `02-chuan-hoa-loi-giai-chi-tiet.md`; nâng cấp khung Web 5 bước × 2 lớp (hộp Giải thích Vì sao + nút bật/tắt + `.force-table` + sửa nút Thu gọn bài mẫu); sửa sai dấu `∑M_A` Bài `3-8`; bỏ ký tự tổ hợp Unicode (`\u0307`, `\u0308`) ở Ch. 5–6; cập nhật `AGENTS.md`, `check_markdown.py`, `check_web.py`.
- [x] **Bước 1.2:** Đại tu chi tiết 10 bài Chương 3 (`3-1` → `3-10`) trên Web đủ 5 bước × 2 lớp + bảng kê lực/mômen + cập nhật `formulas.js`.
- [x] **Bước 1.3:** Nâng cấp sơ đồ SVG 10 bài Chương 3 (hiển thị kích thước, cánh tay đòn, thành phần `F_x/F_y`, chiều quay mômen trên lớp FBD / Gợi ý; ẩn nút lớp không khả dụng).
- [x] **Bước 1.4:** Đồng bộ `notes/chuong-03.md` đủ Đề bài + 5 bước 2 lớp + Bảng kê lực/mômen + Đáp số + Bẫy; dừng để người dùng duyệt mẫu Chương 3.

### Đợt 2 — Nhân rộng Chương 1 & Chương 2 (15 bài + 10 hình SVG phụ)
- [x] **Bước 2.1:** Hạ tầng hình SVG phụ trong bước giải (`st.svgId` / `renderStepSvg` / `angleArc` / `stepSvgWrap` / CSS `.step-svg-box`) và chuẩn hóa 5 bước × 2 lớp cho 5 bài Chương 1 (`1-1` → `1-5`) trên Web (`chapters-statics.js`, `formulas.js`) & Markdown (`notes/chuong-01.md`); mở rộng `check_web.py` và `check_markdown.py`.
- [x] **Bước 2.2:** Vẽ trọn bộ **10 hình SVG phụ** (`step-2-1` → `step-2-10`) cho Chương 2 trong `renderStepSvg`: nhóm `2-1` → `2-5` vẽ riêng hệ trục, `(F_Rx, F_Ry)`, véctơ `F_R`, cung góc nhọn `α` và cung góc kết quả `θ` (CCW từ `+x` / trục `x'` / CW) kèm giải thích *vì sao `+180°`, `−30°`, hay lấy CW*; nhóm `2-6` → `2-10` vẽ riêng tâm mômen, `(Δx, Δy)` và mũi tên `CCW (+)/CW (−)`.
- [x] **Bước 2.3:** Chuẩn hóa 5 bước × 2 lớp cho 10 bài Chương 2 (`2-1` → `2-10`) trên Web (`chapters-statics.js`, `formulas.js`) gắn `svgId` + thống nhất 3 CS có nghĩa (`2-6`, `2-7`) + kiểm tra trực quan trên trình duyệt (kèm rà lại các nhãn SVG Ch. 3 đã dịch cuối Đợt 1).
- [x] **Bước 2.4:** Đồng bộ 10 bài Chương 2 vào `notes/chuong-02.md` + bật `check_standard_chapter` cho `chuong-02.md` + nghiệm thu toàn bộ Đợt 2.

### Đợt 3 — Nhân rộng Chương 5 & Chương 6 (17 bài)
- [x] **Bước 3.1:** Dọn `\"` thừa trong `theoryHtml` Ch. 6; chuẩn hóa 5 bước × 2 lớp + bảng `.force-table` cho 9 bài Chương 5 (`C5-1` → `C5-9`) và 8 bài Chương 6 (`6-1` → `6-8`) trên `web/data/chapters-kinematics.js` và `web/data/formulas.js` (5 phần tử/bài).
- [x] **Bước 3.2:** Chuẩn hóa chỉ số dưới `<sub>` và dấu `&minus;` cho 10 câu Quiz trong `web/data/guides.js` (0 gạch dưới thô).
- [x] **Bước 3.3:** Đồng bộ 17 bài Ch. 5–6 sang `notes/chuong-05.md` và `notes/chuong-06.md` (đủ 5 bước × 2 lớp, bảng Markdown, `**Đáp số:**`, `**Bẫy cần tránh:**`); bật `check_standard_chapter` cho cả 5/5 chương (`42/42` bài) trong `scripts/check_markdown.py`.

### Đợt 4 — Hoàn thiện SVG Toàn cục
- [x] **Bước 4.1:** Sửa tam giác `1-1-√2` Bài `2-3`, sửa chiều cặp ngẫu lực `−F, F` & nhãn `MR` Bài `2-9`, xóa `T_AF` ở Bài `3-2`, nắn nhãn sát mép/đè chữ ở `1-5`, `2-4`, `3-6`, `C5-6`, `6-4`, `6-8`.
- [x] **Bước 4.2:** Vẽ đầy đủ **17 kiểu sơ đồ SVG cơ khí** cho đủ 20 loại liên kết trong `renderSupportSvg(type, hideAnswer)` (bỏ placeholder tiếng Anh), hỗ trợ ẩn sạch nhãn/mũi tên phản lực khi bật Chế độ Flashcard (`web/app.js`).
- [x] **Bước 4.3:** Mở rộng `scripts/check_web.py` kiểm chứng cả 42 bài chuẩn 5 bước × 2 lớp, 10 câu Quiz sạch `_`, và 20 liên kết SVG Flashcard; kiểm tra trực quan toàn diện trên trình duyệt (0 lỗi JS, 16/16 HTTP 200).
