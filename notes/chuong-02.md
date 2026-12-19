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

## 2. Lời giải Chi tiết 10 Bài tập Chương 2 (PDF — Chuẩn 5 Bước × 2 Lớp)

### Bài 2-1
**Đề bài:** Xác định góc `θ` giữa thanh `B` với trục `x` nếu véctơ hợp lực của **F_A** (`400 lb`) và **F_B** (`500 lb`) hướng theo chiều dương trục `x`. Khi đó hãy xác định độ lớn của véctơ hợp lực.

#### Bước 1 — Đọc đề, xác định góc phần tư & điều kiện hợp lực
- **F_A** = `400 lb` (góc phần tư I, hợp với trục đứng `+y` góc `30°`).
- **F_B** = `500 lb` (góc phần tư IV, hợp với trục ngang `+x` góc `θ`).
- Điều kiện đề bài: **F_R** hướng dọc `+x` ⇒ `F_Ry = 0` và `F_Rx = F_R > 0`.

> **Giải thích Vì sao:** Câu then chốt là "hợp lực hướng dọc chiều dương trục x". Nghĩa là hai thành phần thẳng đứng `F_Ay` (lên) và `F_By` (xuống) bắt buộc phải triệt tiêu nhau hoàn toàn (tổng bằng `0`).

#### Bước 2 — Chốt hệ trục Oxy & lập bảng phân tích thành phần lực
Quy ước dấu phẳng chuẩn: `+x` sang phải, `+y` hướng lên.

| Lực | Độ lớn (lb) | Góc tham chiếu | Thành phần F_x (+/−) | Thành phần F_y (+/−) |
| :--- | :---: | :--- | :--- | :--- |
| **F_A** | `400` | `30°` đo từ **`+y`** (góc I) | `+400·sin(30°) = +200,00` | `+400·cos(30°) = +346,41` |
| **F_B** | `500` | `θ` đo từ **`+x`** (góc IV) | `+500·cos(θ)` | `−500·sin(θ)` |

> **Giải thích Vì sao:** Với **F_A**, góc `30°` kề trục **`+y`** nên thành phần `y` dùng `cos(30°)` và `x` dùng `sin(30°)`. Với **F_B**, góc `θ` kề trục **`+x`** nên `x` dùng `cos(θ)` và `y` dùng `sin(θ)`.

#### Bước 3 — Lập biểu thức tổng hợp F_Rx và F_Ry từng dòng
- `F_Rx = ∑F_x = F_Ax + F_Bx = +200,00 + 500·cos(θ)`
- `F_Ry = ∑F_y = F_Ay + F_By = +346,41 − 500·sin(θ)`

> **Giải thích Vì sao:** Phương trình theo `y` chỉ chứa duy nhất 1 ẩn `θ`, nên ta giải `F_Ry = 0` trước rồi mới thay `θ` vào `F_Rx`.

#### Bước 4 — Giải góc θ và tính độ lớn F_R
- Từ `F_Ry = 0`: `346,41 − 500·sin(θ) = 0`
- `⇒ sin(θ) = 346,41 / 500 = 0,69282 ⇒ θ = arcsin(0,69282) = 43,854° ≈ 43,9°`
- Thay vào `F_Rx`: `F_R = F_Rx = 200,00 + 500·cos(43,854°) = 200,00 + 360,555 = 560,555 lb ≈ 561 lb`

> **Giải thích Vì sao:** Hai mũi tên đứng `F_Ay = +346,4 lb` (lên) và `F_By = −346,4 lb` (xuống) có độ dài bằng nhau và ngược chiều nên cộng lại triệt tiêu đúng bằng `0`. Do đó chỉ còn hai thành phần ngang cộng cùng chiều sang phải tạo thành `F_R = 561 lb`. *(Xem hình tách góc `step-2-1` trên bản Web).*

#### Bước 5 — Kết luận & Kiểm chứng chéo
- Thử lại `F_Ry`: `400·cos(30°) − 500·sin(43,854°) = 346,410 − 346,410 = 0,000 lb` (đạt).
- Kiểm tra Pitago cho **F_B**: `√(360,555² + 346,410²) = 500,00 lb` (khớp).

> **Giải thích Vì sao:** Phép thử Pitago xác nhận không có sai sót khi giữ 5 chữ số trung gian của góc `θ = 43,854°`.

**Đáp số:** `θ = 43,9°`; `F_R = 561 lb` (dọc `+x`).

> **Bẫy cần tránh:** Góc `30°` của **F_A** đo từ trục **`+y`** (không phải `+x`), nên chiếu lên `x` phải dùng `sin(30°)` và chiếu lên `y` dùng `cos(30°)`.

---

### Bài 2-2
**Đề bài:** Xác định độ lớn lực tổng hợp của 3 lực cho trên hình vẽ (`F₁ = 850 N` tỷ lệ `3-4-5`, `F₂ = 625 N` hợp `−y` góc `30°`, `F₃ = 750 N` hợp `+y` góc `45°`) và phương của nó tính theo chiều ngược chiều kim đồng hồ (CCW) từ chiều dương trục `x`.

#### Bước 1 — Đọc đề, xác định góc phần tư & yêu cầu chiều đo góc
- **F₁** = `850 N` (góc phần tư IV: xuống-phải, tam giác ngang `4` – đứng `3` – huyền `5`).
- **F₂** = `625 N` (góc phần tư III: xuống-trái, hợp trục `−y` góc `30°`).
- **F₃** = `750 N` (góc phần tư II: lên-trái, hợp trục `+y` góc `45°`).
- Yêu cầu: tìm độ lớn `F_R` và góc `θ` đo **CCW từ `+x`**.

> **Giải thích Vì sao:** Luôn đọc trước hai yếu tố cho từng lực: (1) nằm ở góc phần tư nào để gán dấu `(+/−)`, và (2) góc đo từ trục `x` hay trục `y` (hoặc cạnh ngang/đứng của tam giác tỷ lệ).

#### Bước 2 — Chốt hệ trục Oxy & lập bảng chiếu 3 lực
Quy ước: `+x` sang phải, `+y` hướng lên.

