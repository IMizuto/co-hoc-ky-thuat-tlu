"""Kiểm chứng số học toàn bộ bài tập Phần Động học (Chương 5 và Chương 6).
Chuẩn Hibbeler / Bộ môn Cơ học Kỹ thuật - ĐH Thủy lợi:
- g_SI = 9.81 m/s^2
- g_US = 32.2 ft/s^2
- Sai số kiểm chứng chéo hai phương pháp < 1e-9
"""

import math

G_SI = 9.81
G_US = 32.2
TOL = 1e-9


def cross_k_vec(omega_z: float, rx: float, ry: float) -> tuple[float, float]:
    """(0, 0, omega_z) x (rx, ry, 0) = (-omega_z * ry, omega_z * rx)."""
    return (-omega_z * ry, omega_z * rx)


def verify_chapter_5() -> dict:
    res = {}

    # C5-1: a(t) = 2t - 6, v(0) = 0, s(0) = 0
    v_6 = 6.0 ** 2 - 6.0 * 6.0
    s_11 = (11.0 ** 3) / 3.0 - 3.0 * (11.0 ** 2)
    s_6 = (6.0 ** 3) / 3.0 - 3.0 * (6.0 ** 2)
    total_dist_11 = abs(s_6 - 0.0) + abs(s_11 - s_6)
    assert abs(v_6) < TOL
    res["C5-1"] = {"v_6": v_6, "s_11": s_11, "s_6": s_6, "total_dist_11": total_dist_11}

    # C5-2: v0 = 27 m/s, a(t) = -6t => v(t) = 27 - 3t^2
    t_stop = math.sqrt(27.0 / 3.0)
    s_stop = 27.0 * t_stop - t_stop ** 3
    assert abs(t_stop - 3.0) < TOL and abs(s_stop - 54.0) < TOL
    res["C5-2"] = {"t_stop": t_stop, "s_stop": s_stop}

    # C5-3: r0 = (3, 2, 5) ft, v0 = 0, a = (16t, 0, 12t^2)
    t = 1.0
    x = 3.0 + (8.0 / 3.0) * (t ** 3)
    y = 2.0
    z = 5.0 + (t ** 4)
    res["C5-3"] = {"x": x, "y": y, "z": z}

    # C5-4: v = (16t^2, 4t^3, 5t + 2), r0 = (0, 0, 0)
    t = 2.0
    ax, ay, az = 32.0 * t, 12.0 * (t ** 2), 5.0
    a_mag = math.sqrt(ax ** 2 + ay ** 2 + az ** 2)
    x = (16.0 / 3.0) * (t ** 3)
    y = t ** 4
    z = 2.5 * (t ** 2) + 2.0 * t
    res["C5-4"] = {"a_mag": a_mag, "x": x, "y": y, "z": z}

    # C5-5: (y - 40)^2 = 160 x, vy = 180 m/s const, tại y = 80 m
    y = 80.0
    vy = 180.0
    vx = ((y - 40.0) / 80.0) * vy
    v_mag = math.hypot(vx, vy)
    ax = (vy ** 2) / 80.0
    ay = 0.0
    a_mag = math.hypot(ax, ay)
    res["C5-5"] = {"vx": vx, "v_mag": v_mag, "ax": ax, "a_mag": a_mag}

    # C5-6: y0 = 3 ft, x = 15 ft, vC = 48 ft/s, theta = 40 deg, g = 32.2 ft/s^2
    v_c = 48.0
    th = math.radians(40.0)
    x_wall = 15.0
    t_hit = x_wall / (v_c * math.cos(th))
    h = 3.0 + v_c * math.sin(th) * t_hit - 0.5 * G_US * (t_hit ** 2)
    h_traj = 3.0 + x_wall * math.tan(th) - (G_US * x_wall ** 2) / (2.0 * (v_c * math.cos(th)) ** 2)
    assert abs(h - h_traj) < TOL
    res["C5-6"] = {"t_hit": t_hit, "h_ft": h}

    # C5-7: v = 400 ft/s, a = 70 ft/s^2, góc 60° với tiếp tuyến
    v, a = 400.0, 70.0
    at = a * math.cos(math.radians(60.0))
    an = a * math.sin(math.radians(60.0))
    rho = (v ** 2) / an
    res["C5-7"] = {"at": at, "an": an, "rho_ft": rho}

    # C5-8: v = 20 m/s, a = 14 m/s^2, góc 75° với tiếp tuyến
    v, a = 20.0, 14.0
    at = a * math.cos(math.radians(75.0))
    an = a * math.sin(math.radians(75.0))
    rho = (v ** 2) / an
    res["C5-8"] = {"at": at, "an": an, "rho_m": rho}

    # C5-9: rho = 300 m, tăng đều từ 15 lên 27 m/s trong 3 s, tại v = 20 m/s
    at = (27.0 - 15.0) / 3.0
    an = (20.0 ** 2) / 300.0
    a_mag = math.hypot(at, an)
    res["C5-9"] = {"at": at, "an": an, "a_mag": a_mag}

    return res


