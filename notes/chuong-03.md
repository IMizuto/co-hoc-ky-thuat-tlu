# CHƯƠNG 3: CÂN BẰNG CỦA CHẤT ĐIỂM VÀ VẬT RẮN

> **Phạm vi:** Cẩm nang vẽ Sơ đồ vật thể tự do (FBD), chọn trục tự do & tâm mômen, Bảng 20 loại liên kết chuẩn (Bảng 3-1 & 3-2), và lời giải chi tiết 10 bài tập PDF (`3-1` → `3-10`) môn **Cơ học Kỹ thuật – ĐH Thủy lợi (TLU)**. Toàn bộ đáp số đã kiểm chứng cân bằng `< 10⁻⁹` bằng `scripts/verify_statics.py`.

---

## 1. Hệ Phương Trình Cân Bằng & Cẩm Nang Vẽ FBD

### 1.1. Điều kiện cân bằng
- **Chất điểm (bài toán 2D đồng quy):** `∑F_x = 0`, `∑F_y = 0` *(tối đa giải được 2 ẩn cho mỗi nút)*.
- **Vật rắn phẳng (2D):** Có 3 phương trình độc lập *(tối đa giải được 3 ẩn)*:

  > ∑F_x = 0,   ∑F_y = 0,   ∑M_O = 0

  *(Hoặc các dạng tương đương không suy biến: 2 mômen + 1 hình chiếu, hoặc 3 mômen quanh 3 điểm không thẳng hàng).*
- **Vật rắn không gian (3D):** 6 phương trình độc lập (`∑F_x = ∑F_y = ∑F_z = 0` và `∑M_x = ∑M_y = ∑M_z = 0`).

### 1.2. Quy trình Vẽ Sơ Đồ Vật Thể Tự Do (FBD) 4 Bước
1. **Khoanh vùng tách vật:** Vẽ phác đường bao tách riêng vật rắn (hoặc nút dây) ra khỏi đất, tường, dây cáp và các vật khác.
2. **Đặt toàn bộ tải trọng ngoài đã biết:** Vẽ lực tập trung, trọng lượng `W = m·g` (hướng thẳng xuống), và các ngẫu lực tác dụng lên vật.
3. **Thay thế từng liên kết bằng phản lực tương ứng (theo Bảng 3-1 / 3-2):**
   - Với **dây cáp**: lực căng `T` **luôn kéo ra khỏi vật** dọc theo phương dây.
   - Với **con lăn / mặt nhẵn**: phản lực `N` **vuông góc với bề mặt tựa** và hướng đẩy vào vật.
   - Với **khớp bản lề**: vẽ đủ 2 thành phần `(A_x, A_y)` giả định chiều dương. Nếu giải ra **số âm**, kết luận độ lớn giữ nguyên và **chiều thực ngược với giả sử**.
   - Với **ngàm phẳng**: vẽ đủ 3 ẩn `(A_x, A_y, M_A)`.
4. **Ghi kích thước, góc, tam giác tỷ lệ & trục tọa độ** trực tiếp lên FBD.

### 1.3. Chiến thuật Chọn Trục Tự Do & Tâm Lấy Mômen Tối Ưu
- **Chọn tâm lấy mômen `O`:** Luôn đặt tại **giao điểm của nhiều ẩn số nhất** (ví dụ: tại khớp bản lề `A` hoặc `B` nơi có 2 ẩn `A_x, A_y`) để triệt tiêu ngay 2 ẩn, giải trực tiếp được ẩn còn lại chỉ trong **1 phương trình**.
- **Chọn hệ trục tọa độ tự do `(x', y')`:**
  - Nếu các lực vuông góc hoặc song song với thanh nghiêng/mặt dốc (góc `α`), xoay trục `x'` dọc theo thanh nghiêng để tách riêng từng ẩn.
  - Trong bài toán `3-8` hoặc `3-10` có 2 thành phần vuông góc nhau, giữ trục `(x, y)` ngang-đứng thường tiện hơn nếu có nhiều lực ngang/đứng, hoặc chiếu theo góc nghiêng của con lăn.

---

## 2. Tổng Hợp Đủ 20 Loại Liên Kết Chuẩn (Theo PDF Bảng 3-1 & 3-2)

### 2.1. Bảng 3-1: 10 Loại Liên Kết Phẳng (Hệ Lực 2D)

| STT | Loại liên kết | Phản lực thay thế | Số ẩn | Mẹo nhớ nhanh |
| :---: | :--- | :--- | :---: | :--- |
| **1** | Dây cáp | Lực căng **F** dọc phương dây, hướng ra khỏi vật | **1** | Chỉ kéo, không đẩy |
| **2** | Thanh không trọng lượng | Lực **F** dọc theo trục thanh nối | **1** | Có thể kéo hoặc nén |
| **3** | Tựa con lăn | Lực **F** vuông góc mặt tựa tại điểm tiếp xúc | **1** | Vuông góc mặt đỡ |
| **4** | Con lăn/trục trong rãnh nhẵn | Lực **F** vuông góc rãnh trượt (có thể hướng 2 chiều) | **1** | Không trượt ngang rãnh |
| **5** | Thanh trượt | Lực **F** vuông góc mặt tựa tại điểm tiếp xúc | **1** | Giống tựa mặt nhẵn |
| **6** | Tiếp xúc mặt phẳng không ma sát | Lực **F** vuông góc mặt tựa | **1** | Đẩy vuông góc vào vật |
| **7** | Trục liên kết ống trượt nhẵn | Lực **F** vuông góc với thanh trượt | **1** | Trượt tự do dọc thanh |
| **8** | Bản lề (khớp trụ) | Hai thành phần `F_x, F_y` (hoặc `F` và góc `φ ≠ θ`) | **2** | Chặn tịnh tiến, cho quay |
| **9** | Thanh gắn chặt ống trượt nhẵn | 1 lực **F** vuông góc thanh trượt + 1 mômen ngẫu `M` | **2** | Trượt được, không xoay |
| **10** | Liên kết ngàm | `F_x, F_y` + 1 mômen ngẫu `M` | **3** | Khóa cứng cả 3 bậc tự do |

### 2.2. Bảng 3-2: 10 Loại Liên Kết Không Gian (Hệ Lực 3D)

| STT | Loại liên kết | Phản lực thay thế | Số ẩn | Mẹo nhớ nhanh |
| :---: | :--- | :--- | :---: | :--- |
| **1** | Dây cáp | 1 lực dọc dây hướng ra ngoài | **1** | Chỉ chịu kéo |
| **2** | Tựa mặt nhẵn | 1 lực vuông góc mặt phẳng tựa | **1** | Tựa điểm đơn |
| **3** | Con lăn | 1 lực vuông góc mặt phẳng tựa | **1** | Giống mặt nhẵn |
| **4** | Bản lề cầu | 3 lực thành phần `F_x, F_y, F_z` | **3** | Xoay tự do 3 chiều |
| **5** | Ngõng trục một chiều | 2 lực + 2 mômen vuông góc trục (`F_x, F_z, M_x, M_z`) | **4** | Tự do trượt dọc trục `y` & quay quanh `y` |
| **6** | Ngõng trục một chiều với trục vuông | 2 lực + 3 mômen (`F_x, F_z, M_x, M_y, M_z`) | **5** | Trục vuông ngăn quay quanh `y` |
| **7** | Ổ chặn một chiều | 3 lực + 2 mômen (`F_x, F_y, F_z, M_x, M_z`) | **5** | Chặn dọc trục `y`, cho quay quanh `y` |
| **8** | Chốt trơn nhẵn | 3 lực + 2 mômen (`F_x, F_y, F_z, M_x, M_z`) | **5** | Chỉ cho quay quanh trục chốt |
| **9** | Bản lề một chiều | 3 lực + 2 mômen (`F_x, F_y, F_z, M_x, M_z`) | **5** | Chỉ cho mở/gập quanh trục bản lề |
| **10** | Ngàm không gian | 3 lực + 3 mômen (`F_x, F_y, F_z, M_x, M_y, M_z`) | **6** | Khóa cứng cả 6 bậc tự do 3D |

---

## 3. Lời giải Chi tiết 10 Bài tập Chương 3 (PDF — Chuẩn 5 Bước × 2 Lớp)

> Mỗi bài được trình bày thống nhất **5 bước chuẩn TLU** kèm **2 lớp**: phần lời giải tự luận sạch để chép thi và hộp **Giải thích Vì sao** giúp hiểu rõ bản chất liên kết, cánh tay đòn và dấu CW/CCW.

---

### Bài 3-1. Hệ dây treo đèn 4 kg (2 nút B và C)
**Đề bài:** Xác định lực ở mỗi sợi dây cáp và lực `F` cần để giữ đèn có khối lượng `4 kg` ở trạng thái cân bằng.

#### Bước 1 — Đọc đề, đồng bộ đơn vị & phân tích tải trọng ngoài
- Khối lượng đèn: `m = 4 kg` (hệ SI ⇒ chọn `g = 9,81 m/s²`).
- Trọng lượng đèn: `W = m · g = 4 × 9,81 = 39,24 N` (hướng thẳng đứng xuống).
- Các góc dây cho trên hình: dây `BA` hợp phương ngang `60°` (lên-trái), dây `BC` hợp phương ngang `30°` (xuống-phải tại `B`, lên-trái tại `C`), dây `CD` hợp phương ngang `30°` (lên-phải).

> **Giải thích Vì sao:** Đề bài cho `4 kg` là khối lượng (chưa phải lực), nên bắt buộc nhân `g = 9,81 m/s²` để đổi sang trọng lượng `W (N)`. Dây cáp nối thẳng từ đèn lên nút `B` chịu toàn bộ trọng lượng `W = 39,24 N` kéo xuống. Giữ 4 chữ số có nghĩa (`39,24 N`) ở bước trung gian để tránh sai số khi làm tròn 3 chữ số ở đáp số cuối.

