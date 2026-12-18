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

## 3. Lời giải Chi tiết 10 Bài tập Chương 3 (PDF)

### Bài 3-1. Hệ dây treo đèn (Cân bằng chất điểm – 2 nút)
- **Bước 1 — Đọc đề & Đổi đơn vị:** Đèn có khối lượng `m = 4 kg` ⇒ trọng lượng `W = 4 × 9,81 = 39,24 N` hướng thẳng đứng xuống dưới tại nút `B`.
- **Bước 2 — Vẽ FBD tách nút `B` và nút `C`:**
  - Nút `B` chịu 3 lực: **W** (xuống), **T_BA** (lên-trái, hợp ngang `60°`), **T_BC** (xuống-phải, hợp ngang `30°`).
  - Nút `C` chịu 3 lực: **T_CB** = **T_BC** (lên-trái, hợp ngang `30°`), **T_CD** (lên-phải, hợp ngang `30°`), và lực **F** (thẳng xuống).
- **Bước 3 — Chọn trục:** Chọn hệ `(x, y)` ngang-đứng chuẩn *(hoặc nhận xét góc giữa `BA` và `BC` đúng bằng `180° - 60° - 30° = 90°`)*.
- **Bước 4 — Thiết lập & giải phương trình:**
  - **Tại nút `B`:**
    - `∑F_x = -T_BA·cos(60°) + T_BC·cos(30°) = 0 ⇒ T_BA = T_BC · (cos(30°) / cos(60°)) = √3 · T_BC`
    - `∑F_y = T_BA·sin(60°) - T_BC·sin(30°) - 39,24 = 0`
    - Thay `T_BA = √3 · T_BC`:
      `T_BC · (√3·sin(60°) - 0,5) = T_BC · (1,5 - 0,5) = T_BC = 39,24 N ≈ 39,2 N`
      `T_BA = √3 × 39,24 = 67,97 N ≈ 68,0 N`
  - **Tại nút `C`:**
    - `∑F_x = -T_BC·cos(30°) + T_CD·cos(30°) = 0 ⇒ T_CD = T_BC = 39,24 N ≈ 39,2 N`
    - `∑F_y = T_BC·sin(30°) + T_CD·sin(30°) - F = 0 ⇒ F = 39,24·(0,5 + 0,5) = 39,24 N ≈ 39,2 N`
- **Bước 5 — Kiểm chứng & Bẫy:** Tất cả lực căng `> 0` (chịu kéo hợp lý).

---

### Bài 3-2. Hệ 5 sợi dây treo ống thép
- **Bước 1 — Đọc đề & Đổi đơn vị:** `m = 30 kg` ⇒ `W = 30 × 9,81 = 294,3 N`. Dây thẳng đứng `AF` chịu toàn bộ trọng lượng: `T_AF = 294,3 N ≈ 294 N`.
- **Bước 2 — FBD:**
  - Tách nút `A`: chịu `T_AF` (xuống), `T_AE` (ngang sang phải), `T_AB` (lên-trái, hợp ngang `60°`).
  - Tách nút `B`: chịu `T_BA = T_AB` (xuống-phải, hợp ngang `60°`), `T_BC` (ngang sang trái), `T_BD` (lên-phải, tam giác đứng `3`, ngang `4`, huyền `5`).
- **Bước 3 & 4 — Giải lần lượt từ nút `A` (2 ẩn) rồi sang nút `B` (2 ẩn):**
  - **Nút `A`:**
    - `∑F_y = T_AB·sin(60°) - 294,3 = 0 ⇒ T_AB = 294,3 / sin(60°) = 339,83 N ≈ 340 N`
    - `∑F_x = -T_AB·cos(60°) + T_AE = 0 ⇒ T_AE = 339,83 × 0,5 = 169,91 N ≈ 170 N`
  - **Nút `B`:**
    - `∑F_y = -T_AB·sin(60°) + T_BD·(3/5) = 0 ⇒ T_BD = 294,3 / 0,6 = 490,5 N ≈ 491 N`
    - `∑F_x = -T_BC + T_AB·cos(60°) + T_BD·(4/5) = 0 ⇒ T_BC = 169,91 + 490,5×(0,8) = 562,31 N ≈ 562 N`
- **Bước 5 — Bẫy hay gặp:** Phải giải **nút `A` trước** (2 ẩn) chứ không giải nút `B` trước (vì lúc đầu nút `B` có tới 3 ẩn).

---

