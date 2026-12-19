# CHƯƠNG 5: ĐỘNG HỌC CHẤT ĐIỂM

> **Phạm vi:** Lý thuyết tổng hợp 4 mảng (Chuyển động thẳng, Chuyển động cong Đề-các 3D, Ném xiên, Hệ tọa độ tự nhiên `n-t`) + Lời giải chi tiết 9 bài PDF (`C5-1` → `C5-9`) theo chuẩn **5 bước × 2 lớp** môn **Cơ học Kỹ thuật – ĐH Thủy lợi (TLU)**. Toàn bộ đáp số đã được kiểm chứng bằng `scripts/verify_kinematics.py`.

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

## 2. Lời giải Chi tiết 9 Bài tập Chương 5 (5 Bước × 2 Lớp)

### Bài C5-1
**Đề bài:** Chất điểm chuyển động từ trạng thái đứng yên trên một đường thẳng có gia tốc `a = (2t - 6) m/s²` (`t` tính bằng giây). Khi `t = 6 s` vận tốc chất điểm bằng bao nhiêu, và vị trí của chất điểm ở đâu khi `t = 11 s`?

#### Bước 1 — Đọc đề, chốt hệ đơn vị & điều kiện ban đầu
- Hệ đơn vị: `SI (m, s)`. Quy luật gia tốc: `a(t) = 2t - 6 (m/s²)`.
- Điều kiện đầu (`t = 0`): `v₀ = 0 m/s`, `s₀ = 0 m`.
- Yêu cầu: `v(6) = ?`, vị trí `s(11) = ?`.

> **Giải thích Vì sao:** Cụm từ **"từ trạng thái đứng yên"** cho ta `v₀ = 0`. Khi đề không cho mốc xuất phát khác, chọn gốc tọa độ trùng vị trí ban đầu để `s₀ = 0`.

#### Bước 2 — Nhận dạng chuyển động & chọn phương pháp giải
- Vì `a = 2t - 6` phụ thuộc vào thời gian `t` nên đây là **chuyển động thẳng biến đổi không đều**.
- Chọn trục tọa độ `+s` cùng chiều dương khảo sát và dùng **tích phân xác định theo `t`**: tích phân bậc 1 để tìm `v(t)`, sau đó tích phân tiếp để tìm `s(t)`.

> **Giải thích Vì sao:** Tuyệt đối **không** dùng công thức `v = v₀ + a·t` hay `s = ½·a·t²` vì gia tốc thay đổi liên tục theo `t` (tại `t = 0` là `-6 m/s²`, tại `t = 3 s` là `0`, tại `t = 6 s` là `+6 m/s²`).

#### Bước 3 — Bảng kê đại lượng động học & công thức gốc

| Đại lượng | Quan hệ vi tích phân | Cận lấy tích phân | Hàm kết quả |
| :--- | :--- | :--- | :--- |
| **Gia tốc `a(t)`** | Cho sẵn theo `t` | — | `2t - 6 (m/s²)` |
| **Vận tốc `v(t)`** | `∫dv = ∫a(t)·dt` | `v: 0 → v; t: 0 → t` | `t² - 6t (m/s)` |
| **Vị trí `s(t)`** | `∫ds = ∫v(t)·dt` | `s: 0 → s; t: 0 → t` | `t³/3 - 3t² (m)` |

> **Giải thích Vì sao:** Lập bảng tích phân giúp thấy rõ sự nhất quán của cận lấy tích phân `(0 → t)`. Nếu `v₀` hoặc `s₀` khác `0` thì cận dưới sẽ là `v₀, s₀` và cộng trực tiếp vào vế phải.

#### Bước 4 — Thiết lập phương trình, thế số & biến đổi từng dòng
- `v(t) = ∫(0→t) (2t - 6)·dt = [t² - 6t](0→t) = t² - 6t (m/s)`
- Tại `t = 6 s`: `v(6) = 6² - 6(6) = 36 - 36 = 0 m/s`
- `s(t) = ∫(0→t) (t² - 6t)·dt = t³/3 - 3t² (m)`
- Tại `t = 11 s`: `s(11) = 11³/3 - 3(11²) = 1331/3 - 363 = (1331 - 1089)/3 = 242/3 = 80,667 ≈ 80,7 m`

> **Giải thích Vì sao:** Quy đồng mẫu `3` trước khi chia (`363 = 1089/3`, `1331 - 1089 = 242`) để giữ độ chính xác tuyệt đối, ra `80,667` rồi mới làm tròn 3 chữ số có nghĩa là **80,7 m**.

#### Bước 5 — Kết luận, phân biệt Vị trí / Quãng đường & kiểm chứng chéo
- **Kiểm chứng đạo hàm ngược:** `ds/dt = t² - 6t = v(t)`; `dv/dt = 2t - 6 = a(t)` (khớp).
- **Lưu ý thêm (Quãng đường):** `s(6) = 216/3 - 108 = -36,0 m ⇒ S = abs(-36) + abs(80,667 - (-36)) = 152,67 ≈ 153 m`.