#### Bước 2 — Giải phóng liên kết & Vẽ Sơ đồ vật thể tự do (FBD)
Hệ là **bài toán cân bằng chất điểm phẳng (2D)** gồm 2 nút dây nối tiếp. Theo Bảng 3-1, mỗi sợi dây cáp chỉ chịu kéo và tạo ra **1 ẩn lực căng hướng ra khỏi nút**:
- **FBD nút `B`** (3 lực, **2 ẩn**): trọng lượng `W = 39,24 N` (xuống), lực căng `T_BA` (lên-trái `60°`), lực căng `T_BC` (xuống-phải `30°`).
- **FBD nút `C`** (3 lực, **2 ẩn còn lại sau khi biết `T_BC`**): lực căng `T_CB = T_BC` (lên-trái `30°`), lực căng `T_CD` (lên-phải `30°`), lực giữ `F` (thẳng đứng xuống).

> **Giải thích Vì sao:** Mỗi nút chất điểm chỉ có **2 phương trình cân bằng độc lập** (`∑F_x = 0` và `∑F_y = 0`), nên ta chỉ giải được nút có **tối đa 2 ẩn**. Nếu bắt đầu từ nút `C` thì có tới 3 ẩn (`T_BC, T_CD, F`) chưa giải được. Vì vậy bắt buộc giải **nút `B` trước** (đã biết `W = 39,24 N`, chỉ còn 2 ẩn `T_BA, T_BC`), sau đó truyền lực căng `T_BC` sang nút `C` (lúc này chỉ còn 2 ẩn `T_CD, F`).

#### Bước 3 — Chọn hệ trục, quy ước dấu & Bảng phân tích Lực
Chọn trục `Ox` ngang sang phải (`+`), trục `Oy` thẳng đứng hướng lên (`+`).

| Nút / Lực | Phương chiều | Thành phần `F_x` | Thành phần `F_y` |
| :--- | :--- | :---: | :---: |
| **Nút B** · `W` | Thẳng đứng xuống | `0` | `−39,24 N` |
| **Nút B** · `T_BA` | Lên-trái, `60°` với ngang | `−T_BA·cos60°` | `+T_BA·sin60°` |
| **Nút B** · `T_BC` | Xuống-phải, `30°` với ngang | `+T_BC·cos30°` | `−T_BC·sin30°` |
| **Nút C** · `T_CB (= T_BC)` | Lên-trái, `30°` với ngang | `−T_BC·cos30°` | `+T_BC·sin30°` |
| **Nút C** · `T_CD` | Lên-phải, `30°` với ngang | `+T_CD·cos30°` | `+T_CD·sin30°` |
| **Nút C** · `F` | Thẳng đứng xuống | `0` | `−F` |

> **Giải thích Vì sao:** Mọi góc `60°` và `30°` đều đo từ **phương ngang**, nên chiếu lên trục `x` dùng `cos`, chiếu lên trục `y` dùng `sin`. Dấu `(+)` hay `(−)` lấy trực tiếp theo hướng mũi tên kéo ra khỏi nút: mũi tên sang trái → `F_x` âm; hướng xuống → `F_y` âm. Chú ý cùng một đoạn dây `BC` nhưng tại nút `B` nó kéo *xuống-phải*, còn tại nút `C` nó kéo *lên-trái* (định luật III Newton).

#### Bước 4 — Lập đủ hệ PT `∑F_x = 0`, `∑F_y = 0` & Giải từng dòng
**(a) Xét cân bằng nút `B`:**
- `∑F_x(B) = 0 ⇔ −T_BA·cos60° + T_BC·cos30° = 0`
- `⇒ T_BA = T_BC · (cos30° / cos60°) = T_BC · ((√3/2) / (1/2)) = √3 · T_BC`
- `∑F_y(B) = 0 ⇔ T_BA·sin60° − T_BC·sin30° − 39,24 = 0`
- Thế `T_BA = √3·T_BC`: `(√3·T_BC)·(√3/2) − T_BC·(1/2) = 39,24`
- `⇒ T_BC·(1,5 − 0,5) = 39,24 ⇒ T_BC = 39,24 N ≈ 39,2 N`
- `⇒ T_BA = √3 × 39,24 = 67,966 N ≈ 68,0 N`

**(b) Xét cân bằng nút `C`:**
- `∑F_x(C) = 0 ⇔ −T_BC·cos30° + T_CD·cos30° = 0`
- `⇒ T_CD = T_BC = 39,24 N ≈ 39,2 N`
- `∑F_y(C) = 0 ⇔ T_BC·sin30° + T_CD·sin30° − F = 0`
- `⇒ F = 39,24 × 0,5 + 39,24 × 0,5 = 39,24 N ≈ 39,2 N`

> **Giải thích Vì sao:** Mẹo đại số cực đẹp: nhận xét `cos30°/cos60° = √3` và `√3 × (√3/2) = 3/2 = 1,5`, nhờ đó `1,5 − 0,5 = 1`, ra ngay `T_BC = 39,24 N` không cần bấm số gần đúng. Về mặt hình học, dây `BA` (`60°`) và dây `BC` (`30°`) tạo với nhau đúng góc vuông `180° − 60° − 30° = 90°`.

#### Bước 5 — Kết luận chiều thực & Kiểm chứng chéo
- Kiểm tra `∑F_x(B) = −67,966(0,5) + 39,24(0,8660) = −33,98 + 33,98 = 0`
- Kiểm tra `∑F_y(B) = 67,966(0,8660) − 39,24(0,5) − 39,24 = 58,86 − 19,62 − 39,24 = 0`
- Kiểm tra `∑F_y(C) = 39,24(0,5) + 39,24(0,5) − 39,24 = 0`
- Cả 3 lực căng dây đều dương (`> 0`) ⇒ đúng chiều chịu kéo đã giả sử.

> **Giải thích Vì sao:** Trong bài toán dây cáp, lực căng giải ra **bắt buộc phải dương**. Nếu bất kỳ `T` nào ra số âm nghĩa là bạn đã vẽ ngược mũi tên hướng vào nút hoặc viết nhầm dấu sin/cos ở Bước 3.

**Đáp số:** `T_BC = T_CD = F = 39,2 N`; `T_BA = 68,0 N` (đều chịu kéo).

> **Bẫy cần tránh:** Nhớ giải từ nút `B` (chỉ có 2 ẩn) trước khi sang nút `C`.

---

### Bài 3-2. Hệ 5 sợi dây treo ống thép 30 kg
**Đề bài:** Ống có khối lượng `30 kg` được giữ tại `A` nhờ 5 sợi dây. Xác định lực trong mỗi sợi dây khi ống ở trạng thái cân bằng.

#### Bước 1 — Đọc đề, đồng bộ đơn vị & phân tích tải trọng ngoài
- Khối lượng ống: `m = 30 kg` (hệ SI ⇒ chọn `g = 9,81 m/s²`).
- Trọng lượng ống: `W = m · g = 30 × 9,81 = 294,3 N` (hướng thẳng đứng xuống).
- Dây thẳng đứng `AF` đỡ trực tiếp ống ⇒ `T_AF = W = 294,3 N ≈ 294 N`.
- Thông số hình học các dây nghiêng: dây `AB` hợp phương ngang `60°`; dây `BD` theo tam giác tỷ lệ đứng `3`, ngang `4`, huyền `5`; dây `AE` và `BC` nằm ngang.

> **Giải thích Vì sao:** Với bài toán có tam giác tỷ lệ **3-4-5** (như dây `BD`), tuyệt đối không bấm `arctan(3/4)` rồi lại bấm sin/cos gây sai số làm tròn. Hãy nhân thẳng tỷ số cạnh **ngang `4/5 = 0,8`** và **đứng `3/5 = 0,6`**.

#### Bước 2 — Giải phóng liên kết & Vẽ Sơ đồ vật thể tự do (FBD)
Hệ gồm 2 nút dây chất điểm `A` và `B`, mỗi dây tạo ra **1 ẩn lực căng kéo ra khỏi nút**:
- **FBD nút `A`** (đã biết `T_AF = 294,3 N` ⇒ còn đúng **2 ẩn** `T_AB, T_AE`): `T_AF` (xuống), `T_AE` (ngang sang phải), `T_AB` (lên-trái `60°`).
- **FBD nút `B`** (sau khi biết `T_AB` ⇒ còn đúng **2 ẩn** `T_BD, T_BC`): `T_BA = T_AB` (xuống-phải `60°`), `T_BC` (ngang sang trái), `T_BD` (lên-phải, tỷ lệ `3-4-5`).

> **Giải thích Vì sao:** Nguyên tắc vàng khi giải hệ nhiều nút dây là **luôn xuất phát từ nút gắn vật nặng đã biết trọng lượng**. Ban đầu nút `B` có 3 ẩn (`T_AB, T_BD, T_BC`) nên chưa giải được; phải giải nút `A` trước để tìm `T_AB` rồi truyền lực kéo đó lên nút `B`.

#### Bước 3 — Chọn hệ trục, quy ước dấu & Bảng phân tích Lực
Chọn trục `Ox` ngang sang phải (`+`), trục `Oy` thẳng đứng hướng lên (`+`).

| Nút / Lực | Phương chiều | Thành phần `F_x` | Thành phần `F_y` |
| :--- | :--- | :---: | :---: |
| **Nút A** · `T_AF` | Thẳng đứng xuống | `0` | `−294,3 N` |
| **Nút A** · `T_AE` | Ngang sang phải | `+T_AE` | `0` |
| **Nút A** · `T_AB` | Lên-trái, `60°` với ngang | `−T_AB·cos60°` | `+T_AB·sin60°` |
| **Nút B** · `T_BA (= T_AB)` | Xuống-phải, `60°` với ngang | `+T_AB·cos60°` | `−T_AB·sin60°` |
| **Nút B** · `T_BC` | Ngang sang trái | `−T_BC` | `0` |
| **Nút B** · `T_BD` | Lên-phải, tỷ lệ 4 ngang / 3 đứng | `+(4/5)·T_BD` | `+(3/5)·T_BD` |

> **Giải thích Vì sao:** Khi nhìn vào bảng nút `A`, thấy **`∑F_y = 0` chỉ chứa đúng 1 ẩn `T_AB`** (vì `T_AE` nằm ngang nên `F_y = 0`). Tương tự ở nút `B`, **`∑F_y = 0` chỉ chứa 1 ẩn `T_BD`**. Viết phương trình `Oy` trước sẽ giải thẳng từng ẩn mà không cần thế hệ 2 phương trình!

