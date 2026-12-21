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

#### Bước 1 — Đọc đề, đổi đơn vị & xác định véctơ vị trí
- Đổi sang mét (`SI`): `L_AB = 0,300 m`, `L_BC = 0,125 m`; **ω_AB** = `-4,00·k rad/s (CW)`.
- **r_B/A** = `(0,300·cos60°)·i + (0,300·sin60°)·j = 0,1500·i + 0,2598·j (m)`.
- **r_C/B** = `(-0,125·cos45°)·i + (0,125·sin45°)·j = -0,08839·i + 0,08839·j (m)`.

> **Giải thích Vì sao:** Đi từ `B` sang `C` là đi **lên trên và sang trái** góc `45°`, nên thành phần `x` của **r_C/B** mang dấu **âm**, thành phần `y` mang dấu **dương**.

#### Bước 2 — Tính vận tốc khớp `B` & lập phương trình song phẳng cho `BC`
- **v_B** = **ω_AB** × **r_B/A**; **v_C** = **v_B** + **ω_BC** × **r_C/B**.
- Con trượt `C` bị rãnh ép chạy ngang nên **v_C** = `v_C·i` (`v_Cy = 0`).

> **Giải thích Vì sao:** Quy tắc tích có hướng 2D: `(c·k) × (x·i + y·j) = (-c·y)·i + (c·x)·j`.

#### Bước 3 — Bảng kê các thành phần vận tốc theo 2 trục `(Ox, Oy)`

| Số hạng | Phép tính véctơ | Trục `Ox (i)` | Trục `Oy (j)` |
| :--- | :--- | :--- | :--- |
| **`v_B`** | `(-4·k) × (0,1500·i + 0,2598·j)` | `+1,0392` | `-0,6000` |
| **`ω_BC × r_C/B`** | `ω_BC·k × (-0,08839·i + 0,08839·j)` | `-0,08839·ω_BC` | `-0,08839·ω_BC` |
| **Vế trái `v_C`** | Con trượt chạy ngang | `v_C` | `0` |

> **Giải thích Vì sao:** Cột **`Oy`** chỉ chứa đúng **1 ẩn** `ω_BC` nên giải ra trước, sau đó thế sang cột **`Ox`** lấy ngay `v_C`.

#### Bước 4 — Giải hệ 2 phương trình từng dòng
- Chiếu `Oy`: `0 = -0,6000 - 0,08839·ω_BC ⇒ ω_BC = -6,788 rad/s (CW)`.
- Chiếu `Ox`: `v_C = 1,0392 - 0,08839(-6,788) = 1,0392 + 0,6000 = +1,6392 ≈ 1,64 m/s`.

> **Giải thích Vì sao:** Thế thẳng `-0,08839·ω_BC = +0,6000` từ phương trình `Oy` sang `Ox` giúp tránh sai số làm tròn trung gian. Dấu dương xác nhận `C` chạy **sang phải**.

#### Bước 5 — Kết luận & kiểm chứng chéo hình chiếu dọc thanh `BC`
- **Kiểm chứng:** `(v_C - v_B)·u_BC = (1,6392 - 1,0392)(-0,7071) + (0 + 0,6000)(0,7071) = 0` (khớp).

> **Giải thích Vì sao:** Tích vô hướng bằng `0` chứng minh hai đầu `B` và `C` giữ nguyên khoảng cách cứng `125 mm`.

**Đáp số:** `v_C = 1,64 m/s` (hướng ngang sang phải); `ω_BC = 6,79 rad/s (CW)`.

> **Bẫy cần tránh:** Đặt sai dấu `x` của **r_C/B** (`C` bên trái `B` nên âm) hoặc quên đổi `mm` sang `m`.

---

### Bài 6-5. Cơ cấu con trượt trên rãnh nghiêng `45°` (Hibbeler 16-56)
**Đề bài:** Con trượt `C` chuyển động lên phía trên rãnh nghiêng `45°` với vận tốc `v_C = 4 ft/s`. Biết `AB = 1 ft` (thẳng đứng) và `BC = 1 ft` (nằm ngang). Xác định vận tốc góc của thanh `AB`, thanh `BC` và vận tốc điểm `B` tại vị trí hình 16-56.

