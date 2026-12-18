# Đặc tả Dự án: Sổ tay & Web Ôn tập Cơ học Kỹ thuật (TLU)

## 1. Mục tiêu
Xây dựng bộ tài liệu ôn tập toàn diện môn **Cơ học Kỹ thuật — ĐH Thủy lợi** gồm:
1. Sổ tay Markdown chi tiết (lý thuyết, bảng đổi đơn vị, quy tắc vẽ FBD, trục tự do, lời giải tự luận 5 bước).
2. Script Python kiểm chứng toàn bộ đáp số với sai số `< 10⁻⁹`.
3. Web ôn tập tương tác offline (máy 8 GB RAM chạy mượt), có SVG minh họa, bộ đổi đơn vị và mở từng bước tư duy.

## 2. Phạm vi chương trình (5 chương — không có Chương 4)
- **Chương 1 (Bổ sung):** Khái niệm cơ bản, định luật Newton, tiên đề Tĩnh học, đổi đơn vị SI ↔ US, 5 bài nền tảng.
- **Chương 2 (PDF):** Véctơ lực, mômen lực, ngẫu lực (10 bài `2-1` → `2-10`).
- **Chương 3 (PDF):** Liên kết phẳng/không gian (Bảng 3-1, 3-2) & cân bằng chất điểm, vật rắn (10 bài `3-1` → `3-10`).
- **Chương 5 (PDF):** Động học chất điểm (9 bài `C5-1` → `C5-9`).
- **Chương 6 (Bổ sung):** Động học vật rắn chuyển động phẳng & chuyển động phức hợp (Coriolis).

## 3. Lộ trình 3 Đợt & Tiêu chí nghiệm thu (Converge)

### Đợt 1 — Khởi tạo & Phần Tĩnh học (Ch. 1, 2, 3)
- [x] Khởi tạo `AGENTS.md`, `.gitignore`, `docs/specs/01-co-hoc-ky-thuat-tlu.md`, `git init`.
- [x] Viết & chạy `scripts/verify_statics.py` kiểm chứng toàn bộ 25 bài Tĩnh học (Ch. 1–3) với sai số `< 10⁻⁹`.
- [x] Biên soạn `notes/chuong-01.md`, `notes/chuong-02.md`, `notes/chuong-03.md` đầy đủ Bảng 3-1, 3-2 & hướng dẫn FBD.

### Đợt 2 — Phần Động học & Cẩm nang kỹ năng (Ch. 5, 6)
- [x] Viết & chạy `scripts/verify_kinematics.py` kiểm chứng Ch. 5 (`C5-1` → `C5-9`) và bài tập bổ sung Ch. 6.
- [x] Biên soạn `notes/chuong-05.md`, `notes/chuong-06.md` và `notes/tong-hop-ky-nang.md`.

### Đợt 3 — Web Ôn tập Tương tác (`web/`)
- [x] Chốt thiết kế giao diện (`design-direction`) + xây dựng `web/index.html`, `web/styles.css`, `web/app.js`, `web/data/*.js`.
- [x] Tích hợp máy tính đổi đơn vị SI ↔ US, thẻ liên kết 20 loại, SVG minh họa FBD/trục tự do & lời giải từng bước.
- [x] Kiểm thử trên trình duyệt/localhost và rà soát toàn diện.