> **Giải thích Vì sao:** Trong khoảng `0 < t < 6 s`, `v(t) < 0` nên chất điểm đi lùi đến `s = -36 m` rồi đổi chiều tiến về `+80,7 m`. Đề hỏi **vị trí** nên đáp số là **80,7 m** (không phải 153 m).

**Đáp số:** `v(6) = 0 m/s`; vị trí `s(11) = 80,7 m`.

> **Bẫy cần tránh:** Nhầm lẫn giữa Vị trí (`80,7 m`) và Tổng quãng đường (`153 m`).

---

### Bài C5-2
**Đề bài:** Chất điểm có tốc độ ban đầu `v₀ = 27 m/s`, giảm tốc với gia tốc `a = -6t m/s²`. Xác định khoảng cách đi được của chất điểm cho đến khi nó dừng lại.

#### Bước 1 — Đọc đề, chốt hệ đơn vị & điều kiện ban đầu
- Hệ đơn vị: `SI (m, s)`. Gia tốc: `a(t) = -6t (m/s²)`.
- Điều kiện đầu (`t = 0`): `v₀ = +27 m/s`, `s₀ = 0 m`.
- Điều kiện dừng lại: `v(t_dừng) = 0 ⇒` tìm `s(t_dừng)`.

> **Giải thích Vì sao:** Chọn chiều dương `+s` trùng chiều vận tốc ban đầu để `v₀ = +27 m/s > 0`. Dấu trừ trong `a = -6t` thể hiện chất điểm đang bị phanh (giảm tốc).

#### Bước 2 — Nhận dạng chuyển động & chọn phương pháp giải
- Gia tốc `a(t) = -6t` thay đổi theo `t` nên không phải chuyển động chậm dần đều.
- Bắt buộc lấy tích phân `a(t)` để tìm `v(t)`, giải `v(t) = 0` ra thời điểm dừng `t_dừng`, rồi tích phân `v(t)` để tính `s(t_dừng)`.

> **Giải thích Vì sao:** Nếu vội dùng `v² - v₀² = 2·a·s` sẽ không biết thay `a` nào vì gia tốc biến thiên tuyến tính theo thời gian.

#### Bước 3 — Bảng kê đại lượng động học & công thức gốc

| Đại lượng | Công thức tích phân | Hằng số / Cận đầu | Biểu thức tổng quát |
| :--- | :--- | :--- | :--- |
| **Vận tốc `v(t)`** | `v - v₀ = ∫(0→t) (-6t)·dt` | `v₀ = 27 m/s` | `27 - 3t² (m/s)` |
| **Vị trí `s(t)`** | `s - s₀ = ∫(0→t) v(t)·dt` | `s₀ = 0 m` | `27t - t³ (m)` |

> **Giải thích Vì sao:** Đừng quên cộng vận tốc ban đầu `v₀ = 27 m/s` ở vế phải khi tính `v(t)`; quên số hạng này sẽ làm vận tốc âm ngay từ đầu.

#### Bước 4 — Thiết lập phương trình, thế số & biến đổi từng dòng
- `v(t) = 27 + ∫(0→t) (-6t)·dt = 27 - 3t² (m/s)`
- Cho `v = 0`: `27 - 3t² = 0 ⇒ t² = 27/3 = 9 ⇒ t = 3,00 s` (chọn `t > 0`)
- `s(t) = ∫(0→t) (27 - 3t²)·dt = 27t - t³ (m)`
- Thay `t = 3 s`: `s(3) = 27(3) - 3³ = 81 - 27 = 54,0 m`

> **Giải thích Vì sao:** Nghiệm `t = -3 s` bị loại vì thời gian vật lý xét từ `t ≥ 0`. Tích phân của `-3t²` đúng bằng `-t³` (đạo hàm lại `-3t²`).

#### Bước 5 — Kết luận, kiểm tra dấu vận tốc & kiểm chứng chéo
- **Kiểm tra đổi chiều:** Với `0 ≤ t < 3 s`, `v(t) = 27 - 3t² > 0` (không đổi chiều) ⇒ `S = s(3) = 54,0 m`.
- **Kiểm chứng đạo hàm ngược:** `ds/dt = 27 - 3t² = v(t)`; `dv/dt = -6t = a(t)` (khớp).

> **Giải thích Vì sao:** Vì vận tốc luôn dương suốt quá trình `0 ≤ t < 3 s` rồi mới chạm `0` tại `t = 3 s`, chất điểm không quay đầu nên khoảng cách đi được bằng đúng tọa độ `s(3) = 54,0 m`.

**Đáp số:** `s = 54,0 m`.

> **Bẫy cần tránh:** Không được áp dụng công thức `v² - v₀² = 2·a·s` vì gia tốc không phải hằng số.

---

### Bài C5-3
**Đề bài:** Một chất điểm ban đầu đứng yên và nằm tại điểm `(3 ft, 2 ft, 5 ft)`, chịu gia tốc **a** = `{16t·i + 12t²·k} ft/s²`. Hãy xác định vị trí `(x, y, z)` tại `t = 1 s`.

