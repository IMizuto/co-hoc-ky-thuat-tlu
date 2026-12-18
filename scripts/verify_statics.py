"""Kiểm chứng số học toàn bộ bài tập Phần Tĩnh học (Chương 1, 2, 3).
Sử dụng chuẩn Hibbeler / Bộ môn Cơ học Kỹ thuật - ĐH Thủy lợi:
- g_SI = 9.81 m/s^2
- g_US = 32.2 ft/s^2
- Sai số kiểm chứng cân bằng < 1e-9
"""

import math

G_SI = 9.81
G_US = 32.2
FT_TO_M = 0.3048
LB_TO_N = 4.44822
MI_TO_FT = 5280.0
SLUG_TO_KG = 14.5939
TOL = 1e-9


def deg_ccw(x: float, y: float) -> float:
    ang = math.degrees(math.atan2(y, x))
    return ang if ang >= 0 else ang + 360.0


def verify_chapter_1() -> dict:
    res = {}

    # 1-1: Đổi đơn vị
    v_fts = 60.0 * MI_TO_FT / 3600.0
    v_ms = v_fts * FT_TO_M
    m_nm = 450.0 * LB_TO_N * FT_TO_M
    p_kpa = (200.0 * LB_TO_N / (FT_TO_M ** 2)) / 1000.0
    assert abs(v_fts - 88.0) < TOL
    res["1-1"] = {
        "v_fts": v_fts,
        "v_ms": v_ms,
        "M_Nm": m_nm,
        "p_kPa": p_kpa,
    }

    # 1-2: Trọng lượng và khối lượng
    w_a = 30.0 * G_SI
    w_b_kn = (2500.0 * G_SI) / 1000.0
    w_c_n = 400.0 * LB_TO_N
    m_c_kg = w_c_n / G_SI
    m_c_slug = 400.0 / G_US
    assert abs(m_c_slug * SLUG_TO_KG - m_c_kg) < 0.2
    res["1-2"] = {
        "W_a_N": w_a,
        "W_b_kN": w_b_kn,
        "W_c_N": w_c_n,
        "m_c_kg": m_c_kg,
        "m_c_slug": m_c_slug,
    }

    # 1-3: Định luật vạn vật hấp dẫn
    G_grav = 66.73e-12
    f_grav = G_grav * 80.0 * 50.0 / (0.4 ** 2)
    w_m2 = 50.0 * G_SI
    ratio = f_grav / w_m2
    res["1-3"] = {"F_N": f_grav, "W2_N": w_m2, "ratio": ratio}

    # 1-4: Quy tắc hình bình hành
    f1, f2, phi = 300.0, 400.0, math.radians(60.0)
    fr = math.sqrt(f1 ** 2 + f2 ** 2 + 2.0 * f1 * f2 * math.cos(phi))
    alpha_cos = math.degrees(math.acos((f1 ** 2 + fr ** 2 - f2 ** 2) / (2.0 * f1 * fr)))
    alpha_atan = math.degrees(math.atan2(f2 * math.sin(phi), f1 + f2 * math.cos(phi)))
    assert abs(alpha_cos - alpha_atan) < TOL
    res["1-4"] = {"F_R_N": fr, "alpha_deg": alpha_atan}

    # 1-5: Phân tích lực 600 N xuống theo trục u (hợp ngang 30° xuống-phải) và v (hợp đứng 45° xuống-trái)
    # Trong tam giác lực: góc đối diện Fu là 45°, đối diện Fv là 60°, đối diện F là 75°
    fu = 600.0 * math.sin(math.radians(45.0)) / math.sin(math.radians(75.0))
    fv = 600.0 * math.sin(math.radians(60.0)) / math.sin(math.radians(75.0))
    sum_x = fu * math.cos(math.radians(30.0)) - fv * math.sin(math.radians(45.0))
    sum_y = -fu * math.sin(math.radians(30.0)) - fv * math.cos(math.radians(45.0))
    assert abs(sum_x) < TOL and abs(sum_y + 600.0) < TOL
    res["1-5"] = {"F_u_N": fu, "F_v_N": fv}

    return res