| Lực | Độ lớn (N) | Góc / Tỷ lệ | Thành phần F_x (N) | Thành phần F_y (N) |
| :--- | :---: | :--- | :--- | :--- |
| **F₁** | `850` | Tam giác `4–3–5` (góc IV) | `+850 × (4/5) = +680,00` | `−850 × (3/5) = −510,00` |
| **F₂** | `625` | `30°` từ `−y` (góc III) | `−625·sin(30°) = −312,50` | `−625·cos(30°) = −541,27` |
| **F₃** | `750` | `45°` từ `+y` (góc II) | `−750·sin(45°) = −530,33` | `+750·cos(45°) = +530,33` |

> **Giải thích Vì sao:** Với tam giác `4–3–5`, tuyệt đối không bấm `arctan(3/4)` gây sai số làm tròn; nhân thẳng `4/5` cho ngang và `3/5` cho đứng. Với **F₂**, góc `30°` đo từ `−y` nên `x` dùng `sin(30°)`, `y` dùng `cos(30°)`.

#### Bước 3 — Tổng hợp thành phần F_Rx và F_Ry
- `F_Rx = ∑F_x = +680,00 − 312,50 − 530,330 = −162,830 N` (hướng sang trái)
- `F_Ry = ∑F_y = −510,00 − 541,266 + 530,330 = −520,936 N` (hướng xuống dưới)

> **Giải thích Vì sao:** Cả `F_Rx` và `F_Ry` đều âm (`−`), chốt cứng rằng hợp lực **F_R** nằm ở **góc phần tư III** (xuống và trái).

#### Bước 4 — Tính độ lớn F_R & xác định góc CCW
- `F_R = √((−162,830)² + (−520,936)²) = √(26 513,6 + 271 374,1) = 545,791 N ≈ 546 N`
- Góc nhọn phụ từ trục `−x`: `α = arctan(520,936 / 162,830) = arctan(3,19926) = 72,642°`
- Vì **F_R** ở góc phần tư III ⇒ `θ = 180° + α = 180° + 72,642° = 252,642° ≈ 253°`

> **Giải thích Vì sao:** Khi bấm `arctan(−520,94 / −162,83)`, hai dấu trừ triệt tiêu nên máy tính trả về `72,64°` (góc phần tư I, ngược hẳn hướng thực). Vì `α = 72,6°` là góc nhọn tính từ trục `−x`, muốn đo CCW từ `+x` ta bắt buộc đi qua nửa vòng `180°` rồi cộng thêm `α`: `θ = 180° + 72,64° = 253°`. *(Xem hình `step-2-2` trên bản Web).*

#### Bước 5 — Kết luận & Kiểm chứng chéo ngược
- `F_R·cos(252,642°) = 545,791 × (−0,29834) = −162,830 N` (= `F_Rx`, khớp).
- `F_R·sin(252,642°) = 545,791 × (−0,95446) = −520,936 N` (= `F_Ry`, khớp).

> **Giải thích Vì sao:** Chiếu ngược `(F_R, θ)` ra đúng `(−162,83; −520,94) N` trùng khít 6 chữ số có nghĩa — khẳng định không sai dấu góc phần tư.

**Đáp số:** `F_R = 546 N`; `θ = 253°` (CCW từ `+x`).

> **Bẫy cần tránh:** Bấm `arctan(520,94 / 162,83)` ra `72,6°` nếu quên cộng `180°` sẽ bị ngược chiều.

---

### Bài 2-3
**Đề bài:** Xác định độ lớn lực tổng hợp của 3 lực (`F₁ = 60 lb` tam giác `1-1-√2` góc II, `F₂ = 70 lb` góc III hợp `−y` góc `60°`, `F₃ = 50 lb` hướng xuống dọc `−y`) và phương tính theo chiều CCW từ `+x`.

#### Bước 1 — Đọc đề & phân loại góc phần tư từng lực
- **F₁** = `60 lb` (góc phần tư II: lên-trái, tam giác `1–1–√2` tức `45°`).
- **F₂** = `70 lb` (góc phần tư III: xuống-trái, hợp trục `−y` góc `60°`).
- **F₃** = `50 lb` (hướng thẳng đứng xuống dọc trục `−y`).
- Đơn vị toàn bài là `lb` (hệ Anh). Yêu cầu góc `θ` đo **CCW từ `+x`**.

> **Giải thích Vì sao:** Cẩn thận nhất ở **F₂** vì góc `60°` đo từ trục đứng **`−y`** (nên nghiêng sang trái nhiều hơn xuống dưới). **F₃** nằm trên `−y` nên `F₃x = 0`.

#### Bước 2 — Chốt hệ trục Oxy & lập bảng chiếu 3 lực
Quy ước: `+x` sang phải, `+y` hướng lên.

| Lực | Độ lớn (lb) | Góc / Tỷ lệ | Thành phần F_x (lb) | Thành phần F_y (lb) |
| :--- | :---: | :--- | :--- | :--- |
| **F₁** | `60` | Tam giác `1–1–√2` (góc II) | `−60/√2 = −42,426` | `+60/√2 = +42,426` |
| **F₂** | `70` | `60°` từ `−y` (góc III) | `−70·sin(60°) = −60,622` | `−70·cos(60°) = −35,000` |
| **F₃** | `50` | Dọc trục `−y` | `0,000` | `−50,000` |

> **Giải thích Vì sao:** Với tam giác vuông cân `1–1–√2`, hai hình chiếu bằng nhau về độ lớn (`60/√2 = 42,426 lb`), chỉ khác dấu (`x` âm, `y` dương). Ngoài ra `cos(60°) = 0,5` cho đúng `−35,0 lb`.

#### Bước 3 — Tổng hợp thành phần F_Rx và F_Ry
- `F_Rx = ∑F_x = −42,4264 − 60,6218 + 0 = −103,048 lb` (sang trái)
- `F_Ry = ∑F_y = +42,4264 − 35,0000 − 50,0000 = −42,574 lb` (xuống dưới)

> **Giải thích Vì sao:** Phần dương `F₁y (+42,43)` nhỏ hơn phần âm `F₂y + F₃y (−85,00)` nên tổng vẫn âm (`−42,57 lb`). Do `F_Rx < 0` và `F_Ry < 0`, hợp lực nằm ở **góc phần tư III**.

