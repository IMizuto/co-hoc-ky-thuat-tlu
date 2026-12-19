# CHƯƠNG 6: ĐỘNG HỌC VẬT RẮN CHUYỂN ĐỘNG PHẲNG & CHUYỂN ĐỘNG PHỨC HỢP

> **Phạm vi:** Tài liệu bổ sung đầy đủ lý thuyết + 8 bài tập chuẩn TLU/Hibbeler cho **Chương 6** gồm: Chuyển động quay quanh trục cố định, Chuyển động song phẳng (Vận tốc, Tâm vận tốc tức thời IC, Gia tốc), và Chuyển động phức hợp của điểm (Gia tốc Coriolis). Toàn bộ số liệu đã kiểm chứng bằng `scripts/verify_kinematics.py`.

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
- **Trường hợp 3 (Bẫy hay gặp):** **v_A** ∥ **v_B** nhưng đường nối `AB` **không** vuông góc với phương vận tốc (hai đường vuông góc song song nhau, như Bài `6-5`).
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

## 2. Bộ 8 Bài Tập Chuẩn TLU / Hibbeler Chương 6 (Có Lời Giải Chi Tiết)

### Bài 6-1. Chuyển động quay quanh trục cố định
**Đề bài:** Một bánh đà bắt đầu tăng tốc từ vận tốc góc `ω₀ = 2 rad/s` với gia tốc góc không đổi `α = 3 rad/s²` trong thời gian `t = 4 s`. Tính:
- (a) Vận tốc góc `ω` và góc quay `θ` (theo radian và số vòng) sau `4 s`.
- (b) Vận tốc `v_P`, gia tốc tiếp tuyến `a_t`, gia tốc pháp tuyến `a_n` và độ lớn gia tốc `a_P` tại điểm `P` cách tâm quay `r = 0,25 m` ở thời điểm `t = 4 s`.

**Lời giải chi tiết:**
- **(a)** Vì `α = 3 rad/s²` không đổi:
  - `ω = ω₀ + α·t = 2 + 3(4) = 14,0 rad/s`
  - `θ = ω₀·t + ½·α·t² = 2(4) + ½·(3)·(4²) = 8 + 24 = 32,0 rad`
  - Số vòng quay: `N = θ / (2π) = 32 / (2π) = 5,093 ≈ 5,09 vòng`.
- **(b)** Tại điểm `P` (`r = 0,25 m`, `ω = 14 rad/s`, `α = 3 rad/s²`):
  - `v_P = ω·r = 14 × 0,25 = 3,50 m/s`
  - `a_t = α·r = 3 × 0,25 = 0,750 m/s²`, `a_n = ω²·r = 14² × 0,25 = 49,0 m/s²`
  - `a_P = √(a_t² + a_n²) = √(0,75² + 49²) = 49,01 m/s² ≈ 49,0 m/s²`

---

### Bài 6-2. Truyền động bánh răng ăn khớp ngoài & Trống tời
**Đề bài:** Bánh răng `A` (`r_A = 0,10 m`) khởi động từ trạng thái nghỉ (`ω_A0 = 0`) với gia tốc góc `α_A = 4 rad/s²` (quay CCW). Bánh răng `A` ăn khớp ngoài với bánh răng `B` (`r_B = 0,25 m`). Bánh răng `B` gắn đồng trục với trống tời `C` (`r_C = 0,15 m`) đang quấn dây nâng vật `M` thẳng đứng. Xác định `ω_B, α_B`, vận tốc `v_M` và gia tốc `a_M` của vật `M` tại `t = 3 s`.

**Lời giải chi tiết:**
1. **Động học bánh răng `A` tại `t = 3 s`:**
   - `ω_A = ω_A0 + α_A·t = 0 + 4(3) = 12,0 rad/s` (CCW)
