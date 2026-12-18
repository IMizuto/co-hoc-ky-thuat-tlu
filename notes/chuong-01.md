# CHƯƠNG 1: CÁC KHÁI NIỆM CƠ BẢN, TIÊN ĐỀ TĨNH HỌC & HỆ ĐƠN VỊ

> **Phạm vi:** Tài liệu bổ sung chuẩn hóa cho môn **Cơ học Kỹ thuật – ĐH Thủy lợi (TLU)**, dựa trên giáo trình R.C. Hibbeler (*Engineering Mechanics: Statics*) và *Giáo trình Cơ học Kỹ thuật* (PGS.TS. Nguyễn Ngọc Huyên chủ biên).

---

## 1. Tóm tắt Lý thuyết Cốt lõi

### 1.1. Các khái niệm mô hình hóa cơ bản
- **Chất điểm (Particle):** Vật thể có khối lượng nhưng kích thước có thể bỏ qua so với phạm vi chuyển động hoặc kích thước hệ (ví dụ: nút dây cáp, điểm treo vật).
- **Vật rắn tuyệt đối (Rigid Body):** Tập hợp vô số chất điểm mà khoảng cách giữa hai điểm bất kỳ luôn không đổi dưới tác dụng của lực (không bị biến dạng).
- **Lực (Force):** Đại lượng véctơ đặc trưng cho tác dụng cơ học giữa các vật thể, gồm 3 yếu tố: **điểm đặt**, **phương chiều** và **độ lớn**.
- **Véctơ trượt (Sliding Vector):** Trong Tĩnh học vật rắn tuyệt đối, lực là véctơ trượt dọc theo đường tác dụng của nó (nguyên lý truyền lực).

### 1.2. Ba Định luật Newton & Định luật Vạn vật Hấp dẫn
1. **Định luật I (Quán tính):** Một chất điểm đứng yên hoặc chuyển động thẳng đều nếu hợp lực tác dụng lên nó bằng **0**.
2. **Định luật II (Động lực học):** Gia tốc của chất điểm tỷ lệ thuận với hợp lực tác dụng và cùng hướng với hợp lực:

   > **F** = m·**a**

3. **Định luật III (Tác dụng – Phản tác dụng):** Hai vật tương tác với nhau bằng hai lực có cùng độ lớn, cùng đường tác dụng và ngược chiều.
4. **Định luật Vạn vật Hấp dẫn:** Lực hút giữa hai chất điểm khối lượng `m₁`, `m₂` cách nhau đoạn `r`:

   > F = G · (m₁ · m₂) / r², với G = 66,73 × 10⁻¹² m³/(kg·s²)

   Trọng lượng của vật gần mặt đất (`W = m·g`):
   - Hệ SI: `g = 9,81 m/s²`
   - Hệ Anh (US Customary): `g = 32,2 ft/s²`

### 1.3. Các Tiên đề Tĩnh học (Giáo trình TLU)
- **Tiên đề 1 (Cân bằng của hai lực):** Hai lực tác dụng lên vật rắn tự do cân bằng nhau khi và chỉ khi chúng có cùng đường tác dụng, cùng độ lớn và ngược chiều.
- **Tiên đề 2 (Thêm hoặc bớt hệ lực cân bằng):** Tác dụng của một hệ lực lên vật rắn không thay đổi nếu ta thêm vào hoặc bớt đi một hệ lực cân bằng. *(Hệ quả: Nguyên lý truyền lực — có thể trượt điểm đặt lực dọc theo đường tác dụng).*
- **Tiên đề 3 (Quy tắc hình bình hành lực):** Hợp lực của hai lực đồng quy là đường chéo của hình bình hành dựng trên hai véctơ lực đó:

  > F_R = √(F₁² + F₂² + 2·F₁·F₂·cos(φ))

- **Tiên đề 4 (Tác dụng và phản tác dụng):** Tương ứng Định luật III Newton.
- **Tiên đề 5 (Nguyên lý hóa rắn):** Nếu một vật biến dạng đang cân bằng dưới tác dụng của hệ lực, thì sự cân bằng vẫn giữ nguyên khi ta hóa rắn vật đó lại.