#### Bước 1 — Đọc đề, chốt hệ đơn vị Anh & phân tích véctơ `v_C`
- Hệ đơn vị: `US (ft, s)`. `L_AB = 1,00 ft` (đứng), `L_BC = 1,00 ft` (ngang).
- **r_B/A** = `1·j`, **r_C/B** = `1·i`; **v_C** = `(4·cos45°)·i + (4·sin45°)·j = 2,828·i + 2,828·j (ft/s)`.

> **Giải thích Vì sao:** Toàn bộ dữ kiện đã ở đơn vị `ft` và `ft/s`, không có gia tốc trọng trường `g`, nên giữ nguyên hệ `ft`.

#### Bước 2 — Xác định phương `v_B` & lập phương trình song phẳng thanh `BC`
- Thanh `AB` dựng thẳng đứng ⇒ **v_B** = `v_B·i` (`= -ω_AB·i`, nằm ngang).
- **v_C** = **v_B** + **ω_BC** × **r_C/B** = `v_B·i + ω_BC·j`.

> **Giải thích Vì sao:** Hai thanh vuông góc (`AB` đứng, `BC` ngang) làm phương trình tự tách hoàn toàn thành 2 phương trình độc lập `Ox`, `Oy`.

#### Bước 3 — Bảng kê phương trình vận tốc từng khâu

| Điểm / Số hạng | Biểu thức véctơ | Trục `Ox (i)` | Trục `Oy (j)` |
| :--- | :--- | :--- | :--- |
| **`v_B`** | `v_B·i` (`= -ω_AB·i`) | `v_B` | `0` |
| **`ω_BC × r_C/B`** | `ω_BC·k × (1·i)` | `0` | `+ω_BC` |
| **Tổng `v_C`** | `4 ft/s` góc `45°` | `+2,828` | `+2,828` |

> **Giải thích Vì sao:** `v_B` hướng sang phải (`+i`) quanh bản lề `A` ở phía dưới ⇒ thanh `AB` phải quay **CW**.

#### Bước 4 — Giải trực tiếp từng ẩn số
- Cân bằng `Ox`: `v_B = 2,828 ≈ 2,83 ft/s` (ngang sang phải).
- Từ thanh `AB`: `ω_AB = -v_B / L_AB = -2,828 / 1,00 = -2,83 rad/s ⇒ 2,83 rad/s (CW)`.
- Cân bằng `Oy`: `ω_BC = +2,828 / 1,00 = +2,83 rad/s (CCW)`.

> **Giải thích Vì sao:** Vì `C` đi lên trong khi `B` đi ngang, thanh ngang `BC` bị nhấc đầu phải lên nên chắc chắn quay **CCW**.

#### Bước 5 — Kết luận & kiểm chứng bằng Tâm `I` của thanh `BC`
- **Kiểm chứng Tâm `I`:** Đường `⊥ v_B` là `x = 0`; đường `⊥ v_C` qua `C(1; 1)` góc `-45°` cắt `x = 0` tại `I(0; 2 ft)`.
- `r_C/I = √2 ft ⇒ ω_BC = 4 / √2 = 2√2 = 2,828 rad/s`; `v_B = ω_BC·BI = 2,828 × 1 = 2,83 ft/s` (khớp).

> **Giải thích Vì sao:** Tâm `I` khẳng định lại kết quả đẹp `2√2 ≈ 2,83` cho cả ba đại lượng.

**Đáp số:** `v_B = 2,83 ft/s` (sang phải); `ω_AB = 2,83 rad/s (CW)`; `ω_BC = 2,83 rad/s (CCW)`.

> **Bẫy cần tránh:** Nhầm chiều quay của thanh `AB` thành CCW (điểm `B` phía trên `A` đi sang phải là quay CW).

