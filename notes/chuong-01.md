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

## 4. Bài Tập Bổ Sung Chương 1 (5 Bài Nền Tảng — Chuẩn 5 Bước × 2 Lớp)

### Bài 1-1. Đổi đơn vị kỹ thuật SI ↔ Hệ Anh
**Đề bài:** Thực hiện các phép đổi đơn vị sau (làm tròn 3 chữ số có nghĩa):
- (a) Vận tốc `v = 60 mi/h` sang `ft/s` và `m/s`.
- (b) Mômen `M = 450 lb·ft` sang `N·m`.
- (c) Áp suất gió `p = 200 lb/ft²` sang `kPa`.

#### Bước 1 — Đọc đề, nhận dạng đại lượng & phân tích đơn vị gốc
- (a) Vận tốc: `v = 60 mi/h` → đổi sang `ft/s` và `m/s`.
- (b) Mômen lực: `M = 450 lb·ft` → đổi sang `N·m`.
- (c) Áp suất gió: `p = 200 lb/ft²` → đổi sang `kPa` (`1 kPa = 1000 N/m²`).
- Hệ số gốc dùng xuyên suốt: `1 mi = 5280 ft`, `1 h = 3600 s`, `1 ft = 0,3048 m`, `1 lb = 4,44822 N`.

> **Giải thích Vì sao:** Trước khi bấm máy, luôn tách đơn vị phức hợp về các đơn vị cơ bản (dài, lực, thời gian) và ghi rõ bậc lũy thừa (`ft²` là bậc 2 của chiều dài). Đây là bước quan trọng nhất để không quên bình phương hay nhân ngược hệ số.

#### Bước 2 — Lập bảng hệ số quy đổi & phân tích thứ nguyên

| Đại lượng | Đơn vị gốc | Hệ số gốc áp dụng | Bậc lũy thừa | Đơn vị đích |
| :--- | :--- | :--- | :--- | :--- |
| **Vận tốc v** | `mi/h` | `1 mi = 5280 ft; 1 h = 3600 s; 1 ft = 0,3048 m` | `mi¹, h⁻¹, ft¹` | `ft/s` và `m/s` |
| **Mômen M** | `lb·ft` | `1 lb = 4,44822 N; 1 ft = 0,3048 m` | `lb¹, ft¹` | `N·m` |
| **Áp suất p** | `lb/ft²` | `1 lb = 4,44822 N; 1 ft = 0,3048 m; 1 kPa = 10³ Pa` | `lb¹, ft⁻²` | `kPa (kN/m²)` |

> **Giải thích Vì sao:** Dùng phương pháp khử đơn vị (nhân phân số đơn vị bằng 1): đơn vị cần triệt tiêu ở tử thì đặt ở mẫu, và ngược lại. Nhìn cột Bậc lũy thừa thấy ngay áp suất có `ft⁻²` nên phải chia cho `(0,3048)²`.

#### Bước 3 — Chốt phương pháp đổi đơn vị & quy tắc giữ chữ số trung gian
- Thực hiện đổi tuần tự từng phân số đơn vị từ tử sang mẫu.
- Quy ước chuẩn TLU/Hibbeler: giữ **≥ 5 chữ số có nghĩa** ở bước trung gian, chỉ làm tròn **3 chữ số có nghĩa** ở đáp số cuối.
- Liên hệ áp suất: `1 Pa = 1 N/m²`; `1 kPa = 1000 Pa = 1000 N/m²`.

> **Giải thích Vì sao:** Làm tròn sớm ngay ở bước trung gian (như `1 lb ≈ 4,45 N` hoặc `1 ft ≈ 0,305 m`) sẽ tích lũy sai số khi nhân chia nhiều lần, dễ làm lệch chữ số có nghĩa thứ 3.

