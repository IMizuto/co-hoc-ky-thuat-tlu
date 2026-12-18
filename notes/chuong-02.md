# CHƯƠNG 2: VÉCTƠ LỰC, MÔMEN LỰC & NGẪU LỰC

> **Phạm vi:** Lý thuyết trọng tâm + Lời giải chi tiết trọn bộ 10 bài tập PDF (`2-1` → `2-10`) môn **Cơ học Kỹ thuật – ĐH Thủy lợi (TLU)**. Toàn bộ đáp số đã được kiểm chứng số học bằng `scripts/verify_statics.py`.

---

## 1. Tóm tắt Lý thuyết & Kỹ năng Giải nhanh

### 1.1. Chiếu lực & Tổng hợp hệ lực phẳng đồng quy
Với hệ lực phẳng **F₁, F₂, ..., Fₙ** trong hệ trục Đề-các `Oxy`:
- **Thành phần lực:** `F_Rx = ∑F_x`, `F_Ry = ∑F_y`.
- **Độ lớn hợp lực:**

  > F_R = √(F_Rx² + F_Ry²)

- **Góc phương vị `θ` tính từ chiều dương trục `+x` ngược chiều kim đồng hồ (CCW):**
  Không dùng máy móc `arctan(F_Ry / F_Rx)` mà phải xét dấu của `(F_Rx, F_Ry)` để xác định đúng góc phần tư:

| Góc phần tư | Dấu (F_Rx, F_Ry) | Góc nhọn phụ α = arctan(abs(F_Ry / F_Rx)) | Góc θ (CCW từ +x) |
| :---: | :---: | :---: | :--- |
| **I** | `(+, +)` | `α` | `θ = α` |
| **II** | `(-, +)` | `α` | `θ = 180° - α` |
| **III** | `(-, -)` | `α` | `θ = 180° + α` |
| **IV** | `(+, -)` | `α` | `θ = 360° - α` *(hoặc góc CW bằng α)* |

### 1.2. Mẹo dùng Tam giác Tỷ lệ (Thay cho tính góc `arctan`)
Trong đề TLU/Hibbeler, lực thường kèm tam giác nhỏ `(a, b, c)` với `c = √(a² + b²)` (như `3-4-5`, `5-12-13`, `1-1-√2`). Tuyệt đối không bấm `arctan` gây sai số; chiếu trực tiếp bằng tỷ số cạnh:
- `|F_x| = F × (cạnh ngang / c)`
- `|F_y| = F × (cạnh đứng / c)`
Sau đó tự gán dấu `+` hoặc `-` theo mũi tên trên hình.

### 1.3. Mômen của lực đối với một điểm & Định lý Varignon
- **Công thức hình học:** `M_O = F · d`, với `d` là cánh tay đòn vuông góc từ `O` tới đường tác dụng của **F**. Quy ước chuẩn: **CCW là `+`**, **CW là `-`**.
- **Định lý Varignon (Cách tính nhanh nhất — ít sai nhất):** Tách lực **F** tại điểm đặt `(x, y)` thành `(F_x, F_y)` (dời gốc tọa độ tạm về tâm lấy mômen `O` sao cho `Δx = x - x_O`, `Δy = y - y_O`):

  > M_O(F) = Δx · F_y - Δy · F_x

  *(Chỉ cần thay đúng dấu tọa độ `Δx, Δy` và thành phần `F_x, F_y`, công thức tự ra đúng dấu CCW/CW mà không lo nhầm cánh tay đòn).*

### 1.4. Ngẫu lực (Couple Moment)
- **Định nghĩa:** Hai lực song song, cùng độ lớn `F`, ngược chiều nhau, đường tác dụng cách nhau đoạn `d`: `M = F · d`.
- **Tính chất vàng (Véctơ tự do):** Mômen ngẫu lực **chỉ phụ thuộc vào `(F, d)` và chiều quay**, **KHÔNG phụ thuộc tâm lấy mômen** và có thể đặt tác dụng lên **bất kỳ điểm nào** trên vật rắn mà không làm thay đổi trạng thái cân bằng.

---

## 2. Lời giải Chi tiết 10 Bài tập Chương 2 (PDF)

### Bài 2-1
**Đề bài:** Xác định góc `θ` giữa thanh `B` với trục `x` nếu véctơ hợp lực của **F_A** (`400 lb`) và **F_B** (`500 lb`) hướng theo chiều dương trục `x`. Khi đó hãy xác định độ lớn của véctơ hợp lực.