### Bài 3-3. Nhổ cột bằng ròng rọc
- **Bước 1 — Đọc đề:** Cột cần lực thẳng đứng `400 lb` hướng lên để nhổ ⇒ xét nút dây `A` ngay lúc bắt đầu nhổ, cột kéo ngược nút `A` xuống với lực `400 lb`.
- **Bước 2 — FBD nút `A`:**
  - Lực kéo của cột hướng xuống: `400 lb`.
  - Dây `AB` vòng qua ròng rọc không ma sát `B` nên lực căng `T_AB = P` (lên-trái, tam giác đứng `4`, ngang `3`, huyền `5`).
  - Dây `AC` có lực căng `T_AC` (lên-phải, hợp ngang `30°`).
- **Bước 3 & 4 — Hệ phương trình nút `A`:**
  - `∑F_x = -(3/5)·P + T_AC·cos(30°) = 0 ⇒ T_AC = 0,6·P / cos(30°) = 0,69282·P`
  - `∑F_y = (4/5)·P + T_AC·sin(30°) - 400 = 0 ⇒ (0,8 + 0,6·tan(30°))·P = 400`
  - `⇒ 1,14641·P = 400 ⇒ P = 348,92 lb ≈ 349 lb`, `T_AC = 241,74 lb ≈ 242 lb`
- **Bước 5 — Kiểm chứng:** `0,8×(348,92) + 241,74×(0,5) = 279,14 + 120,87 = 400,0 lb`.

---

### Bài 3-4. Dầm có khớp `A`, con lăn `B`, lực xiên và ngẫu lực
- **Bước 1 & 2 — FBD dầm `AB` (chiều dài `15 ft`):**
  - Khớp `A(0, 0)`: 2 ẩn `(A_x, A_y)` giả sử hướng phải & lên.
  - Con lăn `B(10, 0)`: 1 ẩn `B_y` hướng lên.
  - Tại `x = 5 ft`: lực `500 lb` xuống-phải (đứng `4`, ngang `3`, huyền `5`) ⇒ `F_x = +300 lb`, `F_y = -400 lb`.
  - Tại đầu phải: ngẫu lực tập trung `600 lb·ft` chiều **CW** (`-600`).
- **Bước 3 & 4 — Chọn tâm mômen tại `A`:**
  - `∑M_A = B_y·(10) - 400·(5) - 600 = 0 ⇒ 10·B_y = 2600 ⇒ B_y = 260 lb` (hướng lên)
  - `∑F_x = A_x + 300 = 0 ⇒ A_x = -300 lb` (tức `300 lb` sang trái)
  - `∑F_y = A_y + B_y - 400 = 0 ⇒ A_y = 400 - 260 = 140 lb` (hướng lên)
- **Bước 5 — Kiểm chứng quanh `B`:** `∑M_B = -A_y·(10) + 400·(5) - 600 = -1400 + 2000 - 600 = 0`.
- **Bẫy:** Ngẫu lực `600 lb·ft` **không nhân thêm cánh tay đòn** và **không xuất hiện** trong `∑F_x, ∑F_y`.

---

### Bài 3-5. Dầm có tai đỡ lệch tâm (`0,5 m`)
- **Bước 1 & 2 — FBD dầm `AB` (`4 m`):**
  - Khớp `A(0, 0)`: `(A_x, A_y)`. Con lăn `B(4, 0)`: `B_y` hướng lên.
  - Tai đỡ tại tọa độ `(2; 0,5) m`: lực `500 N` hướng xuống và lực `400 N` hướng sang phải.
- **Bước 3 & 4 — Tâm mômen tại `A`:**
  - `∑M_A = B_y·(4) - 500·(2) - 400·(0,5) = 0 ⇒ 4·B_y = 1200 ⇒ B_y = 300 N` (hướng lên)
  - `∑F_x = A_x + 400 = 0 ⇒ A_x = -400 N` (tức `400 N` sang trái)
  - `∑F_y = A_y + B_y - 500 = 0 ⇒ A_y = 500 - 300 = 200 N` (hướng lên)
- **Bước 5 — Kiểm chứng quanh `B`:** `∑M_B = -200·(4) + 500·(2) - 400·(0,5) = -800 + 1000 - 200 = 0`.
- **Bẫy:** Lực ngang `400 N` đặt cao hơn đường tâm dầm `0,5 m` nên **có gây mômen** `-400 × 0,5 = -200 N·m` (CW) đối với trục dầm.

---