#### Bước 4 — Lập đủ hệ PT `∑F_x = 0`, `∑F_y = 0` & Giải từng dòng
**(a) Xét cân bằng nút `A` (viết `Oy` trước để tìm ngay `T_AB`):**
- `∑F_y(A) = 0 ⇔ T_AB·sin60° − 294,3 = 0`
- `⇒ T_AB = 294,3 / sin60° = 294,3 / 0,86603 = 339,83 N ≈ 340 N`
- `∑F_x(A) = 0 ⇔ −T_AB·cos60° + T_AE = 0`
- `⇒ T_AE = 339,83 × 0,5 = 169,91 N ≈ 170 N`

**(b) Xét cân bằng nút `B` (viết `Oy` trước để tìm ngay `T_BD`):**
- `∑F_y(B) = 0 ⇔ −T_AB·sin60° + (3/5)·T_BD = 0`
- `⇒ 0,6·T_BD = 294,3 ⇒ T_BD = 294,3 / 0,6 = 490,50 N ≈ 491 N`
- `∑F_x(B) = 0 ⇔ −T_BC + T_AB·cos60° + (4/5)·T_BD = 0`
- `⇒ T_BC = 169,91 + 0,8 × 490,50 = 169,91 + 392,40 = 562,31 N ≈ 562 N`

> **Giải thích Vì sao:** Nhận xét thú vị: thành phần đứng của dây `AB` (`T_AB·sin60°`) chính bằng trọng lượng `294,3 N`, và thành phần ngang của nó (`T_AB·cos60°`) chính bằng `T_AE = 169,91 N`. Vì vậy ta thế thẳng hai con số này sang nút `B` rất nhanh và gọn.

#### Bước 5 — Kết luận chiều thực & Kiểm chứng chéo
- Kiểm tra tổng thể hệ (cân bằng đứng): `T_BD·(3/5) = 490,50 × 0,6 = 294,3 N = W` (đạt).
- Kiểm tra tổng thể hệ (cân bằng ngang): `T_AE + T_BD·(4/5) = 169,91 + 392,40 = 562,31 N = T_BC` (đạt).
- Tất cả 5 lực căng dây đều dương (`> 0`) ⇒ cả 5 sợi dây đều chịu kéo hợp lý.

> **Giải thích Vì sao:** Cách kiểm chứng cực hay ở hệ dây: **khoanh bao cả 2 nút `A` và `B` làm 1 hệ chung**. Lúc đó lực nội `T_AB` tự triệt tiêu; chỉ còn lực ngoài `T_BD` đỡ toàn bộ trọng lượng `W = 294,3 N` theo phương đứng và `T_BC` cân bằng với `(T_AE + T_BD,x)` theo phương ngang.

**Đáp số:** `T_AF = 294 N`; `T_AB = 340 N`; `T_AE = 170 N`; `T_BD = 491 N`; `T_BC = 562 N`.

> **Bẫy cần tránh:** Đừng bắt đầu từ nút `B` vì lúc đầu nút `B` có tới 3 ẩn số.

---

### Bài 3-3. Nhổ cột bằng ròng rọc B
**Đề bài:** Cột có thể nhổ lên bởi lực thẳng đứng `400 lb`. Xác định lực `P` tác dụng lên dây vòng qua puli `B` để lôi cột ra khỏi đất.

#### Bước 1 — Đọc đề, đồng bộ đơn vị & phân tích tải trọng ngoài
- Lực nhổ cột thẳng đứng: `F_cột = 400 lb` (hệ Anh US).
- Lưu ý: `lb` đã là đơn vị lực ⇒ giữ nguyên `400 lb`, **KHÔNG** nhân `32,2`.
- Tại thời điểm cột vừa chớm nhổ lên khỏi đất, cột kéo ngược nút dây `A` hướng thẳng đứng xuống dưới với lực đúng bằng `400 lb`.

> **Giải thích Vì sao:** Trong hệ đơn vị Anh (US Customary), **`lb` (pound-force) là lực**, không phải khối lượng (đơn vị khối lượng là `slug`). Rất nhiều bạn nhầm lấy `400 × 32,2` sẽ sai gấp 32 lần. Ngoài ra, theo Định luật III Newton, để dây kéo cột *lên* `400 lb` thì cột phải kéo nút `A` *xuống* `400 lb`.

#### Bước 2 — Giải phóng liên kết & Vẽ Sơ đồ vật thể tự do (FBD)
Tách **nút dây `A`** làm chất điểm cân bằng phẳng (3 lực, **2 ẩn** `P` và `T_AC`):
- Lực kéo của cột hướng thẳng đứng xuống: **`400 lb`**.
- Dây `AB` vòng qua ròng rọc nhẵn (không ma sát) `B` ⇒ lực căng nhánh `AB` bằng đúng lực kéo **`T_AB = P`** (hướng lên-trái theo tam giác tỷ lệ đứng `4`, ngang `3`, huyền `5`).
- Dây `AC` chịu lực căng **`T_AC`** (hướng lên-phải, hợp phương ngang góc `30°`).

> **Giải thích Vì sao:** **Tính chất vàng của ròng rọc (puli) không ma sát:** một sợi dây liền mạch vắt qua puli nhẵn có **cùng độ lớn lực căng dọc suốt sợi dây**. Do đó ta không cần đặt ẩn riêng `T_AB` mà thay thẳng `T_AB = P`.

#### Bước 3 — Chọn hệ trục, quy ước dấu & Bảng phân tích Lực
Chọn trục `Ox` ngang sang phải (`+`), trục `Oy` thẳng đứng hướng lên (`+`).

| Lực tại nút `A` | Phương chiều | Thành phần `F_x` | Thành phần `F_y` |
| :--- | :--- | :---: | :---: |
| Lực kéo cột | Thẳng đứng xuống | `0` | `−400 lb` |
| `T_AB = P` | Lên-trái, tỷ lệ 3 ngang / 4 đứng | `−(3/5)·P` | `+(4/5)·P` |
| `T_AC` | Lên-phải, `30°` với ngang | `+T_AC·cos30°` | `+T_AC·sin30°` |

> **Giải thích Vì sao:** Với tam giác tỷ lệ trên dây `AB`: cạnh **ngang bằng 3** → chiếu `x` nhân `3/5 = 0,6`; cạnh **đứng bằng 4** → chiếu `y` nhân `4/5 = 0,8`. Chú ý dấu: lực `P` kéo *lên-trái* nên `F_x` âm `(−)` và `F_y` dương `(+)`.

#### Bước 4 — Lập đủ hệ PT `∑F_x = 0`, `∑F_y = 0` & Giải từng dòng
- `∑F_x(A) = 0 ⇔ −(3/5)·P + T_AC·cos30° = 0`
- `⇒ T_AC = 0,6·P / cos30° = 0,6·P / 0,86603 = 0,69282·P`
- `∑F_y(A) = 0 ⇔ (4/5)·P + T_AC·sin30° − 400 = 0`
- Thế `T_AC = 0,69282·P`: `0,8·P + (0,69282·P)·(0,5) = 400`
- `⇒ (0,8 + 0,34641)·P = 400 ⇒ 1,14641·P = 400`
- `⇒ P = 400 / 1,14641 = 348,92 lb ≈ 349 lb`
- `⇒ T_AC = 0,69282 × 348,92 = 241,74 lb ≈ 242 lb`

> **Giải thích Vì sao:** Cách rút gọn khác rất tiện khi bấm máy: `0,6·(sin30°/cos30°) = 0,6·tan30° = 0,34641`. Cả hai cách đều cho hệ số `1,14641·P = 400`. Kết quả `P = 349 lb` nhỏ hơn `400 lb` là hợp lý vì dây `AC` cùng góp một phần lực kéo lên (`120,87 lb`) để nhổ cột!

#### Bước 5 — Kết luận chiều thực & Kiểm chứng chéo
- Kiểm tra `∑F_x(A) = −0,6(348,92) + 241,74·cos30° = −209,35 + 209,35 = 0`
- Kiểm tra `∑F_y(A) = 0,8(348,92) + 241,74(0,5) − 400 = 279,13 + 120,87 − 400 = 0`
- Cả `P` và `T_AC` đều dương ⇒ đúng chiều dây chịu kéo.

> **Giải thích Vì sao:** Mẹo tự kiểm tra nhanh bằng trực giác: `P = 349 lb` lớn hơn `T_AC = 242 lb` vì dây `AB` dốc đứng hơn (góc `~53,1°`) so với dây `AC` (`30°`), nên dây `AB` gánh phần lớn lực kéo thẳng đứng.

**Đáp số:** `P = 349 lb`; `T_AC = 242 lb`.

> **Bẫy cần tránh:** Dây qua ròng rọc nhẵn truyền nguyên lực căng `P`; đừng nhân `400 lb` thêm với `32,2`.

---

### Bài 3-4. Dầm khớp A, con lăn B, lực 500 lb & ngẫu 600 lb·ft
**Đề bài:** Xác định các thành phần nằm ngang và thẳng đứng của phản lực tại các liên kết trên dầm dài `15 ft` (khớp `A` ở `0`, con lăn `B` ở `10 ft`, lực `500 lb` tỷ lệ `3-4-5` tại `5 ft`, ngẫu `600 lb·ft` CW ở đầu phải).

#### Bước 1 — Đọc đề, đồng bộ đơn vị & phân tích tải trọng ngoài
Hệ dùng đơn vị Anh (`lb, ft`) nên giữ nguyên đơn vị tính toán. Phân tích lực xiên `500 lb` tại `x = 5 ft` (hướng xuống-phải, tam giác tỷ lệ ngang `3`, đứng `4`, huyền `5`):
- `F_x = +500 × (3/5) = +300 lb` (hướng sang phải)
- `F_y = −500 × (4/5) = −400 lb` (hướng xuống dưới)
- Ngẫu lực tập trung tại đầu phải: `M_0 = −600 lb·ft` (chiều CW)