#### Bước 4 — Tính độ lớn F_R & xác định góc CCW
- `F_R = √((−103,048)² + (−42,574)²) = √(10 618,9 + 1812,5) = 111,496 lb ≈ 111 lb`
- Góc nhọn phụ từ `−x`: `α = arctan(42,574 / 103,048) = arctan(0,41314) = 22,448°`
- Vì **F_R** ở góc phần tư III ⇒ `θ = 180° + 22,448° = 202,448° ≈ 202°`

> **Giải thích Vì sao:** Vì `abs(F_Rx) = 103,0 lb` gấp hơn đôi `abs(F_Ry) = 42,6 lb`, **F_R** nằm gần trục `−x` nên góc nhọn phụ nhỏ (`α = 22,45°`). Cộng nửa vòng `180°` từ `+x` CCW được `202°`. Ngoài ra `111,496 < 111,5` nên làm tròn 3 CS là `111 lb` (không phải `112 lb`). *(Xem hình `step-2-3` trên bản Web).*

#### Bước 5 — Kết luận & Kiểm chứng chéo ngược
- `F_R·cos(202,448°) = 111,496 × (−0,92423) = −103,048 lb` (= `F_Rx`, khớp).
- `F_R·sin(202,448°) = 111,496 × (−0,38183) = −42,574 lb` (= `F_Ry`, khớp).

> **Giải thích Vì sao:** Tránh lỗi làm tròn kép `111,496 → 111,5 → 112 lb`; luôn giữ đủ chữ số trong máy tính và chỉ làm tròn 1 lần ở đáp số cuối.

**Đáp số:** `F_R = 111 lb`; `θ = 202°` (CCW từ `+x`).

> **Bẫy cần tránh:** Nhầm góc `60°` của **F₂** đo từ `−x` thay vì đo từ `−y`, và lỗi làm tròn kép `111,496 → 111,5 → 112 lb`.

---

### Bài 2-4
**Đề bài:** Nếu `F₁ = 300 N` và `θ = 10°`, xác định độ lớn và phương chiều (**theo chiều CCW từ trục `x'`**) của véctơ lực tổng hợp của 3 lực tác dụng lên dầm (`F₂ = 200 N` dọc `+y`, `F₃ = 180 N` tỷ lệ `5-12-13`).

#### Bước 1 — Tìm góc nghiêng của trục tự do x' & góc của F₁
- Trục `x'` hợp trục đứng `+y` góc `60°` ⇒ trục `x'` hợp trục ngang `+x` góc `90° − 60° = 30°`.
- Lực **F₁** = `300 N` nằm dưới `x'` góc `θ = 10°` ⇒ hợp `+x` góc `30° − 10° = 20°`.
- Lực **F₂** = `200 N` hướng dọc `+y`; **F₃** = `180 N` (góc II, tam giác đứng `5` – ngang `12` – huyền `13`).

> **Giải thích Vì sao:** Mẹo cho bài trục nghiêng `x'`: cứ chiếu mọi lực trên hệ trục chuẩn `Oxy` trước cho đỡ nhầm dấu, rồi ở bước cuối mới xoay mốc đo góc từ `+x` sang `x'` bằng phép trừ `φ_x' = φ_x − 30°`.

#### Bước 2 — Lập bảng chiếu 3 lực lên hệ trục chuẩn Oxy

| Lực | Độ lớn (N) | Góc / Tỷ lệ so với Oxy | Thành phần F_x (N) | Thành phần F_y (N) |
| :--- | :---: | :--- | :--- | :--- |
| **F₁** | `300` | `20°` từ `+x` (góc I) | `+300·cos(20°) = +281,908` | `+300·sin(20°) = +102,606` |
| **F₂** | `200` | Dọc trục `+y` | `0,000` | `+200,000` |
| **F₃** | `180` | Tam giác `12–5–13` (góc II) | `−180 × (12/13) = −166,154` | `+180 × (5/13) = +69,231` |

> **Giải thích Vì sao:** Tam giác tỷ lệ của **F₃** có cạnh ngang dài (`12`) và đứng ngắn (`5`), nên độ lớn `F₃x = 166,15 N` lớn hơn hẳn `F₃y = 69,23 N`. Cả 3 lực đều hướng lên trên trục `x` nên cả 3 thành phần `y` đều dương (`+`).

#### Bước 3 — Tổng hợp thành phần F_Rx và F_Ry
- `F_Rx = ∑F_x = +281,908 + 0 − 166,154 = +115,754 N` (sang phải)
- `F_Ry = ∑F_y = +102,606 + 200,000 + 69,231 = +371,837 N` (lên trên)

> **Giải thích Vì sao:** Cả `F_Rx` và `F_Ry` đều dương (`+`) nên **F_R** nằm trọn trong góc phần tư I — góc `arctan` chính là góc đo từ `+x` mà không cần cộng/trừ `180°`.

#### Bước 4 — Tính F_R và chuyển gốc đo sang trục x'
- `F_R = √(115,754² + 371,837²) = √(13 399,0 + 138 262,6) = 389,438 N ≈ 389 N`
- Góc so với `+x` (góc phần tư I): `φ_x = arctan(371,837 / 115,754) = 72,708°`
- Chuyển gốc đo sang trục `x'` (đã quay `+30°`): `φ_x' = 72,708° − 30° = 42,708° ≈ 42,7°`

> **Giải thích Vì sao:** Tổng góc từ `+x` lên tới **F_R** là `φ_x = 72,7°`. Đoạn dưới từ `+x` lên tới trục `x'` đã chiếm `30°`. Vì vậy phần còn lại đo CCW từ trục `x'` lên **F_R** chính là hiệu `72,7° − 30° = 42,7°`. *(Xem hình 3 cung phân tầng `step-2-4` trên bản Web).*

#### Bước 5 — Kết luận & Kiểm chứng chéo
- Góc thực từ `+x`: `30° + 42,708° = 72,708°`.
- `F_R·cos(72,708°) = 389,438 × 0,29723 = +115,754 N` (= `F_Rx`, khớp).
- `F_R·sin(72,708°) = 389,438 × 0,95481 = +371,837 N` (= `F_Ry`, khớp).