#### Bước 4 — Thế số và biến đổi từng dòng
- **(a)**
  - `v = (60 mi/h) × (5280 ft / 1 mi) × (1 h / 3600 s) = 316 800 / 3600 = 88,0 ft/s`
  - `v = (88,0 ft/s) × (0,3048 m / 1 ft) = 26,8224 m/s ≈ 26,8 m/s`
- **(b)**
  - `M = 450 lb·ft × (4,44822 N / 1 lb) × (0,3048 m / 1 ft) = 2001,699 × 0,3048 = 610,1179 N·m ≈ 610 N·m`
- **(c)**
  - `p = (200 lb/ft²) × (4,44822 N / 1 lb) × (1 ft / 0,3048 m)² = 889,644 / 0,092903 = 9576,05 Pa`
  - `p = 9576,05 / 1000 = 9,57605 kPa ≈ 9,58 kPa`

> **Giải thích Vì sao:** Đơn vị tự gạch chéo nhau ở từng bước: câu (a) khử `mi` và `h` còn `ft/s`; câu (c) bình phương cả phân số `(1 ft / 0,3048 m)²` để có `ft²` ở tử triệt tiêu `ft²` ở mẫu, còn lại đúng `N/m² = Pa`.

#### Bước 5 — Kết luận & Kiểm chứng chéo bằng hệ số gộp
- Kiểm chứng (a): `1 mi/h = 0,44704 m/s ⇒ 60 × 0,44704 = 26,8224 m/s` (khớp tuyệt đối).
- Kiểm chứng (b): `1 lb·ft = 1,35582 N·m ⇒ 450 × 1,35582 = 610,119 N·m` (khớp).
- Kiểm chứng (c): `1 lb/ft² = 47,8803 Pa ⇒ 200 × 47,8803 / 1000 = 9,57606 kPa` (khớp).

> **Giải thích Vì sao:** Kiểm chứng bằng hệ số gộp giúp phát hiện ngay lỗi bấm thiếu bình phương hoặc nhân/chia ngược; cả 3 kết quả đều khớp đến chữ số thứ 5.

**Đáp số:** `v = 88,0 ft/s = 26,8 m/s`; `M = 610 N·m`; `p = 9,58 kPa`.

> **Bẫy cần tránh:** Nhiều bạn quên bình phương `(0,3048)²` khi đổi `ft² → m²`, dẫn đến sai lệch hơn 3 lần.

---

### Bài 1-2. Trọng lượng và Khối lượng trong hai hệ đơn vị
**Đề bài:** Cho `g = 9,81 m/s²` (SI) và `g = 32,2 ft/s²` (US). Hãy tính:
- (a) Trọng lượng theo `N` và `kN` của một ống thép có khối lượng `m = 30 kg`.
- (b) Trọng lượng theo `kN` của một dầm bê tông khối lượng `m = 2,5 tấn`.
- (c) Một kiện hàng nặng `W = 400 lb`. Đổi trọng lượng sang `N` và xác định khối lượng của kiện hàng theo `kg` và `slug`.

#### Bước 1 — Đọc đề & phân biệt đại lượng Khối lượng với Lực
- (a) Ống thép: `m_a = 30 kg` (hệ SI ⇒ `g = 9,81 m/s²`).
- (b) Dầm bê tông: `m_b = 2,5 tấn = 2,5 × 1000 = 2500 kg` (hệ SI ⇒ `g = 9,81 m/s²`).
- (c) Kiện hàng: `W_c = 400 lb` (hệ Anh ⇒ `lb` đã là đơn vị lực, `g = 32,2 ft/s²`).

> **Giải thích Vì sao:** Sai lầm phổ biến nhất là lẫn lộn giữa **khối lượng** (`kg`, `slug`) và **trọng lượng** (`N`, `lb`). Đề cho `400 lb` nghĩa là đã cho sẵn trọng lượng `W`, tuyệt đối không nhân thêm `32,2`.

#### Bước 2 — Lập bảng phân loại dữ kiện & công thức chuyển đổi

