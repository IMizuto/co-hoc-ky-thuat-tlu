# CHƯƠNG 6: ĐỘNG HỌC VẬT RẮN CHUYỂN ĐỘNG PHẲNG & CHUYỂN ĐỘNG PHỨC HỢP

> **Phạm vi:** Tài liệu bổ sung đầy đủ lý thuyết + 8 bài tập chuẩn TLU/Hibbeler cho **Chương 6** theo chuẩn **5 bước × 2 lớp** gồm: Chuyển động quay quanh trục cố định, Chuyển động song phẳng (Vận tốc, Tâm vận tốc tức thời IC, Gia tốc), và Chuyển động phức hợp của điểm (Gia tốc Coriolis). Toàn bộ số liệu đã kiểm chứng bằng `scripts/verify_kinematics.py`.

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

## 2. Bộ 8 Bài Tập Chuẩn TLU / Hibbeler Chương 6 (5 Bước × 2 Lớp)

### Bài 6-1. Chuyển động quay quanh trục cố định
**Đề bài:** Một bánh đà bắt đầu tăng tốc từ vận tốc góc `ω₀ = 2 rad/s` với gia tốc góc không đổi `α = 3 rad/s²` trong thời gian `t = 4 s`. Tính: (a) `ω` và `θ` (theo radian và số vòng) sau `4 s`; (b) `v_P`, `a_t`, `a_n` và độ lớn `a_P` tại điểm `P` cách tâm quay `r = 0,25 m`.

#### Bước 1 — Đọc đề, chốt hệ đơn vị & dữ kiện ban đầu
- Hệ đơn vị: `SI (m, rad, s)`. `ω₀ = 2,00 rad/s`, `α = 3,00 rad/s²` (hằng số).
- Thời gian khảo sát: `t = 4,00 s`; bán kính điểm `P`: `r = 0,25 m`.
- Yêu cầu: `ω, θ` (rad và vòng), `v_P, a_t, a_n, a_P`.

> **Giải thích Vì sao:** Mọi công thức `v = ω·r`, `a_t = α·r`, `a_n = ω²·r` đều bắt buộc dùng đơn vị góc là **radian** (không dùng độ hay rpm trực tiếp).

#### Bước 2 — Nhận dạng chuyển động quay biến đổi đều quanh trục cố định
- Vì `α = 3 rad/s² = hằng số` nên bánh đà **quay nhanh dần đều**.
- Điểm `P` vạch đường tròn bán kính `r = 0,25 m` nên vận tốc tiếp tuyến quỹ đạo, còn gia tốc tách thành `a_t` (tiếp tuyến) và `a_n` (hướng vào tâm `O`).

> **Giải thích Vì sao:** Sự song song giữa chuyển động thẳng biến đổi đều và quay biến đổi đều: thay `(s, v, a)` lần lượt bằng `(θ, ω, α)` là được ngay bộ 3 công thức.

#### Bước 3 — Bảng kê đại lượng góc & đại lượng dài tại `P` (`t = 4 s`)

| Nhóm | Đại lượng | Công thức | Kết quả |
| :--- | :--- | :--- | :--- |
| **Góc** | `ω, θ, N` | `ω₀ + α·t; ω₀·t + ½α·t²; θ/(2π)` | `14,0 rad/s; 32,0 rad; 5,09 vòng` |
| **Dài tại `P`** | `v_P, a_t` | `ω·r; α·r` | `3,50 m/s; 0,750 m/s²` |
| **Hướng tâm** | `a_n` | `ω²·r` | `49,0 m/s²` |

> **Giải thích Vì sao:** Đổi sang số vòng phải chia cho `2π` (1 vòng quay đúng bằng `2π rad`), tuyệt đối không chia cho `360`.

#### Bước 4 — Thiết lập phương trình, thế số & biến đổi từng dòng
- `ω = ω₀ + α·t = 2 + 3(4) = 14,0 rad/s`
- `θ = ω₀·t + ½·α·t² = 2(4) + ½·(3)·(4²) = 8 + 24 = 32,0 rad ⇒ N = 32,0 / (2π) = 5,093 ≈ 5,09 vòng`
- `v_P = ω·r = 14(0,25) = 3,50 m/s`; `a_t = α·r = 3(0,25) = 0,750 m/s²`
- `a_n = ω²·r = 14²(0,25) = 196(0,25) = 49,0 m/s²`
- `a_P = √(0,75² + 49,0²) = √(0,5625 + 2401) = 49,006 ≈ 49,0 m/s²`