> **Giải thích Vì sao:** Ghi rõ "(CCW từ trục x')" ngay sau đáp số `42,7°` giúp người chấm thấy rõ bạn hiểu đúng gốc đo góc của đề bài.

**Đáp số:** `F_R = 389 N`; `φ_x' = 42,7°` (CCW từ trục `x'`).

> **Bẫy cần tránh:** Đề không hỏi góc so với trục `x` (`72,7°`) mà hỏi góc so với **trục `x'`** (`42,7°`).

---

### Bài 2-5
**Đề bài:** Cho `θ = 60°` và `F = 20 kN` (góc phần tư III, hợp `−x` góc `θ`), cùng lực `50 kN` (tỷ lệ `3-4-5`, góc phần tư I) và `40 kN` (tỷ lệ `1-1-√2`, góc phần tư IV). Xác định độ lớn và phương chiều (**theo chiều CW từ `+x`**) của véctơ hợp lực.

#### Bước 1 — Đọc đề, xác định góc phần tư & chiều đo CW
- Lực `50 kN` (góc phần tư I: lên-phải, tam giác ngang `4` – đứng `3` – huyền `5`).
- Lực `40 kN` (góc phần tư IV: xuống-phải, tam giác `1–1–√2`).
- Lực `F = 20 kN` (góc phần tư III: xuống-trái, hợp trục `−x` góc `θ = 60°`).
- Chú ý yêu cầu đặc biệt: đo góc theo chiều **CÙNG chiều kim đồng hồ (CW)** tính từ **`+x`**.

> **Giải thích Vì sao:** Đề Chương 2 đổi liên tục chiều đo góc (CCW từ `+x`, CCW từ `x'`, hay CW từ `+x`). Đọc kỹ dòng này ngay Bước 1 giúp tránh mất điểm oan cuối bài.

#### Bước 2 — Lập bảng chiếu 3 lực lên hệ trục Oxy

| Lực | Độ lớn (kN) | Góc / Tỷ lệ | Thành phần F_x (kN) | Thành phần F_y (kN) |
| :--- | :---: | :--- | :--- | :--- |
| **Lực 50 kN** | `50` | Tam giác `4–3–5` (góc I) | `+50 × (4/5) = +40,000` | `+50 × (3/5) = +30,000` |
| **Lực 40 kN** | `40` | Tam giác `1–1–√2` (góc IV) | `+40/√2 = +28,284` | `−40/√2 = −28,284` |
| **F = 20 kN** | `20` | `60°` từ `−x` (góc III) | `−20·cos(60°) = −10,000` | `−20·sin(60°) = −17,321` |

> **Giải thích Vì sao:** Khác với bài `2-2` và `2-3` đo từ `−y`, góc `60°` của lực `F = 20 kN` đo từ trục ngang **`−x`**, nên chiếu lên `x` dùng `cos(60°) = 0,5` và lên `y` dùng `sin(60°) = 0,86603`.

#### Bước 3 — Tổng hợp thành phần F_Rx và F_Ry
- `F_Rx = ∑F_x = +40,000 + 28,2843 − 10,000 = +58,284 kN` (sang phải)
- `F_Ry = ∑F_y = +30,000 − 28,2843 − 17,3205 = −15,605 kN` (xuống dưới)

> **Giải thích Vì sao:** Dấu `(+, −)` cho biết hợp lực nằm bên dưới trục `+x`, thuộc **góc phần tư IV**. Vì `F_Rx` gấp gần 4 lần độ lớn `F_Ry` nên góc nghiêng khá nhỏ (`≈ 15°`).

#### Bước 4 — Tính độ lớn F_R & góc CW từ +x
- `F_R = √(58,284² + (−15,605)²) = √(3397,06 + 243,51) = 60,337 kN ≈ 60,3 kN`
- Góc nhọn dưới trục `+x` (chiều CW): `φ_CW = arctan(15,605 / 58,284) = 14,989° ≈ 15,0°`
- *(Đối chiếu nếu hỏi CCW từ `+x`: `θ_CCW = 360° − 14,989° = 345,01° ≈ 345°`)*

> **Giải thích Vì sao:** Từ `+x` quay xuống dưới (CW) đúng một góc nhỏ `15,0°` là chạm ngay **F_R**, trong khi đi ngược chiều kim đồng hồ phải vòng gần hết một vòng (`345°`). Vì đề hỏi CW nên đáp số chuẩn là `15,0°` (giữ số `0` sau dấu phẩy để đủ 3 CS). *(Xem hình `step-2-5` trên bản Web).*

#### Bước 5 — Kết luận & Kiểm chứng chéo ngược
- `F_R·cos(−14,989°) = 60,337 × 0,96598 = +58,284 kN` (= `F_Rx`, khớp).
- `F_R·sin(−14,989°) = 60,337 × (−0,25863) = −15,605 kN` (= `F_Ry`, khớp).

> **Giải thích Vì sao:** Giá trị `14,989°` làm tròn 3 chữ số có nghĩa phải ghi đủ `15,0°`, không viết cộc là `15°`.

**Đáp số:** `F_R = 60,3 kN`; `φ = 15,0°` (CW từ `+x`).

> **Bẫy cần tránh:** Nếu đáp bằng góc CCW sẽ là `345°` — phải trả lời đúng góc CW theo yêu cầu đề là `15,0°`.

---

### Bài 2-6
**Đề bài:** Xác định độ lớn và phương chiều của véctơ mômen tổng hợp các lực lấy đối với điểm `P(4, 3) m`: lực `260 N` (đứng `12`, ngang `5`, huyền `13`) đặt tại `B(6, 0) m` và lực `400 N` (hợp ngang `30°` lên-phải) đặt tại `A(2, −5) m`.

#### Bước 1 — Đọc tọa độ điểm đặt lực & tách thành phần (F_x, F_y)
- Tại `B(6; 0) m` — lực `260 N` (tam giác đứng `12`, ngang `5`, huyền `13`, hướng lên-phải):
  - `F_Bx = +260 × (5/13) = +100,00 N`; `F_By = +260 × (12/13) = +240,00 N`