| Vật khảo sát | Dữ kiện đề cho | Bản chất vật lý | Công thức chuyển đổi | Đại lượng cần tìm |
| :--- | :--- | :--- | :--- | :--- |
| **(a) Ống thép** | `30 kg` | Khối lượng `m` (SI) | `W_a = m_a · g_SI` | `W_a (N, kN)` |
| **(b) Dầm bê tông** | `2,5 tấn (= 2500 kg)` | Khối lượng `m` (SI) | `W_b = m_b · g_SI` | `W_b (kN)` |
| **(c) Kiện hàng** | `400 lb` | Trọng lượng / Lực `W` (US) | `W_c(SI) = W_c × 4,44822; m = W / g` | `W_c (N/kN), m (kg, slug)` |

> **Giải thích Vì sao:** Trong SI, `N = kg·m/s²` nên `m · g_SI` ra đúng `N`. Trong hệ Anh, `slug = lb·s²/ft` nên `W / g_US` ra đúng `slug`.

#### Bước 3 — Chốt hằng số chuẩn TLU / Hibbeler & quy ước đơn vị
- Hệ SI: `g_SI = 9,81 m/s²`; `1 tấn = 1000 kg`; `1 kN = 1000 N`.
- Hệ Anh (US): `g_US = 32,2 ft/s²`; `1 lb = 4,44822 N`; `1 slug = 14,5939 kg`.
- Tuyệt đối không trộn `9,81` với `lb` hay `32,2` với `kg`.

> **Giải thích Vì sao:** Chương trình Cơ học Kỹ thuật ĐH Thủy lợi theo chuẩn Hibbeler dùng bắt buộc `g = 9,81 m/s²` (SI) và `g = 32,2 ft/s²` (US). Lấy `g = 9,8` hoặc `10` sẽ lệch chữ số có nghĩa thứ 3.

#### Bước 4 — Thế số và tính toán từng dòng
- **(a)** `W_a = m_a · g_SI = 30 × 9,81 = 294,30 N ≈ 294 N = 0,294 kN`
- **(b)** `m_b = 2,5 × 1000 = 2500 kg`
  - `W_b = 2500 × 9,81 = 24 525 N = 24,525 kN ≈ 24,5 kN`
- **(c)** `W_c = 400 × 4,44822 = 1779,288 N ≈ 1,78 kN`
  - `m_c (kg) = W_c / g_SI = 1779,288 / 9,81 = 181,375 kg ≈ 181 kg`
  - `m_c (slug) = W_c(lb) / g_US = 400 / 32,2 = 12,4224 slug ≈ 12,4 slug`

> **Giải thích Vì sao:** Muốn tìm khối lượng theo `kg` phải lấy trọng lượng theo `N` chia cho `9,81`; muốn tìm theo `slug` phải lấy trọng lượng theo `lb` chia cho `32,2`. Hai kết quả mô tả cùng một lượng vật chất.

#### Bước 5 — Kết luận & Kiểm chứng chéo slug ↔ kg
- Kiểm chứng: `12,4224 slug × 14,5939 kg/slug = 181,29 kg`.
- Độ lệch so với `181,375 kg`: `0,085 / 181,375 ≈ 0,047%` (`< 0,05%`).

> **Giải thích Vì sao:** Sai khác nhỏ `0,047%` hoàn toàn do `g_US = 32,2 ft/s²` đã làm tròn từ `32,174 ft/s²` (`400 / 32,174 = 12,4324 slug ⇒ 181,44 kg`). Khi làm tròn 3 chữ số có nghĩa, cả hai cách đều cho đúng `181 kg`.

**Đáp số:** (a) `294 N (0,294 kN)`; (b) `24,5 kN`; (c) `1,78 kN`, `181 kg`, `12,4 slug`.

> **Bẫy cần tránh:** Trong hệ Anh, `lb` (pound-force) là **lực**, không phải khối lượng; không bao giờ nhân `400 lb` thêm với `32,2`.