> **Giải thích Vì sao:** Vì `a_n = 49,0 m/s²` lớn gấp hơn 65 lần `a_t = 0,750 m/s²` nên khi làm tròn 3 chữ số có nghĩa, `a_P = 49,006` vẫn là **49,0 m/s²**.

#### Bước 5 — Kết luận & kiểm chứng chéo
- **Kiểm chứng góc:** `ω² - ω₀² = 14² - 2² = 192 = 2·α·θ = 2(3)(32)` (khớp).
- **Kiểm chứng `a_n`:** `a_n = v_P² / r = 3,5² / 0,25 = 12,25 / 0,25 = 49,0 m/s²` (khớp).

> **Giải thích Vì sao:** Kiểm tra chéo bằng `v_P²/r` khẳng định ta tính đồng thời đúng cả `ω`, `v_P` và `a_n`.

**Đáp số:** `ω = 14,0 rad/s`; `θ = 32,0 rad (5,09 vòng)`; `v_P = 3,50 m/s`; `a_t = 0,750 m/s²`; `a_n = 49,0 m/s²`; `a_P = 49,0 m/s²`.

> **Bẫy cần tránh:** Đổi số vòng phải chia cho `2π`, không chia cho `360`.

---

### Bài 6-2. Truyền động bánh răng ăn khớp ngoài & Trống tời
**Đề bài:** Bánh răng `A` (`r_A = 0,10 m`) khởi động từ nghỉ (`ω_A0 = 0`) với `α_A = 4 rad/s²` (CCW), ăn khớp ngoài bánh `B` (`r_B = 0,25 m`) gắn đồng trục trống tời `C` (`r_C = 0,15 m`) kéo vật `M` thẳng đứng. Xác định `ω_B, α_B, v_M, a_M` tại `t = 3 s`.

#### Bước 1 — Đọc đề, chốt hệ đơn vị & thông số các khâu
- Hệ đơn vị: `SI (m, rad, s)`. `r_A = 0,10 m`, `r_B = 0,25 m`, `r_C = 0,15 m`.
- Bánh răng `A`: `ω_A0 = 0`, `α_A = 4,00 rad/s²` (CCW); thời điểm `t = 3,00 s`.
- Yêu cầu: `ω_B, α_B` (kèm chiều), `v_M, a_M`.

> **Giải thích Vì sao:** Hệ gồm 3 khâu liên tiếp: **A ăn khớp ngoài B** → **B đồng trục C** → **dây cáp quấn trống C kéo thẳng vật M**. Mỗi mối liên kết có một quy tắc truyền động riêng.

#### Bước 2 — Nhận dạng quan hệ truyền động & chiều quay
- Tại điểm ăn khớp ngoài giữa `A` và `B`, vận tốc và gia tốc tiếp tuyến bằng nhau: `ω_A·r_A = ω_B·r_B`, `α_A·r_A = α_B·r_B` và **hai bánh quay ngược chiều** (`A` quay CCW ⇒ `B` quay CW).
- Trống `C` đồng trục với `B` nên `ω_C = ω_B`, `α_C = α_B`.

> **Giải thích Vì sao:** Bánh `B` có bán kính lớn hơn `A` (`0,25 m > 0,10 m`) nên `B` quay **chậm hơn** `A` theo tỷ lệ `0,10/0,25 = 0,4` lần.

#### Bước 3 — Bảng kê truyền động từng khâu tại `t = 3 s`

| Khâu | Quan hệ truyền động | Chiều quay / chạy | `ω (rad/s)` hoặc `v` | `α (rad/s²)` hoặc `a` |
| :--- | :--- | :--- | :--- | :--- |
| **Bánh `A`** | `r_A = 0,10 m` (chủ động) | CCW (`+`) | `ω_A = 12,0` | `α_A = 4,00` |
| **Bánh `B`** | Ăn khớp ngoài với `A` | CW (`-`) | `ω_B = 4,80` | `α_B = 1,60` |
| **Trống `C`** | Đồng trục với `B` (`r_C = 0,15 m`) | CW (`-`) | `ω_C = 4,80` | `α_C = 1,60` |
| **Vật `M`** | Dây không giãn trên `C` | Đi thẳng lên | `v_M = 0,720 m/s` | `a_M = 0,240 m/s²` |