#### Bước 1 — Đọc đề, chốt hệ đơn vị & điều kiện ban đầu
- Hệ đơn vị: `US Customary (ft, s)` — giữ nguyên đơn vị `ft` (bài không cần `g`).
- Vị trí đầu (`t = 0`): `(x₀, y₀, z₀) = (3, 2, 5) ft`.
- Vận tốc đầu (`t = 0`): `v_x0 = v_y0 = v_z0 = 0`.

> **Giải thích Vì sao:** Chú ý véctơ gia tốc **không có thành phần `j`**, nghĩa là `a_y = 0`. Tọa độ ban đầu `(3, 2, 5) ft` là hằng số tích phân bắt buộc phải cộng vào ở mỗi trục.

#### Bước 2 — Nhận dạng chuyển động & tách 3 trục Đề-các độc lập
- Trong hệ tọa độ Đề-các 3D `(Oxyz)`, chuyển động theo 3 trục là **hoàn toàn độc lập**.
- Tách véctơ **a** thành 3 phương trình vô hướng theo `x, y, z` và tích phân hai lần từng trục theo `t`.

> **Giải thích Vì sao:** Tách 3 phương trình giúp tránh nhầm lẫn hệ số giữa `i, j, k` và đảm bảo không bỏ sót thành phần `y` tưởng như "biến mất" trong đề.

#### Bước 3 — Bảng kê 3 trục tọa độ & quy luật tích phân

| Trục | `a(t) (ft/s²)` | `v(t) = v₀ + ∫a·dt (ft/s)` | Tọa độ đầu | Hàm tọa độ `(ft)` |
| :--- | :--- | :--- | :--- | :--- |
| **`x (i)`** | `16t` | `8t²` | `x₀ = 3` | `3 + (8/3)t³` |
| **`y (j)`** | `0` | `0` | `y₀ = 2` | `2` |
| **`z (k)`** | `12t²` | `4t³` | `z₀ = 5` | `5 + t⁴` |

> **Giải thích Vì sao:** Nhìn bảng thấy ngay: ở trục `y`, gia tốc và vận tốc đầu đều bằng `0` nhưng chất điểm vẫn đứng cố định tại mặt phẳng `y = 2 ft` chứ không phải `y = 0`.

#### Bước 4 — Thiết lập phương trình, thế số & biến đổi từng dòng
- `v_x = ∫(0→t) 16t·dt = 8t² ⇒ x(t) = 3 + ∫(0→t) 8t²·dt = 3 + (8/3)t³`
- `v_y = 0 ⇒ y(t) = 2 + 0 = 2,00 ft`
- `v_z = ∫(0→t) 12t²·dt = 4t³ ⇒ z(t) = 5 + ∫(0→t) 4t³·dt = 5 + t⁴`
- Tại `t = 1 s`: `x(1) = 3 + (8/3)(1³) = 17/3 = 5,667 ≈ 5,67 ft`; `y(1) = 2,00 ft`; `z(1) = 5 + 1⁴ = 6,00 ft`.

> **Giải thích Vì sao:** Với `t = 1 s`, lũy thừa của `1` vẫn bằng `1` nên kiểm tra phân số `3 + 8/3 = 17/3 = 5,667 ft` rất nhanh trước khi làm tròn `5,67 ft`.

#### Bước 5 — Kết luận & kiểm chứng chéo bằng đạo hàm ngược
- **Kiểm chứng đạo hàm:** `dx/dt = 8t² ⇒ d²x/dt² = 16t`; `dy/dt = 0 ⇒ d²y/dt² = 0`; `dz/dt = 4t³ ⇒ d²z/dt² = 12t²` (khớp).
- **Kiểm tra `t = 0`:** `(x(0), y(0), z(0)) = (3; 2; 5) ft` (đúng giả thiết).

> **Giải thích Vì sao:** Đạo hàm ngược 2 lần kiểm tra hệ số và thay `t = 0` kiểm tra hằng số tích phân — hai phép thử mất chưa tới 5 giây nhưng loại sạch lỗi số học.

**Đáp số:** `(x, y, z) = (5,67; 2,00; 6,00) ft`.

> **Bẫy cần tránh:** Rất nhiều bạn quên cộng tọa độ ban đầu `(3, 2, 5)` nên cho `y = 0` và tính sai `x, z`.

---

### Bài C5-4
**Đề bài:** Vận tốc chất điểm cho bởi **v** = `{16t²·i + 4t³·j + (5t + 2)·k} m/s`. Biết tại `t = 0` chất điểm ở gốc tọa độ. Xác định độ lớn gia tốc và tọa độ vị trí `(x, y, z)` khi `t = 2 s`.

#### Bước 1 — Đọc đề, chốt hệ đơn vị & điều kiện ban đầu
- Hệ đơn vị: `SI (m, s)`. Cho sẵn: **v**`(t) = {16t²·i + 4t³·j + (5t + 2)·k} m/s`.
- Vị trí đầu (`t = 0`): `(x₀, y₀, z₀) = (0, 0, 0) m`.
- Thời điểm xét: `t = 2 s ⇒` tìm độ lớn `a` và `(x, y, z)`.