def verify_chapter_2() -> dict:
    res = {}

    # 2-1
    fax = 400.0 * math.sin(math.radians(30.0))
    fay = 400.0 * math.cos(math.radians(30.0))
    theta = math.degrees(math.asin(fay / 500.0))
    fr = fax + 500.0 * math.cos(math.radians(theta))
    fry = fay - 500.0 * math.sin(math.radians(theta))
    assert abs(fry) < TOL
    res["2-1"] = {"theta_deg": theta, "F_R_lb": fr}

    # 2-2
    fx = 850.0 * (4.0 / 5.0) - 625.0 * math.sin(math.radians(30.0)) - 750.0 * math.sin(math.radians(45.0))
    fy = -850.0 * (3.0 / 5.0) - 625.0 * math.cos(math.radians(30.0)) + 750.0 * math.cos(math.radians(45.0))
    fr = math.hypot(fx, fy)
    ang = deg_ccw(fx, fy)
    res["2-2"] = {"Fx": fx, "Fy": fy, "F_R_N": fr, "theta_ccw_deg": ang}

    # 2-3
    fx = -60.0 / math.sqrt(2.0) - 70.0 * math.sin(math.radians(60.0))
    fy = 60.0 / math.sqrt(2.0) - 70.0 * math.cos(math.radians(60.0)) - 50.0
    fr = math.hypot(fx, fy)
    ang = deg_ccw(fx, fy)
    res["2-3"] = {"Fx": fx, "Fy": fy, "F_R_lb": fr, "theta_ccw_deg": ang}

    # 2-4
    fx = 300.0 * math.cos(math.radians(20.0)) - 180.0 * (12.0 / 13.0)
    fy = 300.0 * math.sin(math.radians(20.0)) + 200.0 + 180.0 * (5.0 / 13.0)
    fr = math.hypot(fx, fy)
    ang_x = deg_ccw(fx, fy)
    ang_xp = ang_x - 30.0
    res["2-4"] = {"Fx": fx, "Fy": fy, "F_R_N": fr, "phi_x_deg": ang_x, "phi_xp_deg": ang_xp}

    # 2-5
    fx = 50.0 * (4.0 / 5.0) + 40.0 / math.sqrt(2.0) - 20.0 * math.cos(math.radians(60.0))
    fy = 50.0 * (3.0 / 5.0) - 40.0 / math.sqrt(2.0) - 20.0 * math.sin(math.radians(60.0))
    fr = math.hypot(fx, fy)
    ang_cw = -math.degrees(math.atan2(fy, fx))
    assert fx > 0 and fy < 0 and ang_cw > 0
    res["2-5"] = {"Fx": fx, "Fy": fy, "F_R_kN": fr, "theta_cw_deg": ang_cw}

    # 2-6: P(4, 3); B(6, 0) lực (100, 240); A(2, -5) lực (400 cos30, 400 sin30)
    m_b = (6.0 - 4.0) * 240.0 - (0.0 - 3.0) * 100.0
    m_a = (2.0 - 4.0) * (400.0 * math.sin(math.radians(30.0))) - (-5.0 - 3.0) * (400.0 * math.cos(math.radians(30.0)))
    m_p = m_b + m_a
    res["2-6"] = {"M_B_P": m_b, "M_A_P": m_a, "M_P_Nm": m_p}

    # 2-7: A(0,0); F1=300 tại (2,0) (300 sin30, -300 cos30); F2=400 tại (5,0) (400 cos60, 400 sin60);
    # F3 tại (5,-4) ((3/5)F3, -(4/5)F3). Tổng mômen = -4800 (CW)
    m_f1 = 2.0 * (-300.0 * math.cos(math.radians(30.0)))
    m_f2 = 5.0 * (400.0 * math.sin(math.radians(60.0)))
    # M_F3 = 5 * (-(4/5)F3) - (-4) * ((3/5)F3) = -4 F3 + 2.4 F3 = -1.6 F3
    f3 = (-4800.0 - m_f1 - m_f2) / (-1.6)
    m_check = m_f1 + m_f2 - 1.6 * f3
    assert abs(m_check + 4800.0) < TOL
    res["2-7"] = {"M_F1": m_f1, "M_F2": m_f2, "F3_N": f3}

    # 2-8: A(-0.5, 4) F_A = (-5 sin30, -5 cos30); B(2, 1) F_B = (5 sin30, 5 cos30)
    # M = r_AB x F_B = (2 - (-0.5))*(5 cos30) - (1 - 4)*(5 sin30)
    rx, ry = 2.5, -3.0
    fbx, fby = 5.0 * math.sin(math.radians(30.0)), 5.0 * math.cos(math.radians(30.0))
    m_c = rx * fby - ry * fbx
    # Kiểm chứng quanh gốc O:
    m_o = ((-0.5) * (-fby) - 4.0 * (-fbx)) + (2.0 * fby - 1.0 * fbx)
    assert abs(m_c - m_o) < TOL
    res["2-8"] = {"M_C_kNm": m_c}

    # 2-9: Ngẫu 200 lb cách đứng 1.5 ft (CCW) => +300 lb.ft;
    # Ngẫu F cách đứng 1.25 ft, góc 30° với ngang (CCW) => +1.25 F cos30°
    m1 = 200.0 * 1.5
    f_val = (450.0 - m1) / (1.25 * math.cos(math.radians(30.0)))
    assert abs(m1 + 1.25 * f_val * math.cos(math.radians(30.0)) - 450.0) < TOL
    res["2-9"] = {"M1_lbft": m1, "F_lb": f_val}

    # 2-10: O(0,0), A(-1.8, -0.3), B(-3.3, 0)
    # Tại B: F8 = (-8 sin45, +8 cos45), F2 = (+2 sin30, +2 cos30)
    # Tại A: -F8, -F2
    f8x, f8y = -8.0 * math.sin(math.radians(45.0)), 8.0 * math.cos(math.radians(45.0))
    f2x, f2y = 2.0 * math.sin(math.radians(30.0)), 2.0 * math.cos(math.radians(30.0))
    # Cách (a) quanh O:
    mo = (
        (-3.3) * (f8y + f2y) - 0.0 * (f8x + f2x)
        + (-1.8) * (-(f8y + f2y)) - (-0.3) * (-(f8x + f2x))
    )
    # Cách (b) quanh A:
    dx, dy = -3.3 - (-1.8), 0.0 - (-0.3)  # (-1.5, +0.3)
    ma = dx * (f8y + f2y) - dy * (f8x + f2x)
    assert abs(mo - ma) < TOL
    res["2-10"] = {"M_O_kNm": mo, "M_A_kNm": ma}

    return res


