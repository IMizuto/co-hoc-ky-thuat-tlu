# CHƯƠNG 5: ĐỘNG HỌC CHẤT ĐIỂM

> **Phạm vi:** Lý thuyết tổng hợp 4 mảng (Chuyển động thẳng, Chuyển động cong Đề-các 3D, Ném xiên, Hệ tọa độ tự nhiên `n-t`) + Lời giải chi tiết 9 bài PDF (`C5-1` → `C5-9`) môn **Cơ học Kỹ thuật – ĐH Thủy lợi (TLU)**. Toàn bộ đáp số đã được kiểm chứng bằng `scripts/verify_kinematics.py`.

---

## 1. Tóm tắt Lý thuyết & Bảng Chọn Công Thức Nhanh

### 1.1. Chuyển động thẳng (1 chiều `s`)
- **Định nghĩa vi phân:**
  - `v = ds/dt`
  - `a = dv/dt = d²s/dt²`
  - `a·ds = v·dv`
- **Bảng chọn công thức tích phân nhanh theo dữ kiện đề bài:**

| Đề bài cho | Công thức chọn ngay | Bước tiếp theo |
| :--- | :--- | :--- |
| `a = f(t)` | `∫(v₀→v) dv = ∫(0→t) a(t) dt` | Tìm `v(t)`, sau đó tích phân tiếp `s - s₀ = ∫(0→t) v(t) dt` |
| `a = f(v)` | `dt = dv / a(v)` hoặc `ds = (v·dv) / a(v)` | Lấy tích phân trực tiếp tránh qua `t` nếu đề hỏi quãng đường `s` |
| `a = f(s)` | `∫(v₀→v) v dv = ∫(s₀→s) a(s) ds` | `½·(v² - v₀²) = ∫(s₀→s) a(s) ds` |
| `a = a_c` (hằng số) | `v = v₀ + a_c·t`; `s = s₀ + v₀·t + ½·a_c·t²`; `v² = v₀² + 2·a_c·(s - s₀)` | Chỉ dùng khi `a` **không đổi**! Tuyệt đối **không dùng** khi `a` chứa `t, v, s` |

> **Phân biệt "Vị trí (`s`)" và "Quãng đường đi được (`S`)" (Bẫy kinh điển):**
> - **Vị trí (`s`)** là tọa độ đại số tại thời điểm `t` (có thể âm hoặc dương).
> - **Quãng đường (`S`)** là tổng chiều dài đường đi: phải giải `v(t) = 0` để tìm thời điểm chất điểm **đổi chiều chuyển động** `t_đảo`, rồi cộng `abs(s(t_đảo) - s(0)) + abs(s(t) - s(t_đảo))`.

### 1.2. Chuyển động cong trong Hệ tọa độ Đề-các `(x, y, z)`
- **Véctơ vị trí, vận tốc, gia tốc:**
  - **r** = `x·i + y·j + z·k`
  - **v** = `(dx/dt)·i + (dy/dt)·j + (dz/dt)·k`
  - **a** = `(d²x/dt²)·i + (d²y/dt²)·j + (d²z/dt²)·k`
- **Khi quỹ đạo cho dạng hàm `y = f(x)` hoặc `F(x,y) = 0`:** Dùng quy tắc đạo hàm hàm hợp (Chain Rule) theo thời gian `t`:
  - `d[f(x)]/dt = f'(x)·(dx/dt)`
  - `d[g(y)]/dt = g'(y)·(dy/dt)`
- **Chuyển động ném xiên (Bỏ qua sức cản không khí):**
  - Phương ngang (`a_x = 0`): `x = x₀ + (v₀·cos(θ))·t`
  - Phương đứng (`a_y = -g`, với `g = 9,81 m/s²` hoặc `32,2 ft/s²`):
    - `v_y = v₀·sin(θ) - g·t`
    - `y = y₀ + (v₀·sin(θ))·t - ½·g·t²`

### 1.3. Hệ tọa độ Tự nhiên `(n, t)`
Khi chất điểm đi trên đường cong có bán kính cong `ρ` tại điểm khảo sát:
- **Cách vẽ trục tự do `(n, t)`:**
  1. **Trục tiếp tuyến `+t`:** Tiếp xúc với quỹ đạo tại chất điểm và **hướng cùng chiều chuyển động** (cùng hướng với **v**).
  2. **Trục pháp tuyến `+n`:** Vuông góc với `+t` và **luôn hướng vào phần lõm của đường cong (về tâm cong `O'`)**.
