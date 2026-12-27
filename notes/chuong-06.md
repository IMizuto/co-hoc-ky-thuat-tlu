# CHƯƠNG 6: ĐỘNG HỌC VẬT RẮN CHUYỂN ĐỘNG PHẲNG & CHUYỂN ĐỘNG PHỨC HỢP

> **Phạm vi:** Tài liệu đầy đủ lý thuyết + **13 bài tập** chuẩn TLU/Hibbeler cho **Chương 6** theo chuẩn **5 bước × 2 lớp**, gồm: **10 bài từ file `Bài tập Chương 6.pdf` (`6-1 → 6-10`)** và **3 bài mở rộng (`6-11 → 6-13`)** về Lăn không trượt, Gia tốc song phẳng & Gia tốc Coriolis. Toàn bộ số liệu đã kiểm chứng bằng `scripts/verify_kinematics.py` (sai số `< 10⁻⁹`).

---

## 1. Tóm tắt Lý thuyết Trọng tâm

### 1.1. Ba dạng chuyển động của Vật rắn trong mặt phẳng
1. **Chuyển động tịnh tiến:** Mọi đoạn thẳng gắn với vật luôn song song chính nó (`ω = 0, α = 0`). Mọi điểm trên vật có cùng vận tốc và gia tốc: **v_B** = **v_A**, **a_B** = **a_A**.
2. **Chuyển động quay quanh trục cố định:**
   - Quan hệ góc: `ω = dθ/dt (rad/s)`, `α = dω/dt = d²θ/dt² (rad/s²)`, `α·dθ = ω·dω`.
   - Đổi đơn vị tốc độ quay: `1 vòng/phút (rpm) = 2π/60 rad/s`.
   - Điểm `P` cách tâm quay đoạn `r`:
     - `v_P = ω·r`, `a_t = α·r`, `a_n = ω²·r`, `a_P = √(a_t² + a_n²)`
   - **Bánh răng ăn khớp ngoài / Truyền động đai không trượt:**
     - `v_tiếp_xúc = ω_A·r_A = ω_B·r_B`, `a_t_tiếp_xúc = α_A·r_A = α_B·r_B`
     - *(Chú ý: 2 bánh răng ăn khớp ngoài quay **ngược chiều** nhau; 2 bánh đồng trục có **cùng** `ω, α`.)*
3. **Chuyển động song phẳng (Tổng quát = Tịnh tiến + Quay):**
   - **Công thức Vận tốc tương đối:**
     > **v_B** = **v_A** + **v_B/A** = **v_A** + **ω** × **r_B/A**
     - Với bài toán 2D trong mặt phẳng `Oxy` (**ω** = `ω·k`, **r_B/A** = `(x_B - x_A)·i + (y_B - y_A)·j`):
       **ω** × **r_B/A** = `(-ω·Δy, +ω·Δx)` *(CCW: `ω > 0`; CW: `ω < 0`)*.
   - **Công thức Gia tốc tương đối:**
     > **a_B** = **a_A** + **α** × **r_B/A** - `ω²`·**r_B/A**
     - Trong đó: **a_B/A^t** = **α** × **r_B/A** (vuông góc `AB`, chiều theo `α`) và **a_B/A^n** = `-ω²`·**r_B/A** (**luôn hướng từ `B` về `A`**).

### 1.2. Cách Vẽ & Xác Định Tâm Vận Tốc Tức Thời (IC) trong 3 Trường Hợp
Tại thời điểm khảo sát, vật chuyển động song phẳng có thể coi như **đang quay tức thời quanh điểm `I`** (với `v_I = 0`):
- **Trường hợp 1 (Phổ biến nhất):** Biết phương của **v_A** và **v_B** **không song song**.
  ⇒ Tại `A` kẻ đường vuông góc với **v_A**; tại `B` kẻ đường vuông góc với **v_B**. **Giao điểm chính là Tâm `I`**.
  Khi đó: `ω = v_A / r_A/I = v_B / r_B/I` và với mọi điểm `M` trên vật: `v_M = ω · r_M/I` (vuông góc với `IM`).
- **Trường hợp 2:** Biết **v_A** ∥ **v_B** và **khác độ lớn** (hai điểm `A, B` nằm trên đường thẳng vuông góc với hai vận tốc).
  ⇒ Nối hai ngọn của **v_A** và **v_B** cắt đường thẳng `AB` tại Tâm `I` (dùng tam giác đồng dạng).
- **Trường hợp 3 (Bẫy hay gặp):** **v_A** ∥ **v_B** nhưng đường nối `AB` **không** vuông góc với phương vận tốc (hai đường vuông góc song song nhau).
  ⇒ Tâm `I` ở **vô cực (`∞`)**, nghĩa là tại khoảnh khắc đó vật đang **tịnh tiến tức thời**: `ω = 0` và **v_A** = **v_B**!

### 1.3. Chuyển động Phức hợp của Điểm & Gia tốc Coriolis
Khi điểm `M` trượt trên một vật (hệ quy chiếu di động, ví dụ thanh hoặc đĩa đang quay với **ω, α**):
- **Định lý cộng vận tốc:** **v_a** = **v_e** + **v_r**
  - **v_a**: vận tốc tuyệt đối (so với đất cố định).
  - **v_e**: vận tốc theo (vận tốc của điểm trùng trên vật quay: `v_e = ω·r`).
  - **v_r**: vận tốc tương đối (vận tốc của điểm `M` trượt dọc theo rãnh/thanh).
- **Định lý cộng gia tốc (Định lý Coriolis):**
  > **a_a** = **a_e^n** + **a_e^t** + **a_r** + **a_C**
  - `a_e^n = ω²·r`: hướng từ `M` về tâm quay `O`.
  - `a_e^t = α·r`: vuông góc `OM`, cùng chiều `α`.
  - **a_r**: gia tốc trượt dọc theo rãnh/thanh (nếu rãnh cong phải tách thêm `a_r^n = v_r² / ρ_rãnh`).
  - **Gia tốc Coriolis:** **a_C** = `2`(**ω** × **v_r**), độ lớn `a_C = 2·ω·v_r·sin(ω, v_r)` (trong bài toán phẳng 2D góc bằng `90° ⇒ a_C = 2·ω·v_r`).

> **Quy tắc 2 giây tìm chiều `a_C` (Không bao giờ sai dấu):**
> Lấy véctơ **v_r** trong mặt phẳng, **xoay `v_r` đi một góc `90°` theo đúng chiều quay của `ω`** (CCW hoặc CW) ⇒ đó chính là chiều của **a_C**!

---

## 2. Bộ 13 Bài Tập Chuẩn TLU / Hibbeler Chương 6 (5 Bước × 2 Lớp)

### Bài 6-1. Đĩa quay có vận tốc góc biến thiên theo thời gian
**Đề bài:** Vận tốc góc của một đĩa xác định bởi `ω = (5t² + 2) rad/s`, `t` tính bằng giây. Xác định độ lớn vận tốc và gia tốc của điểm `A` trên vành đĩa khi `t = 0,5 s`. *(Ghi chú: file PDF thiếu hình, lấy bán kính `r = 0,8 m` theo bài gốc giáo trình Hibbeler 16-1; kèm biểu thức tổng quát theo `r`.)*

#### Bước 1 — Đọc đề, chốt hệ đơn vị & bán kính điểm `A`
- Hệ đơn vị: `SI (m, rad, s)`. `ω(t) = 5t² + 2 (rad/s)`, thời điểm xét `t = 0,5 s`.
- Bán kính điểm `A` trên vành (Hibbeler 16-1): `r = 0,8 m`.
- Yêu cầu: độ lớn `v_A` và `a_A` tại `t = 0,5 s`.