---

### Bài 6-6. Đĩa lăn không trượt giữa hai tấm ngược chiều
**Đề bài:** Đĩa có bán kính `r` được giới hạn lăn không trượt tại hai điểm tiếp xúc `A` (trên) và `B` (dưới). Tấm trên chuyển động sang trái với vận tốc `v`, tấm dưới chuyển động sang phải với vận tốc `2v`. Xác định vận tốc góc `ω` của đĩa.

#### Bước 1 — Đọc đề, chọn hệ trục & ghi nhận bài toán chữ
- Hệ trục `Oxy`: `+x` sang phải (`i`), `+y` lên (`j`), quay CCW là `+k`.
- **v_A** = `-v·i` (sang trái); **v_B** = `+2v·i` (sang phải); **r_B/A** = `-2r·j`.

> **Giải thích Vì sao:** Không trượt tại `A` và `B` nghĩa là vận tốc của điểm vành đĩa trùng đúng với vận tốc của tấm tiếp xúc tương ứng.

#### Bước 2 — Lập phương trình vận tốc song phẳng nối `A` và `B`
- **v_B** = **v_A** + **ω** × **r_B/A** = `(-v·i) + (ω·k) × (-2r·j) = (-v + 2r·ω)·i`.

> **Giải thích Vì sao:** Chú ý dấu tích có hướng: `k × (-j) = +i`, nên vế phải là `(-v + 2r·ω)·i`.

#### Bước 3 — Bảng kê phân bố vận tốc tuyến tính trên đường kính `AB`

| Điểm | Khoảng cách từ `B` | Vận tốc `v_x` | Nhận xét |
| :--- | :--- | :--- | :--- |
| **`A` (đỉnh trên)** | `2r` | `-v` (trái) | Tiếp xúc tấm trên |
| **`I` (Tâm IC)** | `4r/3` | `0` | Cách `A` đoạn `2r/3` |
| **`O` (tâm đĩa)** | `r` | `+v/2` (phải) | Trung bình cộng `(v_A+v_B)/2` |
| **`B` (đáy dưới)** | `0` | `+2v` (phải) | Tiếp xúc tấm dưới |

> **Giải thích Vì sao:** Vì `abs(v_B) = 2·abs(v_A)` và ngược chiều, Tâm `I` nằm lệch lên trên tâm đĩa `O`, chia đường kính `2r` theo tỷ lệ `1 : 2`.

#### Bước 4 — Giải phương trình tìm `ω` và `v_O`
- Chiếu `Ox`: `2v = -v + 2r·ω ⇒ 2r·ω = 3v ⇒ ω = 3v / (2r)` (**CCW**).
- Mở rộng: vận tốc tâm `O` là `v_O = (-v + 2v)/2 = +v/2` (sang phải).

> **Giải thích Vì sao:** Khi hai điểm trên đường kính chạy **ngược chiều**, hiệu vận tốc bằng tổng độ lớn `2v + v = 3v`, rồi chia cho đường kính `2r`.

#### Bước 5 — Kết luận & kiểm chứng bằng Tâm `I`
- **Kiểm chứng tam giác đồng dạng:** `v / (2r/3) = 3v / (2r) = 2v / (4r/3)` (khớp tuyệt đối).

> **Giải thích Vì sao:** Hai tỷ lệ `v_A / r_A/I` và `v_B / r_B/I` đều cho đúng `3v/(2r)`.

**Đáp số:** `ω = 3v / (2r)` (**CCW**) *(mở rộng: `v_O = v/2` sang phải; `y_I/B = 4r/3`)*.

> **Bẫy cần tránh:** Trừ nhầm `(2v - v)/(2r) = v/(2r)` vì quên `v_A` hướng sang trái mang dấu âm.

---

### Bài 6-7. Cơ cấu thanh gãy khúc (Hibbeler 16-92)
**Đề bài:** Xác định vận tốc góc của thanh `AB` tại vị trí như hình 16-92 (`AB = 5 in.` nghiêng `45°` xuống-phải từ `A`; `BC = 4 in.` nghiêng `30°` lên-phải từ `B`), nếu con trượt `C` chuyển động thẳng đứng lên trên với `v_C = 12 in/s`.