- **Công thức thành phần:**
  - **v** = `v · u_t`, **a** = `a_t · u_t + a_n · u_n`
  - `a_t = dv/dt` *(tốc độ tăng độ lớn vận tốc)*
  - `a_n = v² / ρ ≥ 0`
  - `a = √(a_t² + a_n²)`
- Nếu biết góc `θ` giữa **a** và trục `+t`: `a_t = a·cos(θ)`, `a_n = a·sin(θ) ⇒ ρ = v² / a_n`.

---

## 2. Lời giải Chi tiết 9 Bài tập Chương 5 (PDF)

### Bài C5-1
**Đề bài:** Chất điểm chuyển động từ trạng thái đứng yên trên một đường thẳng có gia tốc `a = (2t - 6) m/s²` (`t` tính bằng giây). Khi `t = 6 s` vận tốc chất điểm bằng bao nhiêu, và vị trí của chất điểm ở đâu khi `t = 11 s`?

1. **Nhận dạng & Hệ trục:** Chuyển động thẳng biết `a(t)` (hàm bậc 1 theo `t`, **không phải** gia tốc đều). Điều kiện ban đầu: `t = 0 ⇒ v₀ = 0, s₀ = 0`.
2. **Tìm hàm vận tốc `v(t)`:**
   - `∫(0→v) dv = ∫(0→t) (2t - 6) dt ⇒ v(t) = t² - 6t (m/s)`
   - Tại `t = 6 s`: `v(6) = 6² - 6(6) = 0 m/s`
3. **Tìm hàm vị trí `s(t)`:**
   - `∫(0→s) ds = ∫(0→t) (t² - 6t) dt ⇒ s(t) = t³/3 - 3t² (m)`
   - Tại `t = 11 s`: `s(11) = 11³/3 - 3(11²) = 1331/3 - 363 = 242/3 = 80,67 m ≈ 80,7 m`
4. **Đáp số & Bẫy:** `v(6) = 0 m/s`; vị trí `s(11) = 80,7 m`. *(Lưu ý phân biệt: chất điểm đổi chiều tại `t = 6 s` với `s(6) = -36 m`, nên nếu đề hỏi **quãng đường đi được** thì đáp án là `abs(-36) + abs(80,67 - (-36)) = 152,67 ≈ 153 m` — bài này hỏi **vị trí** nên đáp án là `80,7 m`.)*

---

### Bài C5-2
**Đề bài:** Chất điểm có tốc độ ban đầu `v₀ = 27 m/s`, giảm tốc với gia tốc `a = -6t m/s²`. Xác định khoảng cách đi được của chất điểm cho đến khi nó dừng lại.

1. **Nhận dạng:** Chuyển động thẳng biết `a(t) = -6t`, `v(0) = 27 m/s`, `s(0) = 0`.
2. **Tìm thời điểm dừng lại (`v = 0`):**
   - `v(t) = 27 + ∫(0→t) (-6t) dt = 27 - 3t² (m/s)`
   - Chất điểm dừng lại khi `v = 0 ⇒ 27 - 3t² = 0 ⇒ t = 3 s` (nhận `t > 0`).
3. **Tìm khoảng cách đi được đến `t = 3 s`:**
   - `s(t) = ∫(0→t) (27 - 3t²) dt = 27t - t³ (m)`
   - `s(3) = 27(3) - 3³ = 81 - 27 = 54,0 m`
4. **Đáp số:** `s = 54,0 m` (trong khoảng `0 ≤ t ≤ 3 s`, `v ≥ 0` không đổi chiều nên khoảng cách đi được bằng đúng `s(3)`).

---

### Bài C5-3
**Đề bài:** Một chất điểm ban đầu đứng yên và nằm tại điểm `(3 ft, 2 ft, 5 ft)`, chịu gia tốc **a** = `{16t·i + 12t²·k} ft/s²`. Hãy xác định vị trí `(x, y, z)` tại `t = 1 s`.

1. **Nhận dạng & Hệ trục:** Chuyển động cong Đề-các 3D, đơn vị `ft`. Ban đầu `v_x0 = v_y0 = v_z0 = 0` và `(x₀, y₀, z₀) = (3, 2, 5) ft`.
2. **Tích phân từng trục tọa độ:**
   - **Trục `x`:** `a_x = 16t ⇒ v_x(t) = ∫(0→t) 16t dt = 8t² ⇒ x(t) = 3 + ∫(0→t) 8t² dt = 3 + (8/3)t³`.
   - **Trục `y`:** `a_y = 0 ⇒ v_y(t) = 0 ⇒ y(t) = 2 ft` (không đổi!).
   - **Trục `z`:** `a_z = 12t² ⇒ v_z(t) = ∫(0→t) 12t² dt = 4t³ ⇒ z(t) = 5 + ∫(0→t) 4t³ dt = 5 + t⁴`.