> **Giải thích Vì sao:** Vì `ω(t)` chứa `t²` nên đây là chuyển động quay **không đều** (`α` thay đổi theo thời gian). Không dùng `ω = ω₀ + α·t` mà phải lấy đạo hàm `α = dω/dt`.

#### Bước 2 — Đạo hàm tìm gia tốc góc & phân tích thành phần gia tốc
- `α(t) = dω/dt = d(5t² + 2)/dt = 10t (rad/s²)`.
- Trên quỹ đạo tròn bán kính `r`: `v_A = ω·r`; gia tốc tách thành 2 thành phần vuông góc `a_t = α·r` (tiếp tuyến) và `a_n = ω²·r` (hướng tâm).

> **Giải thích Vì sao:** Do `a_t ⊥ a_n` nên độ lớn gia tốc toàn phần luôn tính bằng định lý Pytago: `a_A = √(a_t² + a_n²)`.

#### Bước 3 — Bảng kê đại lượng góc & đại lượng dài tại `t = 0,5 s`

| Đại lượng | Công thức tổng quát | Theo bán kính `r` | Với `r = 0,8 m` |
| :--- | :--- | :--- | :--- |
| **`ω(0,5)`** | `5t² + 2` | `3,25 rad/s` | `3,25 rad/s` |
| **`α(0,5)`** | `10t` | `5,00 rad/s²` | `5,00 rad/s²` |
| **`v_A`** | `ω·r` | `3,25·r` | `2,60 m/s` |
| **`a_t`** | `α·r` | `5,00·r` | `4,00 m/s²` |
| **`a_n`** | `ω²·r` | `10,5625·r` | `8,45 m/s²` |

> **Giải thích Vì sao:** Cột "Theo bán kính `r`" giúp đổi ngay đáp số nếu trên lớp cho giá trị `r` khác `0,8 m`: chỉ cần nhân `r` với `3,25` (ra `v_A`) và `11,69` (ra `a_A`).

#### Bước 4 — Thế số & biến đổi từng dòng
- Tại `t = 0,5 s`: `ω = 5(0,5)² + 2 = 3,25 rad/s`; `α = 10(0,5) = 5,00 rad/s²`.
- `v_A = ω·r = 3,25 × 0,8 = 2,60 m/s`.
- `a_t = α·r = 5,00 × 0,8 = 4,00 m/s²`; `a_n = ω²·r = (3,25)² × 0,8 = 8,45 m/s²`.
- `a_A = √(4,00² + 8,45²) = √(16,00 + 71,4025) = √87,4025 = 9,3489 ≈ 9,35 m/s²`.

> **Giải thích Vì sao:** Giữ đủ 4 chữ số thập phân ở bước trung gian (`10,5625` và `71,4025`) rồi mới làm tròn **3 chữ số có nghĩa** ở đáp số cuối.

#### Bước 5 — Kết luận & kiểm chứng chéo
- **Kiểm chứng `a_n`:** `v_A² / r = 2,60² / 0,8 = 6,76 / 0,8 = 8,45 m/s²` (khớp tuyệt đối).
- **Kiểm chứng tỷ lệ `r`:** `a_A / r = √(5² + 3,25⁴) = 11,686 ≈ 9,3489 / 0,8` (khớp).

> **Giải thích Vì sao:** Kiểm tra chéo `v_A²/r = 8,45` xác nhận đồng thời cả `ω`, `v_A` và `a_n` đều đúng.

**Đáp số:** `v_A = 2,60 m/s`; `a_A = 9,35 m/s²` *(với `r = 0,8 m`; tổng quát: `3,25r` và `11,69r`)*.

> **Bẫy cần tránh:** Dùng nhầm công thức gia tốc hằng `ω = ω₀ + α·t` thay vì đạo hàm, hoặc quên cộng Pytago giữa `a_t` và `a_n`.

---

### Bài 6-2. Đĩa `A` truyền động thả dây kéo khối `B`
**Đề bài:** Một môtơ truyền cho đĩa `A` (`r = 0,15 m`) gia tốc góc `α_A = (0,6t² + 0,75) rad/s²` (chiều CW), `t` tính bằng giây. Nếu vận tốc góc ban đầu là `ω₀ = 6 rad/s` (CW), xác định độ lớn vận tốc và gia tốc của khối `B` khi `t = 2 s`.

#### Bước 1 — Đọc đề, chốt hệ đơn vị & chiều quay dương
- Hệ đơn vị: `SI (m, rad, s)`. `r = 0,15 m`, `t = 2,00 s`.
- Chọn chiều CW là dương ⇒ khối `B` đi thẳng xuống (`+y` hướng xuống).
- Điều kiện đầu tại `t = 0`: `ω₀ = 6,00 rad/s`; `α_A(t) = 0,6t² + 0,75 (rad/s²)`.

> **Giải thích Vì sao:** Sợi dây thả ra từ phía bên phải đĩa `A` nên khi đĩa quay **CW**, đoạn dây thẳng đứng tụt xuống và kéo khối `B` đi xuống.

#### Bước 2 — Thiết lập quan hệ tích phân & ràng buộc dây không giãn
- `ω_A(t) = ω₀ + ∫₀ᵗ (0,6τ² + 0,75) dτ = 6 + 0,2t³ + 0,75t`.
- Khối `B` đi thẳng đứng nên `v_B = ω_A·r` và `a_B = a_t = α_A·r` (**không** cộng `a_n`).

> **Giải thích Vì sao:** Điểm trên vành đĩa có `a_n = ω²r` hướng vào tâm, nhưng **sợi dây đi thẳng xuống** chỉ chịu sự thay đổi độ dài do thành phần **tiếp tuyến `a_t = α·r`**.

#### Bước 3 — Bảng kê đại lượng đĩa `A` & khối `B` tại `t = 2 s`

| Khâu | Đại lượng | Biểu thức tại `t = 2 s` | Kết quả |
| :--- | :--- | :--- | :--- |
| **Đĩa `A`** | `α_A(2)` | `0,6(2²) + 0,75` | `3,15 rad/s²` |
| **Đĩa `A`** | `ω_A(2)` | `6 + 0,2(2³) + 0,75(2)` | `9,10 rad/s` |
| **Khối `B`** | `v_B` | `ω_A·r = 9,10 × 0,15` | `1,365 m/s` |
| **Khối `B`** | `a_B (= a_t)` | `α_A·r = 3,15 × 0,15` | `0,4725 m/s²` |

> **Giải thích Vì sao:** Nhớ cộng điều kiện đầu `ω₀ = 6 rad/s` vào tích phân; nếu quên `6` sẽ hụt ngay `0,90 m/s` ở vận tốc khối `B`.

#### Bước 4 — Thế số & biến đổi từng dòng
- `ω_A(2) = 6 + 0,2(8) + 0,75(2) = 6 + 1,6 + 1,5 = 9,10 rad/s (CW)`.
- `α_A(2) = 0,6(4) + 0,75 = 2,4 + 0,75 = 3,15 rad/s² (CW)`.
- `v_B = 9,10 × 0,15 = 1,365 ≈ 1,37 m/s` (hướng xuống).
- `a_B = 3,15 × 0,15 = 0,4725 ≈ 0,473 m/s²` (hướng xuống).

> **Giải thích Vì sao:** Làm tròn 3 chữ số có nghĩa theo chuẩn Hibbeler: `1,365 → 1,37` và `0,4725 → 0,473`.

#### Bước 5 — Kết luận & kiểm chứng chéo bằng đạo hàm `v_B(t)`
- **Kiểm chứng:** `v_B(t) = 0,15(6 + 0,2t³ + 0,75t) = 0,9 + 0,03t³ + 0,1125t`.
- `a_B(t) = dv_B/dt = 0,09t² + 0,1125 ⇒ a_B(2) = 0,36 + 0,1125 = 0,4725 m/s²` (khớp).