- Tại `A(2; −5) m` — lực `400 N` (hợp phương ngang `30°`, hướng lên-phải):
  - `F_Ax = +400·cos(30°) = +346,410 N`; `F_Ay = +400·sin(30°) = +200,00 N`

> **Giải thích Vì sao:** Dùng Định lý Varignon giúp thay việc tìm khoảng cách xiên vuông góc phức tạp bằng cách tách mỗi lực thành `(F_x, F_y)` rồi cộng đại số mômen của từng thành phần.

#### Bước 2 — Tính véctơ vị trí tương đối (Δx, Δy) từ tâm P(4, 3)
- Quy ước tâm lấy mômen `P(4; 3) m`, **CCW dương (`+`)**, công thức `M_P = Δx·F_y − Δy·F_x`.
- Từ `P` đến `B(6; 0)`: `Δx_B = 6 − 4 = +2 m`; `Δy_B = 0 − 3 = −3 m`.
- Từ `P` đến `A(2; −5)`: `Δx_A = 2 − 4 = −2 m`; `Δy_A = −5 − 3 = −8 m`.

> **Giải thích Vì sao:** Nguyên tắc vàng là lấy **tọa độ điểm đặt lực TRỪ tọa độ tâm lấy mômen** (`điểm − tâm`). Kiểm tra trực quan: `B` nằm phải `P` `2 m` (`+2`) và dưới `P` `3 m` (`−3`); `A` nằm trái `P` `2 m` (`−2`) và dưới `P` `8 m` (`−8`).

#### Bước 3 — Lập bảng kê Thành phần lực – Tay đòn – Mômen

| Thành phần | (Δx; Δy) (m) | Giá trị (N) | Cánh tay đòn & chiều quay quanh P | M_P (N·m) |
| :--- | :---: | :---: | :--- | :---: |
| **F_By** | `(+2; −3)` | `+240,00` | `d = 2 m`, đẩy lên bên phải `P` ⇒ CCW (`+`) | `+480,00` |
| **F_Bx** | `(+2; −3)` | `+100,00` | `d = 3 m`, đẩy phải bên dưới `P` ⇒ CCW (`+`) | `+300,00` |
| **F_Ay** | `(−2; −8)` | `+200,00` | `d = 2 m`, đẩy lên bên trái `P` ⇒ CW (`−`) | `−400,00` |
| **F_Ax** | `(−2; −8)` | `+346,41` | `d = 8 m`, đẩy phải bên dưới `P` ⇒ CCW (`+`) | `+2771,28` |

> **Giải thích Vì sao:** Đối chiếu trực giác cánh tay đòn quanh `P` (tưởng tượng đóng đinh tại `P` rồi xem từng mũi tên làm tấm phẳng quay CCW hay CW) hoàn toàn trùng dấu với công thức đại số `Δx·F_y − Δy·F_x`. *(Xem hình `step-2-6` trên bản Web).*

#### Bước 4 — Cộng tổng mômen M_P từng dòng
- `M_P(B) = Δx_B·F_By − Δy_B·F_Bx = (+2)(240,00) − (−3)(100,00) = 480,00 + 300,00 = +780,00 N·m`
- `M_P(A) = Δx_A·F_Ay − Δy_A·F_Ax = (−2)(200,00) − (−8)(346,410) = −400,00 + 2771,28 = +2371,28 N·m`
- `M_P = M_P(B) + M_P(A) = 780,00 + 2371,28 = +3151,28 N·m ≈ 3,15 kN·m`

> **Giải thích Vì sao:** Để ý hai dấu trừ ở `−(−3)(100) = +300` và `−(−8)(346,41) = +2771,28`. Dấu dương cuối cùng khẳng định chiều quay tổng hợp là **CCW** (hướng ra ngoài mặt giấy theo trục `+z`).

#### Bước 5 — Kết luận (3 CS) & Kiểm chứng chéo
- Kiểm chứng bằng cách đổi nhóm cộng (ngang/đứng): `(+480,00 − 400,00) + (+300,00 + 2771,28) = +80,00 + 3071,28 = +3151,28 N·m` (khớp).

> **Giải thích Vì sao:** Thống nhất chuẩn làm tròn 3 chữ số có nghĩa: `3151,28 N·m` làm tròn 3 CS là `3150 N·m = 3,15 kN·m`.

**Đáp số:** `M_P = 3,15 kN·m` (hoặc `3150 N·m`), chiều **CCW** (`+z`).

> **Bẫy cần tránh:** Tam giác `5-12-13` có cạnh đứng `12`, ngang `5` — tránh gán ngược thành `F_Bx = 240`.

---

### Bài 2-7
**Đề bài:** Biết mômen tổng hợp của các lực đối với điểm `A` là `4800 N·m` theo chiều cùng chiều kim đồng hồ (**CW**). Xác định độ lớn của lực `F₃` (tại `(5, −4)` tỷ lệ đứng `4`, ngang `3`), lấy `F₁ = 300 N` tại `(2, 0)`, `F₂ = 400 N` tại `(5, 0)`.

#### Bước 1 — Đặt gốc tọa độ tại A(0, 0) & tách thành phần 3 lực
- `F₁ = 300 N` tại `(2; 0) m`, xuống-phải `30°` so với đứng: `F₁x = +150,00 N`; `F₁y = −300·cos(30°) = −259,808 N`.
- `F₂ = 400 N` tại `(5; 0) m`, lên-phải `60°` so với `+x`: `F₂x = +200,00 N`; `F₂y = +400·sin(60°) = +346,410 N`.
- `F₃` (ẩn) tại `(5; −4) m`, tam giác đứng `4` – ngang `3` – huyền `5`: `F₃x = +0,6·F₃`; `F₃y = −0,8·F₃`.

> **Giải thích Vì sao:** Đặt gốc `A(0, 0)` ngay tại tâm lấy mômen giúp `(Δx, Δy)` chính bằng tọa độ `(x, y)` của từng điểm đặt lực — đỡ một phép trừ và tránh nhầm dấu.

#### Bước 2 — Quy ước dấu tổng mômen M_A
- Quy ước **CCW dương (`+`)**, CW âm (`−`).
- Đề cho tổng mômen là `4800 N·m` theo chiều **CW** ⇒ **`M_A = −4800 N·m`**.