1. **Phân tích hình vẽ & Hệ trục:**
   - **F_A** = `400 lb` nằm ở góc phần tư I, hợp trục `+y` góc `30°`.
   - **F_B** = `500 lb` nằm ở góc phần tư IV, hợp trục `+x` góc `θ`.
   - Hợp lực **F_R** hướng dọc `+x` ⇒ `F_Ry = 0` và `F_Rx = F_R > 0`.
2. **Chiếu các lực lên trục `x, y`:**
   - `F_Ax = +400·sin(30°) = 200 lb`; `F_Ay = +400·cos(30°) = 346,41 lb`.
   - `F_Bx = +500·cos(θ)`; `F_By = -500·sin(θ)`.
3. **Giải phương trình điều kiện:**
   - `F_Ry = 0 ⇒ 400·cos(30°) - 500·sin(θ) = 0 ⇒ sin(θ) = 346,41 / 500 = 0,69282`
   - `⇒ θ = 43,854° ≈ 43,9°`
   - Thay `θ = 43,854°` vào phương trình theo trục `x`:
     `F_R = F_Rx = 400·sin(30°) + 500·cos(43,854°) = 200 + 360,56 = 560,56 lb ≈ 561 lb`
4. **Đáp số:** `θ = 43,9°`; `F_R = 561 lb`.

> **Bẫy cần tránh:** Góc `30°` của **F_A** đo từ trục **`+y`** (không phải `+x`), nên chiếu lên `x` phải dùng `sin(30°)` và chiếu lên `y` dùng `cos(30°)`.

---

### Bài 2-2
**Đề bài:** Xác định độ lớn lực tổng hợp của 3 lực cho trên hình vẽ và phương của nó tính theo chiều ngược chiều kim đồng hồ từ chiều dương trục `x`.

1. **Phân tích hình vẽ:**
   - **F₁** = `850 N` ở góc phần tư IV, tam giác tỷ lệ đứng `3`, ngang `4`, huyền `5`.
   - **F₂** = `625 N` ở góc phần tư III, hợp trục `-y` góc `30°`.
   - **F₃** = `750 N` ở góc phần tư II, hợp trục `+y` góc `45°`.
2. **Chiếu lên `x` và `y`:**
   - `F_Rx = +850×(4/5) - 625·sin(30°) - 750·sin(45°) = 680 - 312,5 - 530,33 = -162,83 N`
   - `F_Ry = -850×(3/5) - 625·cos(30°) + 750·cos(45°) = -510 - 541,27 + 530,33 = -520,94 N`
3. **Độ lớn & Phương:**
   - `F_R = √((-162,83)² + (-520,94)²) = 545,79 N ≈ 546 N`
   - Do `F_Rx < 0` và `F_Ry < 0`, **F_R** thuộc **góc phần tư III**:
     `α = arctan(520,94 / 162,83) = 72,64° ⇒ θ = 180° + 72,64° = 252,64° ≈ 253°`
4. **Đáp số:** `F_R = 546 N`; `θ = 253°` (CCW từ `+x`).

---

### Bài 2-3
**Đề bài:** Xác định độ lớn lực tổng hợp của 3 lực cho trên hình vẽ và phương của nó tính theo chiều ngược chiều kim đồng hồ từ chiều dương trục `x`.

1. **Phân tích hình vẽ:**
   - **F₁** = `60 lb` ở góc phần tư II, tam giác `1-1-√2`.
   - **F₂** = `70 lb` ở góc phần tư III, hợp trục `-y` góc `60°`.
   - **F₃** = `50 lb` hướng thẳng đứng xuống dưới (trục `-y`).
2. **Chiếu lên `x` và `y`:**
   - `F_Rx = -60×(1/√2) - 70·sin(60°) + 0 = -42,426 - 60,622 = -103,05 lb`
   - `F_Ry = +60×(1/√2) - 70·cos(60°) - 50 = 42,426 - 35 - 50 = -42,57 lb`
3. **Độ lớn & Phương:**
   - `F_R = √((-103,05)² + (-42,57)²) = 111,50 lb ≈ 111 lb` *(Chính xác đến 5 chữ số là `111,496 lb`, làm tròn 3 chữ số có nghĩa là `111 lb`).*
   - Do `F_Rx < 0, F_Ry < 0` (**góc phần tư III**):
     `α = arctan(42,574 / 103,048) = 22,45° ⇒ θ = 180° + 22,45° = 202,45° ≈ 202°`
4. **Đáp số:** `F_R = 111 lb`; `θ = 202°` (CCW từ `+x`).

---

### Bài 2-4
**Đề bài:** Nếu `F₁ = 300 N` và `θ = 10°`, xác định độ lớn và phương chiều (**theo chiều ngược chiều kim đồng hồ từ trục `x'`**) của véctơ lực tổng hợp của 3 lực tác dụng lên dầm.