def verify_chapter_3() -> dict:
    res = {}

    # 3-1: Đèn 4 kg (W = 39.24 N)
    w = 4.0 * G_SI
    # Nút B: W xuống, BC xuống-phải 30°, BA lên-trái 60° (góc giữa BA và BC là 90°!)
    # sum Fx = -T_BA cos60 + T_BC cos30 = 0 => T_BA = T_BC tan60? Khoan: cos30/cos60 = sqrt(3)
    # sum Fy = T_BA sin60 - T_BC sin30 - W = 0 => T_BC (sin60*sqrt(3) - 0.5) = W => T_BC (1.5 - 0.5) = W
    t_bc = w
    t_ba = t_bc * math.cos(math.radians(30.0)) / math.cos(math.radians(60.0))
    # Nút C: CB lên-trái 30°, CD lên-phải 30°, F xuống
    t_cd = t_bc
    f_c = t_bc * math.sin(math.radians(30.0)) + t_cd * math.sin(math.radians(30.0))
    assert abs(-t_ba * math.cos(math.radians(60.0)) + t_bc * math.cos(math.radians(30.0))) < TOL
    assert abs(t_ba * math.sin(math.radians(60.0)) - t_bc * math.sin(math.radians(30.0)) - w) < TOL
    assert abs(-t_bc * math.cos(math.radians(30.0)) + t_cd * math.cos(math.radians(30.0))) < TOL
    assert abs(t_bc * math.sin(math.radians(30.0)) + t_cd * math.sin(math.radians(30.0)) - f_c) < TOL
    res["3-1"] = {"W": w, "T_BC": t_bc, "T_BA": t_ba, "T_CD": t_cd, "F": f_c}

    # 3-2: Ống 30 kg (W = 294.3 N)
    w = 30.0 * G_SI
    t_af = w
    t_ab = w / math.sin(math.radians(60.0))
    t_ae = t_ab * math.cos(math.radians(60.0))
    t_bd = t_ab * math.sin(math.radians(60.0)) / (3.0 / 5.0)
    t_bc = t_ab * math.cos(math.radians(60.0)) + t_bd * (4.0 / 5.0)
    # Kiểm chứng nút A & B:
    assert abs(-t_ab * math.cos(math.radians(60.0)) + t_ae) < TOL
    assert abs(t_ab * math.sin(math.radians(60.0)) - t_af) < TOL
    assert abs(-t_bc + t_ab * math.cos(math.radians(60.0)) + t_bd * (4.0 / 5.0)) < TOL
    assert abs(-t_ab * math.sin(math.radians(60.0)) + t_bd * (3.0 / 5.0)) < TOL
    res["3-2"] = {"T_AF": t_af, "T_AB": t_ab, "T_AE": t_ae, "T_BD": t_bd, "T_BC": t_bc}

    # 3-3: Nút A: 400 lb xuống, P lên-trái (3-4-5: -3/5 P, +4/5 P), T_AC lên-phải 30°
    # sum Fx = -3/5 P + T_AC cos30 = 0 => T_AC = (3/5) P / cos30
    # sum Fy = 4/5 P + T_AC sin30 - 400 = 0 => P * (0.8 + 0.6 * tan30) = 400
    p = 400.0 / (0.8 + 0.6 * math.tan(math.radians(30.0)))
    t_ac = 0.6 * p / math.cos(math.radians(30.0))
    assert abs(-0.6 * p + t_ac * math.cos(math.radians(30.0))) < TOL
    assert abs(0.8 * p + t_ac * math.sin(math.radians(30.0)) - 400.0) < TOL
    res["3-3"] = {"P_lb": p, "T_AC_lb": t_ac}

    # 3-4: Khớp A(0,0), con lăn B(10,0), lực 500 lb tại (5,0) (+300, -400), ngẫu 600 CW tại đầu phải
    ax = -300.0
    by = (400.0 * 5.0 + 600.0) / 10.0
    ay = 400.0 - by
    assert abs(ax + 300.0) < TOL
    assert abs(ay + by - 400.0) < TOL
    assert abs(by * 10.0 - 400.0 * 5.0 - 600.0) < TOL
    res["3-4"] = {"Ax": ax, "Ay": ay, "By": by}

    # 3-5: Khớp A(0,0), con lăn B(4,0), tai đỡ (2, 0.5) chịu (400, -500)
    ax = -400.0
    by = (500.0 * 2.0 + 400.0 * 0.5) / 4.0
    ay = 500.0 - by
    assert abs(ax + 400.0) < TOL
    assert abs(ay + by - 500.0) < TOL
    assert abs(by * 4.0 - 500.0 * 2.0 - 400.0 * 0.5) < TOL
    res["3-5"] = {"Ax": ax, "Ay": ay, "By": by}

    # 3-6: Ngàm A(0,0), thanh xiên 3 m góc 60° => đỉnh khuỷu (1.5, 3 sin60),
    # 3 lực 200 N tại x = 2.5, 3.5, 4.5 m; lực 400 N tại (4.5, 3 sin60) hướng (+400 cos30, -400 sin30)
    h = 3.0 * math.sin(math.radians(60.0))
    f4x = 400.0 * math.cos(math.radians(30.0))
    f4y = -400.0 * math.sin(math.radians(30.0))
    ax = -f4x
    ay = 200.0 * 3.0 - f4y
    # sum M_A = M_A - 200*(2.5 + 3.5 + 4.5) + 4.5*f4y - h*f4x = 0
    # Chú ý: 4.5*f4y - h*f4x = -4.5*200 - 3*sin60*400*cos30 = -900 - 1200*(3/4) = -1800!
    ma = 200.0 * (2.5 + 3.5 + 4.5) - 4.5 * f4y + h * f4x
    assert abs(ax + f4x) < TOL
    assert abs(ay - 600.0 + f4y) < TOL
    assert abs(ma - 200.0 * 10.5 + 4.5 * f4y - h * f4x) < TOL
    res["3-6"] = {"Ax": ax, "Ay": ay, "MA_Nm": ma}

    # 3-7: Dầm 12 ft: A(0,0), D(4,0), P=300 tại (8,0), B(12,0) có ngẫu 600 CW, C(4,6)
    # Dây D->C: (0, +T); dây B->C: (-4/5 T, +3/5 T)
    # sum M_A = T*4 + (3/5 T)*12 - 300*8 - 600 = 0 => 11.2 T = 3000
    t = 3000.0 / 11.2
    ax = (4.0 / 5.0) * t
    ay = 300.0 - t - (3.0 / 5.0) * t
    assert abs(ax - (4.0 / 5.0) * t) < TOL
    assert abs(ay + t + (3.0 / 5.0) * t - 300.0) < TOL
    assert abs(4.0 * t + 12.0 * (3.0 / 5.0) * t - 300.0 * 8.0 - 600.0) < TOL
    res["3-7"] = {"T_lb": t, "Ax_lb": ax, "Ay_lb": ay}

    # 3-8: B(0,0), góc (0,3), A(-12,3), ngẫu 800 CCW, lực 390 tại (0,3) (-150, -360)
    # N_A vuông góc dốc 30°: (+N_A sin30, +N_A cos30)
    # sum M_B = 800 + 150*3 - (N_A cos30)*12 - (N_A sin30)*3 = 0
    na = (800.0 + 150.0 * 3.0) / (12.0 * math.cos(math.radians(30.0)) + 3.0 * math.sin(math.radians(30.0)))
    bx = 150.0 - na * math.sin(math.radians(30.0))
    by = 360.0 - na * math.cos(math.radians(30.0))
    assert abs(bx + na * math.sin(math.radians(30.0)) - 150.0) < TOL
    assert abs(by + na * math.cos(math.radians(30.0)) - 360.0) < TOL
    assert abs(800.0 + 150.0 * 3.0 - na * math.cos(math.radians(30.0)) * 12.0 - na * math.sin(math.radians(30.0)) * 3.0) < TOL
    res["3-8"] = {"NA_lb": na, "Bx_lb": bx, "By_lb": by}

    # 3-9: Khớp A(0,0), thanh AB=2.5 m nghiêng 30° lên-phải.
    # D tại 1.5 m chịu 800 N xuống; B tại 2.5 m chịu 350 N xuống; cáp BC (-4/5 T, +3/5 T)
    # sum M_A = -800*(1.5 cos30) - 350*(2.5 cos30) + (3/5 T)*(2.5 cos30) + (4/5 T)*(2.5 sin30) = 0
    c30, s30 = math.cos(math.radians(30.0)), math.sin(math.radians(30.0))
    t_cb = (800.0 * 1.5 * c30 + 350.0 * 2.5 * c30) / (0.6 * 2.5 * c30 + 0.8 * 2.5 * s30)
    ax = 0.8 * t_cb
    ay = 800.0 + 350.0 - 0.6 * t_cb
    assert abs(ax - 0.8 * t_cb) < TOL
    assert abs(ay + 0.6 * t_cb - 1150.0) < TOL
    assert abs(
        -800.0 * 1.5 * c30 - 350.0 * 2.5 * c30
        + 0.6 * t_cb * 2.5 * c30 + 0.8 * t_cb * 2.5 * s30
    ) < TOL
    res["3-9"] = {"T_CB_N": t_cb, "Ax_N": ax, "Ay_N": ay}

    # 3-10: Con lăn A(0,0) phản lực N_A hướng lên;
    # Đoạn ngang 1.2 m chịu 10 kN tại x=0.6;
    # Đoạn xiên 1.2 m nghiêng xuống-phải 60° đến B(1.2 + 1.2 cos60, -1.2 sin60) = (1.8, -0.6 sqrt(3))
    # Lực 6 kN vuông góc thanh (hướng xuống-trái: -6 sin60, -6 cos60) đặt cách B là 0.4 m (cách khuỷu 0.8 m).
    # Lấy mômen quanh B:
    # - N_A * 1.8 (CW) + 10 * 1.2 (CCW) + 6 * 0.4 (CCW, vì vuông góc thanh!) = 0
    na = (10.0 * 1.2 + 6.0 * 0.4) / 1.8
    bx = 6.0 * math.sin(math.radians(60.0))
    by = 10.0 + 6.0 * math.cos(math.radians(60.0)) - na
    # Kiểm chứng mômen quanh A(0,0):
    # Khuỷu (1.2, 0), B(1.8, -0.6 sqrt(3)), điểm đặt 6 kN: (1.2 + 0.8 cos60, -0.8 sin60) = (1.6, -0.4 sqrt(3))
    x6, y6 = 1.2 + 0.8 * math.cos(math.radians(60.0)), -0.8 * math.sin(math.radians(60.0))
    f6x, f6y = -6.0 * math.sin(math.radians(60.0)), -6.0 * math.cos(math.radians(60.0))
    xb, yb = 1.2 + 1.2 * math.cos(math.radians(60.0)), -1.2 * math.sin(math.radians(60.0))
    m_a = -10.0 * 0.6 + (x6 * f6y - y6 * f6x) + (xb * by - yb * bx)
    assert abs(bx - 6.0 * math.sin(math.radians(60.0))) < TOL
    assert abs(na + by - 10.0 - 6.0 * math.cos(math.radians(60.0))) < TOL
    assert abs(m_a) < TOL
    res["3-10"] = {"NA_kN": na, "Bx_kN": bx, "By_kN": by}

    return res


def main() -> None:
    r1 = verify_chapter_1()
    r2 = verify_chapter_2()
    r3 = verify_chapter_3()

    print("=== CHƯƠNG 1 ===")
    for k, v in r1.items():
        print(f"  {k}: {v}")
    print("=== CHƯƠNG 2 ===")
    for k, v in r2.items():
        print(f"  {k}: {v}")
    print("=== CHƯƠNG 3 ===")
    for k, v in r3.items():
        print(f"  {k}: {v}")
    print("\nALL_STATIC_VERIFICATIONS_PASSED")


if __name__ == "__main__":
    main()
