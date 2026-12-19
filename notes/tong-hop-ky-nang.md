# CẨM NANG TƯ DUY, VẼ HÌNH, ĐỔI ĐƠN VỊ & TRÌNH BÀY TỰ LUẬN CHUẨN TLU

> Tài liệu tổng hợp kỹ năng thực chiến cho cả **5 chương (1, 2, 3, 5, 6)** môn **Cơ học Kỹ thuật – ĐH Thủy lợi**. Dùng làm sổ tay tra nhanh trước khi làm bài tập lớn và trước khi vào phòng thi.

---

## 1. Lưu đồ Nhận dạng Bài toán trong 30 Giây

Khi đọc một đề bài mới, đi từ trên xuống dưới theo 2 nhánh câu hỏi sau để chọn đúng công thức ngay lập tức:

1. **Bài toán thuộc Tĩnh học (đứng yên/cân bằng) hay Động học (có `t, v, a, ω, α`)?**
   - **Tĩnh học:**
     - Chỉ hỏi *lực tổng hợp* hoặc *mômen/ngẫu lực* ⇒ **Chương 2** (`∑F_x, ∑F_y, M_O = Δx·F_y - Δy·F_x`).
     - Hỏi *lực căng dây, phản lực gối, con lăn, ngàm* ⇒ **Chương 3** (Vẽ FBD + `∑F_x = 0, ∑F_y = 0, ∑M_O = 0`).
   - **Động học:**
     - Chỉ có 1 chất điểm chuyển động trên đường thẳng/parabol/đường cong ⇒ **Chương 5** (Đề-các `x-y-z`, ném xiên, hoặc Tự nhiên `n-t`).
     - Có vật rắn quay (bánh răng, bánh xe lăn, thanh nối bản lề, cơ cấu tay quay) ⇒ **Chương 6A/6B** (Quay cố định hoặc Song phẳng / Tâm `I`).
     - Có con trượt chạy dọc thanh/rãnh **đang quay** ⇒ **Chương 6C** (Chuyển động phức hợp + Gia tốc **Coriolis** `a_C`).

---

## 2. Hướng dẫn Đổi Đơn vị & Kiểm tra Thứ nguyên (SI ↔ Hệ Anh)

Hơn 35% bài tập PDF của TLU trích từ sách Hibbeler dùng hệ Anh (`lb, ft, in, mi`). Checklist 4 bước xử lý đơn vị trước khi tính:

1. **Không bao giờ trộn hệ:** Nếu đề cho `ft` và `lb` ⇒ giữ nguyên `ft, lb` để tính, **tuyệt đối không đổi sang `m, N`** giữa bài nếu đề không yêu cầu (tránh sai số làm tròn), và dùng **`g = 32,2 ft/s²`**. Chỉ dùng **`g = 9,81 m/s²`** cho bài `m, kg, N`.
2. **Phân biệt `kg` (khối lượng) với `lb` (lực/trọng lượng):**
   - Thấy `4 kg`, `30 kg` ⇒ phải nhân `9,81` để thành trọng lượng `W (N)` (Bài `3-1`, `3-2`).
   - Thấy `400 lb`, `500 lb` ⇒ đã là **lực**, dùng thẳng (Bài `3-3`, `3-4`).
3. **Đồng bộ bội số trong cùng 1 phương trình:**
   - Lực bằng `kN` + kích thước bằng `m` ⇒ mômen ra **`kN·m`** (Bài `2-8`, `3-10`).
   - Nếu trộn `N` và `mm` ⇒ đổi hết `mm → m` (`÷ 1000`) trước khi nhân tay đòn.
4. **Đổi tốc độ quay & góc:**
   - `ω (rad/s) = (2π · n (vòng/phút)) / 60`.
   - Trong công thức `v = ω·r` hay `a_n = ω²·r`, `ω` **bắt buộc ở đơn vị `rad/s`**.

---

## 3. Kỹ thuật Vẽ Hình & Vẽ Sơ Đồ Vật Thể Tự Do (FBD) Từng Nét