> **Giải thích Vì sao:** Lỗi kinh điển ở bài này là quên dấu trừ ở vế phải (`+4800` thay vì `−4800`). Luôn dịch chữ **CW** thành dấu **`−`** trước khi lập phương trình.

#### Bước 3 — Lập bảng kê cả 6 thành phần lực quanh A

| Thành phần | (Δx; Δy) (m) | Giá trị (N) | Cánh tay đòn & chiều quay quanh A | M_A (N·m) |
| :--- | :---: | :---: | :--- | :---: |
| **F₁x** | `(+2; 0)` | `+150,00` | `d = 0` (đường tác dụng đi qua `A`) | `0` |
| **F₁y** | `(+2; 0)` | `−259,808` | `d = 2 m`, kéo xuống phải `A` ⇒ CW (`−`) | `−519,615` |
| **F₂x** | `(+5; 0)` | `+200,00` | `d = 0` (đường tác dụng đi qua `A`) | `0` |
| **F₂y** | `(+5; 0)` | `+346,410` | `d = 5 m`, đẩy lên phải `A` ⇒ CCW (`+`) | `+1732,051` |
| **F₃x** | `(+5; −4)` | `+0,6·F₃` | `d = 4 m`, kéo phải dưới `A` ⇒ CCW (`+`) | `+2,4·F₃` |
| **F₃y** | `(+5; −4)` | `−0,8·F₃` | `d = 5 m`, kéo xuống phải `A` ⇒ CW (`−`) | `−4,0·F₃` |

> **Giải thích Vì sao:** Tại góc dưới bên phải `(5, −4)`, thành phần ngang `F₃x` kéo sang phải ở phía dưới `A` nên bẻ khung quay **CCW (`+`)** cho `+2,4·F₃`; còn `F₃y` kéo xuống bên phải `A` nên bẻ khung quay **CW (`−`)** cho `−4,0·F₃`. Hai mômen ngược dấu nhau. *(Xem hình `step-2-7` trên bản Web).*

#### Bước 4 — Thiết lập phương trình ∑M_A = −4800 và giải tìm F₃
- `M_A(F₃) = −4,0·F₃ + 2,4·F₃ = −1,6·F₃`
- Phương trình: `−519,615 + 1732,051 − 1,6·F₃ = −4800`
- `⇒ +1212,436 − 1,6·F₃ = −4800`
- `⇒ 1,6·F₃ = 4800 + 1212,436 = 6012,436`
- `⇒ F₃ = 6012,436 / 1,6 = 3757,77 N ≈ 3,76 kN`

> **Giải thích Vì sao:** Riêng **F₁** và **F₂** đã tạo mômen dương `+1212,4 N·m (CCW)`. Để kéo tổng mômen lật sang âm `−4800 N·m (CW)`, lực `F₃` phải gánh tổng cộng `6012,4 N·m (CW)` — hoàn toàn hợp lý.

#### Bước 5 — Kết luận (3 CS) & Kiểm chứng chéo ngược
- Thế ngược `F₃ = 3757,772 N`: `−519,615 + 1732,051 + 2,4(3757,772) − 4,0(3757,772) = +1212,436 − 6012,436 = −4800,00 N·m` (`4800 N·m CW`, khớp tuyệt đối).

> **Giải thích Vì sao:** Thống nhất làm tròn 3 chữ số có nghĩa: `3757,77 N → 3,76 kN = 3760 N`.

**Đáp số:** `F₃ = 3,76 kN` (hoặc `3760 N`).

> **Bẫy cần tránh:** Hai thành phần `F₃x` (tay đòn `4 m`, quay **CCW**) và `F₃y` (tay đòn `5 m`, quay **CW**) tạo mômen **ngược dấu nhau**, rất dễ cộng nhầm thành cùng dấu trừ.

---

### Bài 2-8
**Đề bài:** Xác định độ lớn và chiều của mômen ngẫu tạo bởi hai lực `5 kN` ngược chiều đặt tại `A(−0,5; 4) m` và `B(2; 1) m` (hợp phương đứng `30°`).

#### Bước 1 — Đọc tọa độ & tách thành phần cặp lực 5 kN
- Tại `B(2; 1) m` (lên-phải, `30°` từ phương đứng): `F_Bx = +5·sin(30°) = +2,500 kN`; `F_By = +5·cos(30°) = +4,3301 kN`.
- Tại `A(−0,5; 4) m` (xuống-trái, ngược chiều **F_B**): `F_Ax = −2,500 kN`; `F_Ay = −4,3301 kN`.

> **Giải thích Vì sao:** Hai lực cùng độ lớn `5 kN`, song song và ngược chiều tạo thành một **ngẫu lực**. Nhờ tính chất véctơ tự do, chọn tâm ngay tại **`A`** giúp lực tại `A` có `d = 0` (triệt tiêu khỏi phép tính).

#### Bước 2 — Tính véctơ vị trí từ tâm A(−0,5; 4) đến B(2; 1)
- `Δx = x_B − x_A = 2 − (−0,5) = +2,5 m` (`B` nằm phải `A` `2,5 m`).
- `Δy = y_B − y_A = 1 − 4 = −3,0 m` (`B` nằm dưới `A` `3,0 m`).

> **Giải thích Vì sao:** Điểm bẫy là nhìn nhầm hoành độ `0,5 m` của `A` cùng phía với `B` rồi trừ ra `1,5 m`. Thực chất `A` ở **bên trái trục `y`** (`−0,5`) và `B` ở **bên phải trục `y`** (`+2`), nên khoảng cách ngang là `0,5 + 2 = 2,5 m`.

#### Bước 3 — Lập bảng kê lực quanh tâm A

| Thành phần | (Δx; Δy) (m) | Giá trị (kN) | Cánh tay đòn & chiều quay quanh A | M_A (kN·m) |
| :--- | :---: | :---: | :--- | :---: |
| **F_A (cả 2 tp)** | `(0; 0)` | `(−2,50; −4,33)` | `d = 0` (đặt ngay tại tâm `A`) | `0` |
| **F_By** | `(+2,5; −3,0)` | `+4,3301` | `d = 2,5 m`, đẩy lên bên phải `A` ⇒ CCW (`+`) | `+10,8253` |
| **F_Bx** | `(+2,5; −3,0)` | `+2,5000` | `d = 3,0 m`, đẩy phải dưới `A` ⇒ CCW (`+`) | `+7,5000` |