### Bài 3-6. Khung gãy khúc ngàm tại `A`
- **Bước 1 & 2 — FBD khung ngàm `A(0,0)`:**
  - Ngàm `A`: 3 ẩn `(A_x, A_y, M_A)` giả sử hướng phải, lên, và quay CCW.
  - Thanh xiên dài `3 m` nghiêng `60°` so với ngang ⇒ hoành độ đầu khuỷu là `3·cos(60°) = 1,5 m`, cao độ đoạn ngang là `h = 3·sin(60°) = 2,5981 m`.
  - Ba lực `200 N` đặt lần lượt tại `x = 2,5 m`, `3,5 m`, `4,5 m` hướng xuống.
  - Lực `400 N` tại `(4,5; h)` hướng xuống-phải góc `30°`: `F_4x = +400·cos(30°) = 346,41 N`, `F_4y = -400·sin(30°) = -200 N`.
- **Bước 3 & 4 — Giải 3 phương trình:**
  - `∑F_x = A_x + 400·cos(30°) = 0 ⇒ A_x = -346,41 N` (tức `346 N` sang trái)
  - `∑F_y = A_y - 3×(200) - 400·sin(30°) = 0 ⇒ A_y = 600 + 200 = 800 N` (hướng lên)
  - `∑M_A = M_A - 200·(2,5 + 3,5 + 4,5) - (400·sin(30°))·(4,5) - (400·cos(30°))·(3·sin(60°)) = 0`
  - `⇒ M_A = 200·(10,5) + 200·(4,5) + 1200·(√3 / 2)² = 2100 + 900 + 900 = 3900 N·m = 3,90 kN·m` (CCW)
- **Đáp số:** `A_x = 346 N` (trái), `A_y = 800 N` (lên), `M_A = 3,90 kN·m` (CCW).

---

### Bài 3-7. Dầm nối dây cáp vắt qua puli `C`
- **Bước 1 & 2 — FBD dầm `AB` (`12 ft`):**
  - Khớp `A(0,0)`: `(A_x, A_y)`.
  - Dây cáp liền mạch `D → C → B` qua puli `C(4, 6)` có lực căng đồng nhất `T`:
    - Tại `D(4, 0)`: lực căng `T` hướng thẳng đứng **lên trên** (`+T`).
    - Tại `B(12, 0)`: đoạn `BC` có ngang `12 - 4 = 8 ft`, đứng `6 ft` ⇒ tam giác `3-4-5` (huyền `10 ft`), nên lực căng tại `B` hướng lên-trái: `(-(4/5)T, +(3/5)T)`.
  - Lực `300 lb` xuống tại `x = 8 ft`; ngẫu lực `600 lb·ft` CW tại `B`.
- **Bước 3 & 4 — Tâm mômen tại `A`:**
  - `∑M_A = T·(4) + (3/5 · T)·(12) - 300·(8) - 600 = 0`
  - `⇒ 11,2·T = 3000 ⇒ T = 267,86 lb ≈ 268 lb`
  - `∑F_x = A_x - (4/5)·T = 0 ⇒ A_x = 0,8×(267,86) = 214,29 lb ≈ 214 lb` (sang phải)
  - `∑F_y = A_y + T + (3/5)·T - 300 = 0 ⇒ A_y = 300 - 1,6×(267,86) = -128,57 lb` (tức `129 lb` hướng xuống)
- **Bẫy:** Dây vòng qua puli tác dụng lên dầm ở **cả hai điểm `D` và `B`** với cùng lực căng `T`.

---

### Bài 3-8. Cần uốn chữ L có con chạy `A` trên mái dốc `30°`
- **Bước 1 & 2 — FBD thanh `AB` (gốc tại khớp `B(0,0)`):**
  - Khớp `B(0,0)`: `(B_x, B_y)`.
  - Góc uốn tại `(0, 3) ft` chịu lực `390 lb` hướng xuống-trái (tam giác đứng `12`, ngang `5`, huyền `13`) ⇒ `F_x = -150 lb`, `F_y = -360 lb`.
  - Ngẫu lực `800 lb·ft` quay **ngược chiều kim đồng hồ (CCW, `+800`)**.
  - Con chạy `A(-12, 3) ft` tựa mặt dốc `30°`: phản lực pháp tuyến `N_A` hướng **lên-phải**, hợp phương đứng `30°` ⇒ `N_Ax = +N_A·sin(30°)`, `N_Ay = +N_A·cos(30°)`.