> **Giải thích Vì sao:** Đạo hàm trực tiếp biểu thức `v_B(t)` xác nhận không tồn tại thành phần `a_n` trong gia tốc khối `B`.

**Đáp số:** `v_B = 1,37 m/s`; `a_B = 0,473 m/s²` (đều hướng thẳng xuống).

> **Bẫy cần tránh:** Cộng nhầm thành phần hướng tâm `a_n = ω²r` vào gia tốc khối `B`, hoặc quên cộng `ω₀ = 6 rad/s`.

---

### Bài 6-3. Hai bánh răng ăn khớp ngoài (gia tốc góc biến thiên)
**Đề bài:** Một môtơ tạo cho bánh răng `A` (`r_A = 0,05 m`) gia tốc góc `α_A = 4t³ rad/s²` (chiều CW), `t` tính bằng giây. Nếu ban đầu `(ω_A)₀ = 20 rad/s` (CW), xác định vận tốc góc của bánh răng `B` (`r_B = 0,15 m`) tại `t = 2 s`.

#### Bước 1 — Đọc đề, chốt hệ đơn vị & thông số 2 bánh răng
- Hệ đơn vị: `SI (m, rad, s)`. `r_A = 0,05 m`, `r_B = 0,15 m`, `t = 2,00 s`.
- Bánh chủ động `A`: `(ω_A)₀ = 20,0 rad/s (CW)`, `α_A(t) = 4t³ rad/s² (CW)`.

> **Giải thích Vì sao:** Cả `(ω_A)₀` và `α_A` đều theo chiều CW nên bánh `A` đang quay nhanh dần theo chiều CW.

#### Bước 2 — Tích phân tìm `ω_A(t)` & điều kiện ăn khớp ngoài
- `ω_A(t) = (ω_A)₀ + ∫₀ᵗ 4τ³ dτ = 20 + t⁴ (rad/s)`.
- Ăn khớp ngoài tại `P`: `ω_A·r_A = ω_B·r_B ⇒ ω_B = ω_A·(r_A/r_B)` và **ngược chiều** (`A` CW ⇒ `B` CCW).

> **Giải thích Vì sao:** Bán kính `B` lớn gấp 3 lần bán kính `A` (`0,15 / 0,05 = 3`) nên tốc độ góc của `B` luôn bằng `1/3` của `A`.

#### Bước 3 — Bảng kê truyền động tại `t = 2 s`

| Bánh răng | Bán kính `r` | Chiều quay | `ω` tại `t = 2 s` | `v_P` tại điểm khớp |
| :--- | :--- | :--- | :--- | :--- |
| **Bánh `A` (chủ động)** | `0,05 m` | CW | `36,0 rad/s` | `1,80 m/s` |
| **Bánh `B` (bị động)** | `0,15 m` | CCW | `12,0 rad/s` | `1,80 m/s` |

> **Giải thích Vì sao:** Tại điểm tiếp xúc `P`, hai bánh răng không trượt lên nhau nên vận tốc dài của hai vành răng bằng nhau tuyệt đối và đổi chiều quay (`CW → CCW`).

#### Bước 4 — Thế số & biến đổi từng dòng
- Tại `t = 2 s`: `ω_A(2) = 20 + 2⁴ = 20 + 16 = 36,0 rad/s (CW)`.
- `ω_B = ω_A·(r_A / r_B) = 36,0 × (0,05 / 0,15) = 36,0 / 3 = 12,0 rad/s (CCW)`.

> **Giải thích Vì sao:** Phân số `0,05 / 0,15 = 1/3` cho kết quả số nguyên gọn đẹp `12,0 rad/s`.

#### Bước 5 — Kết luận & kiểm chứng chéo
- **Kiểm chứng vận tốc dài tại `P`:** `ω_A·r_A = 36(0,05) = 1,80 m/s = ω_B·r_B = 12(0,15)` (khớp).

> **Giải thích Vì sao:** Hai tích `ω·r` khớp nhau chính xác xác nhận cả tỷ số truyền lẫn kết quả tích phân.

**Đáp số:** `ω_B = 12,0 rad/s` (ngược chiều kim đồng hồ, CCW).

> **Bẫy cần tránh:** Quên kết luận chiều quay ngược chiều (CCW) của bánh bị động, hoặc nhầm nguyên hàm của `4t³` thành `12t²`.

---

### Bài 6-4. Cơ cấu máy tiện (con trượt `C` chạy ngang)
**Đề bài:** Cơ cấu máy tiện có lưỡi tiện gắn vào con trượt `C` chạy ngang. Biết thanh `AB = 300 mm`, `BC = 125 mm` (nghiêng `45°` lên-trái từ `B`). Xác định vận tốc của con trượt `C` khi `θ = 60°` nếu thanh `AB` quay CW với `ω_AB = 4 rad/s`.

#### Bước 1 — Tìm vận tốc điểm `B` (quay quanh bản lề `A`)
- Đổi sang mét (`SI`): `L_AB = 0,300 m`, `L_BC = 0,125 m`; `ω_AB = 4,00 rad/s (CW)`.
- `v_B = ω_AB · r_B/A = 4,00 × 0,300 = 1,20 m/s`, vuông góc `AB`, hướng xuống-phải (hợp phương ngang `30°`).

> **Giải thích Vì sao:** Thanh `AB` nghiêng `60°` và quay CW nên mũi tên `v_B` chúc xuống-phải góc `90° - 60° = 30°` dưới đường ngang. *(Nếu vở ghi vẽ nhầm `ω_AB` quay CCW thì chỉ ngược chiều mũi tên — vị trí Tâm `IC`, các góc và độ lớn không đổi.)*

#### Bước 2 — Dựng Tâm vận tốc tức thời `IC` của thanh `BC`
- Qua `B`: đường `⊥ v_B` **trùng chính thanh `AB`** (nghiêng `60°` so với phương ngang).
- Qua `C`: con trượt `C` đi ngang ⇒ đường `⊥ v_C` là **đường thẳng đứng** qua `C`.
- Giao điểm là **Tâm `IC`**, tạo thành tam giác **`IC–B–C`**.

> **Giải thích Vì sao:** Dùng thẳng hình học Tâm `IC` để khỏi phải lập hệ trục `i, j, k` và nhân tích có hướng.

#### Bước 3 — Xác định 3 góc tam giác `IC–B–C` & dùng Định lý hàm số sin

| Đỉnh | Góc trong | Cách suy ra | Cạnh đối diện |
| :--- | :--- | :--- | :--- |
| **`IC`** | `30°` | `90° - 60°` (đứng với `AB`) | `BC = 0,125 m` |
| **`C`** | `45°` | Đứng với thanh `CB` (`45°`) | `r_B/IC` |
| **`B`** | `105°` | `180° - 30° - 45°` | `r_C/IC` |

- `BC / sin30° = r_B/IC / sin45° = r_C/IC / sin105°` (tỷ số chung `= 0,125 / 0,5 = 0,250 m`).
- `r_B/IC = 0,250 × sin45° = 0,17678 m`; `r_C/IC = 0,250 × sin105° = 0,24148 m`.

> **Giải thích Vì sao:** Tổng 3 góc đúng `30° + 45° + 105° = 180°`.

#### Bước 4 — Tính `ω_BC` và vận tốc con trượt `v_C`
- `ω_BC = v_B / r_B/IC = 1,20 / 0,17678 = 6,7882 ≈ 6,79 rad/s (CW)`.
- `v_C = ω_BC · r_C/IC = 6,7882 × 0,24148 = 1,6392 ≈ 1,64 m/s` (sang phải).

> **Giải thích Vì sao:** `B` nằm trên-phải `IC` mà `v_B` đi xuống-phải ⇒ thanh `BC` quay **CW quanh `IC`** ⇒ `C` (ở trên `IC`) chạy **sang phải**.