1. **Phân tích hình vẽ & Đọc đúng góc trục tự do `x'`:**
   - Trục `x'` nằm ở góc phần tư I, hợp với trục đứng `+y` góc `60°` ⇒ trục `x'` hợp trục ngang `+x` góc `90° - 60° = 30°`.
   - **F₁** = `300 N` nằm phía dưới trục `x'` góc `θ = 10°` ⇒ góc của **F₁** so với `+x` là `30° - 10° = 20°`.
   - **F₂** = `200 N` hướng dọc trục `+y`.
   - **F₃** = `180 N` ở góc phần tư II, tam giác tỷ lệ đứng `5`, ngang `12`, huyền `13`.
2. **Chiếu lên hệ trục `Oxy`:**
   - `F_Rx = 300·cos(20°) + 0 - 180×(12/13) = 281,91 - 166,15 = +115,75 N`
   - `F_Ry = 300·sin(20°) + 200 + 180×(5/13) = 102,61 + 200 + 69,23 = +371,84 N`
3. **Độ lớn & Góc đo từ trục `x'`:**
   - `F_R = √(115,75² + 371,84²) = 389,44 N ≈ 389 N`
   - Góc của **F_R** so với `+x` (góc phần tư I): `φ_x = arctan(371,84 / 115,75) = 72,71°`
   - Vì trục `x'` đã quay lên `30°` so với `+x`, góc CCW tính **từ trục `x'`** là:
     `φ_x' = φ_x - 30° = 72,71° - 30° = 42,71° ≈ 42,7°`
4. **Đáp số:** `F_R = 389 N`; `φ_x' = 42,7°` (CCW từ trục `x'`).

> **Bẫy cần tránh:** Đề không hỏi góc so với trục `x` (`72,7°`) mà hỏi góc so với **trục `x'`** (`42,7°`).

---

### Bài 2-5
**Đề bài:** Cho `θ = 60°` và `F = 20 kN`, xác định độ lớn và phương chiều (**theo chiều cùng chiều kim đồng hồ từ chiều dương trục `x`**) của véctơ hợp lực.

1. **Phân tích hình vẽ:**
   - Lực `50 kN` ở góc phần tư I, tam giác đứng `3`, ngang `4`, huyền `5`.
   - Lực `40 kN` ở góc phần tư IV, tam giác `1-1-√2`.
   - Lực `F = 20 kN` ở góc phần tư III, hợp trục `-x` góc `θ = 60°`.
2. **Chiếu lên `x` và `y`:**
   - `F_Rx = +50×(4/5) + 40×(1/√2) - 20·cos(60°) = 40 + 28,284 - 10 = +58,284 kN`
   - `F_Ry = +50×(3/5) - 40×(1/√2) - 20·sin(60°) = 30 - 28,284 - 17,321 = -15,605 kN`
3. **Độ lớn & Góc CW từ `+x`:**
   - `F_R = √(58,284² + (-15,605)²) = 60,337 kN ≈ 60,3 kN`
   - Vì `F_Rx > 0, F_Ry < 0`, **F_R** nằm ở góc phần tư IV (bên dưới trục `+x`), nên góc quay **cùng chiều kim đồng hồ (CW)** từ `+x` chính là góc nhọn:
     `φ_CW = arctan(15,605 / 58,284) = 14,989° ≈ 15,0°`
4. **Đáp số:** `F_R = 60,3 kN`; `φ = 15,0°` (CW từ `+x`).

---

### Bài 2-6
**Đề bài:** Xác định độ lớn và phương chiều của véctơ mômen tổng hợp của các lực lấy đối với điểm `P`.

1. **Xác định tọa độ & thành phần lực (gốc `O(0,0)`):**
   - Điểm lấy mômen `P(4, 3) m`.
   - Tại `B(6, 0) m`: lực `260 N` hướng lên-phải (tam giác đứng `12`, ngang `5`, huyền `13`):
     `F_Bx = +260×(5/13) = +100 N`, `F_By = +260×(12/13) = +240 N`
   - Tại `A(2, -5) m`: lực `400 N` hướng lên-phải hợp phương ngang `30°`:
     `F_Ax = +400·cos(30°) = +346,41 N`, `F_Ay = +400·sin(30°) = +200 N`