> **Giải thích Vì sao:** Đề bài cho **vận tốc v(t)** (nằm ở "bậc giữa"): muốn đi lên gia tốc **a** thì **đạo hàm**, muốn đi xuống tọa độ **r** thì **tích phân**.

#### Bước 2 — Nhận dạng & chọn phương pháp tách trục 3D
- Tách véctơ **v**`(t)` thành 3 thành phần Đề-các độc lập: lấy `a_i = dv_i/dt` để tìm gia tốc, lấy `r_i = ∫(0→t) v_i·dt` để tìm vị trí, rồi tổng hợp độ lớn `a = √(a_x² + a_y² + a_z²)`.

> **Giải thích Vì sao:** Dùng hai chiều tính toán ngược nhau (đạo hàm vs. tích phân) trong cùng một bài rất dễ nhầm ở hạng tử `5t + 2`, nên bắt buộc tách bảng rõ ràng ở Bước 3.

#### Bước 3 — Bảng kê 3 thành phần (Đạo hàm ↔ Tích phân)

| Trục | `a(t) = dv/dt (m/s²)` | `v(t)` đề cho `(m/s)` | `r(t) = ∫v·dt (m)` | Tại `t = 2 s` |
| :--- | :--- | :--- | :--- | :--- |
| **`x (i)`** | `32t` | `16t²` | `(16/3)t³` | `a_x = 64; x = 42,67` |
| **`y (j)`** | `12t²` | `4t³` | `t⁴` | `a_y = 48; y = 16,00` |
| **`z (k)`** | `5` | `5t + 2` | `2,5t² + 2t` | `a_z = 5; z = 14,00` |

> **Giải thích Vì sao:** So sánh cột `a(t)` và `r(t)` của trục `z`: đạo hàm `(5t + 2)` mất số `2` chỉ còn `5`; tích phân `(5t + 2)` sinh thêm `+2t` thành `2,5t² + 2t`.

#### Bước 4 — Thiết lập phương trình, thế số & biến đổi từng dòng
- Tại `t = 2 s`: `a_x = 32(2) = 64 m/s²`; `a_y = 12(2²) = 48 m/s²`; `a_z = 5 m/s²`.
- `a = √(64² + 48² + 5²) = √(4096 + 2304 + 25) = √6425 = 80,156 ≈ 80,2 m/s²`.
- `x(2) = (16/3)(2³) = 128/3 = 42,667 ≈ 42,7 m`.
- `y(2) = 2⁴ = 16,0 m`; `z(2) = 2,5(2²) + 2(2) = 10 + 4 = 14,0 m`.

> **Giải thích Vì sao:** Mẹo nhẩm nhanh kiểm tra: `(64; 48) = 16 × (4; 3)` nên `√(64² + 48²) = 80`. Cộng thêm thành phần vuông góc nhỏ `a_z = 5` thì `a = √(80² + 5²) = √6425 ≈ 80,2 m/s²`.

#### Bước 5 — Kết luận & kiểm chứng chéo
- **Kiểm chứng chéo:** `d[(16/3)t³]/dt = 16t²`; `d[t⁴]/dt = 4t³`; `d[2,5t² + 2t]/dt = 5t + 2` (khớp **v**).

> **Giải thích Vì sao:** Kiểm tra nhanh thêm điều kiện `t = 0`: `(x(0), y(0), z(0)) = (0, 0, 0)` đúng gốc tọa độ đề bài yêu cầu.

**Đáp số:** `a = 80,2 m/s²`; `(x, y, z) = (42,7; 16,0; 14,0) m`.

> **Bẫy cần tránh:** Đạo hàm `(5t + 2)` ra `5`, còn tích phân ra `2,5t² + 2t` — không nhầm lẫn chiều phép tính.

---

### Bài C5-5
**Đề bài:** Tên lửa từ độ cao `40 m` đi vào quỹ đạo parabol `(y - 40)² = 160x (m)`. Thành phần vận tốc đứng không đổi `v_y = 180 m/s`. Xác định độ lớn vận tốc và gia tốc tên lửa khi đạt độ cao `y = 80 m`.

#### Bước 1 — Đọc đề, chốt hệ đơn vị & dữ kiện ràng buộc
- Hệ đơn vị: `SI (m, s)`. Quỹ đạo: `(y - 40)² = 160x`.
- Vận tốc đứng không đổi: `dy/dt = v_y = 180 m/s ⇒ d²y/dt² = a_y = 0 m/s²`.
- Vị trí xét: `y = 80 m ⇒ x = (80 - 40)² / 160 = 10,0 m`.

> **Giải thích Vì sao:** Vì thành phần vận tốc đứng `v_y` **không đổi** theo thời gian nên đạo hàm bậc hai `a_y = dv_y/dt = 0`. Tuy vậy tên lửa vẫn đang bẻ cong sang phải nên `v_x` và `a_x` chắc chắn khác `0`.