> **Giải thích Vì sao:** Dấu của ngẫu lực `600 lb·ft` là **âm `(−)`** vì trên đề mũi tên cong quay **cùng chiều kim đồng hồ (CW)**. Lực `500 lb` được tách ra `F_x` và `F_y` ngay từ Bước 1 để khi lập phương trình cân bằng và mômen không bao giờ bị rối.

#### Bước 2 — Giải phóng liên kết & Vẽ Sơ đồ vật thể tự do (FBD)
Tách toàn bộ dầm `AB` (dài `15 ft`) khỏi 2 gối đỡ. Theo Bảng 3-1, có **3 ẩn phản lực**:
- **Khớp bản lề `A (x = 0)`:** chặn dịch chuyển ngang và đứng, cho quay tự do ⇒ **2 ẩn `A_x`** (giả sử sang phải) và **`A_y`** (giả sử hướng lên).
- **Con lăn `B (x = 10 ft)`:** chỉ chặn dịch chuyển vuông góc mặt tựa ngang ⇒ **1 ẩn `B_y`** (giả sử hướng lên).

> **Giải thích Vì sao:** Tổng cộng có 3 ẩn số (`A_x, A_y, B_y`) ứng đúng với 3 phương trình cân bằng phẳng (`∑M = 0, ∑F_x = 0, ∑F_y = 0`), nên bài toán xác định tĩnh. Chiều giả sử của `A_x, A_y, B_y` cứ vẽ theo chiều dương (`+x, +y`); nếu giải ra dấu âm thì kết luận ngược chiều giả sử.

#### Bước 3 — Chọn hệ trục, quy ước dấu & Bảng phân tích Lực – Mômen
**Quy ước dấu:** `+x` sang phải, `+y` hướng lên, mômen quay ngược chiều kim đồng hồ (**↺ CCW**) là dương `(+)`. **Chọn tâm lấy mômen tại khớp `A(0, 0)`** vì tại `A` có tới 2 ẩn (`A_x, A_y`) bị triệt tiêu ngay.

| Lực / Ngẫu lực | `F_x` (lb) | `F_y` (lb) | Cánh tay đòn `d` & Chiều quay quanh `A` | Góp vào `∑M_A` |
| :--- | :---: | :---: | :--- | :---: |
| Phản lực `A_x` tại `(0, 0)` | `+A_x` | `0` | Đi qua tâm `A` ⇒ `d = 0` | `0` |
| Phản lực `A_y` tại `(0, 0)` | `0` | `+A_y` | Đi qua tâm `A` ⇒ `d = 0` | `0` |
| Lực `F_x` tại `(5, 0)` | `+300` | `0` | Đường tác dụng đi qua `A` ⇒ `d = 0` | `0` |
| Lực `F_y` tại `(5, 0)` | `0` | `−400` | `d = 5 ft`; kéo xuống phải `A` ⇒ CW `(−)` | `−400 × 5` |
| Phản lực `B_y` tại `(10, 0)` | `0` | `+B_y` | `d = 10 ft`; đẩy lên phải `A` ⇒ CCW `(+)` | `+B_y × 10` |
| Ngẫu lực `M_0` (đầu phải) | `0` | `0` | Véctơ tự do (không nhân `d`), quay CW `(−)` | `−600` |

> **Giải thích Vì sao:** **3 điều cực kỳ quan trọng cần nhìn rõ trong bảng:** (1) Thành phần ngang **`F_x = +300 lb`** nằm dọc đường tâm dầm nên đi thẳng qua `A` ⇒ mômen bằng `0`. (2) Ngẫu lực **`600 lb·ft`** có cột `F_x = 0, F_y = 0` vì nó gồm cặp lực bằng nhau ngược chiều tự triệt tiêu. (3) Ngẫu lực là véctơ tự do nên **cộng thẳng `−600`**, tuyệt đối không nhân thêm chiều dài dư `15 ft`!

#### Bước 4 — Lập đủ hệ PT `∑M_A = 0`, `∑F_x = 0`, `∑F_y = 0` & Giải từng dòng
- `∑M_A = 0 ⇔ +B_y(10) − 400(5) − 600 = 0`
- `⇒ 10·B_y = 2000 + 600 = 2600`
- `⇒ B_y = 2600 / 10 = +260 lb` (đúng chiều giả sử: hướng lên)
- `∑F_x = 0 ⇔ A_x + 300 = 0`
- `⇒ A_x = −300 lb` (dấu âm ⇒ `300 lb` sang trái)
- `∑F_y = 0 ⇔ A_y + B_y − 400 = 0`
- `⇒ A_y = 400 − 260 = +140 lb` (đúng chiều giả sử: hướng lên)

> **Giải thích Vì sao:** Mẹo ghim đinh kiểm tra dấu ở `∑M_A`: hãy tưởng tượng bạn ghim một cái đinh tại `A`. Lực `400 lb` kéo xuống bên phải đinh làm dầm xoay *thuận kim đồng hồ* `(−)`; lực `B_y` đẩy lên bên phải đinh làm dầm xoay *ngược kim đồng hồ* `(+)`. Giải ra **`A_x = −300 lb`** có nghĩa là khớp `A` thực chất phải **kéo giữ dầm sang trái** để chống lại lực `300 lb` đẩy sang phải.

#### Bước 5 — Kết luận chiều thực & Kiểm chứng chéo
- Kiểm chứng quanh gối `B(10, 0)` (CCW dương):
- `∑M_B = −A_y(10) + 400(5) − 600 = −140(10) + 2000 − 600`
- `∑M_B = −1400 + 2000 − 600 = 0` (đạt tuyệt đối)
- **Kết luận chiều thực:** `A_x = 300 lb` (sang trái), `A_y = 140 lb` (hướng lên), `B_y = 260 lb` (hướng lên).

> **Giải thích Vì sao:** Kiểm chứng quanh `B` là cách bắt lỗi dấu ngẫu lực tốt nhất: tại `B`, lực `A_y` (bên trái `B`, đẩy lên) quay **CW `(−)`**, lực `400 lb` (bên trái `B`, kéo xuống) quay **CCW `(+)`**, còn ngẫu lực tự do vẫn là **`−600`** (không đổi dù lấy mômen ở `A` hay `B`!). Tổng đúng bằng `0` là chắc chắn 100%.

**Đáp số:** `A_x = 300 lb` (trái); `A_y = 140 lb` (lên); `B_y = 260 lb` (lên).

> **Bẫy cần tránh:** Độ dài dư `5 ft` bên phải `B` không ảnh hưởng mômen của ngẫu lực tự do `600 lb·ft`.

---

### Bài 3-5. Dầm có tai đỡ lệch tâm 0,5 m
**Đề bài:** Xác định các thành phần phản lực tại khớp `A(0, 0)` và con lăn `B(4, 0)` của dầm chịu lực `500 N` xuống và `400 N` sang phải đặt tại tai đỡ `(2; 0,5) m`.

#### Bước 1 — Đọc đề, đồng bộ đơn vị & phân tích tải trọng ngoài
Hệ dùng đơn vị SI (`N, m`) đồng nhất. Hai lực tác dụng cùng đặt tại đỉnh tai đỡ **`C(2; 0,5) m`**:
- `F_1x = 0`, `F_1y = −500 N` (tại `x = 2 m, y = 0,5 m`)
- `F_2x = +400 N`, `F_2y = 0` (tại `x = 2 m, y = 0,5 m`)

> **Giải thích Vì sao:** Điểm mấu chốt của bài này là **cao độ `y = 0,5 m` của tai đỡ**. Lực ngang `400 N` không đi dọc theo trục dầm (`y = 0`) mà nằm **cao hơn trục dầm `0,5 m`**, nên nó chắc chắn sinh mômen làm dầm có xu hướng lật!

#### Bước 2 — Giải phóng liên kết & Vẽ Sơ đồ vật thể tự do (FBD)
Tách dầm `AB` cùng tai đỡ thành 1 vật rắn tự do (3 ẩn phản lực theo Bảng 3-1):
- **Khớp bản lề `A(0, 0)`:** 2 ẩn **`A_x`** (giả sử sang phải) và **`A_y`** (giả sử hướng lên).
- **Con lăn `B(4, 0)`:** 1 ẩn **`B_y`** (giả sử hướng lên, vuông góc mặt tựa ngang).

> **Giải thích Vì sao:** Tai đỡ gắn cứng với dầm nên ta giữ nguyên tai đỡ trong FBD (không tách rời tai đỡ), nhờ đó chỉ cần xét cân bằng 1 vật rắn duy nhất với 3 ẩn `A_x, A_y, B_y`.

#### Bước 3 — Chọn hệ trục, quy ước dấu & Bảng phân tích Lực – Mômen
**Quy ước dấu:** `+x` sang phải, `+y` hướng lên, **↺ CCW** dương `(+)`. **Chọn tâm lấy mômen tại khớp `A(0, 0)`** để triệt tiêu ngay 2 ẩn `A_x, A_y`.

| Lực tác dụng | `F_x` (N) | `F_y` (N) | Cánh tay đòn `d` & Chiều quay quanh `A` | Góp vào `∑M_A` |
| :--- | :---: | :---: | :--- | :---: |
| Phản lực `A_x` tại `(0, 0)` | `+A_x` | `0` | Đi qua tâm `A` ⇒ `d = 0` | `0` |
| Phản lực `A_y` tại `(0, 0)` | `0` | `+A_y` | Đi qua tâm `A` ⇒ `d = 0` | `0` |
| Lực đứng `500 N` tại `(2; 0,5)` | `0` | `−500` | `d = 2 m` (ngang); kéo xuống ⇒ CW `(−)` | `−500 × 2` |
| Lực ngang `400 N` tại `(2; 0,5)` | `+400` | `0` | `d = 0,5 m` (đứng); đẩy phải trên `A` ⇒ CW `(−)` | `−400 × 0,5` |
| Phản lực `B_y` tại `(4, 0)` | `0` | `+B_y` | `d = 4 m` (ngang); đẩy lên ⇒ CCW `(+)` | `+B_y × 4` |