> **Giải thích Vì sao:** Cả hai thành phần `F_By` và `F_Bx` tại `B` đều xoay ngược chiều kim đồng hồ (CCW, `+`) quanh điểm `A`, nên cộng dồn cùng dấu dương. *(Xem hình `step-2-8` trên bản Web).*

#### Bước 4 — Tính mômen ngẫu lực M_C từng dòng
- `M_C = Δx·F_By − Δy·F_Bx`
- `= (+2,5)(+4,3301) − (−3,0)(+2,5000)`
- `= +10,8253 + 7,5000 = +18,3253 kN·m ≈ 18,3 kN·m`

> **Giải thích Vì sao:** Dấu dương (`+`) khẳng định mômen ngẫu lực có chiều **CCW** (véctơ hướng theo trục `+z`).

#### Bước 5 — Kết luận & Kiểm chứng chéo quanh gốc O(0, 0)
- `M_O(A) = (−0,5)(−4,3301) − (4)(−2,5000) = +2,1651 + 10,0000 = +12,1651 kN·m`
- `M_O(B) = (2)(+4,3301) − (1)(+2,5000) = +8,6603 − 2,5000 = +6,1603 kN·m`
- `M_O = 12,1651 + 6,1603 = +18,3253 kN·m` (trùng khít `M_A`).

> **Giải thích Vì sao:** Dù lấy mômen quanh `A` hay gốc `O(0, 0)` đều ra `+18,3253 kN·m` — chứng tỏ mômen ngẫu lực không phụ thuộc tâm lấy mômen.

**Đáp số:** `M_C = 18,3 kN·m`, chiều **ngược chiều kim đồng hồ (CCW)**.

> **Bẫy cần tránh:** Dễ nhìn nhầm hoành độ `0,5 m` của `A` nằm cùng phía với `B`; thực chất `A` nằm bên trái trục `y` (`Δx = 2,5 m`).

---

### Bài 2-9
**Đề bài:** Cho hai ngẫu tác dụng lên dầm như hình vẽ (cặp `200 lb` nằm ngang cách nhau đứng `1,5 ft`, lệch ngang `2 ft`; cặp `F` nghiêng `30°` cách nhau đứng `1,25 ft`). Xác định độ lớn của lực `F` sao cho mômen ngẫu tổng hợp là `450 lb·ft`, có chiều ngược chiều kim đồng hồ (**CCW**). Mômen ngẫu tổng hợp tác dụng lên dầm ở vị trí nào?

#### Bước 1 — Đọc đề, nhận diện dữ kiện thực & dữ kiện gây nhiễu
- Ngẫu 1: cặp `200 lb` nằm ngang (trên sang trái, dưới sang phải), lệch đứng `1,5 ft`, lệch ngang `2 ft`.
- Ngẫu 2: cặp `F` nghiêng `30°` so với phương ngang, hai điểm đặt cùng đường thẳng đứng cách nhau `1,25 ft`.
- Yêu cầu: `M_R = +450 lb·ft (CCW)`; nêu rõ vị trí tác dụng.

> **Giải thích Vì sao:** Với hai lực nằm ngang, khoảng cách vuông góc (cánh tay đòn) luôn đo theo **phương thẳng đứng**; khoảng cách `2 ft` nằm song song với phương lực nên chỉ là dữ kiện gây nhiễu.

#### Bước 2 — Tách thành phần cặp lực F & quy ước dấu
- Quy ước **CCW dương (`+`)** ⇒ `M_R = +450 lb·ft`.
- Thành phần ngang cặp `F`: `F_x = F·cos(30°)` (ngược chiều nhau, cách đứng `d₂ = 1,25 ft`).
- Thành phần đứng cặp `F`: `F_y = F·sin(30°)` (cùng nằm trên 1 đường thẳng đứng ⇒ `d = 0`).

> **Giải thích Vì sao:** Hai lực song song nằm trên cùng một đường thẳng có cánh tay đòn bằng `0`, nên cặp `F·sin(30°)` tự triệt tiêu hoàn toàn mômen.

#### Bước 3 — Lập bảng kê từng ngẫu lực

| Cặp lực / Thành phần | Độ lớn mỗi lực | Tay đòn vuông góc d (ft) | Chiều quay | Mômen (lb·ft) |
| :--- | :--- | :---: | :--- | :---: |
| **Ngẫu 1 (200 lb)** | `200 lb` (ngang) | `1,5` (bỏ `2 ft`) | CCW (`+`) | `+300,00` |
| **Ngẫu 2 — F·sin(30°)** | `F·sin(30°)` (đứng) | `0` (cùng đường) | không quay | `0` |
| **Ngẫu 2 — F·cos(30°)** | `F·cos(30°)` (ngang) | `1,25` | CCW (`+`) | `+1,25·F·cos(30°)` |

> **Giải thích Vì sao:** Chỉ cặp ngang `200 lb` (`d₁ = 1,5 ft`) và cặp ngang `F·cos(30°)` (`d₂ = 1,25 ft`) thực sự tạo mômen quay CCW (`+`). *(Xem hình `step-2-9` trên bản Web).*

#### Bước 4 — Lập phương trình tổng ngẫu & giải tìm F
- `M_R = M₁ + M₂ = 450 ⇒ 300 + 1,25·F·cos(30°) = 450`
- `⇒ 1,25·F·cos(30°) = 450 − 300 = 150 lb·ft`
- `⇒ F = 150 / (1,25·cos(30°)) = 120 / (√3 / 2) = 80√3 = 138,564 lb ≈ 139 lb`

> **Giải thích Vì sao:** Ngẫu 2 phải đóng góp phần thiếu `150 lb·ft` với tay đòn `1,25 ft`, nên lực ngang cần có là `150 / 1,25 = 120 lb`. Vì `F` nằm nghiêng `30°`, độ lớn toàn phần `F = 120 / cos(30°) = 139 lb` luôn lớn hơn `120 lb`.