#### Bước 2 — Nhận dạng & chọn phương pháp đạo hàm hàm hợp (Chain Rule)
- Đề cho phương trình liên hệ hình học `F(x, y) = 0` chứ không cho `x(t), y(t)` riêng rẽ.
- Áp dụng **quy tắc đạo hàm hàm hợp (Chain Rule)** hai vế theo `t`: bậc 1 liên hệ `(v_x, v_y)`, bậc 2 liên hệ `(a_x, a_y)`.

> **Giải thích Vì sao:** Giữ rõ nhân tử `dy/dt = v_y` và `dx/dt = v_x` giúp ta không bao giờ quên đạo hàm lớp trong khi đạo hàm `(y - 40)²`.

#### Bước 3 — Bảng kê các thành phần vận tốc & gia tốc

| Thành phần | Biểu thức tổng quát | Giá trị tại `y = 80 m` | Đơn vị |
| :--- | :--- | :--- | :--- |
| **`v_y (dy/dt)`** | Hằng số (đề bài) | `180,0` | `m/s` |
| **`v_x (dx/dt)`** | `(y - 40)·v_y / 80` | `90,0` | `m/s` |
| **`a_y (d²y/dt²)`** | `dv_y/dt = 0` | `0` | `m/s²` |
| **`a_x (d²x/dt²)`** | `[v_y² + (y - 40)·a_y] / 80` | `405,0` | `m/s²` |

> **Giải thích Vì sao:** Chú ý phép đạo hàm tích ở bước tìm `a_x`: `d[(y - 40)·v_y]/dt = v_y·v_y + (y - 40)·a_y`. Dù `a_y = 0` nhưng số hạng `v_y²` vẫn còn nguyên.

#### Bước 4 — Thiết lập phương trình, thế số & biến đổi từng dòng
- Đạo hàm bậc 1: `2(y - 40)·v_y = 160·v_x ⇒ v_x = (y - 40)·v_y / 80`.
- Tại `y = 80 m`: `v_x = (80 - 40) × 180 / 80 = 90,0 m/s`.
- Độ lớn `v = √(v_x² + v_y²) = √(90² + 180²) = √40500 = 201,25 ≈ 201 m/s`.
- Đạo hàm bậc 2: `a_x = (1/80)·[v_y² + (y - 40)·a_y] = (180² + 0) / 80 = 32400 / 80 = 405 m/s²`.
- Độ lớn `a = √(405² + 0²) = 405 m/s²`.

> **Giải thích Vì sao:** Khi tên lửa lên cao, `v_y = 180 m/s` không đổi nhưng độ dốc parabol thoai thoải dần, nên thành phần vận tốc ngang `v_x` phải tăng tốc liên tục với gia tốc `a_x = 405 m/s²`.

#### Bước 5 — Kết luận & kiểm chứng chéo bằng tiếp tuyến quỹ đạo
- **Kiểm chứng hướng tiếp tuyến:** Từ `x = (y - 40)² / 160 ⇒ dx/dy = (y - 40)/80 = 40/80 = 0,5`.
- Tỷ số vận tốc: `v_x / v_y = 90 / 180 = 0,5` (véctơ **v** tiếp xúc đúng parabol).

> **Giải thích Vì sao:** Véctơ vận tốc luôn tiếp tuyến với quỹ đạo nên `v_x/v_y` bắt buộc phải bằng `dx/dy` tại `y = 80 m`. Kết quả đều ra đúng `0,5`.

**Đáp số:** `v = 201 m/s`; `a = 405 m/s²`.

> **Bẫy cần tránh:** Quên nhân hệ số `2` hoặc quy tắc hàm hợp khi đạo hàm `(y - 40)²` theo thời gian `t`.

---

### Bài C5-6
**Đề bài:** Xác định độ cao `h` trên tường mà anh lính chữa cháy phun nước tới được, biết `θ = 40°`, vận tốc nước tại mũi phun `v_C = 48 ft/s`, mũi phun cao `3 ft` so với mặt đất và cách tường `15 ft`.

#### Bước 1 — Đọc đề, chốt hệ đơn vị Anh (`g = 32,2 ft/s²`) & điều kiện đầu
- Hệ đơn vị: **US Customary (`ft, s`) ⇒ bắt buộc dùng `g = 32,2 ft/s²`**.
- Tọa độ mũi phun `C` (gốc `O` ở mặt đất ngay dưới `C`): `x₀ = 0`, `y₀ = 3,00 ft`.
- Vị trí tường `A`: `x_A = 15,0 ft`, `y_A = h = ? (ft)`.

> **Giải thích Vì sao:** Đây là bẫy kinh điển nhất khi thi: đề cho `ft` và `ft/s` mà lấy nhầm `g = 9,81` sẽ sai toàn bộ đáp số! Đặt gốc `O` dưới mặt đất giúp `y_A` tính ra chính là độ cao `h` so với mặt đất.