2. **Điều kiện ăn khớp ngoài không trượt giữa `A` và `B`:**
   - `ω_B·r_B = ω_A·r_A ⇒ ω_B = 12,0 × (0,10 / 0,25) = 4,80 rad/s` (CW — ngược chiều `A`)
   - `α_B·r_B = α_A·r_A ⇒ α_B = 4,0 × (0,10 / 0,25) = 1,60 rad/s²` (CW)
3. **Vận tốc và gia tốc nâng vật `M` (trống `C` đồng trục với `B` nên `ω_C = ω_B`, `α_C = α_B`):**
   - `v_M = ω_C·r_C = 4,80 × 0,15 = 0,720 m/s` (hướng lên)
   - `a_M = α_C·r_C = 1,60 × 0,15 = 0,240 m/s²` (hướng lên)

> **Bẫy cần tránh:** Vật `M` chuyển động thẳng dọc theo dây cáp không giãn, nên gia tốc của `M` **chỉ bằng thành phần tiếp tuyến** `α_C·r_C` (không cộng `a_n = ω_C²·r_C` của điểm trên vành trống!).

---

### Bài 6-3. Bánh xe lăn không trượt trên sàn ngang
**Đề bài:** Một bánh xe bán kính `R = 0,30 m` lăn không trượt sang phải trên sàn ngang. Tại thời điểm khảo sát, tâm `O` có vận tốc `v_O = 3 m/s` và gia tốc `a_O = 1,5 m/s²` cùng hướng sang phải. Tính `ω, α` của bánh xe và xác định vận tốc, gia tốc tại: điểm cao nhất `A`, điểm tiếp xúc sàn `C`, và điểm biên phải `B` (cùng độ cao với `O`).

**Lời giải chi tiết:**
1. **Điều kiện lăn không trượt (bánh lăn sang phải ⇒ quay CW):**
   - `ω = v_O / R = 3 / 0,30 = 10,0 rad/s` (CW, **ω** = `-10·k`)
   - `α = a_O / R = 1,5 / 0,30 = 5,00 rad/s²` (CW, **α** = `-5·k`)
2. **Tại điểm tiếp xúc `C` (**r_C/O** = `-0,3·j`):**
   - Vận tốc: **v_C** = `3·i + (-10·k) × (-0,3·j) = 3·i - 3·i = 0` (điểm `C` chính là Tâm vận tốc tức thời `I`!).
   - Gia tốc: **a_C** = `1,5·i + (-5·k) × (-0,3·j) - 10²·(-0,3·j) = (1,5 - 1,5)·i + 30·j = +30,0·j m/s²` (**`30,0 m/s²` hướng thẳng lên!**).
3. **Tại đỉnh `A` (**r_A/O** = `+0,3·j`):**
   - **v_A** = `3·i + (-10·k) × (0,3·j) = 6,00·i m/s` (gấp đôi `v_O`).
   - **a_A** = `1,5·i + (-5·k) × (0,3·j) - 10²·(0,3·j) = 3,00·i - 30,0·j m/s² ⇒ a_A = √(3² + 30²) = 30,15 m/s² ≈ 30,1 m/s²`.
4. **Tại biên phải `B` (**r_B/O** = `+0,3·i`):**
   - **v_B** = `3·i + (-10·k) × (0,3·i) = 3·i - 3·j m/s ⇒ v_B = 3√2 = 4,24 m/s`.
   - **a_B** = `1,5·i + (-5·k) × (0,3·i) - 10²·(0,3·i) = -28,5·i - 1,5·j m/s² ⇒ a_B = √(28,5² + 1,5²) = 28,54 m/s² ≈ 28,5 m/s²`.

> **Bẫy kinh điển:** Rất nhiều sinh viên tưởng điểm tiếp xúc `C` đứng yên thì `a_C = 0`. Thực tế `v_C = 0` nhưng **`a_C = ω²·R = 30,0 m/s²` hướng thẳng đứng lên tâm `O`**!

---