> **Giải thích Vì sao:** Vật `M` đi theo đường thẳng đứng nên gia tốc `a_M` chỉ nhận **thành phần tiếp tuyến** của dây trên vành trống (`α_C·r_C`), không nhận thành phần hướng tâm `ω_C²·r_C`.

#### Bước 4 — Thiết lập phương trình, thế số & biến đổi từng dòng
- Bánh `A` tại `t = 3 s`: `ω_A = 0 + 4(3) = 12,0 rad/s` (CCW).
- Ăn khớp `A → B`: `ω_B = ω_A·(r_A/r_B) = 12 × (0,10/0,25) = 4,80 rad/s` (CW).
- `α_B = α_A·(r_A/r_B) = 4 × (0,10/0,25) = 1,60 rad/s²` (CW).
- Vật `M` (qua trống `C`): `v_M = ω_B·r_C = 4,80(0,15) = 0,720 m/s`; `a_M = α_B·r_C = 1,60(0,15) = 0,240 m/s²`.

> **Giải thích Vì sao:** Tỷ số truyền `0,10/0,25 = 2/5 = 0,4`, nhân trực tiếp `12 × 0,4 = 4,80` và `4 × 0,4 = 1,60`.

#### Bước 5 — Kết luận & kiểm chứng chéo tại điểm tiếp xúc
- **Kiểm chứng tiếp xúc `A–B`:** `ω_A·r_A = 12(0,10) = 1,20 m/s = ω_B·r_B = 4,80(0,25)` (khớp).
- **Kiểm chứng gia tốc tiếp xúc:** `α_A·r_A = 0,40 m/s² = α_B·r_B = 1,60(0,25)` (khớp).

> **Giải thích Vì sao:** Tại điểm ăn khớp, hai bánh răng không trượt lên nhau nên cả vận tốc dài lẫn gia tốc tiếp tuyến của điểm tiếp xúc đều trùng khớp tuyệt đối.

**Đáp số:** `ω_B = 4,80 rad/s (CW)`; `α_B = 1,60 rad/s² (CW)`; `v_M = 0,720 m/s`; `a_M = 0,240 m/s²`.

> **Bẫy cần tránh:** Cộng nhầm thành phần pháp tuyến `ω_C²·r_C` của vành trống vào gia tốc vật `M`.

---

### Bài 6-3. Bánh xe lăn không trượt trên sàn ngang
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
- **Điểm `C(0; -0,3)`:** **v_C** = `3·i + (-10·k) × (-0,3·j) = 3·i - 3·i = 0`; **a_C** = `1,5·i + (-5·k) × (-0,3·j) - 10²(-0,3·j) = +30,0·j m/s²`.
- **Điểm `A(0; +0,3)`:** **v_A** = `3·i + 3·i = +6,00·i m/s`; **a_A** = `3,00·i - 30,0·j ⇒ a_A = √(3² + 30²) = 30,15 ≈ 30,1 m/s²`.
- **Điểm `B(+0,3; 0)`:** **v_B** = `3·i - 3·j ⇒ v_B = 3√2 = 4,24 m/s`; **a_B** = `-28,5·i - 1,5·j ⇒ a_B = √(28,5² + 1,5²) = 28,54 ≈ 28,5 m/s²`.

> **Giải thích Vì sao:** Mọi số hạng `-ω²·r_P/O` luôn hướng từ `P` **vào tâm `O`** với độ lớn `10² × 0,30 = 30,0 m/s²`.

#### Bước 5 — Kết luận & kiểm chứng bằng Tâm vận tốc tức thời `I`
- **Kiểm chứng Tâm `I ≡ C`:** `v_A = ω·AC = 10(0,60) = 6,00 m/s`; `v_B = ω·BC = 10(0,30√2) = 4,24 m/s` (khớp).

> **Giải thích Vì sao:** Vì `v_C = 0` nên `C` là Tâm vận tốc tức thời: vận tốc mọi điểm tỷ lệ thuận với khoảng cách tới `C` (`AC = 2R ⇒ v_A = 2v_O`), còn **`a_C` vẫn khác 0**.

**Đáp số:** `v_C = 0, a_C = 30,0 m/s²` (lên); `v_A = 6,00 m/s, a_A = 30,1 m/s²`; `v_B = 4,24 m/s, a_B = 28,5 m/s²`.