### 3.1. Vẽ FBD cho Tĩnh học (Chương 3) — Quy tắc 4 nét
- **Nét 1 (Tách vật):** Vẽ lại đúng hình dáng vật khảo sát (dầm, khung gãy khúc, thanh xiên), **xóa sạch** tường, sàn, ổ đỡ, dây treo xung quanh.
- **Nét 2 (Vẽ tải ngoài):** Điền đủ các lực tập trung, trọng lượng `W = m·g` (tại trọng tâm, hướng thẳng xuống), và ngẫu lực cong (kèm mũi tên CW/CCW rõ ràng).
- **Nét 3 (Thay liên kết bằng ẩn số):**
  - *Dây cáp:* 1 mũi tên kéo **ra khỏi vật** dọc dây.
  - *Con lăn / Con chạy / Mặt nhẵn:* 1 mũi tên **vuông góc bề mặt tựa** hướng vào vật (chú ý mái dốc nghiêng góc `α` thì pháp tuyến nghiêng góc `α` so với **phương đứng**, như Bài `3-8`).
  - *Khớp bản lề:* 2 mũi tên vuông góc `(A_x, A_y)` vẽ theo chiều dương `+x, +y`.
  - *Ngàm phẳng:* 2 mũi tên `(A_x, A_y)` + 1 vòng cung `M_A` (CCW).
- **Nét 4 (Kích thước & Tam giác tỷ lệ):** Ghi đầy đủ khoảng cách đến tâm mômen dự kiến, góc nghiêng và tam giác `3-4-5`, `5-12-13` ngay cạnh lực tương ứng.

### 3.2. Vẽ Hình cho Động học (Chương 5 & 6)
- **Hệ tự nhiên `(n, t)` (Bài `C5-7`, `C5-8`):** Vẽ **v** tiếp xúc đường cong ⇒ đặt `+t` theo **v** ⇒ vẽ `+n` vuông góc `+t` **chỉ vào lòng cung cong**. Chiếu ngay góc giữa **a** và `+t`.
- **Tâm vận tốc tức thời `I` (Bài `6-4`, `6-5`):** Vẽ 2 mũi tên **v_A, v_B** trước ⇒ tại chân mỗi mũi tên dựng nét đứt **vuông góc** ⇒ đánh dấu giao điểm `I` ⇒ nối `IA, IB, IM` thành tam giác vuông/đồng dạng để đọc tay đòn.
- **Coriolis (Bài `6-7`, `6-8`):** Vẽ 2 trục `(e_r, e_θ)` ngay tại con trượt `M`; vẽ 4 mũi tên **a_e^n** (vào `O`), **a_e^t** (theo `α`), **a_r** (theo **v_r** nếu nhanh dần), và **a_C** (xoay **v_r** đi `90°` theo chiều `ω`).

---

## 4. Nghệ thuật Chọn Hệ trục Tự do & Tâm Lấy Mômen Tối Ưu

| Tình huống trên đề | Lựa chọn thông minh nhất | Lợi ích trực tiếp |
| :--- | :--- | :--- |
| Vật có khớp bản lề `A` (2 ẩn) + con lăn `B` (1 ẩn) | Đặt tâm lấy mômen tại **`A`** (`∑M_A = 0`) | Triệt tiêu ngay 2 ẩn `A_x, A_y`, tìm ra `N_B` chỉ bằng 1 dòng |
| Lực đặt **vuông góc** với thanh xiên (Bài `3-10`: `6 kN`) | Lấy cánh tay đòn trực tiếp dọc thanh (`0,4 m`) | Không cần chiếu `6 kN` ra `(x, y)` trong phương trình mômen |
| Hệ có lực nằm dọc hoặc vuông góc trục nghiêng `x'` (Bài `2-4`, `1-5`) | Chọn hệ trục tự do `(x', y')` xoay theo trục nghiêng | Giảm số lần bấm lượng giác `sin, cos` |
| Bài toán con trượt trên thanh quay (Bài `6-7`, `6-8`) | Gắn hệ trục cực `(e_r, e_θ)` tại vị trí tức thời của con trượt | Tách gọn chuyển động hướng tâm (`e_r`) và tiếp tuyến (`e_θ`) |
| Cần kiểm chứng kết quả giải Tĩnh học | Tính thêm `∑M_B = 0` quanh một điểm khác `A` | Nếu bằng `0` tuyệt đối ⇒ chắc chắn 100% không sai dấu hay nhầm tay đòn |

---

## 5. Hai Bài Mẫu Trình Bày Tự Luận Chuẩn 10/10 Điểm TLU

### Mẫu 1 — Phần Tĩnh học (Trình bày mẫu cho Bài `3-8`)
> **Đề bài:** Cần uốn chữ `L` tựa bằng con chạy `A` trên mái dốc `30°` và khớp `B`, chịu ngẫu `800 lb·ft` (CCW) và lực `390 lb` (tỷ lệ `5-12-13`). Tìm phản lực tại `A` và `B`.