> **Giải thích Vì sao:** Chú ý cánh tay đòn vuông góc: với **lực đứng (`500 N`)**, khoảng cách vuông góc là khoảng cách **ngang (`2 m`)**. Ngược lại, với **lực ngang (`400 N`)**, khoảng cách vuông góc là khoảng cách **đứng (`0,5 m`)**. Ghim đinh tại `A`, kéo `400 N` sang phải ở phía trên `A` sẽ quay thuận kim đồng hồ `(−)`.

#### Bước 4 — Lập đủ hệ PT `∑M_A = 0`, `∑F_x = 0`, `∑F_y = 0` & Giải từng dòng
- `∑M_A = 0 ⇔ +B_y(4) − 500(2) − 400(0,5) = 0`
- `⇒ 4·B_y = 1000 + 200 = 1200`
- `⇒ B_y = 1200 / 4 = +300 N` (hướng lên)
- `∑F_x = 0 ⇔ A_x + 400 = 0`
- `⇒ A_x = −400 N` (dấu âm ⇒ `400 N` sang trái)
- `∑F_y = 0 ⇔ A_y + B_y − 500 = 0`
- `⇒ A_y = 500 − 300 = +200 N` (hướng lên)

> **Giải thích Vì sao:** Nhờ tai đỡ lệch tâm, lực ngang `400 N` tạo thêm mômen lật `200 N·m` về phía phải, nên gối `B` phải gánh thêm `200 / 4 = 50 N` (từ `250 N` tăng lên **`300 N`**) và gối `A` giảm từ `250 N` xuống **`200 N`**. Đây là cách kiểm tra nhanh bằng vật lý cực hiệu quả!

#### Bước 5 — Kết luận chiều thực & Kiểm chứng chéo
- Kiểm chứng quanh gối `B(4, 0)` (CCW dương):
- `∑M_B = −A_y(4) + 500(2) − 400(0,5) = −200(4) + 1000 − 200`
- `∑M_B = −800 + 1000 − 200 = 0` (đạt tuyệt đối)
- **Kết luận chiều thực:** `A_x = 400 N` (sang trái), `A_y = 200 N` (hướng lên), `B_y = 300 N` (hướng lên).

> **Giải thích Vì sao:** Tổng lực đứng hai gối chịu là `200 + 300 = 500 N` (bằng đúng tải đứng `500 N`), nhưng `B` chịu lớn hơn `A` đúng `100 N` nhờ hiệu ứng đòn bẩy của lực ngang `400 N` đặt cao `0,5 m`.

**Đáp số:** `A_x = 400 N` (trái); `A_y = 200 N` (lên); `B_y = 300 N` (lên).

> **Bẫy cần tránh:** Quên nhân cánh tay đòn `0,5 m` của lực ngang `400 N` sẽ ra sai `B_y = 250 N`.

---

### Bài 3-6. Khung gãy khúc ngàm tại A
**Đề bài:** Xác định các thành phần phản lực tại liên kết ngàm `A` (thanh xiên `3 m` nghiêng `60°`, đoạn ngang `3 m` chịu ba lực `200 N` và lực `400 N` nghiêng `30°`).

#### Bước 1 — Đọc đề, đồng bộ đơn vị & phân tích tải trọng ngoài
Hệ dùng đơn vị SI (`N, m`). Đặt gốc tọa độ tại ngàm **`A(0, 0)`**, tính tọa độ các điểm đặt lực:
- Đỉnh khuỷu: `x_k = 3·cos60° = 1,50 m`; `h = 3·sin60° = 2,5981 m`
- Ba lực đứng `200 N` hướng xuống tại `x = 2,5 m`; `3,5 m`; `4,5 m` (cùng `y = h`)
- Lực `400 N` tại đầu phải `C(4,5; h)`, xuống-phải `30°` với ngang:
  - `F_4x = +400·cos30° = +346,41 N`
  - `F_4y = −400·sin30° = −200,00 N`

> **Giải thích Vì sao:** Đoạn thanh ngang dài `3 m` bắt đầu từ **đỉnh khuỷu (`x = 1,5 m`)**, không phải từ `x = 0`. Do đó các lực cách khuỷu `1 m, 2 m, 3 m` sẽ có hoành độ lần lượt là `1,5 + 1 = 2,5 m`; `1,5 + 2 = 3,5 m` và `1,5 + 3 = 4,5 m`.

#### Bước 2 — Giải phóng liên kết & Vẽ Sơ đồ vật thể tự do (FBD)
Tách toàn bộ khung gãy khúc khỏi tường tại ngàm `A`. Theo Bảng 3-1, **liên kết ngàm phẳng khóa cứng cả 3 bậc tự do** nên sinh ra đúng **3 ẩn phản lực** tại `A(0, 0)`:
- **`A_x`** (lực ngang, giả sử sang phải),
- **`A_y`** (lực đứng, giả sử hướng lên),
- **`M_A`** (mômen ngàm chống xoay, giả sử quay ngược chiều kim đồng hồ **↺ CCW**).

> **Giải thích Vì sao:** Khác với khớp bản lề (cho quay tự do nên `M = 0`), **ngàm** giữ thanh cứng không quay được nên bắt buộc phải vẽ thêm ẩn mômen **`M_A`**. Nếu quên vẽ `M_A`, khung sẽ không thể cân bằng mômen do các lực tải trọng bên phải kéo xuống.

#### Bước 3 — Chọn hệ trục, quy ước dấu & Bảng phân tích Lực – Mômen
**Quy ước dấu:** `+x` sang phải, `+y` hướng lên, **↺ CCW** dương `(+)`. **Chọn tâm lấy mômen tại ngàm `A(0, 0)`** để khử ngay 2 ẩn lực `A_x, A_y` và tìm thẳng `M_A`.

| Lực / Ngẫu lực | `F_x` (N) | `F_y` (N) | Cánh tay đòn `d` & Chiều quay quanh `A` | Góp vào `∑M_A` |
| :--- | :---: | :---: | :--- | :---: |
| Phản lực `A_x` tại `(0, 0)` | `+A_x` | `0` | Đi qua tâm `A` ⇒ `d = 0` | `0` |
| Phản lực `A_y` tại `(0, 0)` | `0` | `+A_y` | Đi qua tâm `A` ⇒ `d = 0` | `0` |
| Mômen ngàm `M_A` | `0` | `0` | Véctơ tự do, giả sử CCW `(+)` | `+M_A` |
| 3 lực `200 N` tại `x = 2,5; 3,5; 4,5` | `0` | `−600` | `d = 2,5; 3,5; 4,5 m` (ngang); quay CW `(−)` | `−200(2,5+3,5+4,5)` |
| `F_4y` tại `C(4,5; 2,5981)` | `0` | `−200` | `d = 4,5 m` (ngang); kéo xuống ⇒ CW `(−)` | `−200 × 4,5` |
| `F_4x` tại `C(4,5; 2,5981)` | `+346,41` | `0` | `d = 2,5981 m` (đứng); đẩy phải trên `A` ⇒ CW `(−)` | `−346,41 × 2,5981` |

> **Giải thích Vì sao:** Tất cả 4 tải trọng ngoài (ba lực `200 N`, `F_4y`, `F_4x`) đều có xu hướng bẻ khung quay **thuận kim đồng hồ (CW, âm `−`)** quanh ngàm `A`. Vì vậy mômen ngàm `M_A` phải chống lại bằng chiều ngược kim đồng hồ (CCW, dương `+`).

#### Bước 4 — Lập đủ hệ PT `∑F_x = 0`, `∑F_y = 0`, `∑M_A = 0` & Giải từng dòng
- `∑F_x = 0 ⇔ A_x + 346,41 = 0`
- `⇒ A_x = −346,41 N` (dấu âm ⇒ `346 N` sang trái)
- `∑F_y = 0 ⇔ A_y − 200 − 200 − 200 − 200 = 0`
- `⇒ A_y = +800 N` (hướng lên)
- `∑M_A = 0 ⇔ M_A − 200(2,5) − 200(3,5) − 200(4,5) − 200(4,5) − 346,41(2,5981) = 0`
- `⇒ M_A = 500 + 700 + 900 + 900 + 900 = +3900 N·m = +3,90 kN·m` (CCW)

> **Giải thích Vì sao:** Kiểm chứng con số đẹp **`900 N·m`** của `F_4x`: `(400·cos30°) × (3·sin60°) = 1200 × (√3/2) × (√3/2) = 1200 × 3/4 = 900 N·m` chính xác tuyệt đối! Nhờ giữ giá trị lượng giác nên không bị lệch do làm tròn.

#### Bước 5 — Kết luận chiều thực & Kiểm chứng chéo
- Kiểm chứng quanh đầu phải `C(4,5; 2,5981)` (CCW dương; tải `200 N` tại `C` và `400 N` đi qua `C` nên `d = 0`):
- `∑M_C = +M_A − A_y(4,5) − |A_x|(2,5981) + 200(2,0) + 200(1,0)`
- `∑M_C = +3900 − 800(4,5) − 346,41(2,5981) + 400 + 200`
- `∑M_C = +3900 − 3600 − 900 + 400 + 200 = 0` (đạt tuyệt đối)
- **Kết luận chiều thực:** `A_x = 346 N` (sang trái), `A_y = 800 N` (hướng lên), `M_A = 3,90 kN·m` (chiều CCW).

> **Giải thích Vì sao:** Chú ý dấu của **`A_x`** khi kiểm chứng quanh `C`: lực thực `|A_x| = 346,41 N` hướng *sang trái* và nằm *bên dưới `C`* một đoạn `2,5981 m`. Ghim đinh tại `C` rồi kéo sang trái ở phía dưới đinh sẽ quay **thuận kim đồng hồ (CW, âm `−`)** ⇒ `−900 N·m`.

**Đáp số:** `A_x = 346 N` (trái); `A_y = 800 N` (lên); `M_A = 3,90 kN·m` (CCW).

> **Bẫy cần tránh:** Hoành độ các lực trên đoạn ngang phải cộng thêm phần hình chiếu ngang `1,5 m` của thanh xiên.

---

### Bài 3-7. Dầm nối dây cáp vắt qua puli C
**Đề bài:** Xác định lực căng `T` trong cáp và phản lực khớp `A` của dầm `12 ft` (móc `D` tại `4 ft`, lực `300 lb` tại `8 ft`, ngẫu `600 lb·ft` CW tại `B` ở `12 ft`, puli `C` ở `(4, 6) ft`).

