# AGENTS.md — Dự án Cơ học Kỹ thuật (ĐH Thủy lợi - TLU)

## 1. Phạm vi môn học
- Tài liệu và bài tập bám sát chương trình **Cơ học Kỹ thuật** (ĐH Thủy lợi, tham chiếu giáo trình R.C. Hibbeler & Bộ môn Cơ học Kỹ thuật TLU).
- Tổng gồm **5 chương** (lớp học phần **không có Chương 4**):
  - **Phần I — Tĩnh học:** Chương 1 (Khái niệm cơ bản & Hệ đơn vị), Chương 2 (Véctơ lực, Mômen & Ngẫu lực), Chương 3 (Cân bằng chất điểm & vật rắn).
  - **Phần II — Động học:** Chương 5 (Động học chất điểm), Chương 6 (Động học vật rắn chuyển động phẳng & Chuyển động phức hợp).

## 2. Quy ước tính toán & Trình bày
- **Gia tốc trọng trường chuẩn Hibbeler:**
  - Hệ SI: `g = 9,81 m/s²`.
  - Hệ Anh (US Customary): `g = 32,2 ft/s²`.
- **Làm tròn số:** Giữ ít nhất 4 chữ số có nghĩa ở các bước trung gian; làm tròn **3 chữ số có nghĩa** ở đáp số cuối (trừ số nguyên hoặc kết quả đẹp theo quy ước).
- **Quy ước dấu phẳng chuẩn:** `+x` sang phải, `+y` hướng lên, mômen ngược chiều kim đồng hồ (CCW) là dương (`+`).

## 3. Kỷ luật kiểm chứng
- Mọi bài tập trong `notes/` và `web/` bắt buộc được kiểm chứng bằng script Python stdlib trong `scripts/` (`verify_statics.py`, `verify_kinematics.py`).
- Sai số kiểm chứng các phương trình cân bằng (`∑Fx`, `∑Fy`, `∑M`) và độ lệch kết quả phải `< 10⁻⁹`.
- Không tự ý `git push`; chỉ làm việc cục bộ theo từng Đợt đã duyệt.

## 4. Cấu trúc thư mục
- `docs/specs/` — Đặc tả tiến độ theo từng Đợt (`01-co-hoc-ky-thuat-tlu.md`, `02-chuan-hoa-loi-giai-chi-tiet.md`).
- `notes/` — Bộ Sổ tay Markdown chi tiết theo chương và tổng hợp kỹ năng giải toán.
- `scripts/` — Script Python kiểm chứng số học 100% đáp số.
- `web/` — Ứng dụng web ôn tập tương tác offline (Vanilla HTML/CSS/JS + Toán học HTML-CSS thuần + SVG).