> **Bẫy cần tránh:** Tưởng nhầm điểm tiếp xúc `C` có `v_C = 0` nên gia tốc `a_C` cũng bằng `0`.

---

### Bài 6-4. Tâm vận tốc tức thời (`IC`) — Thanh trượt tựa tường & sàn
**Đề bài:** Thanh `AB` dài `L = 2 m` có đầu `A` tựa tường đứng, đầu `B` trượt sang phải trên sàn với `v_B = 4 m/s` tại góc `θ = 30°`. Bằng phương pháp Tâm vận tốc tức thời, tìm `ω_AB`, `v_A` và vận tốc trung điểm `M`.

#### Bước 1 — Đọc đề, chốt hệ đơn vị & hình học vị trí
- Hệ đơn vị: `SI (m, s)`. `L = 2,00 m`, `θ = 30°`, `v_B = 4,00 m/s` (ngang sang phải), `M` là trung điểm `AB`.
- Tọa độ (gốc `O` ở góc tường–sàn): `A(0; 1,00)`, `B(√3; 0)`.

> **Giải thích Vì sao:** Đầu `A` chỉ trượt dọc tường đứng (`v_A` thẳng đứng xuống); đầu `B` chỉ trượt dọc sàn ngang (`v_B` ngang sang phải).

#### Bước 2 — Dựng Tâm vận tốc tức thời `I (IC)`
- Qua `A` kẻ đường **ngang** (vuông góc **v_A**); qua `B` kẻ đường **thẳng đứng** (vuông góc **v_B**).
- Hai đường cắt nhau tại `I(√3; 1,00)` tạo thành hình chữ nhật `OAIB`. Vì `B` sang phải quanh tâm `I` phía trên, thanh quay **ngược chiều kim đồng hồ (CCW)**.

> **Giải thích Vì sao:** Đường nối `IM` là **trung tuyến ứng cạnh huyền `AB`** của tam giác vuông `AIB`, nên có ngay `r_M/I = AB/2 = 1,00 m` mà không cần tính tọa độ.

#### Bước 3 — Bảng kê khoảng cách từ các điểm đến Tâm `I`

| Điểm | Đoạn tay đòn đến Tâm `I` | Giá trị `(m)` | Phương chiều vận tốc |
| :--- | :--- | :--- | :--- |
| **`B` (biết `v_B = 4`)** | `r_B/I = L·sin(30°)` | `1,000` | Ngang sang phải (`⊥ IB`) |
| **`A`** | `r_A/I = L·cos(30°)` | `1,732` | Thẳng đứng xuống (`⊥ IA`) |
| **`M` (trung điểm)** | `r_M/I = L / 2` | `1,000` | Vuông góc `IM`, xuống–phải |

> **Giải thích Vì sao:** Kiểm tra nhanh định lý Pytago trong hình chữ nhật `OAIB`: `r_B/I² + r_A/I² = 1² + (√3)² = 4 = L²`.

#### Bước 4 — Thiết lập phương trình, thế số & biến đổi từng dòng
- `ω_AB = v_B / r_B/I = 4,00 / 1,000 = 4,00 rad/s` (CCW)
- `v_A = ω_AB · r_A/I = 4,00 × √3 = 6,928 ≈ 6,93 m/s` (hướng xuống)
- `v_M = ω_AB · r_M/I = 4,00 × 1,000 = 4,00 m/s`

> **Giải thích Vì sao:** Trong phương pháp Tâm `I`, mọi điểm trên vật cứng có cùng một vận tốc góc `ω_AB` nên chỉ cần nhân trực tiếp khoảng cách tới `I`.

#### Bước 5 — Kết luận & kiểm chứng chéo bằng hình chiếu dọc thanh
- **Kiểm chứng dọc thanh `AB`:** `v_A·sin(30°) = 4√3(0,5) = 2√3`; `v_B·cos(30°) = 4(√3/2) = 2√3` (khớp).

> **Giải thích Vì sao:** Thanh `AB` không co giãn nên hình chiếu vận tốc hai đầu `A` và `B` lên phương thanh bắt buộc phải bằng nhau (`2√3 ≈ 3,464 m/s`).

**Đáp số:** `ω_AB = 4,00 rad/s (CCW)`; `v_A = 6,93 m/s` (xuống); `v_M = 4,00 m/s`.