---

## 2. Bảng Đổi Đơn Vị SI ↔ Hệ Anh (US Customary) & Quy Ước Số

Đề bài ở TLU giữ nguyên nhiều bài từ sách Hibbeler nên thường xuyên dùng cả đơn vị **SI (`N, kN, m, kg`)** và **hệ Anh (`lb, kip, ft, in, mi, slug`)**. Cần thuộc lòng bảng quy đổi sau:

| Đại lượng | Hệ SI | Hệ Anh (US) | Hệ số quy đổi chính xác |
| :--- | :--- | :--- | :--- |
| **Chiều dài** | m, mm | ft (foot), in (inch), mi (dặm) | 1 ft = 12 in = 0,3048 m<br>1 in = 25,4 mm<br>1 mi = 5280 ft = 1609,344 m |
| **Lực** | N, kN | lb (pound), kip (1 kip = 1000 lb) | 1 lb = 4,44822 N ≈ 4,448 N<br>1 kip = 4,44822 kN |
| **Khối lượng** | kg, tấn (1000 kg) | slug (lb·s²/ft) | 1 slug = 14,5939 kg |
| **Mômen** | N·m, kN·m | lb·ft, lb·in | 1 lb·ft = 1,35582 N·m |
| **Áp suất / Ứng suất** | Pa = N/m², kPa | psf (lb/ft²), psi (lb/in²) | 1 lb/ft² = 47,8803 Pa<br>1 psi = 6894,76 Pa ≈ 6,895 kPa |
| **Gia tốc trọng trường** | g = 9,81 m/s² | g = 32,2 ft/s² | Tuyệt đối **không trộn** 9,81 vào bài `ft` hoặc 32,2 vào bài `m` |

### Quy tắc Làm tròn & Tiếp đầu ngữ SI
- **Tiếp đầu ngữ:** G (`10⁹`), M (`10⁶`), k (`10³`), m (`10⁻³`), μ (`10⁻⁶`).
- **Quy tắc làm tròn chuẩn Hibbeler / TLU:**
  1. Trong quá trình tính trung gian, giữ **ít nhất 4–5 chữ số có nghĩa** (tốt nhất lưu vào biến nhớ máy tính bỏ túi).
  2. Đáp số cuối cùng làm tròn **3 chữ số có nghĩa** (ví dụ: `26,8 m/s`, `610 N·m`, `3,15 kN·m`).

---

## 3. Khung Trình Bày Tự Luận 5 Bước Chuẩn Chấm Điểm TLU

Khi làm bài tập hoặc đi thi tự luận, luôn trình bày theo đúng 5 bước sau để không bị trừ điểm trình bày và tránh sót dấu:

1. **Bước 1 — Đọc đề & Đồng bộ đơn vị:** Tóm tắt giả thiết; quy đổi về cùng hệ đơn vị (`m` với `m`, `N` với `N·m`, hoặc `ft` với `lb`). Đổi khối lượng sang trọng lượng `W = m·g` nếu đề cho `kg`.
2. **Bước 2 — Vẽ sơ đồ giải phóng liên kết (FBD) / Sơ đồ lực:** Tách vật khảo sát khỏi liên kết; vẽ đủ tải trọng ngoài, kích thước và các phản lực liên kết đúng phương.
3. **Bước 3 — Chọn hệ trục tọa độ & Quy ước chiều dương:** Mặc định `+x` sang phải, `+y` hướng lên, mômen quay ngược chiều kim đồng hồ (CCW) là dương (`+`). Nếu vật nằm trên mặt nghiêng, chọn trục `x'` dọc mặt nghiêng để giảm phép chiếu.
4. **Bước 4 — Thiết lập phương trình & Tính toán:** Viết rõ từng phương trình (`∑M_O = 0`, `∑F_x = 0`, `∑F_y = 0`), giữ ≥ 4 chữ số có nghĩa khi thế số.
5. **Bước 5 — Kết luận & Kiểm chứng:** Ghi rõ độ lớn + đơn vị + chiều (hoặc góc theo đúng yêu cầu đề), sau đó thử thế ngược vào một phương trình mômen hoặc hình chiếu khác để tự kiểm tra.