---

### Bài 1-3. Định luật Vạn vật Hấp dẫn
**Đề bài:** Hai quả cầu đặc bằng thép có khối lượng lần lượt là `m₁ = 80 kg` và `m₂ = 50 kg`, tâm của chúng cách nhau `r = 0,4 m`. Tính lực hấp dẫn giữa hai quả cầu và lập tỷ số so với trọng lượng của quả cầu `m₂`.

#### Bước 1 — Đọc đề & tóm tắt dữ kiện chuẩn SI
- `m₁ = 80 kg`; `m₂ = 50 kg`; `r = 0,4 m` (tất cả đã ở hệ SI).
- `G = 66,73 × 10⁻¹² m³/(kg·s²)`; `g = 9,81 m/s²`.

> **Giải thích Vì sao:** Hai quả cầu đồng nhất đặt cách nhau khoảng cách `r = 0,4 m` tính giữa hai tâm. Mọi đại lượng đã cùng hệ SI (`kg, m, s`) nên lực thu được chắc chắn có đơn vị `N`.

#### Bước 2 — Lập bảng thông số vật lý & so sánh bậc độ lớn

| Đại lượng / Tương tác | Biểu thức / Giá trị | Đơn vị SI | Ghi chú ý nghĩa |
| :--- | :--- | :--- | :--- |
| **Hằng số G** | `66,73 × 10⁻¹²` | `m³/(kg·s²)` | Cực nhỏ (`~ 10⁻¹¹`) |
| **Lực hấp dẫn F** | `G · m₁·m₂ / r²` | `N (hoặc μN = 10⁻⁶ N)` | Lực hút dọc đường nối hai tâm |
| **Trọng lượng W₂** | `m₂ · g` | `N` | Lực hút của Trái Đất lên `m₂` |
| **Tỷ số F / W₂** | `F / W₂` | không thứ nguyên | Đo mức độ nhỏ hơn (`~ 10⁻⁹`) |

> **Giải thích Vì sao:** Lập bảng giúp nhìn trước bậc độ lớn: thừa số `10⁻¹²` khiến lực hấp dẫn giữa hai vật trên mặt đất rơi vào cỡ micrô-niutơn (`μN`), hoàn toàn không cảm nhận được.

#### Bước 3 — Chốt công thức & kiểm tra thứ nguyên
- Định luật vạn vật hấp dẫn: `F = G · (m₁ · m₂) / r²`
- Kiểm tra thứ nguyên vế phải: `[m³/(kg·s²)] · [kg²/m²] = kg·m/s² = N` (đúng).
- Trọng lượng quả cầu 2: `W₂ = m₂ · g`.

> **Giải thích Vì sao:** Kiểm tra thứ nguyên giúp không nhầm `r` (bậc 1) thay vì `r²` (bậc 2). Chú ý `G = 66,73 × 10⁻¹²` tương đương `6,673 × 10⁻¹¹`.

#### Bước 4 — Thế số và tính toán từng dòng
- `m₁ · m₂ = 80 × 50 = 4000 kg²`; `r² = (0,4)² = 0,16 m²`
- `F = 66,73 × 10⁻¹² × (4000 / 0,16) = 66,73 × 10⁻¹² × 25 000 = 1,66825 × 10⁻⁶ N ≈ 1,67 μN`
- `W₂ = 50 × 9,81 = 490,5 N`
- `F / W₂ = (1,66825 × 10⁻⁶) / 490,5 = 3,40112 × 10⁻⁹ ≈ 3,40 × 10⁻⁹`

> **Giải thích Vì sao:** Phải giữ nguyên số chưa làm tròn `1,66825 × 10⁻⁶ N` khi chia cho `490,5 N`; nếu lấy `1,67 × 10⁻⁶` đã làm tròn sẽ ra `3,41 × 10⁻⁹` (lệch chữ số cuối).