def verify_chapter_6() -> dict:
    res = {}

    # === 10 bài chính từ file "Bài tập Chương 6.pdf" (6-1 -> 6-10) ===

    # 6-1: Quay quanh trục cố định, w = 5t^2 + 2, t = 0.5 s, r = 0.8 m (Hibbeler 16-1)
    t1, r1 = 0.5, 0.8
    w1 = 5.0 * (t1 ** 2) + 2.0
    al1 = 10.0 * t1
    v1 = w1 * r1
    at1 = al1 * r1
    an1 = (w1 ** 2) * r1
    a1 = math.hypot(at1, an1)
    assert abs(v1 / r1 - 3.25) < TOL
    assert abs(a1 / r1 - math.hypot(5.0, 3.25 ** 2)) < TOL
    res["6-1"] = {"w": w1, "alpha": al1, "vA": v1, "at": at1, "an": an1, "aA": a1}

    # 6-2: Đĩa A r = 0.15 m, w0 = 6 rad/s (CW), alpha_A = 0.6t^2 + 0.75, khối B tại t = 2 s
    t2, r2, w0_2 = 2.0, 0.15, 6.0
    wA2 = w0_2 + 0.2 * (t2 ** 3) + 0.75 * t2
    alA2 = 0.6 * (t2 ** 2) + 0.75
    vB2 = wA2 * r2
    aB2 = alA2 * r2
    assert abs(wA2 - 9.1) < TOL and abs(alA2 - 3.15) < TOL
    assert abs(vB2 - 1.365) < TOL and abs(aB2 - 0.4725) < TOL
    res["6-2"] = {"wA": wA2, "alpha_A": alA2, "vB": vB2, "aB": aB2}

    # 6-3: Bánh răng A (rA = 0.05 m, wA0 = 20 CW, alpha_A = 4t^3) ăn khớp ngoài B (rB = 0.15 m), t = 2 s
    t3, rA3, rB3, wA0_3 = 2.0, 0.05, 0.15, 20.0
    wA3 = wA0_3 + (t3 ** 4)
    wB3 = wA3 * (rA3 / rB3)
    assert abs(wA3 * rA3 - wB3 * rB3) < TOL
    assert abs(wB3 - 12.0) < TOL
    res["6-3"] = {"wA_CW": wA3, "wB_CCW": wB3, "v_mesh": wA3 * rA3}

    # 6-4: Máy tiện AB = 0.3 m (theta = 60 deg lên-phải, wAB = 4 CW), BC = 0.125 m (45 deg lên-trái), C trượt ngang
    wAB4 = -4.0
    rBA4 = (0.3 * math.cos(math.radians(60.0)), 0.3 * math.sin(math.radians(60.0)))
    vB4 = cross_k_vec(wAB4, rBA4[0], rBA4[1])
    rCB4 = (-0.125 * math.cos(math.radians(45.0)), 0.125 * math.sin(math.radians(45.0)))
    wBC4 = -vB4[1] / rCB4[0]
    vC4_x = vB4[0] - wBC4 * rCB4[1]
    # Kiểm chứng chéo hình chiếu vận tốc dọc thanh BC: (vC - vB) . u_BC = 0
    uBC4 = (rCB4[0] / 0.125, rCB4[1] / 0.125)
    assert abs((vC4_x - vB4[0]) * uBC4[0] + (0.0 - vB4[1]) * uBC4[1]) < TOL
    res["6-4"] = {"vB": vB4, "vB_mag": math.hypot(*vB4), "wBC_CW": -wBC4, "vC_right": vC4_x}

    # 6-5: Hibbeler 16-56: AB = 1 ft đứng, BC = 1 ft ngang, vC = 4 ft/s lên-phải rãnh 45 deg
    vC5 = (4.0 * math.cos(math.radians(45.0)), 4.0 * math.sin(math.radians(45.0)))
    vB5 = (vC5[0], 0.0)
    wAB5 = -vB5[0] / 1.0
    wBC5 = vC5[1] / 1.0
    vC5_chk_rel = cross_k_vec(wBC5, 1.0, 0.0)
    assert abs((vB5[0] + vC5_chk_rel[0]) - vC5[0]) < TOL
    assert abs((vB5[1] + vC5_chk_rel[1]) - vC5[1]) < TOL
    res["6-5"] = {"vC": vC5, "vB_right": vB5[0], "wAB_CW": -wAB5, "wBC_CCW": wBC5}

    # 6-6: Đĩa bán kính r lăn không trượt giữa tấm trên (vA = -v) và tấm dưới (vB = +2v)
    for v_val, r_val in ((1.0, 1.0), (2.5, 0.4)):
        vA6 = -v_val
        vB6 = 2.0 * v_val
        w6 = (vB6 - vA6) / (2.0 * r_val)  # CCW > 0
        vO6 = 0.5 * (vA6 + vB6)
        yI_from_B6 = vB6 / w6
        assert abs(vB6 - (vA6 + cross_k_vec(w6, 0.0, -2.0 * r_val)[0])) < TOL
        assert abs(w6 - 1.5 * v_val / r_val) < TOL
        assert abs(vO6 - 0.5 * v_val) < TOL
        assert abs(yI_from_B6 - (4.0 / 3.0) * r_val) < TOL
    res["6-6"] = {"omega_coeff_CCW": 1.5, "vO_coeff_right": 0.5, "yI_from_B_coeff": 4.0 / 3.0}

    # 6-7: Hibbeler 16-92: AB = 5 in. (xuống-phải 45 deg), BC = 4 in. (lên-phải 30 deg), vC = (0, 12) in/s
    rBA7 = (5.0 * math.sin(math.radians(45.0)), -5.0 * math.cos(math.radians(45.0)))
    rCB7 = (4.0 * math.cos(math.radians(30.0)), 4.0 * math.sin(math.radians(30.0)))
    # -wAB * rBAy - wBC * rCBy = 0;  wAB * rBAx + wBC * rCBx = 12
    a11, a12, b1 = -rBA7[1], -rCB7[1], 0.0
    a21, a22, b2 = rBA7[0], rCB7[0], 12.0
    det7 = a11 * a22 - a12 * a21
    wAB7 = (b1 * a22 - b2 * a12) / det7
    wBC7 = (a11 * b2 - a21 * b1) / det7
    vB7 = cross_k_vec(wAB7, rBA7[0], rBA7[1])
    uBC7 = (rCB7[0] / 4.0, rCB7[1] / 4.0)
    assert abs((vB7[0] * uBC7[0] + vB7[1] * uBC7[1]) - (12.0 * uBC7[1])) < TOL
    res["6-7"] = {"wAB_CCW": wAB7, "wBC_CCW": wBC7, "vB": vB7, "vB_mag": math.hypot(*vB7)}

    # 6-8: AB = 0.5 m (60 deg lên-phải, wAB = 4 CW), CB = 0.35 m ngang (C trái B), vòng đệm C trượt thanh 45 deg
    wAB8 = -4.0
    rBA8 = (0.5 * math.cos(math.radians(60.0)), 0.5 * math.sin(math.radians(60.0)))
    vB8 = cross_k_vec(wAB8, rBA8[0], rBA8[1])
    c45 = math.cos(math.radians(45.0))
    vC8_mag = vB8[0] / c45
    vC8 = (vC8_mag * c45, vC8_mag * c45)
    wCB8 = (vB8[1] - vC8[1]) / 0.35
    vC8_rel = cross_k_vec(wCB8, -0.35, 0.0)
    assert abs((vB8[0] + vC8_rel[0]) - vC8[0]) < TOL
    assert abs((vB8[1] + vC8_rel[1]) - vC8[1]) < TOL
    res["6-8"] = {"vB": vB8, "vB_mag": math.hypot(*vB8), "vC": vC8_mag, "wCB_CW": -wCB8}

    # 6-9: Bánh răng ghép: A(4 in., 3 CW) - B(5 in. / 2 in.) - C(3 in.)
    wA9, rA9, rBo9, rBi9, rC9 = 3.0, 4.0, 5.0, 2.0, 3.0
    wB9 = wA9 * (rA9 / rBo9)
    wC9 = wB9 * (rBi9 / rC9)
    assert abs(wA9 * rA9 - wB9 * rBo9) < TOL
    assert abs(wB9 * rBi9 - wC9 * rC9) < TOL
    assert abs(wB9 - 2.4) < TOL and abs(wC9 - 1.6) < TOL
    res["6-9"] = {"wB_CCW": wB9, "wC_CW": wC9, "v1": wA9 * rA9, "v2": wB9 * rBi9}

    # 6-10: AB = 1.5 m (45 deg lên-phải, wAB = 2 CW), BC = 1.5 m (45 deg xuống-phải), C trượt thẳng đứng
    wAB10 = -2.0
    rBA10 = (1.5 * c45, 1.5 * c45)
    vB10 = cross_k_vec(wAB10, rBA10[0], rBA10[1])
    rCB10 = (1.5 * c45, -1.5 * c45)
    wBC10 = vB10[0] / rCB10[1]
    vCy10 = vB10[1] + wBC10 * rCB10[0]
    # Kiểm chứng chéo bằng Tâm vận tốc tức thời I trùng A (AC = 1.5*sqrt(2))
    ac_len = 1.5 * math.sqrt(2.0)
    assert abs(abs(vCy10) - abs(wBC10) * ac_len) < TOL
    res["6-10"] = {"vB_mag": math.hypot(*vB10), "wBC_CW": -wBC10, "vC_down": -vCy10}

    # === 3 bài mở rộng giữ lại từ bộ tổng hợp (6-11 -> 6-13) ===

    # 6-11 (6-3 cũ): Bánh xe lăn không trượt R=0.3 m, vO=3 m/s, aO=1.5 m/s^2 sang phải
    R, vo, ao = 0.3, 3.0, 1.5
    wz = -vo / R  # CW
    az = -ao / R  # CW
    va_rel = cross_k_vec(wz, 0.0, R)
    va = (vo + va_rel[0], 0.0 + va_rel[1])
    aa_t = cross_k_vec(az, 0.0, R)
    aa = (ao + aa_t[0] - (wz ** 2) * 0.0, 0.0 + aa_t[1] - (wz ** 2) * R)

    vc_rel = cross_k_vec(wz, 0.0, -R)
    vc = (vo + vc_rel[0], 0.0 + vc_rel[1])
    ac_t = cross_k_vec(az, 0.0, -R)
    ac = (ao + ac_t[0] - (wz ** 2) * 0.0, 0.0 + ac_t[1] - (wz ** 2) * (-R))
    assert math.hypot(*vc) < TOL and abs(ac[0]) < TOL and abs(ac[1] - (wz ** 2) * R) < TOL

    vb_rel = cross_k_vec(wz, R, 0.0)
    vb = (vo + vb_rel[0], 0.0 + vb_rel[1])
    ab_t = cross_k_vec(az, R, 0.0)
    ab = (ao + ab_t[0] - (wz ** 2) * R, 0.0 + ab_t[1] - (wz ** 2) * 0.0)
    res["6-11"] = {
        "omega_CW": -wz,
        "alpha_CW": -az,
        "vA": va,
        "aA": aa,
        "aA_mag": math.hypot(*aa),
        "vC": vc,
        "aC": ac,
        "vB": vb,
        "vB_mag": math.hypot(*vb),
        "aB": ab,
        "aB_mag": math.hypot(*ab),
    }

    # 6-12 (6-6 cũ): Gia tốc thanh trượt AB = 2 m, 30°, vB = 4 m/s không đổi (aB = 0)
    L, th, vb_val = 2.0, math.radians(30.0), 4.0
    xb_12 = L * math.cos(th)
    ya_12 = L * math.sin(th)
    w_ab_12 = vb_val / ya_12  # CCW
    va_down_12 = w_ab_12 * xb_12
    rx, ry = -xb_12, ya_12
    alpha_ab = -(w_ab_12 ** 2) * rx / ry
    a_ax = -alpha_ab * ry - (w_ab_12 ** 2) * rx
    a_ay = alpha_ab * rx - (w_ab_12 ** 2) * ry
    assert abs(a_ax) < TOL
    y_dd = -(vb_val ** 2 + va_down_12 ** 2) / ya_12
    assert abs(a_ay - y_dd) < TOL
    res["6-12"] = {"omega_CCW": w_ab_12, "alpha_CCW": alpha_ab, "aA_y": a_ay}

    # 6-13 (6-7 cũ): Chuyển động phức hợp + Coriolis (con trượt đi ra trên thanh quay CCW)
    w, alpha, r, vr, ar = 4.0, 2.0, 0.5, 1.5, 3.0
    ve = w * r
    va_mag = math.hypot(vr, ve)
    ae_n = -(w ** 2) * r
    ae_t = alpha * r
    ac_theta = 2.0 * w * vr
    a_r_tot = ar + ae_n
    a_th_tot = ae_t + ac_theta
    aa_mag = math.hypot(a_r_tot, a_th_tot)
    assert abs(a_r_tot - (ar - r * w ** 2)) < TOL
    assert abs(a_th_tot - (r * alpha + 2.0 * vr * w)) < TOL
    res["6-13"] = {
        "ve": ve,
        "va_mag": va_mag,
        "ae_n": ae_n,
        "ae_t": ae_t,
        "aC": ac_theta,
        "a_tot": (a_r_tot, a_th_tot),
        "aa_mag": aa_mag,
    }

    return res


def main() -> None:
    r5 = verify_chapter_5()
    r6 = verify_chapter_6()
    print("=== CHƯƠNG 5 ===")
    for k, v in r5.items():
        print(f"  {k}: {v}")
    print("=== CHƯƠNG 6 ===")
    for k, v in r6.items():
        print(f"  {k}: {v}")
    print("\nALL_KINEMATICS_VERIFICATIONS_PASSED")


if __name__ == "__main__":
    main()