#### Bước 1 — Đọc đề, đồng bộ đơn vị & phân tích tải trọng ngoài
Hệ dùng đơn vị Anh (`lb, ft`). Đặt gốc tọa độ tại khớp **`A(0, 0)`**. Xét sợi dây cáp liên tục `D → C → B` vắt qua puli nhẵn `C(4, 6) ft` (cùng lực căng **`T`** trên cả hai nhánh):
- Nhánh `DC` (từ `D(4, 0)` lên `C(4, 6)`): `T_Dx = 0`; `T_Dy = +T` (thẳng đứng lên)
- Nhánh `BC` (từ `B(12, 0)` lên-trái về `C(4, 6)`): `Δx = −8 ft, Δy = +6 ft, L = 10 ft` (tỷ lệ `3-4-5`)
  - `T_Bx = −(4/5)·T = −0,8·T`
  - `T_By = +(3/5)·T = +0,6·T`
- Tải trọng ngoài: `F_y = −300 lb` tại `(8, 0)`; ngẫu `M_0 = −600 lb·ft` (CW) tại `B`

> **Giải thích Vì sao:** **Bẫy lớn nhất của bài này:** cùng một sợi dây vắt qua puli `C` được móc vào dầm ở **cả điểm `D` và điểm `B`**. Vì vậy khi cắt tách FBD dầm `AB`, dây tác dụng **2 lực kéo `T` riêng biệt** lên dầm (1 lực thẳng đứng lên tại `D`, 1 lực kéo xiên lên-trái tại `B`) — tuyệt đối không bỏ sót điểm `D`!

#### Bước 2 — Giải phóng liên kết & Vẽ Sơ đồ vật thể tự do (FBD)
Cắt rời dầm `AB` (dài `12 ft`) khỏi khớp `A` và cắt ngang cả 2 nhánh dây `DC, BC`. Tổng cộng có **3 ẩn số**:
- **Khớp bản lề `A(0, 0)`:** 2 ẩn **`A_x`** (giả sử sang phải) và **`A_y`** (giả sử hướng lên).
- **Hai nhánh dây qua puli nhẵn `C`:** cùng chung **1 ẩn lực căng `T`** (tại `D` và tại `B`, đều hướng kéo ra khỏi dầm).

> **Giải thích Vì sao:** Ròng rọc (puli) không ma sát chỉ đổi hướng sợi dây chứ không đổi độ lớn lực căng, nên hai nhánh `D-C` và `B-C` dùng chung đúng 1 ẩn **`T`**. Cộng thêm 2 ẩn tại khớp `A` là đúng 3 ẩn cho 3 phương trình cân bằng phẳng.

#### Bước 3 — Chọn hệ trục, quy ước dấu & Bảng phân tích Lực – Mômen
**Quy ước dấu:** `+x` sang phải, `+y` hướng lên, **↺ CCW** dương `(+)`. **Chọn tâm lấy mômen tại khớp `A(0, 0)`** để triệt tiêu ngay `A_x, A_y`.

| Lực / Ngẫu lực | `F_x` (lb) | `F_y` (lb) | Cánh tay đòn `d` & Chiều quay quanh `A` | Góp vào `∑M_A` |
| :--- | :---: | :---: | :--- | :---: |
| Phản lực `A_x, A_y` tại `(0, 0)` | `+A_x` | `+A_y` | Đi qua tâm `A` ⇒ `d = 0` | `0` |
| Dây `T` tại `D(4, 0)` | `0` | `+T` | `d = 4 ft`; kéo lên phải `A` ⇒ CCW `(+)` | `+4·T` |
| Tải `300 lb` tại `(8, 0)` | `0` | `−300` | `d = 8 ft`; kéo xuống phải `A` ⇒ CW `(−)` | `−300 × 8` |
| Dây `T_Bx` tại `B(12, 0)` | `−0,8·T` | `0` | Đi dọc đường tâm dầm qua `A` ⇒ `d = 0` | `0` |
| Dây `T_By` tại `B(12, 0)` | `0` | `+0,6·T` | `d = 12 ft`; kéo lên phải `A` ⇒ CCW `(+)` | `+12(0,6·T)` |
| Ngẫu lực `M_0` tại `B` | `0` | `0` | Véctơ tự do (không nhân `12`), CW `(−)` | `−600` |

> **Giải thích Vì sao:** Nhìn bảng thấy rõ: ở đầu `B`, thành phần ngang **`T_Bx = −0,8·T`** đi xuyên qua khớp `A` nên có mômen bằng `0`; chỉ có **`T_By = +0,6·T`** tạo mômen `+7,2·T`. Cộng với `+4·T` tại `D` ta được tổng hệ số mômen bằng **`11,2·T`**.

#### Bước 4 — Lập đủ hệ PT `∑M_A = 0`, `∑F_x = 0`, `∑F_y = 0` & Giải từng dòng
- `∑M_A = 0 ⇔ +4·T + 12(0,6·T) − 300(8) − 600 = 0`
- `⇒ (4 + 7,2)·T = 2400 + 600 = 3000`
- `⇒ 11,2·T = 3000 ⇒ T = 3000 / 11,2 = 267,86 lb ≈ 268 lb`
- `∑F_x = 0 ⇔ A_x − 0,8·T = 0`
- `⇒ A_x = 0,8 × 267,86 = +214,29 lb ≈ 214 lb` (sang phải)
- `∑F_y = 0 ⇔ A_y + T + 0,6·T − 300 = 0`
- `⇒ A_y = 300 − 1,6 × 267,86 = 300 − 428,57 = −128,57 lb` (dấu âm ⇒ `129 lb` hướng xuống)

> **Giải thích Vì sao:** **Tại sao `A_y` lại âm (hướng xuống)?** Vì tổng lực nâng lên của hai nhánh dây là `1,6·T = 428,57 lb`, lớn hơn hẳn lực tải `300 lb` kéo xuống (dây phải kéo mạnh để chống thêm ngẫu `600 lb·ft` CW). Nên khớp `A` phải **ghì dầm xuống `129 lb`** để dầm không bị nhấc bổng lên.

#### Bước 5 — Kết luận chiều thực & Kiểm chứng chéo
- Kiểm chứng quanh đầu phải `B(12, 0)` (CCW dương; dùng `A_y` hướng xuống `128,57 lb`):
- `∑M_B = +|A_y|(12) − T(8) + 300(4) − 600`
- `∑M_B = +128,57(12) − 267,86(8) + 1200 − 600`
- `∑M_B = +1542,84 − 2142,88 + 1200 − 600 ≈ 0` (đạt; sai số `0,04` do làm tròn 5 chữ số)
- **Kết luận chiều thực:** `T = 268 lb` (chịu kéo), `A_x = 214 lb` (sang phải), `A_y = 129 lb` (hướng xuống).

> **Giải thích Vì sao:** Khi thế vào `∑M_B`, lực **`A_y` thực hướng xuống bên trái `B`** nên quay **CCW `(+)`**; lực **`T` tại `D` hướng lên bên trái `B`** nên quay **CW `(−)`**; tải `300 lb` hướng xuống bên trái `B` quay **CCW `(+)`**; ngẫu tự do vẫn là **`−600`**.

**Đáp số:** `T = 268 lb`; `A_x = 214 lb` (phải); `A_y = 129 lb` (xuống).

> **Bẫy cần tránh:** Rất dễ quên lực căng `T` tác dụng tại điểm `D` hoặc quên thành phần đứng `3/5·T` tại `B`.

---

### Bài 3-8. Cần uốn chữ L có con chạy A trên dốc 30°
**Đề bài:** Xác định phản lực tại con chạy `A` trên mái dốc `30°` và khớp nối `B` của cần uốn chịu ngẫu `800 lb·ft` (CCW) và lực `390 lb` (tỷ lệ `5-12-13`) tại góc uốn.

#### Bước 1 — Đọc đề, đồng bộ đơn vị & phân tích tải trọng ngoài
Hệ dùng đơn vị Anh (`lb, ft`) nên giữ nguyên đơn vị. Đặt gốc tại khớp **`B(0, 0)`**; góc uốn `C` ở `(0, 3) ft` và con chạy `A` ở `(−12, 3) ft`. Phân tích lực `390 lb` (hướng xuống-trái, tam giác ngang `5`, đứng `12`, huyền `13`):
- `F_x = −390 × (5/13) = −150 lb` (sang trái, tại `C(0, 3)`)
- `F_y = −390 × (12/13) = −360 lb` (hướng xuống, tại `C(0, 3)`)
- Ngẫu lực tập trung trên thanh: `M_0 = +800 lb·ft` (chiều CCW)

> **Giải thích Vì sao:** Vì `390 / 13 = 30` là số nguyên tròn đẹp nên `F_x = −150 lb` và `F_y = −360 lb` chính xác tuyệt đối. Ngẫu lực `800 lb·ft` mang dấu **dương `(+)`** vì mũi tên quay ngược chiều kim đồng hồ (CCW).

#### Bước 2 — Giải phóng liên kết & Vẽ Sơ đồ vật thể tự do (FBD)
Tách cần uốn chữ `L` khỏi mái dốc và khớp `B` (3 ẩn theo Bảng 3-1):
- **Con chạy (mặt nhẵn) `A(−12, 3)`:** **1 ẩn pháp tuyến `N_A`** vuông góc mái dốc. Mái dốc nghiêng `30°` dốc xuống sang phải ⇒ pháp tuyến `N_A` hướng **lên-phải, hợp phương đứng góc `30°`**: `N_Ax = +N_A·sin30°` và `N_Ay = +N_A·cos30°`.
- **Khớp bản lề `B(0, 0)`:** **2 ẩn `B_x`** (giả sử sang phải) và **`B_y`** (giả sử hướng lên).

> **Giải thích Vì sao:** **Mẹo hình học không bao giờ sai:** mặt phẳng nghiêng góc `30°` so với *phương ngang* thì đường vuông góc (pháp tuyến `N_A`) của nó nghiêng đúng góc `30°` so với *phương đứng*! Do đó chiếu lên trục đứng `y` dùng **`cos30°`**, chiếu lên trục ngang `x` dùng **`sin30°`**.