#### Bước 1 — Đọc đề, chốt hệ đơn vị & véctơ vị trí các thanh
- Hệ đơn vị: `US (in., s)`. **v_C** = `+12,0·j (in/s)`.
- **r_B/A** = `(5·sin45°)·i - (5·cos45°)·j = 3,536·i - 3,536·j (in.)`.
- **r_C/B** = `(4·cos30°)·i + (4·sin30°)·j = 3,464·i + 2,000·j (in.)`.

> **Giải thích Vì sao:** Góc `45°` đo với phương đứng (`sin45° = cos45° = 0,7071`), còn góc `30°` đo với phương ngang (`cos30°` cho `x`, `sin30°` cho `y`).

#### Bước 2 — Lập chuỗi phương trình véctơ từ `A` qua `B` tới `C`
- Giả sử cả hai thanh đều quay CCW dương: **v_B** = **ω_AB** × **r_B/A** = `3,536·ω_AB·i + 3,536·ω_AB·j`.
- **v_C** = **v_B** + **ω_BC** × **r_C/B** = `12,0·j`.

> **Giải thích Vì sao:** Ở thanh `AB`, vì `y = -3,536` âm nên `-ω_AB·y = +3,536·ω_AB` dương.

#### Bước 3 — Bảng kê hệ phương trình 2 ẩn `(ω_AB, ω_BC)`

| Số hạng | Trục `Ox (i)` | Trục `Oy (j)` |
| :--- | :--- | :--- |
| **`v_B`** | `+3,536·ω_AB` | `+3,536·ω_AB` |
| **`ω_BC × r_C/B`** | `-2,000·ω_BC` | `+3,464·ω_BC` |
| **Vế trái `v_C`** | `0` | `+12,0` |

> **Giải thích Vì sao:** Lấy phương trình **`Oy` trừ phương trình `Ox`** là triệt tiêu ngay `3,536·ω_AB` trong 1 dòng, ra luôn `ω_BC`.

#### Bước 4 — Khử ẩn & giải từng dòng
- `(1) Ox`: `3,5355·ω_AB - 2,0000·ω_BC = 0`
- `(2) Oy`: `3,5355·ω_AB + 3,4641·ω_BC = 12,0`
- Lấy `(2) - (1)`: `5,4641·ω_BC = 12,0 ⇒ ω_BC = +2,196 ≈ 2,20 rad/s (CCW)`.
- Thế vào `(1)`: `ω_AB = (2,0000 × 2,1962) / 3,5355 = +1,2423 ≈ 1,24 rad/s (CCW)`.

> **Giải thích Vì sao:** Cả hai kết quả đều mang dấu dương `(+)` chứng tỏ giả sử cả hai thanh quay **CCW** hoàn toàn đúng.

#### Bước 5 — Kết luận & kiểm chứng chéo hình chiếu dọc thanh `BC`
- **Kiểm chứng:** `v_B = 6,2117 in/s`, hợp góc `15°` với `BC` ⇒ `v_B·cos15° = 6,000 in/s`; `v_C·sin30° = 12(0,5) = 6,000 in/s` (khớp).

> **Giải thích Vì sao:** Hình chiếu vận tốc hai đầu `B` và `C` dọc theo phương thanh `BC` đều bằng đúng `6,000 in/s`.

**Đáp số:** `ω_AB = 1,24 rad/s (CCW)` *(thêm: `ω_BC = 2,20 rad/s (CCW)`)*.

> **Bẫy cần tránh:** Nhầm dấu thành phần `y` của **r_B/A** (`B` thấp hơn `A` nên âm) hoặc nhầm góc `30°` với phương đứng.

---