2. **Áp dụng định lý Varignon quanh `P(4, 3)` (CCW dương):**
   - Từ `P` đến `B`: `Δx_B = 6 - 4 = +2 m`, `Δy_B = 0 - 3 = -3 m`:
     `M_P(B) = Δx_B · F_By - Δy_B · F_Bx = (2)(240) - (-3)(100) = 480 + 300 = +780 N·m`
   - Từ `P` đến `A`: `Δx_A = 2 - 4 = -2 m`, `Δy_A = -5 - 3 = -8 m`:
     `M_P(A) = Δx_A · F_Ay - Δy_A · F_Ax = (-2)(200) - (-8)(346,41) = -400 + 2771,28 = +2371,28 N·m`
   - Tổng mômen:
     `M_P = 780 + 2371,28 = +3151,28 N·m ≈ 3,15 kN·m` (ngược chiều kim đồng hồ)
3. **Đáp số:** `M_P = 3,15 kN·m` (hoặc `3150 N·m`), chiều **CCW** (hướng ra ngoài mặt phẳng trang giấy, theo trục `+z`).

---

### Bài 2-7
**Đề bài:** Biết mômen tổng hợp của các lực đối với điểm `A` là `4800 N·m` theo chiều cùng chiều kim đồng hồ. Xác định độ lớn của lực `F₃`, lấy `F₁ = 300 N`, `F₂ = 400 N`.

1. **Tọa độ các điểm đặt lực lấy gốc tại `A(0, 0)`:**
   - `F₁ = 300 N` tại `(2, 0)`: hướng xuống-phải hợp phương đứng `30°` ⇒ `F₁y = -300·cos(30°) = -259,81 N` (thành phần ngang đi qua `A` nên mômen bằng `0`).
   - `F₂ = 400 N` tại `(5, 0)`: hướng lên-phải hợp `+x` góc `60°` ⇒ `F₂y = +400·sin(60°) = +346,41 N` (thành phần ngang đi qua `A` nên mômen bằng `0`).
   - `F₃` tại góc dưới bên phải `(5, -4)`: hướng xuống-phải (tam giác đứng `4`, ngang `3`, huyền `5`) ⇒ `F₃x = +(3/5)F₃`, `F₃y = -(4/5)F₃`.
2. **Thiết lập phương trình mômen quanh `A` (CCW dương ⇒ `M_A = -4800 N·m`):**
   - `M_A(F₁) = 2 × (-300·cos(30°)) = -519,62 N·m`.
   - `M_A(F₂) = 5 × (400·sin(60°)) = +1732,05 N·m`.
   - `M_A(F₃) = Δx·F₃y - Δy·F₃x = 5×(-4/5 · F₃) - (-4)×(+3/5 · F₃) = -4·F₃ + 2,4·F₃ = -1,6·F₃`.
   - Tổng hợp:
     `-519,615 + 1732,051 - 1,6·F₃ = -4800`
     `⇒ 1,6·F₃ = 4800 + 1732,051 - 519,615 = 6012,436 ⇒ F₃ = 3757,77 N ≈ 3,76 kN`
3. **Đáp số:** `F₃ = 3758 N ≈ 3,76 kN`.

> **Bẫy cần tránh:** Hai thành phần `F₃x` (tay đòn `4 m`, quay **CCW**) và `F₃y` (tay đòn `5 m`, quay **CW**) tạo mômen **ngược dấu nhau**, rất dễ cộng nhầm thành cùng dấu trừ.

---

### Bài 2-8
**Đề bài:** Xác định độ lớn và chiều của mômen ngẫu.

1. **Phân tích hình vẽ:**
   - Tại `A(-0,5; 4) m`: lực `5 kN` hướng xuống-trái hợp phương đứng `30°`.
   - Tại `B(2; 1) m`: lực `5 kN` hướng lên-phải hợp phương đứng `30°`:
     `F_Bx = +5·sin(30°) = +2,5 kN`, `F_By = +5·cos(30°) = +4,3301 kN`
2. **Tính mômen ngẫu (lấy mômen của lực tại `B` đối với điểm `A`):**
   - Véctơ từ `A` đến `B`: `Δx = 2 - (-0,5) = +2,5 m`; `Δy = 1 - 4 = -3,0 m`.
   - `M_C = Δx · F_By - Δy · F_Bx = (2,5)(4,3301) - (-3,0)(2,5) = 10,8253 + 7,5000 = +18,3253 kN·m`
3. **Đáp số:** `M_C = 18,3 kN·m`, chiều **ngược chiều kim đồng hồ (CCW)**.

---

### Bài 2-9
**Đề bài:** Cho hai ngẫu tác dụng lên dầm như hình vẽ. Xác định độ lớn của lực `F` sao cho mômen ngẫu tổng hợp là `450 lb·ft`, có chiều ngược chiều kim đồng hồ. Mômen ngẫu tổng hợp tác dụng lên dầm ở vị trí nào?