---

## 4. Bài Tập Bổ Sung Chương 1 (5 Bài Nền Tảng)

### Bài 1-1. Đổi đơn vị kỹ thuật SI ↔ Hệ Anh
**Đề bài:** Thực hiện các phép đổi đơn vị sau (làm tròn 3 chữ số có nghĩa):
- (a) Vận tốc `v = 60 mi/h` sang `ft/s` và `m/s`.
- (b) Mômen `M = 450 lb·ft` sang `N·m`.
- (c) Áp suất gió `p = 200 lb/ft²` sang `kPa`.

**Lời giải chi tiết:**
- **(a)** Dùng `1 mi = 5280 ft`, `1 h = 3600 s`, `1 ft = 0,3048 m`:
  - `v = (60 × 5280) / 3600 = 88,0 ft/s`
  - `v = 88,0 × 0,3048 = 26,8224 ≈ 26,8 m/s`
- **(b)** Dùng `1 lb = 4,44822 N` và `1 ft = 0,3048 m`:
  - `M = 450 × 4,44822 × 0,3048 = 610,1179 ≈ 610 N·m`
- **(c)** Dùng `1 kPa = 1000 N/m²`:
  - `p = (200 × 4,44822) / (0,3048)² = 9576,05 Pa ≈ 9,58 kPa`

> **Bẫy cần tránh:** Nhiều bạn quên bình phương `(0,3048)²` khi đổi `ft² → m²`, dẫn đến sai lệch hơn 3 lần.

---

### Bài 1-2. Trọng lượng và Khối lượng trong hai hệ đơn vị
**Đề bài:** Cho `g = 9,81 m/s²` (SI) và `g = 32,2 ft/s²` (US). Hãy tính:
- (a) Trọng lượng theo `N` và `kN` của một ống thép có khối lượng `m = 30 kg`.
- (b) Trọng lượng theo `kN` của một dầm bê tông khối lượng `m = 2,5 tấn`.
- (c) Một kiện hàng nặng `W = 400 lb`. Đổi trọng lượng sang `N` và xác định khối lượng của kiện hàng theo `kg` và `slug`.

**Lời giải chi tiết:**
- **(a)** `W_a = m · g = 30 × 9,81 = 294,3 N ≈ 294 N = 0,294 kN`.
- **(b)** Đổi `m = 2,5 tấn = 2500 kg`:
  - `W_b = 2500 × 9,81 = 24525 N = 24,525 kN ≈ 24,5 kN`
- **(c)** Đổi trọng lượng sang Newton:
  - `W_c = 400 × 4,44822 = 1779,29 N ≈ 1,78 kN`
  - Khối lượng theo `kg`: `m = W_c / g_SI = 1779,29 / 9,81 = 181,37 kg ≈ 181 kg`
  - Khối lượng theo `slug`: `m = 400 / 32,2 = 12,422 slug ≈ 12,4 slug`

> **Lưu ý:** Trong hệ Anh, `lb` (pound-force) là **lực**, không phải khối lượng. Khi đề cho `400 lb` thì `400 lb` chính là trọng lượng `W`, **không nhân thêm** `32,2`.

---

### Bài 1-3. Định luật Vạn vật Hấp dẫn
**Đề bài:** Hai quả cầu đặc bằng thép có khối lượng lần lượt là `m₁ = 80 kg` và `m₂ = 50 kg`, tâm của chúng cách nhau `r = 0,4 m`. Tính lực hấp dẫn giữa hai quả cầu và lập tỷ số so với trọng lượng của quả cầu `m₂`.

**Lời giải chi tiết:**
- Lực hấp dẫn:
  - `F = G · (m₁ · m₂) / r² = 66,73 × 10⁻¹² × (80 × 50) / 0,4² = 1,66825 × 10⁻⁶ N ≈ 1,67 μN`