### Bài 6-8. Vòng đệm `C` trượt trên thanh cố định nghiêng `45°`
**Đề bài:** Cho biết thanh `AB` (`500 mm`, nghiêng `60°`) quay CW với `ω_AB = 4 rad/s`. Thanh `CB` (`350 mm`) đang nằm ngang ở thời điểm xét. Xác định vận tốc vòng đệm `C` (trượt dọc thanh nghiêng `45°`) và vận tốc góc thanh `CB`.

#### Bước 1 — Đọc đề, đổi đơn vị & xác định phương `v_C`
- Đổi sang mét (`SI`): `L_AB = 0,500 m`, `L_CB = 0,350 m`; **ω_AB** = `-4,00·k rad/s (CW)`.
- **r_B/A** = `0,2500·i + 0,4330·j (m)`; **r_C/B** = `-0,350·i (m)`.
- Vòng đệm `C` trượt dọc thanh nghiêng `45°`: **v_C** = `v_C·(cos45°·i + sin45°·j)`.

> **Giải thích Vì sao:** Giả sử `v_C` trượt **lên-phải dọc thanh `45°`**; nếu giải ra âm thì đổi ngược chiều xuống-trái.

#### Bước 2 — Tính `v_B` & lập phương trình song phẳng thanh `CB`
- **v_B** = `(-4·k) × (0,2500·i + 0,4330·j) = +1,7321·i - 1,0000·j (m/s)`.
- **v_C** = **v_B** + **ω_CB** × **r_C/B**.

> **Giải thích Vì sao:** Vì thanh `CB` nằm ngang nên **ω_CB** × **r_C/B** hoàn toàn nằm trên trục `y`, giúp chiếu `Ox` giải thẳng ra `v_C`.

#### Bước 3 — Bảng kê thành phần theo 2 trục `(Ox, Oy)`

| Số hạng | Phép tính véctơ | Trục `Ox (i)` | Trục `Oy (j)` |
| :--- | :--- | :--- | :--- |
| **`v_B`** | Độ lớn `2,00 m/s` | `+1,7321` | `-1,0000` |
| **`ω_CB × r_C/B`** | `ω_CB·k × (-0,350·i)` | `0` | `-0,350·ω_CB` |
| **Vế trái `v_C`** | Dọc thanh `45°` | `0,7071·v_C` | `0,7071·v_C` |

> **Giải thích Vì sao:** Có thể hiểu trực quan: thanh ngang `CB` không co giãn nên `v_Cx` bắt buộc bằng `v_Bx = 1,7321 m/s`.

#### Bước 4 — Giải từng phương trình
- Chiếu `Ox`: `0,7071·v_C = 1,7321 ⇒ v_C = 2,4495 ≈ 2,45 m/s` (lên-phải `45°`).
- Chiếu `Oy`: `1,7321 = -1,0000 - 0,350·ω_CB ⇒ ω_CB = -2,7321 / 0,350 = -7,806 ≈ -7,81 rad/s (CW)`.

> **Giải thích Vì sao:** Thế thẳng `0,7071·v_C = 1,7321` từ `Ox` sang `Oy` rất gọn; đầu `C` đi lên mạnh trong khi đầu `B` đi xuống nên thanh `CB` quay nhanh theo chiều **CW**.

#### Bước 5 — Kết luận & kiểm chứng chéo
- **Kiểm chứng:** `v_C = √6 = 2,4495 m/s`; `v_By - 0,35(-7,806) = -1 + 2,7321 = +1,7321 = v_Cy` (khớp).

> **Giải thích Vì sao:** Cả hai thành phần `Ox` và `Oy` của phương trình véctơ đều trùng khớp tuyệt đối.

**Đáp số:** `v_C = 2,45 m/s` (lên-phải `45°`); `ω_CB = 7,81 rad/s (CW)`.

> **Bẫy cần tránh:** Đặt sai dấu `x` của **r_C/B** (`C` nằm bên trái `B` nên phải là `-0,350·i`) hoặc quên đổi `mm` sang `m`.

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