3. **Thay `t = 1 s`:**
   - `x(1) = 3 + (8/3)(1)³ = 5,67 ft`, `y(1) = 2,00 ft`, `z(1) = 5 + 1⁴ = 6,00 ft`
4. **Đáp số:** `(5,67; 2,00; 6,00) ft`.

> **Bẫy cần tránh:** Rất nhiều bạn quên cộng tọa độ ban đầu `(3, 2, 5)` nên cho `y = 0` và tính sai `x, z`.

---

### Bài C5-4
**Đề bài:** Vận tốc chất điểm cho bởi **v** = `{16t²·i + 4t³·j + (5t + 2)·k} m/s`. Biết tại `t = 0` chất điểm ở gốc tọa độ. Xác định độ lớn gia tốc và tọa độ vị trí `(x, y, z)` khi `t = 2 s`.

1. **Tính gia tốc bằng đạo hàm `a = dv/dt`:**
   - `a_x = d(16t²)/dt = 32t`, `a_y = d(4t³)/dt = 12t²`, `a_z = d(5t + 2)/dt = 5`
   - Tại `t = 2 s`: `a_x = 64 m/s²`, `a_y = 48 m/s²`, `a_z = 5 m/s²`:
     `a = √(64² + 48² + 5²) = √(4096 + 2304 + 25) = √6425 = 80,16 m/s² ≈ 80,2 m/s²`
2. **Tính tọa độ bằng tích phân `r(t) = ∫(0→t) v dt`:**
   - `x(t) = (16/3)t³ ⇒ x(2) = 128/3 = 42,67 m ≈ 42,7 m`
   - `y(t) = t⁴ ⇒ y(2) = 2⁴ = 16,0 m`
   - `z(t) = 2,5·t² + 2t ⇒ z(2) = 2,5(4) + 4 = 14,0 m`
3. **Đáp số:** `a = 80,2 m/s²`; vị trí `(42,7; 16,0; 14,0) m`.

---

### Bài C5-5
**Đề bài:** Tên lửa từ độ cao `40 m` đi vào quỹ đạo parabol `(y - 40)² = 160x (m)`. Thành phần vận tốc đứng không đổi `v_y = 180 m/s`. Xác định độ lớn vận tốc và gia tốc tên lửa khi đạt độ cao `y = 80 m`.

1. **Nhận dạng:** Cho phương trình quỹ đạo liên hệ `(x, y)` và `v_y = dy/dt = 180 m/s = hằng số ⇒ a_y = d²y/dt² = 0`. Dùng đạo hàm hai vế phương trình quỹ đạo theo `t`.
2. **Đạo hàm bậc 1 (Tìm `v_x`):**
   - `d[(y - 40)²]/dt = d(160x)/dt ⇒ 2(y - 40)·v_y = 160·v_x ⇒ v_x = (y - 40)·v_y / 80`
   - Tại `y = 80 m`:
     `v_x = (80 - 40) × 180 / 80 = 90,0 m/s`
     `v = √(v_x² + v_y²) = √(90² + 180²) = 90√5 = 201,25 m/s ≈ 201 m/s`
3. **Đạo hàm bậc 2 (Tìm `a_x`):**
   - Đạo hàm tiếp `v_x = (1/80)(y - 40)·v_y` theo `t` (chú ý `a_y = dv_y/dt = 0`):
     `a_x = (1/80)·[v_y·v_y + (y - 40)·a_y] = v_y² / 80 = 180² / 80 = 405 m/s²`
   - Vì `a_y = 0`: `a = √(a_x² + a_y²) = 405 m/s²`
4. **Đáp số:** `v = 201 m/s`; `a = 405 m/s²`.

---

### Bài C5-6
**Đề bài:** Xác định độ cao `h` trên tường mà anh lính chữa cháy phun nước tới được, biết `θ = 40°`, vận tốc nước tại mũi phun `v_C = 48 ft/s`, mũi phun cao `3 ft` so với mặt đất và cách tường `15 ft`.

1. **Bước 1 — Đọc đề & Chốt hệ đơn vị:** Toàn bộ dữ kiện dùng hệ Anh (`ft`, `ft/s`) ⇒ bắt buộc dùng **`g = 32,2 ft/s²`**!
2. **Bước 2 — Chọn gốc tọa độ:** Đặt gốc `O` trên mặt đất ngay dưới mũi phun `C`: `x₀ = 0`, `y₀ = 3 ft`, tường tại `x_A = 15 ft`.
   - `v_Cx = 48·cos(40°) = 36,770 ft/s`.
   - `v_Cy = 48·sin(40°) = 30,854 ft/s`.