#### Bước 5 — Kết luận & kiểm chứng hình chiếu dọc thanh `BC`
- **Kiểm chứng:** `v_B·cos15° = 1,20 × 0,9659 = 1,159 m/s`; `v_C·cos45° = 1,6392 × 0,7071 = 1,159 m/s` (khớp).

> **Giải thích Vì sao:** Hai hình chiếu dọc thanh `BC` bằng nhau chứng tỏ thanh không co giãn.

**Đáp số:** `v_C = 1,64 m/s` (hướng ngang sang phải); `ω_BC = 6,79 rad/s (CW)`.

> **Bẫy cần tránh:** Nhầm góc tại `IC` là `60°` (phải là `90° - 60° = 30°`) hoặc quên đổi `mm` sang `m`.

---

### Bài 6-5. Cơ cấu con trượt trên rãnh nghiêng `45°` (Hibbeler 16-56)
**Đề bài:** Con trượt `C` chuyển động lên phía trên rãnh nghiêng `45°` với vận tốc `v_C = 4 ft/s`. Biết `AB = 1 ft` (thẳng đứng) và `BC = 1 ft` (nằm ngang). Xác định vận tốc góc của thanh `AB`, thanh `BC` và vận tốc điểm `B` tại vị trí hình 16-56.

#### Bước 1 — Đọc đề & xác định phương `v_B`, `v_C`
- Hệ đơn vị: `US (ft, s)`. `L_AB = 1,00 ft` (đứng), `L_BC = 1,00 ft` (ngang).
- `v_C = 4,00 ft/s` đi lên-phải dọc rãnh `45°`; `v_B ⊥ AB` nên **nằm ngang**.

> **Giải thích Vì sao:** Toàn bộ dữ kiện đã ở đơn vị `ft` và `ft/s`, giữ nguyên hệ Anh.

#### Bước 2 — Dựng Tâm vận tốc tức thời `IC` của thanh `BC`
- Qua `B`: đường `⊥ v_B` là **đường thẳng đứng kéo dài `AB`**.
- Qua `C`: đường `⊥ v_C` nghiêng **`45°` lên-trái** (vuông góc rãnh).
- Giao điểm là **Tâm `IC`** ngay phía trên `B`.

> **Giải thích Vì sao:** Góc tại `B` bằng `90°` nên `Δ IC–B–C` là **tam giác vuông cân**, tính trực tiếp không cần hàm sin.

#### Bước 3 — Bảng kê tam giác vuông cân `IC–B–C`

| Yếu tố `Δ IC–B–C` | Giá trị | Cách suy ra |
| :--- | :--- | :--- |
| **Góc `B, C, IC`** | `90°, 45°, 45°` | Tam giác vuông cân tại `B` |
| **Cạnh `BC`** | `1,00 ft` | Đề bài cho |
| **`r_B/IC`** | `1,00 ft` | `BC·tan45° = 1,00 ft` |
| **`r_C/IC`** | `√2 = 1,4142 ft` | Pytago `√(1² + 1²)` |

> **Giải thích Vì sao:** Cả bài chỉ dùng `1` và `√2` — đúng tinh thần lời giải trên lớp.

#### Bước 4 — Tính `ω_BC`, `v_B` và `ω_AB`
- `ω_BC = v_C / r_C/IC = 4,00 / √2 = 2√2 ≈ 2,83 rad/s (CCW)`.
- `v_B = ω_BC · r_B/IC = 2√2 × 1,00 = 2√2 ≈ 2,83 ft/s` (ngang sang phải).
- `ω_AB = v_B / r_B/A = 2√2 / 1,00 = 2√2 ≈ 2,83 rad/s (CW)`.

> **Giải thích Vì sao:** `C` ở dưới-phải `IC` đi lên-phải ⇒ `BC` quay **CCW** quanh `IC` ⇒ `B` đi sang phải ⇒ `AB` quay **CW** quanh `A`.

#### Bước 5 — Kết luận & kiểm chứng hình chiếu dọc thanh `BC`
- **Kiểm chứng:** `v_B = 2√2 ft/s`; `v_C·cos45° = 4 × (√2/2) = 2√2 ft/s` (khớp).

> **Giải thích Vì sao:** Hai đầu `B` và `C` có cùng hình chiếu vận tốc dọc thanh `BC`.

**Đáp số:** `v_B = 2,83 ft/s` (sang phải); `ω_AB = 2,83 rad/s (CW)`; `ω_BC = 2,83 rad/s (CCW)`.

> **Bẫy cần tránh:** Nhầm chiều quay của thanh `AB` thành CCW (điểm `B` phía trên `A` đi sang phải là quay CW).

---

### Bài 6-6. Đĩa lăn không trượt giữa hai tấm ngược chiều
**Đề bài:** Đĩa có bán kính `r` được giới hạn lăn không trượt tại hai điểm tiếp xúc `A` (trên) và `B` (dưới). Tấm trên chuyển động sang trái với vận tốc `v`, tấm dưới chuyển động sang phải với vận tốc `2v`. Xác định vận tốc góc `ω` của đĩa.

#### Bước 1 — Ghi nhận vận tốc tại 2 điểm tiếp xúc `A` và `B`
- `v_A = v` (ngang sang trái); `v_B = 2v` (ngang sang phải).
- Tổng khoảng cách trên đường kính: `r_A/IC + r_B/IC = 2r`.

> **Giải thích Vì sao:** Không trượt nên vận tốc điểm vành trùng vận tốc tấm phẳng; hai véctơ ngược chiều nhau nên đĩa quay **CCW**.

#### Bước 2 — Dựng Tâm `IC` bằng cách nối 2 đầu mút véctơ `v_A, v_B`
- Nối đầu mút `v_A` với đầu mút `v_B` cắt đường kính `AB` tại **Tâm `IC`** (`v_IC = 0`).
- Cộng hai phương trình `v_A = ω·r_A/IC` và `v_B = ω·r_B/IC`: `v_A + v_B = ω(r_A/IC + r_B/IC) = 2r·ω`.

> **Giải thích Vì sao:** Cộng thẳng 2 vế để khử hai ẩn bán kính, chỉ còn lại đường kính `2r` — cực gọn!

#### Bước 3 — Bảng kê phân bố vận tốc tuyến tính trên đường kính `AB`

| Điểm | Khoảng cách tới `IC` | Vận tốc | Chiều |
| :--- | :--- | :--- | :--- |
| **`A` (đỉnh trên)** | `r_A/IC = 2r/3` | `v` | Sang trái |
| **`IC` (tâm tức thời)** | `0` | `0` | Đứng yên tức thời |
| **`O` (tâm đĩa)** | `r/3` | `v/2` | Sang phải |
| **`B` (đáy dưới)** | `r_B/IC = 4r/3` | `2v` | Sang phải |

> **Giải thích Vì sao:** Tam giác đồng dạng cho `r_A/IC / r_B/IC = v / (2v) = 1/2`, nên `IC` chia `2r` thành `2r/3` và `4r/3`.

#### Bước 4 — Thế số tìm `ω` và chiều quay
- `v + 2v = 2r·ω ⇒ 3v = 2r·ω ⇒ ω = 3v / (2r)` (**CCW**).
- Mở rộng: `v_O = ω·r_O/IC = (3v/2r)·(r/3) = v/2` (sang phải).

> **Giải thích Vì sao:** Hai đầu ngược chiều nên phải **cộng độ lớn** `v + 2v = 3v` rồi chia cho đường kính `2r`.

#### Bước 5 — Kết luận & kiểm chứng chéo hai tỷ lệ
- **Kiểm chứng:** `v / (2r/3) = 3v / (2r) = 2v / (4r/3)` (khớp tuyệt đối).

> **Giải thích Vì sao:** Hai tỷ lệ `v_A / r_A/IC` và `v_B / r_B/IC` đều cho đúng `3v/(2r)`.

