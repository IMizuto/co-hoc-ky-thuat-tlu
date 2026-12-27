# Spec 04 — Bài giảng hiểu bản chất, Giải thích thông số & Chuẩn hóa hình học SVG

## 1. Mục tiêu
- Chuẩn hóa toàn bộ hình học SVG (sửa tận gốc `slopeTri`, đặt đúng vị trí góc/tia phân giác, thu gọn cung lớn cắt chéo, giãn bố cục dày đặc Chương 3).
- Bổ sung hệ thống **Giải thích thông số & ký hiệu** (file dữ liệu `web/data/glossary.js`, dải thông số ngay trong mỗi bài tập, và tab **Bảng Giải thích Thông số & Ký hiệu** trong mục `Công thức & Thông số`).
- Nâng cấp phần kiến thức cả 5 chương (`Ch. 1, 2, 3, 5, 6`) từ tóm tắt ngắn thành **Bài giảng đầy đủ** đặt trên tab **`Bài giảng & Thông số`** cạnh tab **`Bài tập`**.

## 2. Phạm vi tệp thay đổi
- `web/svg-diagrams.js`: sửa helper `slopeTri`; chỉnh góc/tỷ lệ/bố cục cho `1-4`, `2-2`, `2-3`, `2-4`, `2-5`, `2-7`, `3-2`, `3-4`, `3-6`, `3-7`, `3-8`, `3-9`, `3-10`.
- `web/data/glossary.js`: tạo mới ~32 mục ký hiệu/thông số chuẩn Hibbeler (`SI/US`, quy ước dấu).
- `web/data/chapters-statics.js`, `web/data/chapters-kinematics.js`: viết lại `theoryHtml` cả 5 chương theo 4 mục sư phạm (Bản chất vật lý → Bảng thông số → Quy luật + ví dụ số → Nhận dạng & bẫy).
- `web/index.html`, `web/app.js`, `web/styles.css`: nạp `glossary.js`, thêm tab 2 chế độ cho Chương và Công thức/Thông số, thêm dải `.params-strip` trong từng bài tập, style bằng token Warm Folio (Light + Dark Espresso, Mobile `390×844`).

## 3. Các Đợt triển khai
- [x] **Đợt 1:** Chuẩn hóa hình học SVG (`slopeTri`, góc lệch, tỷ lệ `3-4-5`, sắp xếp thoáng Chương 3).
- [x] **Đợt 2:** Tạo `web/data/glossary.js`, gắn `.params-strip` theo bài và tab tra cứu ký hiệu.
- [x] **Đợt 3:** Viết bài giảng đầy đủ 5 chương và gắn tab `Bài giảng & Thông số` ↔ `Bài tập`.
- [x] **Kiểm chứng tổng thể:** `verify_statics.py`, `verify_kinematics.py`, `check_markdown.py`, `check_web.py`, `node --check`, audit hình học SVG, Browser QA 77/77 SVG + Bài giảng + Thông số + Light/Dark Espresso + Mobile `390×844`.

## 4. Converge Checklist
- [x] `0` góc lệch cung / `slopeTri` sai tỷ lệ trên script kiểm toán hình học.
- [x] `77/77` SVG đạt `0` chồng chữ (`> 1px`) và `0` cắt viền (`> 2px`) khi bật đủ 3 lớp.
- [x] Cả 5 chương có bài giảng 4 mục dễ hiểu, không dùng ký hiệu đô la thô, không LaTeX thô, không dấu tổ hợp Unicode.
- [x] Mọi bài tập hiển thị dải `.params-strip` thu gọn được và tab tra cứu thông số hoạt động ở cả Light & Dark Espresso + Mobile `390×844`.
- [x] Toàn bộ script kiểm chứng toán học, markdown, web đều PASS và `0` lỗi console/network.
- [x] Đã rà diff qua `ponytail-review` + `step-review` (chưa commit/push khi chưa có lệnh người dùng).