#### Bước 5 — Kết luận & Kiểm chứng độc lập không phụ thuộc m₂
- Rút gọn đại số: `F / W₂ = (G·m₁·m₂ / r²) / (m₂·g) = G·m₁ / (g·r²)`
- Thế số kiểm tra: `(66,73 × 10⁻¹² × 80) / (9,81 × 0,16) = 5,3384 × 10⁻⁹ / 1,5696 = 3,40112 × 10⁻⁹` (khớp tuyệt đối).
- Ý nghĩa kỹ thuật: Lực hút giữa hai vật thông thường nhỏ hơn trọng lượng của chúng gần 300 triệu lần, nên trong bài toán kết cấu chỉ xét trọng lực Trái Đất.

> **Giải thích Vì sao:** Tỷ số `F / W₂` chính là gia tốc hấp dẫn do `m₁` gây ra tại `m₂` chia cho `g`, nên không phụ thuộc `m₂`. Đây là phép kiểm chứng độc lập rất sạch.

**Đáp số:** `F = 1,67 μN`; `W₂ = 490,5 N`; `F/W₂ = 3,40 × 10⁻⁹`.

> **Bẫy cần tránh:** Chú ý tiền tố `μN = 10⁻⁶ N`, bình phương khoảng cách `r = 0,4 m`, và không dùng số `1,67` đã làm tròn để tính tỷ số `F/W₂`.

---

### Bài 1-4. Tổng hợp lực bằng Quy tắc Hình bình hành
**Đề bài:** Hai lực **F₁** (`F₁ = 300 N`) và **F₂** (`F₂ = 400 N`) cùng tác dụng tại một chốt, hướng của chúng hợp với nhau góc `φ = 60°`. Xác định độ lớn hợp lực `F_R` và góc `α` giữa **F_R** và **F₁**.

#### Bước 1 — Đọc đề & nhận dạng bài toán tổng hợp 2 lực đồng quy
- Dữ kiện: `F₁ = 300 N`; `F₂ = 400 N`; góc kẹp giữa hai véctơ `φ = 60°`.
- Cần tìm: Độ lớn hợp lực `F_R` và góc `α` giữa **F_R** và **F₁**.
- Hai lực đồng quy cùng đơn vị Newton (SI) ⇒ áp dụng **Quy tắc Hình bình hành lực** (Tiên đề 3).

> **Giải thích Vì sao:** Khi chỉ có đúng 2 lực đồng quy và đề cho trực tiếp góc kẹp `φ` giữa hai véctơ, dựng tam giác lực với định lý hàm cos và hàm sin ngắn gọn và trực quan hơn chiếu trục.

#### Bước 2 — Dựng tam giác lực & lập bảng cạnh – góc đối diện
Tịnh tiến **F₂** song song nối tiếp vào ngọn **F₁** để khép tam giác lực (**F_R** nối gốc **F₁** tới ngọn **F₂**). Góc xen giữa hai cạnh liên tiếp trong tam giác lực là góc bù của `φ`: `γ = 180° − 60° = 120°`.

| Cạnh tam giác lực | Độ lớn (N) | Góc đối diện cạnh đó | Ghi chú định lý |
| :--- | :---: | :--- | :--- |
| **F₁** | `300` | `β = góc (F_R, F₂)` | Kiểm chứng `α + β = 60°` |
| **F₂** | `400` | `α = góc (F_R, F₁)` | Góc cần tìm theo đề |
| **F_R** | ẩn số | `γ = 180° − 60° = 120°` | Góc kẹp trong tam giác lực |

> **Giải thích Vì sao:** Hai góc kề của hình bình hành luôn bù nhau (`tổng = 180°`), nên góc ở đỉnh ngọn **F₁** là `180° − 60° = 120°`, tuyệt đối không lấy `60°` làm góc đối diện `F_R`.