### Bài 6-4. Tâm vận tốc tức thời (IC) — Thanh trượt tựa tường & sàn
**Đề bài:** Thanh `AB` dài `L = 2 m` có đầu `A` tựa vào tường thẳng đứng, đầu `B` trượt trên sàn ngang. Tại vị trí thanh hợp với sàn góc `θ = 30°`, đầu `B` trượt sang phải với vận tốc `v_B = 4 m/s`. Bằng phương pháp Tâm vận tốc tức thời, tìm `ω_AB`, vận tốc đầu `A` (`v_A`) và vận tốc trung điểm `M` của thanh (`v_M`).

1. **Vẽ hình xác định Tâm `I`:**
   ```text
   y (Tường)
   ^
   | A ---------> (vuông góc vA) -- I(sqrt(3), 1)
   | |\                            |
   | | \  M (trung điểm)           | (vuông góc vB)
   | |  \                          |
   +-|---\-------------------------+-----> x (Sàn)
     O    B ---> vB = 4 m/s
   ```
   - **v_A** hướng dọc tường xuống dưới ⇒ đường vuông góc với **v_A** qua `A` nằm ngang.
   - **v_B** hướng ngang sang phải ⇒ đường vuông góc với **v_B** qua `B` thẳng đứng.
   - Giao điểm `I` tạo thành hình chữ nhật `OAIB` có kích thước:
     - `r_B/I = OA = L·sin(30°) = 2(0,5) = 1,00 m`
     - `r_A/I = OB = L·cos(30°) = 2(√3/2) = √3 = 1,732 m`
     - `r_M/I = AB / 2 = 1,00 m` *(trung tuyến ứng cạnh huyền tam giác vuông `AIB`)*
2. **Tính `ω_AB`, `v_A`, `v_M`:**
   - Vì `B` đi sang phải quanh tâm `I` nằm phía trên `B`, thanh quay **ngược chiều kim đồng hồ (CCW)**:
     - `ω_AB = v_B / r_B/I = 4 / 1,00 = 4,00 rad/s` (CCW)
     - `v_A = ω_AB · r_A/I = 4 × √3 = 6,928 m/s ≈ 6,93 m/s` (hướng xuống)
     - `v_M = ω_AB · r_M/I = 4 × 1,00 = 4,00 m/s`
3. **Kiểm chứng chéo (Chiếu vận tốc lên trục thanh `AB`):** `v_A·sin(30°) = 2√3` và `v_B·cos(30°) = 2√3` (bằng nhau tuyệt đối).

---

### Bài 6-5. Cơ cấu Tay quay – Thanh truyền (Tâm `I` ở vô cực)
**Đề bài:** Tay quay `OA` dài `r = 0,20 m` quay đều CCW với `ω_OA = 10 rad/s`. Thanh truyền `AB` dài `L = 0,50 m` nối với piston `B` trượt trên đường ngang đi qua `O`. Xác định vận tốc góc `ω_AB` và vận tốc piston `v_B` ngay tại thời điểm tay quay `OA` dựng thẳng đứng lên trên (`θ_OA = 90°`).

**Lời giải chi tiết:**
1. **Tìm vận tốc khớp `A`:** `A` thuộc tay quay `OA` ở đỉnh cao nhất `(0; 0,2) m`:
   - `v_A = ω_OA · r = 10 × 0,20 = 2,00 m/s` (hướng ngang sang trái)
2. **Xác định Tâm `I` của thanh `AB`:**
   - **v_A** nằm ngang ⇒ đường vuông góc qua `A` là đường **thẳng đứng**.
   - Piston `B` trượt ngang trên trục qua `O` ⇒ **v_B** nằm ngang ⇒ đường vuông góc qua `B` cũng là đường **thẳng đứng**.
   - Hai đường vuông góc này **song song** với nhau và cách nhau `x_B = √(0,5² - 0,2²) = 0,4583 m ≠ 0`, nên Tâm `I` nằm ở **vô cực (`∞`)**!