- Trọng lượng quả cầu `m₂`:
  - `W₂ = m₂ · g = 50 × 9,81 = 490,5 N`
- Tỷ số:
  - `F / W₂ = (1,66825 × 10⁻⁶) / 490,5 ≈ 3,40 × 10⁻⁹`
- **Kết luận:** Lực hấp dẫn giữa các vật thông thường nhỏ hơn hàng tỷ lần so với trọng lượng của chúng, nên trong bài toán kỹ thuật chỉ xét lực hút của Trái Đất (trọng lực).

---

### Bài 1-4. Tổng hợp lực bằng Quy tắc Hình bình hành
**Đề bài:** Hai lực **F₁** (`F₁ = 300 N`) và **F₂** (`F₂ = 400 N`) cùng tác dụng tại một chốt, hướng của chúng hợp với nhau góc `φ = 60°`. Xác định độ lớn hợp lực `F_R` và góc `α` giữa **F_R** và **F₁**.

**Lời giải chi tiết:**
- Dựng hình bình hành lực, xét nửa tam giác lực có hai cạnh `F₁ = 300 N`, `F₂ = 400 N` và góc xen giữa hai cạnh liên tiếp trong tam giác là `180° - 60° = 120°` (hoặc dùng trực tiếp dấu `+` cho góc `φ = 60°` giữa hai véctơ):
  - `F_R = √(300² + 400² + 2 × 300 × 400 × cos(60°)) = √(370 000) = 608,28 N ≈ 608 N`
- Áp dụng định lý hàm sin trong tam giác lực (góc đối diện cạnh `F₂` là `α`, góc đối diện cạnh `F_R` là `120°`):
  - `sin(α) / F₂ = sin(120°) / F_R ⇒ sin(α) = (400 · sin(120°)) / 608,28 = 0,5695 ⇒ α = 34,715° ≈ 34,7°`
- **Đáp số:** `F_R = 608 N`, hợp với **F₁** góc `α = 34,7°`.

---

### Bài 1-5. Phân tích lực theo hai trục nghiêng (Tam giác lực)
**Đề bài:** Lực thẳng đứng **F** có độ lớn `F = 600 N` hướng thẳng xuống dưới. Hãy phân tích **F** thành hai thành phần dọc theo trục `u` (hướng xuống sang phải, hợp phương ngang góc `30°`) và trục `v` (hướng xuống sang trái, hợp phương đứng góc `45°`).

**Lời giải chi tiết:**
- **Bước 1 — Dựng tam giác lực:** Từ ngọn và gốc của **F** dựng các đường song song với `u` và `v` để khép thành tam giác lực có **F** = **F_u** + **F_v**.
- **Bước 2 — Xác định các góc trong tam giác lực:**
  - Trục `u` hợp phương ngang `30°` ⇒ trục `u` hợp phương đứng (hướng xuống của **F**) một góc `90° - 30° = 60°`.
  - Trục `v` hợp phương đứng một góc `45°`.
  - Vậy hai góc kề cạnh `F` là `60°` (giữa `F` và `F_u`) và `45°` (giữa `F` và `F_v`).
  - Góc còn lại (đối diện cạnh `F`): `γ = 180° - 60° - 45° = 75°`.
- **Bước 3 — Áp dụng định lý hàm sin:**
  - `F_u / sin(45°) = F_v / sin(60°) = 600 / sin(75°)`
  - `F_u = 600 × sin(45°) / sin(75°) = 439,23 N ≈ 439 N`
  - `F_v = 600 × sin(60°) / sin(75°) = 537,95 N ≈ 538 N`
- **Kiểm chứng:** Tổng hình chiếu ngang: `F_u·cos(30°) - F_v·sin(45°) = 380,38 - 380,38 = 0`. Tổng hình chiếu đứng: `-F_u·sin(30°) - F_v·cos(45°) = -219,62 - 380,38 = -600 N` (khớp tuyệt đối).
