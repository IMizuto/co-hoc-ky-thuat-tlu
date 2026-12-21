# Spec: Nâng cấp Giao diện Web theo Warm Folio (style-picker)

- **Mục tiêu:** Đại tu giao diện web ôn tập Cơ học Kỹ thuật TLU (`web/`) theo mẫu Tier S `warm-folio` (giấy kem ấm Light + Espresso Dark) giúp đọc 5 bước giải, công thức và 72 hình SVG dễ nhìn, thoáng mắt, liền mạch như trang sách giáo trình.
- **Phạm vi / Không làm:**
  - *Làm:* Tạo token trung tâm `web/tokens.css`, đại tu `web/styles.css`, cập nhật `web/index.html` & `web/app.js` (Sáng/Tối, `A-/A/A+`, thu gọn Sidebar, mặc định mở từng bài 1 + mở sẵn hết 5 bước liền mạch + "Giải thích Vì sao" sát từng phần + nút `← Bài trước / Bài sau →`, hiệu ứng nhẹ `motion-craft`, dọn màu hex cứng inline).
  - *Không làm:* Không thay đổi dữ liệu/đáp số 42 bài (`web/data/*.js`), không sửa 498 mã màu trong `web/svg-diagrams.js` (giữ khung SVG trên tấm giấy sáng dịu), không sửa `notes/*.md`, không bỏ bất kỳ nút/chức năng hiện có nào.
- **Ràng buộc kỹ thuật:**
  - Vanilla HTML/CSS/JS thuần, chạy nhẹ trên Windows 8 GB RAM, hoạt động 100% offline.
  - Font: Google Fonts `Newsreader` + `Be Vietnam Pro` (`display=swap`), tự fallback về `Cambria` / `Segoe UI` / `Cambria Math` khi mất mạng.
  - Không dùng emoji làm icon nút (dùng inline SVG nét mảnh có `aria-label`).
  - Không dùng `transition: all`; chỉ animate `transform`/`opacity` (`120–180ms`, `prefers-reduced-motion`).
  - Không vi phạm `scripts/check_web.py` (cấm ký hiệu đô la thô ngoài mẫu chuỗi JS, LaTeX thô, ký tự tổ hợp Unicode `\u0307`, `\u0308`, `\u20d7`).
  - Không lồng thẻ (card trong card); dùng đường kẻ mảnh `hairline` và mảng nền dịu phân tách nội dung.

## Quyết định thiết kế đã chốt (`/grill-me`)

1. **Phong cách `warm-folio`:** Light giấy kem (`#F5EFE1` / `#FBF6EC` / `#EDE5D3` / `#23251D`, nhấn Moss `#2F5D46` Tĩnh học, Indigo `#3A4FA0` Động học, Ochre `#C8641E` Bẫy) + Dark Espresso (`#150E07` / `#2B2316` / `#362C1D` / `#F2EDE8` / `#8FBF9F`).
2. **Chế độ màu & SVG:** Mặc định Sáng + nút chuyển Sáng/Tối lưu `localStorage`; toàn bộ 72 hình SVG đặt trên tấm giấy sáng dịu `--svg-paper` có viền bo hài hòa ở cả 2 chế độ.
3. **Bố cục đọc bài:** Trang sách 1 cột thoáng; **mặc định mở sẵn hết cả 5 bước giải liền mạch** ngăn cách bằng đường kẻ mảnh `hairline`, hộp **"Giải thích Vì sao"** đi sát ngay dưới từng bước *(vẫn giữ nút `Ẩn/Hiện giải thích` và `Tự luyện (ẩn bước)`)*.
4. **Điều hướng & Tiện ích:** Mặc định mở từng bài 1 trong mỗi Chương *(vẫn giữ nút `Tất cả`)* + thanh **`← Bài trước / Bài sau →`** cuối bài; thêm nút **`A- / A / A+`** và **Thu gọn Sidebar** lưu `localStorage`.
5. **Kiểu chữ:** `Newsreader` Serif cho tiêu đề chương/bài/mục; `Be Vietnam Pro` cho nội dung, bảng số (`tabular-nums`) và UI; `Cambria Math` cho công thức toán.

## Bảng bước & Tiêu chí nghiệm thu

| Bước | Đầu việc | Tệp dự kiến | Tiêu chí đạt (Verify) | Trạng thái |
| :-: | :--- | :--- | :--- | :---: |
| 1 | Hạ tầng Token `Warm Folio`, Font chữ, chống FOUC & Tiện ích đọc (`Sáng/Tối`, `A-/A/A+`, `Thu gọn Sidebar`), dọn màu hex cứng inline trong HTML/JS | `web/tokens.css` *(mới)*, `web/index.html`, `web/app.js` | `node --check web/app.js` & `D:\Python\python.EXE scripts/check_web.py` PASS; không còn inline `style` màu hex cứng ở HTML/JS; lưu & khôi phục đúng `localStorage` | `[x]` |
| 2 | Đại tu `styles.css` 11 màn hình theo `Warm Folio` (trang sách 1 cột, bỏ viền hộp lồng nhau, 5 bước liền mạch + "Giải thích Vì sao" sát từng bước, phân sắc Tĩnh học/Động học/Bẫy, hiệu ứng `motion-craft`); mặc định mở từng bài 1 + đủ 5 bước + thanh `← Bài trước / Bài sau →` | `web/styles.css`, `web/app.js` | `node --check` (6 tệp `.js`) & `scripts/check_web.py` PASS; không còn hex cứng ngoài `tokens.css`; `transition: all` = 0; có `prefers-reduced-motion`, `100dvh`, `touch-action: manipulation` | `[x]` |
| 3 | Kiểm thử tổng thể, rà `ui-audit` & `motion-craft` mục 2b, chụp ảnh đối chiếu Light/Dark trên Desktop (`1280×800`) và Mobile (`390×844`) | Vá `web/styles.css` (`prefers-reduced-motion` không ghi đè `transform` của `.sidebar`) | `verify_statics.py`, `verify_kinematics.py`, `check_web.py` PASS; 0 lỗi console JS; đủ 100% tính năng cũ (Tìm kiếm, Modal `fx`, Đổi đơn vị, 20 Liên kết Flashcard, 12 Bẫy, 10 Quiz, Đánh dấu đã nắm) | `[x]` |

## Đối chiếu lệch (Converge khi hoàn tất)

- [x] Mọi mục tiêu & ràng buộc đã khớp code thực tế (`0` lỗi console JS, `0` `transition: all`, `0` inline `style=`, `0` hex cứng ngoài `tokens.css` và `@media print`).
- [x] Điểm lệch phát hiện khi QA Mobile (`transform: none` trong `@media (prefers-reduced-motion: reduce)` ghi đè `.sidebar`) đã vá tối thiểu và re-test PASS 100%.