1. **Tính từng mômen ngẫu thành phần (CCW dương):**
   - **Ngẫu 1 (cặp `200 lb` nằm ngang):** Lực trên sang trái, lực dưới sang phải; khoảng cách vuông góc giữa hai đường tác dụng (theo phương đứng) là `d₁ = 1,5 ft` (khoảng cách ngang `2 ft` chỉ làm hai điểm đặt lệch nhau theo phương của lực, **không** ảnh hưởng cánh tay đòn):
     `M₁ = +200 × 1,5 = +300 lb·ft` (CCW)
   - **Ngẫu 2 (cặp `-F, F`):** Hai điểm đặt nằm trên cùng đường thẳng đứng cách nhau `1,25 ft`. Thành phần thẳng đứng của cặp lực triệt tiêu mômen (nằm trên cùng đường thẳng đứng nối hai điểm đặt); chỉ thành phần nằm ngang `F·cos(30°)` tạo ngẫu quay CCW:
     `M₂ = +(F·cos(30°)) × 1,25 = +1,25·F·cos(30°)` (CCW)
2. **Tìm `F`:**
   - `M_R = M₁ + M₂ = 450 ⇒ 300 + 1,25·F·cos(30°) = 450`
   - `⇒ 1,25·F·cos(30°) = 150 ⇒ F = 120 / cos(30°) = 80√3 = 138,56 lb ≈ 139 lb`
3. **Vị trí tác dụng:** Vì mômen ngẫu là **véctơ tự do**, mômen ngẫu tổng hợp `450 lb·ft` (CCW) có thể tác dụng tại **bất kỳ điểm nào trên dầm**.

> **Bẫy cần tránh:** Kích thước `2 ft` trên hình của cặp `200 lb` là dữ kiện gây nhiễu — cánh tay đòn của hai lực nằm ngang phải đo theo **phương thẳng đứng** (`1,5 ft`).

---

### Bài 2-10
**Đề bài:** Xác định tổng mômen ngẫu lực tác dụng trên dầm theo 2 cách: (a) tính tổng mômen đối với điểm `O`, và (b) tính tổng mômen đối với điểm `A`.

1. **Tọa độ & Hợp lực tại `B` và `A` (lấy `O(0, 0)`):**
   - Tọa độ `A(-1,8; -0,3) m` và `B(-3,3; 0) m` (vì `1,8 + 1,5 = 3,3 m`).
   - Tại `B` có hai lực hướng lên:
     - Lực `8 kN` hợp đứng `45°` sang trái: `(-8·sin(45°); +8·cos(45°)) = (-5,6569; +5,6569) kN`.
     - Lực `2 kN` hợp đứng `30°` sang phải: `(+2·sin(30°); +2·cos(30°)) = (+1,0000; +1,7321) kN`.
     - Cộng hợp lực tại `B`: `R_Bx = -4,6569 kN`, `R_By = +7,3889 kN`.
   - Tại `A` có cặp lực đối xứng ngược chiều: **R_A** = -**R_B** = `(+4,6569; -7,3889) kN`.
2. **Cách (a): Tính tổng mômen đối với điểm `O(0, 0)` (CCW dương):**
   - Mômen do **R_B** tại `(-3,3; 0)`: `M_O(B) = (-3,3)(+7,3889) - (0)(-4,6569) = -24,3834 kN·m`
   - Mômen do **R_A** tại `(-1,8; -0,3)`: `M_O(A) = (-1,8)(-7,3889) - (-0,3)(+4,6569) = +13,3000 + 1,3971 = +14,6971 kN·m`
   - Tổng mômen đối với `O`: `M_O = -24,3834 + 14,6971 = -9,6863 kN·m ≈ 9,69 kN·m` (CW)
3. **Cách (b): Tính tổng mômen đối với điểm `A(-1,8; -0,3)`:**
   - Lực đặt tại `A` đi qua tâm `A` nên có mômen bằng `0`. Chỉ còn lực tại `B` với `Δx = -3,3 - (-1,8) = -1,5 m` và `Δy = 0 - (-0,3) = +0,3 m`:
     `M_A = Δx · R_By - Δy · R_Bx = (-1,5)(7,3889) - (0,3)(-4,6569) = -11,0834 + 1,3971 = -9,6863 kN·m`
4. **Kết luận:** Cả hai cách cho kết quả giống hệt nhau: `M_C = 9,69 kN·m` (**cùng chiều kim đồng hồ – CW**), minh chứng tính chất véctơ tự do của ngẫu lực.