> **Bẫy cần tránh:** Trung tuyến ứng cạnh huyền tam giác vuông `AIB` bằng nửa cạnh huyền: `r_M/I = L/2 = 1 m`.

---

### Bài 6-5. Cơ cấu Tay quay – Thanh truyền (Tâm `I` ở vô cực)
**Đề bài:** Tay quay `OA` (`r = 0,20 m`) quay đều CCW với `ω_OA = 10 rad/s`. Thanh truyền `AB` (`L = 0,50 m`) nối piston `B` trượt ngang qua `O`. Tìm `ω_AB` và `v_B` khi `OA` dựng thẳng đứng lên trên (`θ_OA = 90°`).

#### Bước 1 — Đọc đề, chốt hệ đơn vị & hình học cơ cấu
- Hệ đơn vị: `SI (m, s)`. `OA = r = 0,20 m`, `AB = L = 0,50 m`, `ω_OA = 10 rad/s` (CCW).
- Vị trí xét: `OA` thẳng đứng lên trên ⇒ `A(0; 0,20)`, `B(x_B; 0)`.
- Pytago: `x_B = √(0,50² - 0,20²) = √0,21 = 0,4583 m`.

> **Giải thích Vì sao:** `B` là piston trượt trên rãnh ngang đi qua `O` nên tung độ `y_B = 0` và véctơ vận tốc **v_B** luôn nằm ngang.

#### Bước 2 — Nhận dạng vị trí đặc biệt (Tâm `I` ở vô cực)
- Tay quay `OA` thẳng đứng ⇒ **v_A** nằm ngang sang trái.
- Đường vuông góc với **v_A** (thẳng đứng qua `A`) và đường vuông góc với **v_B** (thẳng đứng qua `B`) **song song và cách nhau `0,4583 m ≠ 0`** ⇒ Tâm `I` ở **vô cực (`∞`)** ⇒ thanh `AB` **tịnh tiến tức thời**.

> **Giải thích Vì sao:** Phân biệt kỹ hai trường hợp song song: nếu 2 đường vuông góc *cách nhau* ⇒ `I` ở vô cực, `ω = 0`, mọi điểm cùng vận tốc. Chỉ khi 2 đường vuông góc *trùng nhau* mới dùng tam giác đồng dạng.

#### Bước 3 — Bảng kê vận tốc & phương trình ràng buộc các khâu

| Điểm / Khâu | Phương chuyển động | Đường vuông góc vận tốc | Kết luận |
| :--- | :--- | :--- | :--- |
| **Khớp `A` (thuộc `OA`)** | Ngang sang trái | `x = 0` (thẳng đứng) | `v_A = ω_OA·r = 2,00 m/s` |
| **Piston `B`** | Trượt ngang trục `x` | `x = 0,4583 m` (thẳng đứng) | `v_By = 0` |
| **Thanh truyền `AB`** | Tịnh tiến tức thời | Hai đường vuông góc song song (`I → ∞`) | `ω_AB = 0 rad/s` |

> **Giải thích Vì sao:** Tại khoảnh khắc này, piston `B` đạt vận tốc cực đại tức thời bằng đúng vận tốc tiếp tuyến của chốt khuỷu `A`.

#### Bước 4 — Tính toán trực tiếp & thiết lập phương trình véctơ
- Vận tốc khớp `A`: `v_A = ω_OA·r = 10 × 0,20 = 2,00 m/s` (**v_A** = `-2,00·i m/s`).
- Từ Tâm `I` ở `∞`: `ω_AB = 0 rad/s`; **v_B** = **v_A** = `-2,00·i m/s`.

> **Giải thích Vì sao:** Lưu ý `ω_AB = 0` chỉ xảy ra *tại đúng khoảnh khắc đó*; gia tốc góc `α_AB` vẫn khác `0` vì thanh chuẩn bị đảo chiều quay.

#### Bước 5 — Kết luận & kiểm chứng bằng phương trình véctơ
- **Kiểm chứng véctơ:** **v_B** = `-2·i + ω_AB·k × (0,4583·i - 0,20·j) = (-2 + 0,20·ω_AB)·i + (0,4583·ω_AB)·j`.
- Do `v_By = 0 ⇒ 0,4583·ω_AB = 0 ⇒ ω_AB = 0 ⇒ v_Bx = -2,00 m/s` (khớp).