### Bài 6-10. Cơ cấu thanh vuông góc (Tâm `I` trùng bản lề `A`)
**Đề bài:** Khi con chạy `C` ở vị trí như hình vẽ (`AB = 1,5 m` nghiêng `45°` lên-phải, `BC = 1,5 m` nghiêng `45°` xuống-phải, con chạy `C` trượt thẳng đứng), thanh nối `AB` quay CW với `ω_AB = 2 rad/s`. Xác định vận tốc của con chạy `C` tại thời điểm đó.

#### Bước 1 — Đọc đề, nhận xét góc vuông tại `B` & lập véctơ vị trí
- Hệ đơn vị: `SI (m, rad, s)`. `AB = BC = 1,50 m`, góc `ABC = 90°`.
- **ω_AB** = `-2,00·k rad/s (CW)`; **r_B/A** = `1,0607·i + 1,0607·j`; **r_C/B** = `1,0607·i - 1,0607·j (m)`.

> **Giải thích Vì sao:** Tam giác `ABC` vuông cân tại `B`, nên **v_B** (vuông góc `AB`) lại nằm đúng dọc theo thanh `BC`!

#### Bước 2 — Lập phương trình song phẳng thanh `BC` & tìm Tâm `I`
- Đường `⊥ v_B` chính là đường `AB`; đường `⊥ v_C` là đường nằm ngang `CA` ⇒ cắt nhau ngay tại **Tâm `I ≡ A`**.
- **v_B** = **ω_AB** × **r_B/A**; **v_C** = **v_B** + **ω_BC** × **r_C/B** (`v_C = v_Cy·j`).

> **Giải thích Vì sao:** Vì `I ≡ A` nên tại khoảnh khắc này thanh `BC` quay đúng bằng tốc độ góc của `AB` (`ω_BC = 2 rad/s` CW).

#### Bước 3 — Bảng kê các thành phần theo trục `Ox, Oy`

| Số hạng | Phép tính véctơ | Trục `Ox (i)` | Trục `Oy (j)` |
| :--- | :--- | :--- | :--- |
| **`v_B`** | `(-2·k) × (1,0607·i + 1,0607·j)` | `+2,1213` | `-2,1213` |
| **`ω_BC × r_C/B`** | `ω_BC·k × (1,0607·i - 1,0607·j)` | `+1,0607·ω_BC` | `+1,0607·ω_BC` |
| **Vế trái `v_C`** | Trượt thẳng đứng | `0` | `v_Cy` |

> **Giải thích Vì sao:** Cột **`Ox`** chỉ có 1 ẩn `ω_BC`, giải trước rồi thay xuống cột **`Oy`** ra ngay `v_Cy`.

#### Bước 4 — Giải hệ phương trình từng dòng
- Chiếu `Ox`: `0 = 2,1213 + 1,0607·ω_BC ⇒ ω_BC = -2,00 rad/s (CW)`.
- Chiếu `Oy`: `v_Cy = -2,1213 + 1,0607(-2,00) = -4,2426 ≈ -4,24 m/s`.

> **Giải thích Vì sao:** Dấu âm ở `v_Cy` cho biết con chạy `C` đang đi **thẳng đứng xuống dưới**.

#### Bước 5 — Kết luận & kiểm chứng bằng Tâm `I ≡ A`
- **Kiểm chứng Tâm `I ≡ A`:** `AC = 1,5√2 = 2,1213 m ⇒ v_C = ω_BC·AC = 2,00 × 2,1213 = 4,24 m/s` (khớp).

> **Giải thích Vì sao:** Khi nhận ra `I ≡ A`, bài này giải trắc nghiệm chỉ mất 5 giây: `v_C = 2 × 1,5√2 = 3√2 ≈ 4,24 m/s`.

**Đáp số:** `v_C = 4,24 m/s` (thẳng đứng hướng xuống); `ω_BC = 2,00 rad/s (CW)`.

> **Bẫy cần tránh:** Nhầm con chạy `C` đi lên hoặc quên `r_C/B,y` âm khi `C` thấp hơn `B`.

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