#### Bước 2 — Nhận dạng chuyển động ném xiên & chọn hệ trục `Oxy`
- Bỏ qua sức cản không khí, tia nước là **chuyển động ném xiên** với `a_x = 0` (thẳng đều theo phương ngang) và `a_y = -g = -32,2 ft/s²` (rơi tự do theo phương đứng).
- Dùng hệ trục vuông góc `+x` hướng sang tường, `+y` hướng thẳng đứng lên.

> **Giải thích Vì sao:** Hai phương ngang và đứng hoàn toàn độc lập, liên kết với nhau duy nhất qua thời gian bay `t`. Tìm `t` từ phương ngang rồi thế ngay vào phương đứng.

#### Bước 3 — Bảng kê thông số chiếu vận tốc & phương trình theo trục

| Trục | Tọa độ đầu | Vận tốc đầu `(ft/s)` | Gia tốc `(ft/s²)` | Phương trình chuyển động |
| :--- | :--- | :--- | :--- | :--- |
| **Ngang `Ox`** | `x₀ = 0` | `48·cos(40°) = 36,770` | `a_x = 0` | `x = 36,770·t` |
| **Đứng `Oy`** | `y₀ = 3,00` | `48·sin(40°) = 30,854` | `a_y = -32,2` | `y = 3 + 30,854·t - 16,1·t²` |

> **Giải thích Vì sao:** Góc `40°` kề phương ngang nên thành phần ngang dùng `cos(40°)`, thành phần đứng dùng `sin(40°)`. Giữ ít nhất 5 chữ số có nghĩa cho `v_Cx, v_Cy` để tránh sai số tích lũy khi bình phương `t`.

#### Bước 4 — Thiết lập phương trình, thế số & biến đổi từng dòng
- Phương ngang (`x_A = 15 ft`): `t = 15 / (48·cos(40°)) = 15 / 36,7701 = 0,40794 s`
- Phương đứng: `h = y₀ + (v_C·sin(40°))·t - ½·g·t²`
- `h = 3 + 30,8538(0,40794) - ½·(32,2)·(0,40794)²`
- `h = 3 + 12,5865 - 2,6793 = 12,907 ≈ 12,9 ft`

> **Giải thích Vì sao:** Ý nghĩa 3 số hạng: `3 ft` là độ cao xuất phát của mũi phun, `+12,59 ft` là phần tia nước bay vọt lên nếu không có trọng lực, và `-2,68 ft` là độ tụt xuống do trọng lực kéo trong `0,408 s`.

#### Bước 5 — Kết luận & kiểm chứng chéo bằng phương trình quỹ đạo
- **Kiểm chứng quỹ đạo `y(x)`:** `h = 3 + x·tan(θ) - (g·x²) / [2·(v_C·cos(θ))²]`
- `h = 3 + 15·tan(40°) - (32,2 × 15²) / [2·(36,7701)²] = 3 + 12,5865 - 2,6793 = 12,907 ft` (khớp).

> **Giải thích Vì sao:** Hai công thức hoàn toàn độc lập (qua thời gian `t` và khử `t` thành quỹ đạo parabol) cho cùng kết quả đến chữ số thập phân thứ 3 (`12,907 ft`).

**Đáp số:** `h = 12,9 ft` (tính từ mặt đất).

> **Bẫy cần tránh:** Hai lỗi hay gặp nhất: lấy nhầm `g = 9,81` và quên cộng chiều cao `3 ft` của mũi phun.

---

### Bài C5-7
**Đề bài:** Máy bay phản lực có tốc độ `v = 400 ft/s` và gia tốc `a = 70 ft/s²` hợp với chiều chuyển động (tiếp tuyến `+t`) một góc `60°`. Xác định tốc độ tăng của vận tốc và bán kính cong quỹ đạo `ρ`.

#### Bước 1 — Đọc đề, chốt hệ đơn vị & dữ kiện
- Hệ đơn vị: `US Customary (ft, s)`. Tốc độ tức thời: `v = 400 ft/s`.
- Độ lớn gia tốc toàn phần: `a = 70 ft/s²`; góc hợp với tiếp tuyến (`+t`): `θ = 60°`.
- Yêu cầu: tốc độ tăng vận tốc (`dv/dt = a_t`) và bán kính cong `ρ`.

> **Giải thích Vì sao:** Cụm từ **"tốc độ tăng của vận tốc"** trong cơ học luôn chỉ đạo hàm độ lớn vận tốc `dv/dt = a_t`, không phải gia tốc toàn phần `a = 70 ft/s²`.

#### Bước 2 — Nhận dạng & dựng hệ trục tự nhiên `(n, t)`
- Dùng **hệ tọa độ tự nhiên `(n, t)`** gắn tại máy bay: trục `+t` hướng dọc theo véctơ **v**; trục `+n` vuông góc `+t` hướng vào tâm cong.
- Véctơ **a** nằm giữa `+t` và `+n`, lệch `60°` so với `+t`.

> **Giải thích Vì sao:** Trong hệ tự nhiên, vận tốc **chỉ có 1 thành phần** dọc `+t`; toàn bộ phần làm máy bay bẻ cong quỹ đạo nằm trọn trong thành phần pháp tuyến `a_n = v²/ρ`.