#### Bước 3 — Chọn hệ trục, quy ước dấu & Bảng phân tích Lực – Mômen
**Quy ước dấu:** `+x` sang phải, `+y` hướng lên, **↺ CCW** dương `(+)`. **Chọn tâm lấy mômen tại khớp `B(0, 0)`** để triệt tiêu ngay 2 ẩn `B_x, B_y` (và cả thành phần đứng `F_y = −360 lb`!).

| Lực / Ngẫu lực | `F_x` (lb) | `F_y` (lb) | Cánh tay đòn `d` & Chiều quay quanh `B` | Góp vào `∑M_B` |
| :--- | :---: | :---: | :--- | :---: |
| Phản lực `B_x, B_y` tại `(0, 0)` | `+B_x` | `+B_y` | Đi qua tâm `B` ⇒ `d = 0` | `0` |
| `F_y` tại góc `C(0, 3)` | `0` | `−360` | Thẳng đứng đi qua `B` ⇒ `d = 0` | `0` |
| `F_x` tại góc `C(0, 3)` | `−150` | `0` | `d = 3 ft` (đứng); kéo trái trên `B` ⇒ CCW `(+)` | `+150 × 3` |
| Ngẫu lực `M_0` | `0` | `0` | Véctơ tự do (không nhân `d`), CCW `(+)` | `+800` |
| `N_Ay` tại `A(−12, 3)` | `0` | `+N_A·cos30°` | `d = 12 ft` (ngang); đẩy lên trái `B` ⇒ CW `(−)` | `−12·N_A·cos30°` |
| `N_Ax` tại `A(−12, 3)` | `+N_A·sin30°` | `0` | `d = 3 ft` (đứng); đẩy phải trên `B` ⇒ CW `(−)` | `−3·N_A·sin30°` |

> **Giải thích Vì sao:** **Hãy kiểm tra dấu quay của `N_Ax` và `N_Ay` bằng cách ghim đinh tại `B(0, 0)`:** Điểm `A` ở *bên trái* và *phía trên* `B`. Đẩy lên (`N_Ay`) ở bên trái `B` làm cần xoay **CW `(−)`**; đẩy sang phải (`N_Ax`) ở phía trên `B` cũng làm cần xoay **CW `(−)`**! Hai thành phần đều quay CW nên cùng mang dấu trừ.

#### Bước 4 — Lập đủ hệ PT `∑M_B = 0`, `∑F_x = 0`, `∑F_y = 0` & Giải từng dòng
- `∑M_B = 0 ⇔ +800 + 150(3) − (N_A·cos30°)(12) − (N_A·sin30°)(3) = 0`
- `⇒ 1250 − (10,3923 + 1,5000)·N_A = 0`
- `⇒ 11,8923·N_A = 1250 ⇒ N_A = 1250 / 11,8923 = 105,11 lb ≈ 105 lb`
- `∑F_x = 0 ⇔ B_x + N_A·sin30° − 150 = 0`
- `⇒ B_x = 150 − 105,11(0,5) = 150 − 52,55 = +97,45 lb ≈ 97,4 lb` (sang phải)
- `∑F_y = 0 ⇔ B_y + N_A·cos30° − 360 = 0`
- `⇒ B_y = 360 − 105,11(0,86603) = 360 − 91,03 = +268,97 lb ≈ 269 lb` (hướng lên)

> **Giải thích Vì sao:** Mọi ẩn `N_A, B_x, B_y` đều ra dương `(+)`, chứng tỏ chiều giả sử trên FBD hoàn toàn trùng chiều thực (đặc biệt **`N_A > 0`** chứng tỏ con chạy thực sự tì ép vào mái dốc chứ không bị nhấc rời khỏi mái!).

#### Bước 5 — Kết luận chiều thực & Kiểm chứng chéo
- Kiểm chứng quanh con chạy `A(−12, 3)` (CCW dương; `N_A` và `F_x` đi qua `A` nên `d = 0`):
- `∑M_A = +800 − 360(12) + B_y(12) + B_x(3)`
- `∑M_A = +800 − 4320 + 268,97(12) + 97,45(3)`
- `∑M_A = +800 − 4320 + 3227,64 + 292,35 = −0,01 ≈ 0` (đạt)
- **Kết luận chiều thực:** `N_A = 105 lb` (hướng lên-phải, vuông góc mặt dốc `30°`), `B_x = 97,4 lb` (sang phải), `B_y = 269 lb` (hướng lên).

> **Giải thích Vì sao:** **Chú ý dấu của `B_x(3)` quanh tâm `A`:** khớp `B` nằm *dưới* đường ngang qua `A` đúng `3 ft`, và lực `B_x` đẩy *sang phải*. Ghim đinh tại `A` rồi đẩy sang phải ở phía dưới đinh ⇒ quay **ngược chiều kim đồng hồ (CCW, dương `+`)**. Sai số `−0,01` chỉ do làm tròn số thập phân ở bước thế.

**Đáp số:** `N_A = 105 lb` (lên-phải, `⊥` dốc); `B_x = 97,4 lb` (phải); `B_y = 269 lb` (lên).

> **Bẫy cần tránh:** Nhầm chiều quay ngẫu `800 lb·ft` (bài này quay CCW là `+800`) hoặc quên cánh tay đòn `3 ft` của `N_Ax`.

---

### Bài 3-9. Cần nghiêng 30° neo dây cáp CB
**Đề bài:** Tính lực căng cáp `CB` (tỷ lệ đứng `3`, ngang `4`, huyền `5`) và phản lực chốt `A` trên cần nghiêng `30°` chịu `F_1 = 800 N` (cách `A` `1,5 m`) và `F_2 = 350 N` (tại đầu `B` cách `A` `2,5 m`).

#### Bước 1 — Đọc đề, đồng bộ đơn vị & phân tích tải trọng ngoài
Hệ dùng đơn vị SI (`N, m`). Đặt gốc tọa độ tại chốt **`A(0, 0)`**; cần `AB` dài `2,5 m` nghiêng lên-phải góc `30°` so với phương ngang:
- Điểm `D` (cách `A` `1,5 m`): `x_D = 1,5·cos30° = 1,2990 m`; `y_D = 1,5·sin30° = 0,75 m`
- Đầu `B` (cách `A` `2,5 m`): `x_B = 2,5·cos30° = 2,1651 m`; `y_B = 2,5·sin30° = 1,25 m`
- Tải ngoài: `F_1y = −800 N` tại `D`; `F_2y = −350 N` tại `B`

> **Giải thích Vì sao:** Mọi cánh tay đòn vuông góc cho phương trình mômen quanh `A` đều rút ra trực tiếp từ **tọa độ `(x, y)`** của `D` và `B`. Dùng `sin30° = 0,5` và `cos30° = 0,86603` giúp tách gọn từng khoảng cách ngang/đứng ngay từ đầu.

#### Bước 2 — Giải phóng liên kết & Vẽ Sơ đồ vật thể tự do (FBD)
Tách cần `AB` khỏi chốt `A` và cắt dây cáp `CB` (tổng cộng **3 ẩn** theo Bảng 3-1):
- **Chốt bản lề `A(0, 0)`:** 2 ẩn **`A_x`** (giả sử sang phải) và **`A_y`** (giả sử hướng lên).
- **Dây cáp `CB` tại `B(2,1651; 1,25)`:** 1 ẩn lực căng **`T_CB`** kéo lên-trái theo tam giác tỷ lệ đứng `3`, ngang `4`, huyền `5`: `T_x = −0,8·T_CB` và `T_y = +0,6·T_CB`.

> **Giải thích Vì sao:** Cáp `CB` luôn chỉ chịu kéo nên lực `T_CB` phải vẽ hướng **từ `B` kéo về phía tường `C` (lên-trái)**. Không được vẽ ngược lại đâm vào cần.

#### Bước 3 — Chọn hệ trục, quy ước dấu & Bảng phân tích Lực – Mômen
**Quy ước dấu:** `+x` sang phải, `+y` hướng lên, **↺ CCW** dương `(+)`. **Chọn tâm lấy mômen tại chốt `A(0, 0)`** để triệt tiêu ngay `A_x, A_y`.

| Lực tác dụng | `F_x` (N) | `F_y` (N) | Cánh tay đòn `d` & Chiều quay quanh `A` | Góp vào `∑M_A` |
| :--- | :---: | :---: | :--- | :---: |
| Phản lực `A_x, A_y` tại `(0, 0)` | `+A_x` | `+A_y` | Đi qua tâm `A` ⇒ `d = 0` | `0` |
| Tải `F_1 = 800 N` tại `D` | `0` | `−800` | `d = x_D = 1,2990 m`; kéo xuống ⇒ CW `(−)` | `−800 × 1,2990` |
| Tải `F_2 = 350 N` tại `B` | `0` | `−350` | `d = x_B = 2,1651 m`; kéo xuống ⇒ CW `(−)` | `−350 × 2,1651` |
| `T_y` tại `B(2,1651; 1,25)` | `0` | `+0,6·T_CB` | `d = x_B = 2,1651 m`; kéo lên ⇒ CCW `(+)` | `+0,6·T_CB × 2,1651` |
| `T_x` tại `B(2,1651; 1,25)` | `−0,8·T_CB` | `0` | `d = y_B = 1,25 m`; kéo trái trên `A` ⇒ CCW `(+)` | `+0,8·T_CB × 1,25` |

> **Giải thích Vì sao:** **Cực dễ sai dấu ở lực cáp `CB`:** Tại đầu `B` (bên phải và phía trên `A`), cả hai thành phần **`T_y` kéo lên** và **`T_x` kéo sang trái** đều cùng làm cần `AB` quay **ngược chiều kim đồng hồ (CCW, dương `+`)** quanh `A`. Vì vậy cả hai số hạng mômen của `T_CB` phải cộng lại cùng dấu dương!