**Đáp số:** `ω = 3v / (2r)` (**CCW**) *(mở rộng: `v_O = v/2` sang phải; `r_A/IC = 2r/3`, `r_B/IC = 4r/3`)*.

> **Bẫy cần tránh:** Trừ nhầm `(2v - v)/(2r) = v/(2r)` vì quên `v_A` và `v_B` ngược chiều.

---

### Bài 6-7. Cơ cấu thanh gãy khúc (Hibbeler 16-92)
**Đề bài:** Xác định vận tốc góc của thanh `AB` tại vị trí như hình 16-92 (`AB = 5 in.` nghiêng `45°` xuống-phải từ `A`; `BC = 4 in.` nghiêng `30°` lên-phải từ `B`), nếu con trượt `C` chuyển động thẳng đứng lên trên với `v_C = 12 in/s`.

#### Bước 1 — Đọc đề & xác định phương `v_B`, `v_C`
- Hệ đơn vị: `US (in., s)`. `AB = 5,00 in.` (nghiêng `45°` xuống-phải), `BC = 4,00 in.` (nghiêng `30°` lên-phải).
- Con trượt `C`: `v_C = 12,0 in/s` thẳng đứng hướng lên; `v_B ⊥ AB`.

> **Giải thích Vì sao:** Giữ nguyên đơn vị `in.` và `in/s` xuyên suốt bài.

#### Bước 2 — Dựng Tâm vận tốc tức thời `IC` của thanh `BC`
- Qua `B`: đường `⊥ v_B` **trùng đúng thanh `AB`** (đi lên-trái góc `45°`).
- Qua `C`: con trượt đi đứng ⇒ đường `⊥ v_C` là **đường nằm ngang** qua `C`.
- Giao điểm là **Tâm `IC`** nằm ngay **giữa đoạn `AB`**.

> **Giải thích Vì sao:** Nối `IC–B–C` tạo thành tam giác `45°–105°–30°`, giải gọn bằng Định lý hàm số sin.

#### Bước 3 — Xác định 3 góc tam giác `IC–B–C` & dùng Định lý hàm số sin

| Đỉnh | Góc trong | Cách suy ra | Cạnh đối diện |
| :--- | :--- | :--- | :--- |
| **`IC`** | `45°` | Đường ngang `⊥ v_C` với thanh `AB` (`45°`) | `BC = 4,00 in.` |
| **`C`** | `30°` | Đường ngang `⊥ v_C` với thanh `BC` (`30°`) | `r_B/IC` |
| **`B`** | `105°` | `180° - 45° - 30°` | `r_C/IC` |

- `BC / sin45° = r_C/IC / sin105° = r_B/IC / sin30°` (tỷ số chung `= 4,00 / 0,70711 = 5,6569 in.`).
- `r_C/IC = 5,6569 × sin105° = 5,4641 in.`; `r_B/IC = 5,6569 × sin30° = 2,8284 in.`.

> **Giải thích Vì sao:** Giữ 4 chữ số thập phân ở bước trung gian để tránh sai lệch `1,25` khi làm tròn sớm.

#### Bước 4 — Tính `ω_BC`, `v_B` và `ω_AB`
- `ω_BC = v_C / r_C/IC = 12,0 / 5,4641 = 2,1962 ≈ 2,20 rad/s (CCW)`.
- `v_B = ω_BC · r_B/IC = 2,1962 × 2,8284 = 6,2117 ≈ 6,21 in/s` (lên-phải `45°`).
- `ω_AB = v_B / r_B/A = 6,2117 / 5,00 = 1,2423 ≈ 1,24 rad/s (CCW)`.

> **Giải thích Vì sao:** `C` ở bên phải `IC` đi lên ⇒ `BC` quay **CCW** quanh `IC` ⇒ `B` đi lên-phải `45°` ⇒ `AB` quay **CCW** quanh `A`.

#### Bước 5 — Kết luận & kiểm chứng hình chiếu dọc thanh `BC`
- **Kiểm chứng:** `v_B·cos15° = 6,2117 × 0,9659 = 6,000 in/s`; `v_C·sin30° = 12,0 × 0,5 = 6,000 in/s` (khớp).

> **Giải thích Vì sao:** Hình chiếu vận tốc hai đầu `B` và `C` dọc theo phương thanh `BC` đều bằng đúng `6,000 in/s`.

**Đáp số:** `ω_AB = 1,24 rad/s (CCW)` *(thêm: `ω_BC = 2,20 rad/s (CCW)`)*.

> **Bẫy cần tránh:** Làm tròn `r_C/IC` quá sớm (ra lệch `1,25` thay vì `1,24`) hoặc nhầm chiều quay `ω_AB` sang CW.

---

### Bài 6-8. Vòng đệm `C` trượt trên thanh cố định nghiêng `45°`
**Đề bài:** Cho biết thanh `AB` (`500 mm`, nghiêng `60°`) quay CW với `ω_AB = 4 rad/s`. Thanh `CB` (`350 mm`) đang nằm ngang ở thời điểm xét. Xác định vận tốc vòng đệm `C` (trượt dọc thanh nghiêng `45°`) và vận tốc góc thanh `CB`.

#### Bước 1 — Tìm vận tốc điểm `B` (quay quanh bản lề `A`)
- Đổi sang mét (`SI`): `L_AB = 0,500 m`, `L_CB = 0,350 m`.
- `v_B = ω_AB · r_B/A = 4,00 × 0,500 = 2,00 m/s`, vuông góc `AB`, hướng xuống-phải (hợp phương ngang `30°`).

> **Giải thích Vì sao:** Thanh `AB` nghiêng `60°` quay CW nên `v_B` chúc xuống-phải `30°`. *(Lưu ý: nếu đề in gõ nhầm `ω_AB` thay vì `ω_CB`, cần hiểu đề hỏi vận tốc góc thanh `CB`.)*

#### Bước 2 — Dựng Tâm vận tốc tức thời `IC` của thanh `CB`
- Qua `B`: đường `⊥ v_B` **trùng ngay thanh `AB`** (nghiêng `60°` xuống-trái).
- Qua `C`: vòng đệm `C` trượt dọc thanh `45°` ⇒ đường `⊥ v_C` nghiêng **`45°` xuống-phải**.
- Giao điểm là **Tâm `IC`** nằm ngay phía dưới thanh `CB`.

> **Giải thích Vì sao:** Dựng thẳng tam giác `IC–B–C` bên dưới thanh ngang `CB` giúp nhìn rõ 3 góc chỉ trong 1 cái liếc.

#### Bước 3 — Xác định 3 góc tam giác `IC–B–C` & dùng Định lý hàm số sin

| Đỉnh | Góc trong | Cách suy ra | Cạnh đối diện |
| :--- | :--- | :--- | :--- |
| **`C`** | `45°` | Thanh ngang `CB` với đường xuống-phải `45°` | `r_B/IC` |
| **`B`** | `60°` | Thanh ngang `CB` với thanh `AB` (`60°`) | `r_C/IC` |
| **`IC`** | `75°` | `180° - 45° - 60°` | `CB = 0,350 m` |

- `CB / sin75° = r_B/IC / sin45° = r_C/IC / sin60°` (tỷ số chung `= 0,350 / 0,96593 = 0,36235 m`).
- `r_B/IC = 0,36235 × sin45° = 0,25622 m`; `r_C/IC = 0,36235 × sin60° = 0,31380 m`.

> **Giải thích Vì sao:** Tổng 3 góc đúng `45° + 60° + 75° = 180°`.

#### Bước 4 — Tính `ω_CB` và vận tốc vòng đệm `v_C`
- `ω_CB = v_B / r_B/IC = 2,00 / 0,25622 = 7,8059 ≈ 7,81 rad/s (CW)`.
- `v_C = ω_CB · r_C/IC = 7,8059 × 0,31380 = 2,4495 ≈ 2,45 m/s` (lên-phải `45°`).