#### Bước 3 — Bảng kê phân tích gia tốc trên trục `(t, n)`

| Trục | Ý nghĩa vật lý | Phép chiếu | Giá trị |
| :--- | :--- | :--- | :--- |
| **`+t` (tiếp tuyến)** | Tốc độ tăng độ lớn `v` | `a_t = a·cos(60°)` | `35,0 ft/s²` |
| **`+n` (pháp tuyến)** | Làm đổi hướng véctơ **v** | `a_n = a·sin(60°)` | `60,622 ft/s²` |

> **Giải thích Vì sao:** Góc `60°` kề trực tiếp trục tiếp tuyến `+t` nên chiếu lên `+t` dùng `cos(60°)`, chiếu lên `+n` dùng `sin(60°)`.

#### Bước 4 — Thiết lập phương trình, thế số & biến đổi từng dòng
- `a_t = dv/dt = 70·cos(60°) = 70(0,5) = 35,0 ft/s²`
- `a_n = 70·sin(60°) = 70(0,86603) = 60,622 ft/s²`
- Từ `a_n = v²/ρ ⇒ ρ = v² / a_n = 400² / 60,6218 = 160000 / 60,6218 = 2639,3 ≈ 2640 ft`

> **Giải thích Vì sao:** Giữ đủ 5 chữ số có nghĩa ở `a_n = 60,622` trước khi chia `160000` để ra chính xác `2639,3 ft`, sau đó làm tròn 3 chữ số có nghĩa là **2640 ft**.

#### Bước 5 — Kết luận & kiểm chứng chéo
- **Kiểm chứng Pytago:** `a = √(35,0² + 60,622²) = √(1225 + 3675) = √4900 = 70,0 ft/s²` (khớp).

> **Giải thích Vì sao:** Số liệu khớp tuyệt đối: `a_t² + a_n² = 4900 = 70²`.

**Đáp số:** `dv/dt = 35,0 ft/s²`; `ρ = 2640 ft`.

> **Bẫy cần tránh:** Nhầm `a` toàn phần (`70`) là tốc độ tăng vận tốc; thực tế tốc độ tăng độ lớn vận tốc chỉ là `a_t`.

---

### Bài C5-8
**Đề bài:** Đầu xe lửa tại `E` có vận tốc `v = 20 m/s` và gia tốc `a = 14 m/s²` hợp với phương chuyển động một góc `75°`. Xác định tốc độ tăng vận tốc và bán kính cong quỹ đạo `ρ`.

#### Bước 1 — Đọc đề, chốt hệ đơn vị & dữ kiện
- Hệ đơn vị: `SI (m, s)`. Vận tốc tại `E`: `v = 20 m/s`.
- Gia tốc toàn phần: `a = 14 m/s²`; góc kẹp với tiếp tuyến (`+t`): `θ = 75°`.
- Yêu cầu: tốc độ tăng vận tốc (`dv/dt = a_t`) và bán kính cong `ρ`.

> **Giải thích Vì sao:** Góc `75°` khá lớn (gần `90°`) báo hiệu phần lớn gia tốc dùng để **bẻ cong quỹ đạo** (`a_n` lớn), chỉ một phần nhỏ làm tàu chạy nhanh hơn (`a_t` nhỏ).

#### Bước 2 — Nhận dạng & dựng hệ trục tự nhiên `(n, t)` tại `E`
- Đặt trục `+t` cùng chiều đầu tàu đi tới (`v = 20 m/s`), trục `+n` vuông góc `+t` hướng vào tâm cong đường ray.
- Véctơ **a** hợp với `+t` góc `75°` hướng vào trong khúc cua.

> **Giải thích Vì sao:** Quy tắc luôn đúng với mọi đường cong: trục `+n` bắt buộc hướng về **phía lõm** (tâm cong) của đường ray vì gia tốc hướng tâm `a_n = v²/ρ` luôn không âm.

#### Bước 3 — Bảng kê phân tích gia tốc trên trục `(t, n)`

| Trục | Công thức chiếu | Giá trị trung gian | Làm tròn 3 CS |
| :--- | :--- | :--- | :--- |
| **`+t` (tiếp tuyến)** | `a_t = 14·cos(75°)` | `3,6235 m/s²` | `3,62 m/s²` |
| **`+n` (pháp tuyến)** | `a_n = 14·sin(75°)` | `13,5230 m/s²` | `13,5 m/s²` |

> **Giải thích Vì sao:** Cẩn thận kiểm tra lại trên hình gốc: góc `75°` kẹp giữa **đường tiếp tuyến** và véctơ `a` nên `a_t` dùng `cos(75°)` và `a_n` dùng `sin(75°)`.

#### Bước 4 — Thiết lập phương trình, thế số & biến đổi từng dòng
- `a_t = dv/dt = 14·cos(75°) = 3,6235 ≈ 3,62 m/s²`
- `a_n = 14·sin(75°) = 13,5230 m/s²`
- `ρ = v² / a_n = 20² / 13,5230 = 400 / 13,5230 = 29,579 ≈ 29,6 m`