**Bài làm:**
1. **Quy đổi & Phân tích tải trọng:**
   - Hệ sử dụng đơn vị Anh (`lb`, `ft`), lực đã cho trực tiếp nên giữ nguyên đơn vị tính toán.
   - Phân tích lực `390 lb` theo tam giác tỷ lệ `5-12-13` (hướng xuống-trái):
     `F_x = -390 × (5/13) = -150 lb`, `F_y = -390 × (12/13) = -360 lb`.
2. **Giải phóng liên kết & Sơ đồ vật thể tự do (FBD):**
   - Tách cần `AB` khỏi mái dốc và khớp `B`.
   - Tại con chạy `A` trên mặt dốc nghiêng `30°` dốc xuống sang phải: phản lực pháp tuyến **N_A** vuông góc mặt dốc, hướng **lên-phải**, hợp phương đứng góc `30°`.
   - Tại khớp bản lề `B`: đặt hai thành phần phản lực `(B_x, B_y)` giả định theo chiều dương `Ox` (phải) và `Oy` (lên).
   ```text
        N_A (nghiêng 30° với đứng)
          \    M = 800 lb.ft (CCW)       390 lb (5-12-13)
           \     (↺)                    /
           (A)=================(C)-----+
            |  <----- 12 ft ---->  |  3 ft
           / 30°                   |
         Mái dốc                  (B) ---> Bx, ^ By
   ```
3. **Chọn hệ trục & Thiết lập phương trình cân bằng:**
   - Chọn trục `Ox` ngang sang phải, `Oy` hướng lên, chiều dương mômen ngược chiều kim đồng hồ (CCW).
   - Đặt tâm lấy mômen tại khớp `B` để khử 2 ẩn `B_x, B_y`:
     `∑M_B = 0 ⇔ +800 + 150(3) - (N_A·cos(30°))·(12) - (N_A·sin(30°))·(3) = 0`
     `⇒ 11,8923·N_A = 1250 ⇒ N_A = 105,11 lb ≈ 105 lb`
   - Chiếu lên phương ngang `Ox`:
     `∑F_x = 0 ⇔ B_x + N_A·sin(30°) - 150 = 0 ⇒ B_x = 150 - 105,11(0,5) = 97,45 lb ≈ 97,4 lb`
   - Chiếu lên phương đứng `Oy`:
     `∑F_y = 0 ⇔ B_y + N_A·cos(30°) - 360 = 0 ⇒ B_y = 360 - 105,11·cos(30°) = 268,97 lb ≈ 269 lb`
4. **Kiểm chứng & Kết luận:**
   - Kiểm tra `∑M_A = 0`: `+800 + 150(0) - 360(12) + B_y(12) + B_x(3) = 800 - 4320 + 3227,64 + 292,35 = -0,01 ≈ 0` *(đạt; vì `B_x` sang phải nằm dưới `A` đoạn `3 ft` tạo mômen CCW dương `+`)*.
   - **Đáp số:** `N_A = 105 lb` (hướng lên-phải, vuông góc mặt dốc); `B_x = 97,4 lb` (sang phải); `B_y = 269 lb` (hướng lên).

---

### Mẫu 2 — Phần Động học (Trình bày mẫu cho Bài `6-7`)
> **Đề bài:** Thanh `OA` quay CCW với `ω = 4 rad/s`, `α = 2 rad/s²`. Con trượt `M` ở `r = 0,5 m` đi ra xa `O` với `v_r = 1,5 m/s`, `a_r = 3 m/s²`. Tìm `v_a` và `a_a`.

**Bài làm:**
1. **Phân tích chuyển động & Chọn hệ quy chiếu:**
   - Chọn **hệ quy chiếu cố định** gắn với mặt đất tại `O`; **hệ quy chiếu di động** gắn với thanh `OA` đang quay.
   - Gắn hệ trục cực `(e_r, e_θ)` tại vị trí tức thời của con trượt `M`: **e_r** hướng dọc thanh `OM` ra xa `O`, **e_θ** vuông góc thanh hướng theo chiều quay **CCW**.
   ```text
              ^ e_theta (CCW)
              |  ve = 2 m/s, ae_t = 1 m/s^2, aC = 12 m/s^2
              |
   O --------(M)------> e_r
     <-- ae_n   vr = 1.5 m/s, ar = 3 m/s^2
   ```