> **Giải thích Vì sao:** `B` nằm trên-phải `IC` đi xuống-phải ⇒ `CB` quay **CW** quanh `IC` ⇒ `C` (ở trên-trái `IC`) đi **lên-phải `45°`**.

#### Bước 5 — Kết luận & kiểm chứng hình chiếu dọc thanh `CB`
- **Kiểm chứng:** `v_B·cos30° = 2,00 × 0,8660 = 1,732 m/s`; `v_C·cos45° = 2,4495 × 0,7071 = 1,732 m/s` (khớp).

> **Giải thích Vì sao:** Thành phần ngang của cả `v_B` và `v_C` đều bằng `1,732 m/s`.

**Đáp số:** `v_C = 2,45 m/s` (lên-phải `45°`); `ω_CB = 7,81 rad/s (CW)`.

> **Bẫy cần tránh:** Nhầm góc tại `B` là `30°` (phải là `60°` so le trong) hoặc quên đổi `mm` sang `m`.

---

### Bài 6-9. Hệ bánh răng ghép 3 bánh (`A – B kép – C`)
**Đề bài:** Nếu bánh răng `A` (`r_A = 4 in.`) quay CW với vận tốc góc `ω_A = 3 rad/s`, xác định vận tốc góc của bánh răng `B` và `C`. Biết bánh răng `B` là một bộ phận kép đồng trục có hai bán kính `2 in.` và `5 in.`, bánh răng `C` có bán kính `3 in.`.

#### Bước 1 — Đọc đề & nhận diện cặp nào ăn khớp với nhau
- Hệ đơn vị: `US (in., rad, s)`. `r_A = 4 in.`, `ω_A = 3,00 rad/s (CW)`.
- Bánh kép `B`: vành ngoài `5 in.` khớp `A`; vành trong `2 in.` khớp `C`. Bánh `C`: `r_C = 3 in.`.

> **Giải thích Vì sao:** Phải nhìn kỹ hình PDF: `A` khớp với **vành lớn `5 in.`** của `B`, còn `C` khớp với **vành nhỏ `2 in.`** gắn liền đồng trục trên `B`.

#### Bước 2 — Quy tắc truyền động qua từng cặp ăn khớp & đồng trục
- Cặp 1 (`A–B ngoài`): `ω_A·r_A = ω_B·r_B,ngoài` (`A` CW ⇒ `B` CCW).
- Cặp 2 (`B trong–C`): `ω_B·r_B,trong = ω_C·r_C` (`B` CCW ⇒ `C` CW).

> **Giải thích Vì sao:** Qua 2 lần ăn khớp ngoài thì chiều quay đổi dấu 2 lần: `CW → CCW → CW`.

#### Bước 3 — Bảng kê truyền động toàn bộ hệ 3 bánh

| Khâu | Bán kính làm việc | Chiều quay | `ω (rad/s)` | `v` tiếp xúc `(in/s)` |
| :--- | :--- | :--- | :--- | :--- |
| **Bánh `A`** | `4 in.` | CW | `3,00` | `v₁ = 12,0` |
| **Bánh `B` (vành ngoài)** | `5 in.` | CCW | `2,40` | `v₁ = 12,0` |
| **Bánh `B` (vành trong)** | `2 in.` | CCW | `2,40` | `v₂ = 4,80` |
| **Bánh `C`** | `3 in.` | CW | `1,60` | `v₂ = 4,80` |

> **Giải thích Vì sao:** Toàn bộ bán kính cùng đơn vị `in.` nên lập tỷ số trực tiếp, không cần đổi sang `ft` hay `m`.

#### Bước 4 — Tính từng bước `ω_B` và `ω_C`
- `ω_B = ω_A·(r_A / r_B,ngoài) = 3,00 × (4 / 5) = 2,40 rad/s (CCW)`.
- `ω_C = ω_B·(r_B,trong / r_C) = 2,40 × (2 / 3) = 1,60 rad/s (CW)`.

> **Giải thích Vì sao:** Cả hai cặp đều giảm tốc (`4/5 < 1` và `2/3 < 1`) nên tổng tỷ số truyền từ `A` sang `C` là `8/15`.

#### Bước 5 — Kết luận & kiểm chứng chéo
- **Kiểm chứng:** `ω_C = ω_A·(4 × 2) / (5 × 3) = 3 × (8 / 15) = 1,60 rad/s` (khớp tuyệt đối).

> **Giải thích Vì sao:** Tốc độ dài ở cả 2 cặp khớp đều cân bằng chính xác (`12,0 in/s` và `4,80 in/s`).

**Đáp số:** `ω_B = 2,40 rad/s (CCW)`; `ω_C = 1,60 rad/s (CW)`.

> **Bẫy cần tránh:** Dùng nhầm 1 bán kính cho bánh kép `B` hoặc lấy vận tốc dài `v₁ = 12 in/s` truyền thẳng sang bánh `C`.

---

### Bài 6-10. Cơ cấu thanh vuông góc (Tâm `IC` trùng bản lề `A`)
**Đề bài:** Khi con chạy `C` ở vị trí như hình vẽ (`AB = 1,5 m` nghiêng `45°` lên-phải, `BC = 1,5 m` nghiêng `45°` xuống-phải, con chạy `C` trượt thẳng đứng), thanh nối `AB` quay CW với `ω_AB = 2 rad/s`. Xác định vận tốc của con chạy `C` tại thời điểm đó.

#### Bước 1 — Tìm vận tốc điểm `B` (quay quanh bản lề `A`)
- Hệ đơn vị: `SI (m, rad, s)`. `AB = BC = 1,50 m`, góc `ABC = 90°`.
- `v_B = ω_AB · r_B/A = 2,00 × 1,50 = 3,00 m/s`, vuông góc `AB`, hướng xuống-phải `45°`.

> **Giải thích Vì sao:** Vì `AB ⊥ BC` nên véctơ `v_B` (vuông góc `AB`) **nằm trùng đúng dọc theo thanh `BC`**!

#### Bước 2 — Dựng Tâm vận tốc tức thời `IC` của thanh `BC`
- Qua `B`: đường `⊥ v_B` **chính là thanh `AB`**.
- Qua `C`: con chạy `C` đi thẳng đứng ⇒ đường `⊥ v_C` là **đường nằm ngang `CA`**.
- Hai đường cắt nhau ngay tại bản lề **`A`** ⇒ **`IC ≡ A`**!

> **Giải thích Vì sao:** Trường hợp đặc biệt siêu đẹp: khi `IC ≡ A`, tại khoảnh khắc này cả thanh `BC` quay tức thời quanh chính bản lề `A`.

#### Bước 3 — Bảng kê tam giác vuông cân `A–B–C`

| Yếu tố `Δ A–B–C` | Giá trị | Cách suy ra |
| :--- | :--- | :--- |
| **Góc `B, A, C`** | `90°, 45°, 45°` | Tam giác vuông cân tại `B` |
| **`r_B/IC` (`= AB`)** | `1,50 m` | Đề bài cho |
| **`r_C/IC` (`= AC`)** | `1,5√2 = 2,1213 m` | Pytago `√(1,5² + 1,5²)` |

> **Giải thích Vì sao:** Không cần đặt bất kỳ trục `Ox, Oy` nào — chỉ đọc đúng 2 khoảng cách từ `IC ≡ A` tới `B` và `C`.

#### Bước 4 — Tính `ω_BC` và vận tốc con chạy `v_C`
- `ω_BC = v_B / r_B/IC = 3,00 / 1,50 = 2,00 rad/s (CW)`.
- `v_C = ω_BC · r_C/IC = 2,00 × 1,5√2 = 3√2 ≈ 4,24 m/s` (thẳng đứng xuống dưới).