#### Bước 3 — Chọn công thức định lý hàm cos & định lý hàm sin
- Định lý hàm cos trong tam giác lực: `F_R² = F₁² + F₂² − 2·F₁·F₂·cos(180° − φ)`
- Do `−cos(180° − φ) = +cos(φ)` ⇒ `F_R = √(F₁² + F₂² + 2·F₁·F₂·cos(φ))`
- Định lý hàm sin: `sin(α) / F₂ = sin(120°) / F_R`

> **Giải thích Vì sao:** Chú ý dấu của hàm cos: dùng góc giữa hai véctơ đồng quy (`60°`) thì mang dấu `+`, dùng góc trong tam giác lực (`120°`) thì mang dấu `−`. Vì `cos(120°) = −cos(60°) = −0,5` nên hai công thức tương đương nhau.

#### Bước 4 — Thế số và giải từng dòng
- `F_R² = 300² + 400² + 2(300)(400)·cos(60°) = 90 000 + 160 000 + 240 000(0,5) = 370 000`
- `F_R = √370 000 = 608,276 N ≈ 608 N`
- `sin(α) = F₂ · sin(120°) / F_R = (400 × 0,866025) / 608,276 = 0,569495`
- `⇒ α = arcsin(0,569495) = 34,715° ≈ 34,7°` (góc nhọn)

> **Giải thích Vì sao:** Vì `γ = 120° > 90°` nên `α` và `β` đều bắt buộc nhọn. Hơn nữa `F₂ = 400 N > F₁ = 300 N` nên **F_R** nghiêng gần **F₂** hơn (`α = 34,7° > 30°`) — rất hợp lý.

#### Bước 5 — Kết luận & Kiểm chứng chéo bằng phép chiếu Đề-các
- Đặt **F₁** dọc `+x` ⇒ `F_Rx = 300 + 400·cos(60°) = 300 + 200 = 500,00 N`
- `F_Ry = 0 + 400·sin(60°) = 346,410 N`
- Kiểm chứng độ lớn: `F_R = √(500² + 346,410²) = √370 000 = 608,276 N` (khớp tuyệt đối).
- Kiểm chứng góc: `α = arctan(346,410 / 500) = 34,715° ≈ 34,7°` (khớp tuyệt đối).

> **Giải thích Vì sao:** Chiếu tạm lên trục `+x` trùng **F₁** là cách kiểm chứng chéo độc lập tốt nhất cho mọi bài toán hình bình hành lực; hai phương pháp cho kết quả trùng khít 6 chữ số.

**Đáp số:** `F_R = 608 N`, hợp với **F₁** góc `α = 34,7°`.

> **Bẫy cần tránh:** Trong tam giác lực, góc đối diện cạnh `F_R` là `180° − φ = 120°`; không được nhầm dấu `−` với `cos(60°)`.

---

### Bài 1-5. Phân tích lực theo hai trục nghiêng (Tam giác lực)
**Đề bài:** Lực thẳng đứng **F** có độ lớn `F = 600 N` hướng thẳng xuống dưới. Hãy phân tích **F** thành hai thành phần dọc theo trục `u` (hướng xuống sang phải, hợp phương ngang góc `30°`) và trục `v` (hướng xuống sang trái, hợp phương đứng góc `45°`).

#### Bước 1 — Đọc đề & quy đổi mọi góc về cùng phương chuẩn (phương đứng)
- Lực cần phân tích: `F = 600 N`, hướng thẳng đứng xuống (`−y`).
- Trục `u` (xuống-phải) hợp phương ngang `30°` ⇒ hợp phương đứng (chiều của **F**) góc `90° − 30° = 60°`.
- Trục `v` (xuống-trái) hợp phương đứng góc `45°`.
- Góc kẹp giữa hai trục `u` và `v`: `60° + 45° = 105°` (`≠ 90°`).

> **Giải thích Vì sao:** Vì góc giữa `u` và `v` là `105°` (không vuông góc), tuyệt đối không được dùng `F_u = F·cos(60°)` hay `F_v = F·cos(45°)`. Bài toán bắt buộc giải bằng quy tắc hình bình hành ngược (tam giác lực + định lý hàm sin).