> **Giải thích Vì sao:** Phương pháp véctơ xác nhận hoàn toàn kết luận từ Tâm vận tốc tức thời ở vô cực.

**Đáp số:** `ω_AB = 0 rad/s`; `v_B = 2,00 m/s` (hướng ngang sang trái).

> **Bẫy cần tránh:** Nhầm lẫn giữa 2 đường vuông góc song song trùng nhau với song song cách nhau.

---

### Bài 6-6. Gia tốc trong Chuyển động Song phẳng (Tiếp Bài 6-4)
**Đề bài:** Trong cấu hình Bài `6-4` (`L = 2 m`, `θ = 30°`, `ω_AB = 4 rad/s` CCW), biết `v_B = 4 m/s` không đổi (`a_B = 0`). Xác định `α_AB` và gia tốc đầu `A` (`a_A`).

#### Bước 1 — Đọc đề, kế thừa kết quả vận tốc từ Bài `6-4`
- Hệ đơn vị: `SI (m, s)`. `L = 2,00 m`, `θ = 30° ⇒ A(0; 1,00)`, `B(√3; 0)`.
- Kế thừa Bài `6-4`: `ω_AB = +4,00 rad/s (CCW)`, `v_A = 4√3 m/s` (xuống), `v_B = 4,00 m/s` (phải).
- Giả thiết mới: **a_B** = `0`; đầu `A` chỉ chạy dọc trục `y` ⇒ `a_Ax = 0`, **a_A** = `a_Ay·j`.

> **Giải thích Vì sao:** Muốn giải bài toán **gia tốc song phẳng**, bước bắt buộc trước đó là biết chính xác `ω_AB` từ bài toán vận tốc (vì có số hạng `-ω_AB²·r_A/B`).

#### Bước 2 — Chọn gốc `B` & thiết lập phương trình gia tốc tương đối
- Chọn điểm đã biết gia tốc **B** làm gốc, đặt ẩn **α_AB** = `α_AB·k` (giả sử CCW dương) và **a_A** = `a_Ay·j`.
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
- Chiếu `Ox`: `0 = -α_AB + 16√3 ⇒ α_AB = +16√3 = 27,71 ≈ 27,7 rad/s²` (CCW).
- Chiếu `Oy`: `a_Ay = -√3·(16√3) - 16 = -48 - 16 = -64,0 m/s²`.

> **Giải thích Vì sao:** Dấu dương của `α_AB` chứng tỏ giả sử CCW đúng. Dấu âm của `a_Ay` cho biết đầu `A` đang gia tốc mạnh `64,0 m/s²` thẳng xuống dưới.

#### Bước 5 — Kết luận & kiểm chứng chéo bằng đạo hàm ràng buộc
- **Kiểm chứng `x_B² + y_A² = L²`:** Đạo hàm 2 lần ⇒ `v_Bx² + x_B·a_Bx + v_Ay² + y_A·a_Ay = 0`.
- `4² + 0 + (-4√3)² + 1·a_Ay = 0 ⇒ 16 + 48 + a_Ay = 0 ⇒ a_Ay = -64,0 m/s²` (khớp tuyệt đối).

> **Giải thích Vì sao:** Kiểm chứng bằng phương trình hình học thuần túy cho đúng `-64,0 m/s²` không lệch một chữ số nào.

**Đáp số:** `α_AB = 27,7 rad/s² (CCW)`; `a_A = 64,0 m/s²` (hướng xuống).

> **Bẫy cần tránh:** Thiếu dấu trừ ở số hạng gia tốc hướng tâm `-ω²·r_A/B`.

---

### Bài 6-7. Chuyển động Phức hợp & Gia tốc Coriolis (Con trượt đi ra)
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

---

### Bài 6-8. Chuyển động Phức hợp & Coriolis (Đĩa quay CW, hạt trượt vào tâm)
**Đề bài:** Một đĩa tròn phẳng quay đều **CW** với `ω = 5 rad/s` (`α = 0`). Hạt `P` trượt dọc rãnh hướng tâm **đi vào phía tâm `O`** với `v_r = 2 m/s` (`a_r = 0`). Tại `r = 0,4 m`, xác định `v_a`, **a_C** và `a_a`.