> **Giải thích Vì sao:** Thanh `BC` quay **CW** quanh `IC ≡ A`, mà `C` nằm ở bên phải `A` nên con chạy `C` bị kéo **thẳng đứng xuống dưới**.

#### Bước 5 — Kết luận & kiểm chứng hình chiếu dọc thanh `BC`
- **Kiểm chứng:** `v_B = 3,00 m/s`; `v_C·cos45° = 3√2 × (√2/2) = 3,00 m/s` (khớp tuyệt đối).

> **Giải thích Vì sao:** Hai đầu `B` và `C` có cùng vận tốc dọc thanh `3,00 m/s`.

**Đáp số:** `v_C = 4,24 m/s` (thẳng đứng hướng xuống); `ω_BC = 2,00 rad/s (CW)`.

> **Bẫy cần tránh:** Nhầm con chạy `C` đi lên hoặc không nhận ra `IC ≡ A` làm giải vòng vèo tốn thời gian.

---

### Bài 6-11. (Mở rộng) Bánh xe lăn không trượt trên sàn ngang
**Đề bài:** Một bánh xe bán kính `R = 0,30 m` lăn không trượt sang phải trên sàn ngang. Tại thời điểm khảo sát, tâm `O` có `v_O = 3 m/s` và `a_O = 1,5 m/s²` cùng hướng sang phải. Tính `ω, α` và vận tốc, gia tốc tại đỉnh `A`, điểm tiếp xúc `C` và biên phải `B`.

#### Bước 1 — Đọc đề, chốt hệ đơn vị & hệ trục `Oxy` tại tâm `O`
- Hệ đơn vị: `SI (m, s)`. `R = 0,30 m`; **v_O** = `3,00·i m/s`; **a_O** = `1,50·i m/s²`.
- Quy ước: `+x` sang phải (`i`), `+y` lên (`j`), CCW là `+k` ⇒ quay CW mang dấu âm (`-k`).

> **Giải thích Vì sao:** Bánh xe lăn sang phải trên sàn ngang thì vành bánh quay **cùng chiều kim đồng hồ (CW)**, tức `ω_z < 0` và `α_z < 0` trong hệ trục chuẩn tay phải.

#### Bước 2 — Điều kiện lăn không trượt & công thức chuyển động song phẳng
- Vì bánh xe **lăn không trượt** trên sàn phẳng: `ω = v_O/R`, `α = a_O/R` (cùng chiều CW).
- Với mọi điểm `P` trên bánh xe: **v_P** = **v_O** + **ω** × **r_P/O**; **a_P** = **a_O** + **α** × **r_P/O** - `ω²`·**r_P/O**.

> **Giải thích Vì sao:** Mẹo tích có hướng 2D: `(c·k) × (x·i + y·j) = (-c·y)·i + (c·x)·j`. Áp dụng đều cho 3 điểm `A, C, B` để không sai dấu.

#### Bước 3 — Bảng kê tọa độ & thành phần tại 3 điểm `A, C, B`

| Điểm | `r_P/O (m)` | `v_P (m/s)` | `a_P (m/s²)` | Độ lớn `a_P` |
| :--- | :--- | :--- | :--- | :--- |
| **`C` (tiếp đất)** | `(0; -0,30)` | `(0; 0)` | `(0; +30,0)` | `30,0 m/s²` |
| **`A` (đỉnh cao)** | `(0; +0,30)` | `(+6,00; 0)` | `(+3,00; -30,0)` | `30,1 m/s²` |
| **`B` (biên phải)** | `(+0,30; 0)` | `(+3,00; -3,00)` | `(-28,5; -1,50)` | `28,5 m/s²` |

> **Giải thích Vì sao:** Ở dòng `C`, thành phần gia tốc tiếp tuyến `-1,5·i` triệt tiêu đúng `a_O = +1,5·i`, nhưng thành phần hướng tâm `-ω²·r_C/O = +30·j` vẫn còn nguyên hướng thẳng lên tâm `O`.

#### Bước 4 — Thiết lập phương trình, thế số & biến đổi từng dòng
- `ω = 3,00 / 0,30 = 10,0 rad/s (CW, -10·k)`; `α = 1,50 / 0,30 = 5,00 rad/s² (CW, -5·k)`.
- **Điểm `C(0; -0,3)`:** **v_C** = `3·i + (-10·k) × (-0,3·j) = 0`; **a_C** = `1,5·i + (-5·k) × (-0,3·j) - 10²(-0,3·j) = +30,0·j m/s²`.
- **Điểm `A(0; +0,3)`:** **v_A** = `+6,00·i m/s`; **a_A** = `3,00·i - 30,0·j ⇒ a_A = √(3² + 30²) = 30,15 ≈ 30,1 m/s²`.
- **Điểm `B(+0,3; 0)`:** **v_B** = `3·i - 3·j ⇒ v_B = 3√2 = 4,24 m/s`; **a_B** = `-28,5·i - 1,5·j ⇒ a_B = √(28,5² + 1,5²) = 28,54 ≈ 28,5 m/s²`.

> **Giải thích Vì sao:** Mọi số hạng `-ω²·r_P/O` luôn hướng từ `P` **vào tâm `O`** với độ lớn `10² × 0,30 = 30,0 m/s²`.

#### Bước 5 — Kết luận & kiểm chứng bằng Tâm vận tốc tức thời `I`
- **Kiểm chứng Tâm `I ≡ C`:** `v_A = ω·AC = 10(0,60) = 6,00 m/s`; `v_B = ω·BC = 10(0,30√2) = 4,24 m/s` (khớp).

> **Giải thích Vì sao:** Vì `v_C = 0` nên `C` là Tâm vận tốc tức thời (`AC = 2R ⇒ v_A = 2v_O`), còn **`a_C` vẫn khác 0**.

**Đáp số:** `v_C = 0, a_C = 30,0 m/s²` (lên); `v_A = 6,00 m/s, a_A = 30,1 m/s²`; `v_B = 4,24 m/s, a_B = 28,5 m/s²`.

> **Bẫy cần tránh:** Tưởng nhầm điểm tiếp xúc `C` có `v_C = 0` nên gia tốc `a_C` cũng bằng `0`.

---

### Bài 6-12. (Mở rộng) Gia tốc trong Chuyển động Song phẳng (Thanh trượt `AB`)
**Đề bài:** Thanh `AB` dài `L = 2 m` trượt có đầu `A` tựa tường đứng, đầu `B` trượt sang phải trên sàn với `v_B = 4 m/s` không đổi (`a_B = 0`) tại góc `θ = 30°`. Xác định `α_AB` và gia tốc đầu `A` (`a_A`).

#### Bước 1 — Đọc đề & giải nhanh vận tốc góc bằng Tâm `I`
- Hệ đơn vị: `SI (m, s)`. `L = 2,00 m`, `θ = 30° ⇒ A(0; 1,00)`, `B(√3; 0)`.
- Tâm `I(√3; 1,00) ⇒ r_B/I = 1,00 m ⇒ ω_AB = v_B / r_B/I = 4,00 rad/s (CCW)`, `v_A = 4√3 m/s` (xuống).
- Giả thiết gia tốc: **a_B** = `0`; đầu `A` chỉ chạy dọc trục `y` ⇒ `a_Ax = 0`, **a_A** = `a_Ay·j`.

> **Giải thích Vì sao:** Muốn giải bài toán **gia tốc song phẳng**, bước bắt buộc trước đó là biết chính xác `ω_AB` từ bài toán vận tốc (vì có số hạng `-ω_AB²·r_A/B`).

#### Bước 2 — Chọn gốc `B` & thiết lập phương trình gia tốc tương đối
- **a_A** = **a_B** + **α_AB** × **r_A/B** - `ω_AB²`·**r_A/B**, với **r_A/B** = **r_A** - **r_B** = `-√3·i + 1·j (m)`.