#### Bước 2 — Dựng tam giác lực & lập bảng góc – cạnh đối diện
Từ gốc và ngọn **F** kẻ các đường song song với `u` và `v` để khép tam giác lực có **F** = **F_u** + **F_v**.

| Cạnh tam giác lực | Phương & chiều | Góc kề với cạnh F | Góc đối diện cạnh đó |
| :--- | :--- | :--- | :--- |
| **F = 600 N** | Thẳng đứng xuống (`−y`) | — | `γ = 180° − 60° − 45° = 75°` |
| **F_u (ẩn)** | Dọc trục `u` (xuống-phải, `30°` ngang) | `60°` (giữa `F` và `F_u`) | `45°` (giữa `F` và `F_v`) |
| **F_v (ẩn)** | Dọc trục `v` (xuống-trái, `45°` đứng) | `45°` (giữa `F` và `F_v`) | `60°` (giữa `F` và `F_u`) |

> **Giải thích Vì sao:** Theo tính chất so le trong của hai đường song song, hai góc kề cạnh `F` trong tam giác lực đúng bằng hai góc mà `u, v` hợp với phương đứng (`60°` và `45°`). Góc còn lại luôn tìm bằng `180° − 60° − 45° = 75°`.

#### Bước 3 — Thiết lập tỷ lệ theo Định lý hàm sin
- `F_u / sin(45°) = F_v / sin(60°) = F / sin(75°) = 600 / sin(75°)`

> **Giải thích Vì sao:** Mẹo kiểm tra nhanh trước khi bấm máy: cạnh `F_v` đối diện góc lớn hơn (`60° > 45°`) nên `F_v` bắt buộc lớn hơn `F_u`; cạnh `F` đối diện góc lớn nhất (`75°`) nên cả `F_u, F_v` đều nhỏ hơn `600 N`.

#### Bước 4 — Giải tìm F_u và F_v từng dòng
- Giá trị trung gian: `sin(45°) = 0,707107`; `sin(60°) = 0,866025`; `sin(75°) = 0,965926`.
- `F_u = 600 × sin(45°) / sin(75°) = 600 × (0,707107 / 0,965926) = 439,230 N ≈ 439 N`
- `F_v = 600 × sin(60°) / sin(75°) = 600 × (0,866025 / 0,965926) = 537,945 N ≈ 538 N`

> **Giải thích Vì sao:** Tổng `F_u + F_v = 977 N > 600 N` là hoàn toàn bình thường theo bất đẳng thức tam giác (tổng hai cạnh luôn lớn hơn cạnh thứ ba).

#### Bước 5 — Kết luận & Kiểm chứng chéo bằng hệ phương trình hình chiếu
- `∑F_x = +F_u·cos(30°) − F_v·sin(45°) = 439,230(0,866025) − 537,945(0,707107) = +380,384 − 380,384 = 0,000 N` (khớp tuyệt đối).
- `∑F_y = −F_u·sin(30°) − F_v·cos(45°) = −439,230(0,5) − 537,945(0,707107) = −219,615 − 380,384 = −600,00 N` (trùng khít **F**).

> **Giải thích Vì sao:** Chiếu ngược hai thành phần vừa tìm lên `x, y` là phép kiểm chứng hoàn hảo: nếu `∑F_x = 0` và `∑F_y = −600 N` thì chắc chắn không ghép nhầm `sin/cos` hay góc đối diện.

**Đáp số:** `F_u = 439 N` (dọc trục `u` xuống-phải); `F_v = 538 N` (dọc trục `v` xuống-trái).

> **Bẫy cần tránh:** Trục `u` và trục `v` không vuông góc nhau (`105°`), tuyệt đối không dùng `sin/cos` thông thường mà phải dùng Định lý hàm sin.