2. **Xác định vận tốc tuyệt đối (`v_a = v_e + v_r`):**
   - Vận tốc tương đối (trượt dọc thanh ra ngoài): **v_r** = `1,50·e_r m/s`.
   - Vận tốc theo (của điểm trùng trên thanh): `v_e = ω·r = 4 × 0,5 = 2,00 m/s`, hướng theo `+e_θ`.
   - Vì **v_r** ⊥ **v_e**: `v_a = √(v_r² + v_e²) = √(1,50² + 2,00²) = 2,50 m/s`.
3. **Xác định gia tốc tuyệt đối (`a_a = a_e^n + a_e^t + a_r + a_C`):**
   - Gia tốc theo pháp tuyến: `a_e^n = ω²·r = 4²·(0,5) = 8,00 m/s²`, hướng từ `M` về `O` (`-e_r`).
   - Gia tốc theo tiếp tuyến: `a_e^t = α·r = 2(0,5) = 1,00 m/s²`, hướng theo chiều `α` (`+e_θ`).
   - Gia tốc tương đối: `a_r = 3,00 m/s²`, hướng theo `+e_r`.
   - Gia tốc Coriolis: độ lớn `a_C = 2·ω·v_r = 2(4)(1,5) = 12,0 m/s²`. Xoay **v_r** (`+e_r`) một góc `90°` theo chiều quay CCW của `ω` ta được chiều của **a_C** trùng hướng `+e_θ`.
4. **Tổng hợp trên hai trục `(e_r, e_θ)` & Kết luận:**
   - `a_a,r = a_r - a_e^n = 3,00 - 8,00 = -5,00 m/s²`
   - `a_a,θ = a_e^t + a_C = 1,00 + 12,0 = +13,0 m/s²`
   - `a_a = √((-5,00)² + 13,0²) = √194 = 13,93 m/s² ≈ 13,9 m/s²`

---

## 6. Checklist 12 Bẫy Mất Điểm Kinh Điển Khi Thi TLU

1. **Nhầm `g`:** Dùng `9,81` cho bài `ft, lb` (Bài `C5-6`) hoặc nhân thêm `32,2` vào lực `lb`.
2. **Đo góc từ trục `+y` thay vì `+x`:** Góc ghi sát trục `y` (Bài `2-1`, `2-2`, `2-3`, `2-8`, `2-10`) thì chiếu `x` dùng `sin`, chiếu `y` dùng `cos`.
3. **Bấm `arctan(F_y/F_x)` quên xét góc phần tư:** Khi `F_x < 0` phải cộng/trừ `180°` (Bài `2-2`, `2-3`).
4. **Quên đổi gốc đo góc:** Đề hỏi góc từ trục nghiêng `x'` (Bài `2-4`) hoặc đo **CW** từ `+x` (Bài `2-5`).
5. **Nhân nhầm cánh tay đòn cho ngẫu lực:** Mômen ngẫu lực (`600 lb·ft`, `800 lb·ft`) cộng thẳng vào `∑M`, **không nhân khoảng cách**.
6. **Quên lực căng đầu thứ 2 của dây qua puli:** Dây vắt qua puli kéo vật tại **cả hai đầu** (Bài `3-7`).
7. **Áp dụng `v = v₀ + a·t` cho gia tốc biến thiên:** Khi thấy `a = 2t - 6` hay `a = -6t` bắt buộc **tích phân** (Bài `C5-1`, `C5-2`).
8. **Nhầm "Vị trí (`s`)" với "Quãng đường (`S`)":** Khi `v(t)` đổi dấu phải tách đoạn tại `v = 0` (Bài `C5-1`).
9. **Tưởng `v_C = 0 ⇒ a_C = 0` ở bánh xe lăn không trượt:** Điểm tiếp xúc sàn có `v_C = 0` nhưng **`a_C = ω²·R` hướng thẳng lên** (Bài `6-3`).
10. **Quên cộng gia tốc tiếp tuyến/pháp tuyến hoặc mất dấu `-` trong `-ω²·r_B/A`:** Thành phần pháp tuyến luôn hướng **về điểm gốc `A`**.
11. **Đoán sai chiều gia tốc Coriolis `a_C`:** Phải xoay **v_r** đi `90°` **theo chiều `ω`**, tuyệt đối không mặc định lúc nào cũng dương.
12. **Quên hệ số `2` trong Coriolis:** `a_C = 2·ω·v_r`, rất hay quên số `2` khi thế số vội!