> **Giải thích Vì sao:** Đọc **r_A/B** là **"vị trí A đối với B"**, tức mũi tên đi từ `B` tới `A`, nên luôn lấy tọa độ `A - B`.

#### Bước 3 — Bảng kê từng số hạng gia tốc theo 2 trục `(Ox, Oy)`

| Số hạng | Biểu thức véctơ | Thành phần `x (i)` | Thành phần `y (j)` |
| :--- | :--- | :--- | :--- |
| **`a_B`** | `0` (đề cho `v_B` không đổi) | `0` | `0` |
| **`α_AB × r_A/B`** | `α_AB·k × (-√3·i + j)` | `-α_AB` | `-√3·α_AB` |
| **`-ω_AB²·r_A/B`** | `-16·(-√3·i + j)` | `+16√3` | `-16` |
| **Vế trái `a_A`** | `a_Ay·j` | `0` | `a_Ay` |

> **Giải thích Vì sao:** Phương `Ox` chỉ chứa đúng **1 ẩn** `α_AB` nên giải ra trước ngay lập tức; sau đó thế vào phương `Oy` tìm `a_Ay`.

#### Bước 4 — Cân bằng từng thành phần & biến đổi từng dòng
- Chiếu `Ox`: `0 = -α_AB + 16√3 ⇒ α_AB = +16√3 = 27,71 ≈ 27,7 rad/s² (CCW)`.
- Chiếu `Oy`: `a_Ay = -√3·(16√3) - 16 = -48 - 16 = -64,0 m/s²`.

> **Giải thích Vì sao:** Dấu dương của `α_AB` chứng tỏ giả sử CCW đúng. Dấu âm của `a_Ay` cho biết đầu `A` đang gia tốc mạnh `64,0 m/s²` thẳng xuống dưới.

#### Bước 5 — Kết luận & kiểm chứng chéo bằng đạo hàm ràng buộc
- **Kiểm chứng `x_B² + y_A² = L²`:** Đạo hàm 2 lần ⇒ `v_Bx² + x_B·a_Bx + v_Ay² + y_A·a_Ay = 0`.
- `4² + 0 + (-4√3)² + 1·a_Ay = 0 ⇒ 16 + 48 + a_Ay = 0 ⇒ a_Ay = -64,0 m/s²` (khớp tuyệt đối).

> **Giải thích Vì sao:** Kiểm chứng bằng phương trình hình học thuần túy cho đúng `-64,0 m/s²` không lệch một chữ số nào.

**Đáp số:** `α_AB = 27,7 rad/s² (CCW)`; `a_A = 64,0 m/s²` (hướng xuống).

> **Bẫy cần tránh:** Thiếu dấu trừ ở số hạng gia tốc hướng tâm `-ω²·r_A/B`.

---

### Bài 6-13. (Mở rộng) Chuyển động Phức hợp & Gia tốc Coriolis (Con trượt đi ra)
**Đề bài:** Thanh `OA` quay CCW với `ω = 4 rad/s`, `α = 2 rad/s²`. Con trượt `M` ở `r = 0,5 m` trượt dọc thanh đi ra xa `O` với `v_r = 1,5 m/s`, `a_r = 3 m/s²`. Tìm `v_a`, `a_C` và `a_a`.

#### Bước 1 — Đọc đề, chốt hệ đơn vị & tách hai chuyển động
- Hệ đơn vị: `SI (m, rad, s)`. Bán kính tức thời: `r = 0,50 m`.
- **Chuyển động theo (thanh `OA` quay CCW):** `ω = 4,00 rad/s`, `α = 2,00 rad/s²`.
- **Chuyển động tương đối (`M` đi ra xa `O`):** `v_r = 1,50 m/s`, `a_r = 3,00 m/s²`.

> **Giải thích Vì sao:** Nhận diện dấu hiệu bài toán **chuyển động phức hợp có Coriolis**: có một con trượt (`M`) chuyển động tương đối trên một vật khác đang quay (thanh `OA`).

#### Bước 2 — Chọn hệ trục cực gắn thanh & quy tắc xoay `90°` Coriolis
- Gắn hệ trục trực chuẩn `(e_r, e_θ)` tại `M`: `+e_r` dọc thanh ra xa `O`, `+e_θ` vuông góc hướng theo chiều quay **CCW**.
- Chiều **a_C** = `2(ω × v_r)`: **xoay `v_r` (`+e_r`) một góc `90°` theo chiều quay CCW ⇒ hướng `+e_θ`**.

> **Giải thích Vì sao:** Với bài toán phẳng, hệ trục `(e_r, e_θ)` gọn gấp đôi trục `(x, y)` vì không cần biết góc nghiêng tức thời của thanh.

#### Bước 3 — Bảng kê 2 thành phần vận tốc & 4 thành phần gia tốc

| Thành phần | Công thức | Trục `e_r` (ra xa `O`) | Trục `e_θ` (theo CCW) |
| :--- | :--- | :--- | :--- |
| **`v_r`** (tương đối) | `v_r` dọc thanh | `+1,50` | `0` |
| **`v_e`** (theo) | `ω·r` | `0` | `+2,00` |
| **`a_e^n`** (hướng tâm) | `-ω²·r` (về `O`) | `-8,00` | `0` |
| **`a_e^t`** (tiếp tuyến) | `+α·r` (theo CCW) | `0` | `+1,00` |
| **`a_r`** (tương đối) | `a_r` dọc thanh | `+3,00` | `0` |
| **`a_C`** (Coriolis) | `2·ω·v_r` (xoay `90°` CCW) | `0` | `+12,0` |
| **Tổng `a_a`** | Cộng theo từng cột | **`-5,00`** | **`+13,0`** |

> **Giải thích Vì sao:** Lập bảng đủ **4 số hạng gia tốc** đảm bảo không bao giờ bỏ sót `a_C` hay quên dấu trừ của `a_e^n`.

#### Bước 4 — Thiết lập phương trình, thế số & biến đổi từng dòng
- Vận tốc: `v_e = 4(0,5) = 2,00 m/s ⇒ v_a = √(1,50² + 2,00²) = √6,25 = 2,50 m/s`.
- Gia tốc: `a_e^n = -4²(0,5) = -8,00`; `a_e^t = +2(0,5) = +1,00`; `a_r = +3,00 (m/s²)`.
- Coriolis: `a_C = 2·ω·v_r = 2(4)(1,5) = +12,0 m/s²` (theo `+e_θ`).
- Tổng hợp: `a_a,r = 3,00 - 8,00 = -5,00`; `a_a,θ = 1,00 + 12,0 = +13,0 (m/s²)`.
- `a_a = √((-5,00)² + 13,0²) = √(25 + 169) = √194 = 13,93 ≈ 13,9 m/s²`.

> **Giải thích Vì sao:** Gia tốc Coriolis `12,0 m/s²` chiếm tỷ trọng lớn nhất trong 4 thành phần — nếu quên hệ số `2` trong `2·ω·v_r` thì đáp số sai hoàn toàn.

#### Bước 5 — Kết luận & kiểm chứng chéo bằng tọa độ cực
- **Kiểm chứng tọa độ cực:** `a_r_cực = 3 - 0,5(4²) = -5,00 m/s²`; `a_θ_cực = 0,5(2) + 2(1,5)(4) = 1 + 12 = +13,0 m/s²` (khớp tuyệt đối).

> **Giải thích Vì sao:** Số hạng `2·(dr/dt)·(dθ/dt)` trong tọa độ cực chính là gia tốc Coriolis `2·ω·v_r`.

**Đáp số:** `v_a = 2,50 m/s`; `a_C = 12,0 m/s² (+e_θ)`; `a_a = 13,9 m/s²`.

> **Bẫy cần tránh:** Rất hay quên nhân số `2` trong `a_C = 2·ω·v_r`.