3. **Kết luận ngay (và kiểm chứng bằng véctơ):**
   - Thanh `AB` đang **tịnh tiến tức thời**: `ω_AB = 0 rad/s`, `v_B = v_A = 2,00 m/s` (hướng sang trái).
   - *Kiểm chứng véctơ:* **v_B** = `(-2·i) + ω_AB·k × (x_B·i - 0,2·j) = (-2 + 0,2·ω_AB)·i + (ω_AB·x_B)·j`. Do `v_By = 0 ⇒ ω_AB = 0 ⇒ v_Bx = -2,00 m/s`.

---

### Bài 6-6. Gia tốc trong Chuyển động Song phẳng (Tiếp Bài 6-4)
**Đề bài:** Trong cấu hình của **Bài 6-4** (`L = 2 m`, `θ = 30°`, `ω_AB = 4 rad/s` CCW), biết đầu `B` kéo sang phải với vận tốc **không đổi** `v_B = 4 m/s` (`a_B = 0`). Xác định gia tốc góc `α_AB` và gia tốc đầu `A` (`a_A`).

**Lời giải chi tiết:**
1. **Hệ tọa độ `Oxy` (gốc `O` tại góc tường – sàn):**
   - `A(0, 1)`, `B(√3, 0)` ⇒ **r_A/B** = `-√3·i + 1·j (m)`.
   - Vì `A` chỉ trượt dọc trục đứng `Oy`, nên **a_A** = `a_Ay·j` (tức `a_Ax = 0`).
2. **Thiết lập phương trình gia tốc tương đối từ `B` sang `A`:**
   - **a_A** = **a_B** + **α_AB** × **r_A/B** - `ω_AB²`·**r_A/B**
   - Thay **a_B** = **0**, **α_AB** = `α_AB·k`, `ω_AB = 4 rad/s`:
     `0·i + a_Ay·j = α_AB·k × (-√3·i + j) - 16·(-√3·i + j)`
     `0·i + a_Ay·j = (-α_AB + 16√3)·i + (-√3·α_AB - 16)·j`
3. **Cân bằng từng thành phần:**
   - Chiếu lên `Ox`: `-α_AB + 16√3 = 0 ⇒ α_AB = 16√3 = 27,71 rad/s² ≈ 27,7 rad/s²` (**CCW**).
   - Chiếu lên `Oy`: `a_Ay = -√3·(16√3) - 16 = -48 - 16 = -64,0 m/s²` (**`64,0 m/s²` hướng xuống**).
4. **Kiểm chứng chéo (Đạo hàm ràng buộc hình học):** `x_B² + y_A² = L² ⇒ v_Bx² + x_B·a_Bx + v_Ay² + y_A·a_Ay = 0 ⇒ 4² + 0 + (-4√3)² + 1·a_Ay = 0 ⇒ a_Ay = -64,0 m/s²`.

---

### Bài 6-7. Chuyển động Phức hợp & Gia tốc Coriolis (Con trượt đi ra)
**Đề bài:** Thanh `OA` quay trong mặt phẳng ngang với vận tốc góc `ω = 4 rad/s` (CCW) và gia tốc góc `α = 2 rad/s²` (CCW). Tại thời điểm con trượt `M` cách tâm quay `O` một đoạn `r = 0,5 m`, nó đang trượt dọc thanh **đi ra xa `O`** với vận tốc tương đối `v_r = 1,5 m/s` và gia tốc tương đối `a_r = 3 m/s²`. Tính độ lớn vận tốc tuyệt đối `v_a` và gia tốc tuyệt đối `a_a` của con trượt `M`.

1. **Chọn hệ trục tự do gắn với thanh tại `M`:**
   - Trục **e_r**: dọc theo thanh `OM`, hướng ra xa `O`.
   - Trục **e_θ**: vuông góc thanh, hướng theo chiều quay **CCW**.
2. **Tính vận tốc tuyệt đối (`v_a = v_e + v_r`):**
   - **v_r** = `+1,5·e_r m/s`.
   - **v_e** = `ω·r·e_θ = 4(0,5)·e_θ = +2,00·e_θ m/s`.
   - `v_a = √(1,5² + 2,00²) = 2,50 m/s`