#### Bước 5 — Kết luận vị trí tác dụng & Kiểm chứng chéo
- Thử lại: `200(1,5) + 1,25(138,564)·cos(30°) = 300,000 + 150,000 = +450,000 lb·ft` (CCW, khớp).
- Vị trí tác dụng: Vì mômen ngẫu là **véctơ tự do**, ngẫu tổng hợp `450 lb·ft (CCW)` có thể tác dụng tại **bất kỳ điểm nào trên dầm**.

> **Giải thích Vì sao:** Đừng bỏ sót câu hỏi thứ hai "tác dụng ở vị trí nào?" — với ngẫu lực, câu trả lời chuẩn lý thuyết là **bất kỳ điểm nào trên dầm**.

**Đáp số:** `F = 139 lb`; tác dụng tại **bất kỳ điểm nào trên dầm** (véctơ tự do).

> **Bẫy cần tránh:** Kích thước `2 ft` trên hình của cặp `200 lb` là dữ kiện gây nhiễu — cánh tay đòn của hai lực nằm ngang phải đo theo **phương thẳng đứng** (`1,5 ft`).

---

### Bài 2-10
**Đề bài:** Xác định tổng mômen ngẫu lực tác dụng trên dầm theo 2 cách: (a) tính tổng mômen đối với điểm `O`, và (b) tính tổng mômen đối với điểm `A`.

#### Bước 1 — Xác định tọa độ & cộng hợp lực tại B và A
- Chọn gốc tại `O(0; 0) m` ⇒ `A(−1,8; −0,3) m` và `B(−(1,8 + 1,5); 0) = B(−3,3; 0) m`.
- Tại `B`: lực `8 kN` (`45°` từ `+y` sang trái) `= (−5,6569; +5,6569) kN`; lực `2 kN` (`30°` từ `+y` sang phải) `= (+1,0000; +1,7321) kN`.
- Hợp lực tại `B`: `R_Bx = −5,6569 + 1,0000 = −4,6569 kN`; `R_By = +5,6569 + 1,7321 = +7,3889 kN`.
- Tại `A` có cặp đối xứng ngược chiều: **R_A** = −**R_B** = `(+4,6569; −7,3889) kN`.

> **Giải thích Vì sao:** Gộp 2 lực tại `B` thành 1 hợp lực **R_B** và 2 lực tại `A` thành **R_A = −R_B** giúp rút gọn từ 4 lực xuống đúng 1 cặp ngẫu lực duy nhất, rất khó nhầm dấu.

#### Bước 2 — Quy ước dấu & xác định (Δx, Δy) cho 2 tâm O và A
- Quy ước **CCW dương (`+`)**, CW âm (`−`).
- Cách (a) quanh `O(0; 0)`: `(Δx_B; Δy_B) = (−3,3; 0) m`; `(Δx_A; Δy_A) = (−1,8; −0,3) m`.
- Cách (b) quanh `A(−1,8; −0,3)`: `(Δx_B/A; Δy_B/A) = (−3,3 − (−1,8); 0 − (−0,3)) = (−1,5; +0,3) m`.

> **Giải thích Vì sao:** Hoành độ của `B` tính từ ngàm `O` là `−(1,8 + 1,5) = −3,3 m` (không phải `−1,5 m`); hiệu số tọa độ từ `A` tới `B` mới là `−1,5 m`.

#### Bước 3 — Bảng đối chiếu mômen theo Cách (a) và Cách (b)

| Tâm & Lực | (Δx; Δy) (m) | (R_x; R_y) (kN) | Phép tính Δx·R_y − Δy·R_x | Mômen (kN·m) |
| :--- | :---: | :---: | :--- | :---: |
| **(a) R_B quanh O** | `(−3,3; 0)` | `(−4,657; +7,389)` | `(−3,3)(7,3889) − (0)(−4,6569)` | `−24,3834` |
| **(a) R_A quanh O** | `(−1,8; −0,3)` | `(+4,657; −7,389)` | `(−1,8)(−7,3889) − (−0,3)(4,6569)` | `+14,6971` |
| **(b) R_A quanh A** | `(0; 0)` | `(+4,657; −7,389)` | đi qua tâm `A` (`d = 0`) | `0` |
| **(b) R_B quanh A** | `(−1,5; +0,3)` | `(−4,657; +7,389)` | `(−1,5)(7,3889) − (0,3)(−4,6569)` | `−9,6863` |

> **Giải thích Vì sao:** Chọn tâm đặt ngay tại `A` (hoặc `B`) loại bỏ hoàn toàn 1 trong 2 hợp lực, rút từ 2 dòng tính dài còn đúng 1 dòng duy nhất mà vẫn cho cùng kết quả. *(Xem hình `step-2-10` trên bản Web).*

#### Bước 4 — Tính chi tiết tổng mômen theo 2 cách
- **Cách (a) quanh `O`:** `M_O = −24,3834 + (+13,3000 + 1,3971) = −24,3834 + 14,6971 = −9,6863 kN·m`
- **Cách (b) quanh `A`:** `M_A = 0 + (−11,0834 + 1,3971) = −9,6863 kN·m`

> **Giải thích Vì sao:** Số hạng `+1,3971` giống hệt nhau ở cả hai cách vì độ chênh lệch chiều cao giữa `B` và `A` đúng bằng `0,3 m`. Dấu âm (`−`) cho biết chiều quay **CW**.

#### Bước 5 — Kết luận & Kiểm chứng tính bất biến
- Độ lệch giữa hai cách: `abs(M_O − M_A) = abs(−9,6863 − (−9,6863)) = 0,0000 kN·m`.
- Cả hai cách đều cho kết quả giống hệt nhau: `M_C = 9,69 kN·m`, chiều **CW**.

> **Giải thích Vì sao:** Nếu khi làm bài hai cách lệch nhau dù chỉ `0,1`, chắc chắn bạn đã nhầm dấu tọa độ `(Δx, Δy)` ở một trong hai điểm — đây là công cụ tự kiểm tra cực mạnh.

**Đáp số:** `M_O = M_A = 9,69 kN·m` (CW).

> **Bẫy cần tránh:** Hoành độ của `B` tính từ `O` là `1,8 + 1,5 = 3,3 m` (nhiều bạn cộng thiếu lấy `1,5 m`).