> **Giải thích Vì sao:** Nếu lỡ lấy `a_n` đã làm tròn sớm (`13,5`) thì `400/13,5 = 29,63` (lệch chữ số thập phân). Giữ `13,5230` cho đáp số chuẩn `29,579 ≈ 29,6 m`.

#### Bước 5 — Kết luận & kiểm chứng chéo
- **Kiểm chứng Pytago:** `a = √(3,6235² + 13,5230²) = √(13,130 + 182,870) = √196,0 = 14,0 m/s²` (khớp).

> **Giải thích Vì sao:** Hai thành phần vuông góc tổng hợp lại cho đúng độ lớn `14,0 m/s²` như đề bài.

**Đáp số:** `dv/dt = 3,62 m/s²`; `ρ = 29,6 m`.

> **Bẫy cần tránh:** Nhầm góc `75°` so với `+n` thay vì so với `+t` (trên hình góc `75°` kẹp giữa đường tiếp tuyến và véctơ `a`).

---

### Bài C5-9
**Đề bài:** Ô tô chạy trên đường cong bán kính `ρ = 300 m`. Vận tốc tăng đều từ `15 m/s` đến `27 m/s` trong `3 s`. Xác định độ lớn gia tốc tại thời điểm tốc độ của nó là `20 m/s`.

#### Bước 1 — Đọc đề, chốt hệ đơn vị & dữ kiện
- Hệ đơn vị: `SI (m, s)`. Bán kính cong: `ρ = 300 m`.
- Tăng tốc đều: `v₁ = 15 m/s → v₂ = 27 m/s` trong `Δt = 3 s`.
- Thời điểm cần tìm gia tốc toàn phần `a`: khi `v = 20 m/s`.

> **Giải thích Vì sao:** Đề đưa cả 3 vận tốc (`15, 27, 20 m/s`): cặp `(15, 27)` dùng để tính tốc độ tăng đều `a_t`, còn `20 m/s` là vận tốc tức thời để tính `a_n`.

#### Bước 2 — Nhận dạng cụm từ "tăng đều" & chọn hệ tự nhiên `(n, t)`
- Trên đường cong bán kính `ρ = 300 m`, dùng hệ tọa độ tự nhiên `(n, t)`.
- Cụm từ **"vận tốc tăng đều"** có nghĩa gia tốc tiếp tuyến `a_t = hằng số` trong suốt khoảng `Δt = 3 s`, còn gia tốc pháp tuyến `a_n = v²/ρ` thay đổi theo từng giá trị `v`.

> **Giải thích Vì sao:** Nhiều bạn nghĩ "tăng đều" là gia tốc toàn phần `a` không đổi — sai! Vì ô tô đang ôm cua nên `a_n = v²/ρ` tăng dần khi xe chạy nhanh hơn.

#### Bước 3 — Bảng kê hai thành phần gia tốc tại `v = 20 m/s`

| Thành phần | Công thức áp dụng | Phụ thuộc `v`? | Giá trị tại `v = 20 m/s` |
| :--- | :--- | :--- | :--- |
| **`a_t` (tiếp tuyến)** | `(v₂ - v₁) / Δt` | Không (hằng số) | `4,00 m/s²` |
| **`a_n` (pháp tuyến)** | `v² / ρ` | Có (dùng `v = 20`) | `1,3333 m/s²` |

> **Giải thích Vì sao:** Đường cong khá thoải (`ρ = 300 m`) nên ở tốc độ `20 m/s`, thành phần hướng tâm `a_n = 1,33 m/s²` nhỏ hơn hẳn gia tốc đạp ga `a_t = 4,00 m/s²`.

#### Bước 4 — Thiết lập phương trình, thế số & biến đổi từng dòng
- `a_t = (27 - 15) / 3 = 12 / 3 = 4,00 m/s²`
- `a_n = 20² / 300 = 400 / 300 = 1,3333 m/s²`
- `a = √(a_t² + a_n²) = √(4,00² + 1,3333²) = √(16 + 1,7778) = √17,7778 = 4,2164 ≈ 4,22 m/s²`

> **Giải thích Vì sao:** Hai véctơ `a_t` và `a_n` luôn vuông góc nhau nên tổng hợp độ lớn bằng định lý Pytago.

#### Bước 5 — Kết luận & kiểm chứng thời điểm đạt `v = 20 m/s`
- **Kiểm chứng thời điểm:** `t = (20 - 15) / 4,00 = 1,25 s` thuộc `[0; 3 s]` (nằm hợp lý trong khoảng tăng tốc).

> **Giải thích Vì sao:** Thời điểm `t = 1,25 s` nằm gọn trong khoảng `[0; 3 s]` nên việc dùng `a_t = 4,00 m/s²` tại thời điểm này hoàn toàn hợp lệ.

**Đáp số:** `a = 4,22 m/s²`.

> **Bẫy cần tránh:** Dùng nhầm `27 m/s` để tính `a_n` thay vì `20 m/s`.