3. **Bước 3 — Tìm thời gian tia nước bay tới tường & độ cao `h`:**
   - `x_A = v_Cx · t ⇒ t = 15 / (48·cos(40°)) = 0,40794 s`
   - `h = y₀ + v_Cy·t - ½·g·t² = 3 + 48·sin(40°)×(0,40794) - ½·(32,2)·(0,40794)²`
   - `h = 3 + 12,5865 - 2,6793 = 12,907 ft ≈ 12,9 ft`
4. **Kiểm chứng bằng phương trình quỹ đạo:** `h = 3 + 15·tan(40°) - (32,2 × 15²) / (2·(48·cos(40°))²) = 12,907 ft` (khớp tuyệt đối).
5. **Bẫy:** Lấy nhầm `g = 9,81` hoặc quên cộng chiều cao ban đầu `3 ft` của vòi phun!

---

### Bài C5-7
**Đề bài:** Máy bay phản lực có tốc độ `v = 400 ft/s` và gia tốc `a = 70 ft/s²` hợp với chiều chuyển động (tiếp tuyến `+t`) một góc `60°`. Xác định tốc độ tăng của vận tốc và bán kính cong quỹ đạo `ρ`.

1. **Vẽ hệ trục tự nhiên `(n, t)`:**
   - Trục `+t` dọc theo mũi máy bay (hướng của **v** = `400 ft/s`).
   - Trục `+n` vuông góc với `+t`, hướng sang phải vào tâm cong của cung tròn quỹ đạo.
   - Trên hình vẽ, **a** = `70 ft/s²` nằm giữa `+t` và `+n`, tạo với `+t` góc `60°`.
2. **Chiếu `a` lên `(t, n)`:**
   - Tốc độ tăng của vận tốc (gia tốc tiếp tuyến): `a_t = dv/dt = 70·cos(60°) = 35,0 ft/s²`
   - Gia tốc pháp tuyến: `a_n = 70·sin(60°) = 60,622 ft/s²`
3. **Tính bán kính cong `ρ`:**
   - `a_n = v² / ρ ⇒ ρ = v² / a_n = 400² / 60,622 = 2639,3 ft ≈ 2640 ft`
4. **Đáp số:** `a_t = dv/dt = 35,0 ft/s²`; `ρ = 2640 ft`.

---

### Bài C5-8
**Đề bài:** Đầu xe lửa tại `E` có vận tốc `v = 20 m/s` và gia tốc `a = 14 m/s²` hợp với phương chuyển động một góc `75°`. Xác định tốc độ tăng vận tốc và bán kính cong quỹ đạo `ρ`.

1. **Vẽ hệ trục tự nhiên `(n, t)` tại `E`:**
   - `+t` hướng theo chiều đầu tàu đi tới (`v = 20 m/s`).
   - `+n` hướng vuông góc vào tâm đường ray cong.
   - Véctơ **a** = `14 m/s²` hướng về phía trước-trong, hợp với `+t` góc `75°`.
2. **Tính toán:**
   - `a_t = dv/dt = 14·cos(75°) = 3,6235 m/s² ≈ 3,62 m/s²`
   - `a_n = 14·sin(75°) = 13,5230 m/s²`
   - `ρ = v² / a_n = 20² / 13,5230 = 29,579 m ≈ 29,6 m`
3. **Đáp số:** `a_t = dv/dt = 3,62 m/s²`; `ρ = 29,6 m`.

---

### Bài C5-9
**Đề bài:** Ô tô chạy trên đường cong bán kính `ρ = 300 m`. Vận tốc tăng đều từ `15 m/s` đến `27 m/s` trong `3 s`. Xác định độ lớn gia tốc tại thời điểm tốc độ của nó là `20 m/s`.

1. **Nhận dạng:** "Vận tốc tăng đều" ⇒ gia tốc tiếp tuyến `a_t` là hằng số!
2. **Tính hai thành phần gia tốc tại `v = 20 m/s`:**
   - `a_t = Δv / Δt = (27 - 15) / 3 = 4,00 m/s²`
   - `a_n = v² / ρ = 20² / 300 = 1,3333 m/s²`
3. **Độ lớn gia tốc toàn phần:**
   - `a = √(a_t² + a_n²) = √(4,00² + 1,3333²) = 4,2164 m/s² ≈ 4,22 m/s²`
4. **Đáp số:** `a = 4,22 m/s²`.

> **Bẫy cần tránh:** Không được lấy vận tốc cuối `27 m/s` để tính `a_n`; đề hỏi **tại thời điểm `v = 20 m/s`** nên phải thế `v = 20 m/s` vào `v² / ρ`.