3. **Tính từng thành phần gia tốc (`a_a = a_e^n + a_e^t + a_r + a_C`):**
   - **a_e^n** = `-ω²·r·e_r = -4²·(0,5)·e_r = -8,00·e_r m/s²` (hướng về `O`).
   - **a_e^t** = `+α·r·e_θ = +2(0,5)·e_θ = +1,00·e_θ m/s²`.
   - **a_r** = `+3,00·e_r m/s²`.
   - **Gia tốc Coriolis:** độ lớn `a_C = 2·ω·v_r = 2(4)(1,5) = 12,0 m/s²`. Xoay **v_r** (`+e_r`) một góc `90°` theo chiều `ω` (CCW) ⇒ hướng theo **`+e_θ`**: **a_C** = `+12,0·e_θ m/s²`.
4. **Cộng theo hai trục `(e_r, e_θ)`:**
   - `a_a,r = 3,00 - 8,00 = -5,00 m/s²`, `a_a,θ = 1,00 + 12,0 = +13,0 m/s²`
   - `a_a = √((-5,00)² + 13,0²) = √194 = 13,93 m/s² ≈ 13,9 m/s²`

---

### Bài 6-8. Chuyển động Phức hợp & Coriolis (Hạt trượt vào tâm trên đĩa quay CW)
**Đề bài:** Một đĩa tròn phẳng quay đều **cùng chiều kim đồng hồ (CW)** với `ω = 5 rad/s` (`α = 0`). Hạt nhỏ `P` trượt thẳng đều dọc theo rãnh hướng tâm **đi vào phía tâm `O`** với `v_r = 2 m/s` (`a_r = 0`). Tại bán kính `r = 0,4 m`, xác định vận tốc tuyệt đối `v_a`, véctơ gia tốc Coriolis **a_C** và độ lớn gia tốc tuyệt đối `a_a`.

1. **Chọn trục gắn rãnh tại `P`:**
   - **e_r** hướng từ `O` ra ngoài; **e_θ** hướng **CCW**. Lúc xét lấy **e_r ≡ i**, **e_θ ≡ j**, nên **ω** = `-5·k rad/s` (do quay CW) và **v_r** = `-2·i m/s` (do đi vào `O`).
2. **Vận tốc tuyệt đối:**
   - **v_e** = **ω** × `(r·i) = (-5·k) × (0,4·i) = -2,00·j m/s` (hướng theo chiều quay CW).
   - **v_a** = `-2·i - 2·j m/s ⇒ v_a = √((-2)² + (-2)²) = 2√2 = 2,83 m/s`.
3. **Gia tốc Coriolis & Gia tốc toàn phần:**
   - **a_e^n** = `-ω²·r·i = -25(0,4)·i = -10,0·i m/s²`; **a_e^t** = **0**; **a_r** = **0**.
   - **Coriolis theo quy tắc xoay `90°`:** Véctơ **v_r** hướng **vào tâm** (`-i`). Xoay **v_r** đi `90°` theo chiều **CW** ⇒ mũi tên chỉ thẳng **lên trên (`+j`)**!
     **a_C** = `2(-5·k) × (-2·i) = +20,0·j m/s²`
   - Tổng hợp gia tốc tuyệt đối:
     **a_a** = `-10,0·i + 20,0·j m/s² ⇒ a_a = √((-10)² + 20²) = 10√5 = 22,36 m/s² ≈ 22,4 m/s²`

> **Ghi nhớ nhanh:** Đảo chiều quay (`CCW ↔ CW`) **hoặc** đảo chiều trượt (`ra ↔ vào`) thì **a_C** đảo chiều. Ở Bài `6-8` **cả hai cùng đảo** (quay CW và trượt vào tâm), nên **a_C** lại hướng theo `+j`! Luôn dùng quy tắc xoay `90°` hoặc tích có hướng 3D để không bao giờ đoán mò.