- **Bước 3 & 4 — Tâm mômen tại `B(0,0)`:**
  - `N_Ay` (lên) cách `B` theo phương ngang `12 ft` quay **CW** (`-`); `N_Ax` (phải) cách `B` theo phương đứng `3 ft` cũng quay **CW** (`-`).
  - Thành phần `-150 lb` (sang trái tại `y = 3 ft`) quay **CCW** (`+`).
  - `∑M_B = +800 + 150·(3) - N_A·cos(30°)·(12) - N_A·sin(30°)·(3) = 0`
  - `⇒ 11,8923·N_A = 1250 ⇒ N_A = 105,11 lb ≈ 105 lb`
  - `∑F_x = B_x + 105,11·sin(30°) - 150 = 0 ⇒ B_x = 150 - 52,55 = 97,45 lb ≈ 97,4 lb` (sang phải)
  - `∑F_y = B_y + 105,11·cos(30°) - 360 = 0 ⇒ B_y = 360 - 91,03 = 268,97 lb ≈ 269 lb` (hướng lên)
- **Bước 5 — Kiểm chứng:** `1250 - 105,11×(10,3923 + 1,5) = 0`.

---

### Bài 3-9. Cần nghiêng `30°` neo cáp `CB`
- **Bước 1 & 2 — FBD thanh `AB` (gốc tại chốt `A(0,0)`, tổng chiều dài `2,5 m`):**
  - Chốt `A`: `(A_x, A_y)`.
  - `F₁ = 800 N` hướng xuống tại `D` (`x_D = 1,5·cos(30°)`); `F₂ = 350 N` hướng xuống tại `B` (`x_B = 2,5·cos(30°)`, `y_B = 2,5·sin(30°) = 1,25 m`).
  - Cáp `CB` hướng lên-trái (tam giác đứng `3`, ngang `4`, huyền `5`) ⇒ `T_x = -(4/5)·T_CB`, `T_y = +(3/5)·T_CB`.
- **Bước 3 & 4 — Tâm mômen tại `A`:**
  - `∑M_A = -800·(1,5·cos(30°)) - 350·(2,5·cos(30°)) + (3/5 · T_CB)·(2,5·cos(30°)) + (4/5 · T_CB)·(2,5·sin(30°)) = 0`
  - `⇒ -1796,997 + (1,2990 + 1,0000)·T_CB = 0 ⇒ T_CB = 1796,997 / 2,29904 = 781,63 N ≈ 782 N`
  - `∑F_x = A_x - 0,8×(781,63) = 0 ⇒ A_x = 625,31 N ≈ 625 N` (sang phải)
  - `∑F_y = A_y + 0,6×(781,63) - 800 - 350 = 0 ⇒ A_y = 1150 - 468,98 = 681,02 N ≈ 681 N` (hướng lên)

---

### Bài 3-10. Khung gãy khúc con lăn `A` và khớp `B`
- **Bước 1 & 2 — FBD khung `AB`:**
  - Con lăn `A(0,0)` tựa mặt ngang ⇒ `N_A` hướng thẳng đứng lên trên.
  - Đoạn ngang dài `1,2 m` chịu lực `10 kN` thẳng xuống tại `x = 0,6 m`.
  - Đoạn xiên dài `0,8 + 0,4 = 1,2 m` nghiêng xuống-phải `60°` đến khớp `B`:
    `x_B = 1,2 + 1,2·cos(60°) = 1,8 m`, `y_B = -1,2·sin(60°) = -1,0392 m`
  - Lực `6 kN` đặt vuông góc với thanh xiên (hướng xuống-trái, cách `B` đúng `0,4 m`):
    `F_6x = -6·sin(60°) = -5,1962 kN`, `F_6y = -6·cos(60°) = -3,0000 kN`
- **Bước 3 & 4 — Chọn tâm mômen tại `B` (Mẹo tối ưu):**
  Do lực `6 kN` **vuông góc thanh**, cánh tay đòn từ `B` tới lực `6 kN` chính bằng **`0,4 m`** (quay **CCW** quanh `B`)! Không cần tách thành `F_6x, F_6y` trong phương trình mômen:
  - `∑M_B = -N_A·(1,8) + 10·(1,2) + 6·(0,4) = 0 ⇒ 1,8·N_A = 14,4 ⇒ N_A = 8,00 kN` (hướng lên)
  - `∑F_x = B_x - 6·sin(60°) = 0 ⇒ B_x = 5,196 kN ≈ 5,20 kN` (sang phải)
  - `∑F_y = 8,00 + B_y - 10 - 6·cos(60°) = 0 ⇒ B_y = 13,0 - 8,00 = 5,00 kN` (hướng lên)
- **Bước 5 — Kiểm chứng mômen quanh `A`:** `-10·(0,6) - 3·(1,6) - (-0,6928)·(-5,196) + 1,8·(5) - (-1,0392)·(5,196) = -6 - 4,8 - 3,6 + 9 + 5,4 = 0`.