#### Bước 1 — Đọc đề, chốt hệ đơn vị & dấu âm của chiều quay / trượt
- Hệ đơn vị: `SI (m, rad, s)`. Bán kính tức thời: `r = 0,40 m`.
- **Đĩa quay đều CW:** **ω** = `-5,00·k rad/s`, `α = 0`.
- **Hạt `P` trượt vào tâm `O`:** **v_r** = `-2,00·i m/s`, `a_r = 0`.

> **Giải thích Vì sao:** So với Bài `6-7`, bài này **đảo ngược đồng thời cả hai chiều**: đĩa quay CW (âm) và hạt trượt vào trong (âm). Hai dấu trừ nhân với nhau sẽ lại tạo thành dấu cộng.

#### Bước 2 — Gắn trục tức thời tại `P` & quy tắc xoay `90°` CW
- Tại thời điểm xét, lấy **e_r ≡ i** (từ `O` ra `P`) và **e_θ ≡ j** (hướng CCW).
- Đặt véctơ **v_r** hướng sang trái (vào tâm `O`), **xoay `90°` theo đúng chiều CW của đĩa ⇒ mũi tên dựng thẳng đứng lên trên (`+j`)**.

> **Giải thích Vì sao:** Nếu chỉ xoay `90°` CCW theo thói quen cũ sẽ bị ngược dấu xuống `-j`. Luôn nhìn mũi tên quay của đĩa trước khi xoay **v_r**.

#### Bước 3 — Bảng kê 2 thành phần vận tốc & 4 thành phần gia tốc

| Thành phần | Phép tính véctơ | Trục `i` (ra ngoài) | Trục `j` (CCW) |
| :--- | :--- | :--- | :--- |
| **`v_r`** | Trượt vào tâm `O` | `-2,00` | `0` |
| **`v_e`** | `(-5·k) × (0,4·i)` | `0` | `-2,00` |
| **`a_e^n`** | `-5²(0,4)·i` | `-10,0` | `0` |
| **`a_e^t`** | `α = 0` | `0` | `0` |
| **`a_r`** | Đều (`a_r = 0`) | `0` | `0` |
| **`a_C`** | `2(-5·k) × (-2·i)` | `0` | `+20,0` |
| **Tổng `a_a`** | Cộng theo từng cột | **`-10,0`** | **`+20,0`** |

> **Giải thích Vì sao:** Kiểm tra tích có hướng: `k × i = +j`, do đó `2(-5)(-2)(k × i) = +20,0·j`, khớp hoàn toàn quy tắc xoay hình học `90°`.

#### Bước 4 — Thiết lập phương trình, thế số & biến đổi từng dòng
- **v_e** = `(-5·k) × (0,4·i) = -2,00·j m/s ⇒` **v_a** = `-2,00·i - 2,00·j (m/s)`.
- `v_a = √((-2)² + (-2)²) = 2√2 = 2,828 ≈ 2,83 m/s`.
- **a_e^n** = `-5²(0,4)·i = -10,0·i m/s²`; **a_C** = `2(-5·k) × (-2·i) = +20,0·j m/s²`.
- **a_a** = `-10,0·i + 20,0·j ⇒ a_a = √((-10)² + 20²) = √500 = 10√5 = 22,36 ≈ 22,4 m/s²`.

> **Giải thích Vì sao:** Chú ý dấu của `v_e` hướng xuống (`-2,00·j`) theo chiều quay CW, nhưng dấu của `a_C` lại hướng lên (`+20,0·j`) ngược chiều quay đĩa.

#### Bước 5 — Kết luận & kiểm chứng chéo bằng tọa độ cực
- **Kiểm chứng tọa độ cực:** `a_r_cực = 0 - 0,4(-5)² = -10,0 m/s²`; `a_θ_cực = 0 + 2(-2)(-5) = +20,0 m/s²` (khớp tuyệt đối).

> **Giải thích Vì sao:** Đĩa quay CW và hạt đi vào tâm nên thành phần `a_θ` dương có tác dụng hãm chuyển động quay (bảo toàn mômen động lượng khi vật tiến lại gần tâm quay).

**Đáp số:** `v_a = 2,83 m/s`; **a_C** = `+20,0·j m/s²`; `a_a = 22,4 m/s²`.

> **Bẫy cần tránh:** Cả chiều quay (CW) và chiều trượt (vào tâm) đều đảo ngược so với Bài `6-7` nên dấu của `a_C` lại hướng lên (`+j`)!