#### Bước 4 — Lập đủ hệ PT `∑M_A = 0`, `∑F_x = 0`, `∑F_y = 0` & Giải từng dòng
- `∑M_A = 0 ⇔ −800(1,2990) − 350(2,1651) + 0,6·T_CB(2,1651) + 0,8·T_CB(1,25) = 0`
- `⇒ −1039,23 − 757,77 + (1,29904 + 1,00000)·T_CB = 0`
- `⇒ 2,29904·T_CB = 1797,00 ⇒ T_CB = 1797,00 / 2,29904 = 781,63 N ≈ 782 N`
- `∑F_x = 0 ⇔ A_x − 0,8·T_CB = 0`
- `⇒ A_x = 0,8 × 781,63 = +625,31 N ≈ 625 N` (sang phải)
- `∑F_y = 0 ⇔ A_y + 0,6·T_CB − 800 − 350 = 0`
- `⇒ A_y = 1150 − 0,6 × 781,63 = 1150 − 468,98 = +681,02 N ≈ 681 N` (hướng lên)

> **Giải thích Vì sao:** Ý nghĩa vật lý rất rõ ràng: lực cáp `CB` kéo giữ cần về phía tường trái (`625 N`) nên chốt `A` phải đẩy ngược sang phải đúng `625 N`. Theo phương đứng, tổng tải `1150 N` được chia cho dây cáp đỡ `469 N` và chốt `A` đỡ phần còn lại `681 N`.

#### Bước 5 — Kết luận chiều thực & Kiểm chứng chéo
- Kiểm chứng quanh đầu `B(2,1651; 1,25)` (CCW dương; `T_CB` và `350 N` đi qua `B` nên `d = 0`):
- `∑M_B = +800(1,0·cos30°) − A_y(2,1651) + A_x(1,25)`
- `∑M_B = +800(0,86603) − 681,02(2,16506) + 625,31(1,25)`
- `∑M_B = +692,82 − 1474,45 + 781,63 = 0,00` (đạt tuyệt đối)
- **Kết luận chiều thực:** `T_CB = 782 N` (chịu kéo), `A_x = 625 N` (sang phải), `A_y = 681 N` (hướng lên).

> **Giải thích Vì sao:** Kiểm chứng quanh `B` là phép thử hoàn hảo vì cả 3 lực `F_2, T_x, T_y` đi qua `B` bị loại hết, chỉ cần kiểm tra đúng 3 số hạng (`+692,82 − 1474,45 + 781,63 = 0,00`).

**Đáp số:** `T_CB = 782 N`; `A_x = 625 N` (phải); `A_y = 681 N` (lên).

> **Bẫy cần tránh:** Cả hai thành phần `T_x` và `T_y` đều quay CCW quanh `A` nên phải cộng cả hai.

---

### Bài 3-10. Khung gãy khúc con lăn A, khớp B & lực 6 kN vuông góc thanh
**Đề bài:** Xác định phản lực pháp tuyến con lăn `A` và phản lực khớp `B` (đoạn ngang `1,2 m` chịu `10 kN` ở giữa; đoạn xiên `1,2 m` nghiêng `60°` chịu `6 kN` vuông góc thanh cách `B` đoạn `0,4 m`).

#### Bước 1 — Đọc đề, đồng bộ đơn vị & phân tích tải trọng ngoài
Hệ dùng đơn vị SI (`kN, m`). Đặt gốc tọa độ tại con lăn **`A(0, 0)`**; khuỷu ở `(1,2; 0) m`; đoạn xiên dài `0,8 + 0,4 = 1,2 m` nghiêng xuống-phải `60°` so với ngang:
- Tọa độ khớp `B`: `x_B = 1,2 + 1,2·cos60° = 1,80 m`; `y_B = −1,2·sin60° = −1,0392 m`
- Điểm đặt lực `6 kN` (cách khuỷu `0,8 m`): `x_6 = 1,2 + 0,8·cos60° = 1,60 m`; `y_6 = −0,8·sin60° = −0,6928 m`
- Lực `6 kN` **vuông góc thanh xiên** (hướng xuống-trái ⇒ hợp **phương đứng** `60°`):
  - `F_6x = −6·sin60° = −5,1962 kN`
  - `F_6y = −6·cos60° = −3,0000 kN`

> **Giải thích Vì sao:** **Cẩn thận góc của lực `6 kN`:** thanh xiên nghiêng `60°` so với *phương ngang*, nên đường **vuông góc với thanh** (giá lực `6 kN`) sẽ nghiêng `60°` so với *phương đứng*! Do đó chiếu `x` dùng **`sin60°`** và chiếu `y` dùng **`cos60°`** (chứ không phải ngược lại).

#### Bước 2 — Giải phóng liên kết & Vẽ Sơ đồ vật thể tự do (FBD)
Tách toàn bộ khung gãy khúc khỏi con lăn `A` và khớp `B` (3 ẩn theo Bảng 3-1):
- **Con lăn `A(0, 0)` tựa mặt ngang:** **1 ẩn pháp tuyến `N_A`** thẳng đứng hướng lên.
- **Khớp bản lề `B(1,8; −1,0392)`:** **2 ẩn `B_x`** (giả sử sang phải) và **`B_y`** (giả sử hướng lên).

> **Giải thích Vì sao:** Con lăn `A` chỉ đỡ được lực thẳng đứng vuông góc mặt sàn. Toàn bộ tải ngang `F_6x = −5,1962 kN` sẽ do khớp bản lề `B` gánh giữ.

#### Bước 3 — Chọn hệ trục, quy ước dấu & Bảng phân tích Lực – Mômen
**Quy ước dấu:** `+x` sang phải, `+y` hướng lên, **↺ CCW** dương `(+)`. **Chọn tâm lấy mômen tại khớp `B`** để khử 2 ẩn `B_x, B_y` — *và tận dụng cánh tay đòn vuông góc trực tiếp `0,4 m` của lực `6 kN`!*

| Lực tác dụng | `F_x` (kN) | `F_y` (kN) | Cánh tay đòn `d` & Chiều quay quanh `B` | Góp vào `∑M_B` |
| :--- | :---: | :---: | :--- | :---: |
| Phản lực `B_x, B_y` tại `B` | `+B_x` | `+B_y` | Đi qua tâm `B` ⇒ `d = 0` | `0` |
| Phản lực `N_A` tại `(0, 0)` | `0` | `+N_A` | `d = 1,80 m` (ngang); đẩy lên trái `B` ⇒ CW `(−)` | `−N_A × 1,80` |
| Tải `10 kN` tại `(0,6; 0)` | `0` | `−10` | `d = 1,80 − 0,60 = 1,20 m`; kéo xuống ⇒ CCW `(+)` | `+10 × 1,20` |
| **Lực `6 kN` (`⊥` thanh xiên)** | `−5,1962` | `−3,0000` | **Vuông góc thanh ⇒ `d = 0,40 m`**; quay CCW `(+)` | `+6 × 0,40` |

> **Giải thích Vì sao:** **Mẹo tiết kiệm 3 phút trong phòng thi:** vì đề cho lực `6 kN` *vuông góc trực tiếp với thanh xiên* tại điểm cách `B` đúng `0,4 m`, nên khoảng cách vuông góc từ `B` đến đường tác dụng của lực `6 kN` **chính bằng `0,40 m`**! Ta tính thẳng `+6 × 0,4 = +2,4 kN·m` mà không cần tách `F_6x, F_6y` trong `∑M_B`.

#### Bước 4 — Lập đủ hệ PT `∑M_B = 0`, `∑F_x = 0`, `∑F_y = 0` & Giải từng dòng
- `∑M_B = 0 ⇔ −N_A(1,80) + 10(1,20) + 6(0,40) = 0`
- `⇒ 1,80·N_A = 12,00 + 2,40 = 14,40`
- `⇒ N_A = 14,40 / 1,80 = +8,00 kN` (hướng lên)
- `∑F_x = 0 ⇔ B_x − 6·sin60° = 0`
- `⇒ B_x = 5,1962 kN ≈ 5,20 kN` (sang phải)
- `∑F_y = 0 ⇔ N_A + B_y − 10 − 6·cos60° = 0`
- `⇒ B_y = 10 + 3,00 − 8,00 = +5,00 kN` (hướng lên)

> **Giải thích Vì sao:** Nhìn đáp số cực kỳ sạch sẽ (**`N_A = 8,00 kN, B_y = 5,00 kN`**), bạn biết ngay mình đã giải đúng bản chất. Tổng lực đứng hướng lên `8 + 5 = 13 kN` cân bằng chính xác với tổng lực tải xuống `10 + 3 = 13 kN`.

#### Bước 5 — Kết luận chiều thực & Kiểm chứng chéo
- Kiểm chứng bằng Định lý Varignon quanh con lăn `A(0, 0)` (CCW dương; `N_A` đi qua `A` nên `d = 0`):
- `M_A(10 kN) = −10 × 0,60 = −6,00 kN·m`
- `M_A(6 kN) = x_6·F_6y − y_6·F_6x = 1,60(−3,00) − (−0,69282)(−5,19615) = −4,80 − 3,60 = −8,40 kN·m`
- `M_A(B) = x_B·B_y − y_B·B_x = 1,80(5,00) − (−1,03923)(5,19615) = +9,00 + 5,40 = +14,40 kN·m`
- `∑M_A = −6,00 − 8,40 + 14,40 = 0,00` (đạt tuyệt đối)
- **Kết luận chiều thực:** `N_A = 8,00 kN` (hướng lên), `B_x = 5,20 kN` (sang phải), `B_y = 5,00 kN` (hướng lên).

> **Giải thích Vì sao:** Ở bước kiểm chứng quanh `A`, dù dùng cách tách tọa độ dài hơn với Varignon, kết quả vẫn ra số chẵn tuyệt đối **`−6,00 − 8,40 + 14,40 = 0,00`** — chứng tỏ hoàn toàn cả cách chọn tay đòn nhanh `0,4 m` ở Bước 3 lẫn cách chiếu góc `60°` ở Bước 1 đều chuẩn 100%.

**Đáp số:** `N_A = 8,00 kN` (lên); `B_x = 5,20 kN` (phải); `B_y = 5,00 kN` (lên).

> **Bẫy cần tránh:** Lực `6 kN` vuông góc thanh xiên `60°` so với ngang nên nó hợp phương đứng góc `60°` (`F_6x = −6sin60°`, `F_6y = −6cos60°`).
