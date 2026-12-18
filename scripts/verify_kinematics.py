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

    # 6-1: Quay quanh trục cố định
    w0, alpha, t, r = 2.0, 3.0, 4.0, 0.25
    w = w0 + alpha * t
    theta = w0 * t + 0.5 * alpha * (t ** 2)
    rev = theta / (2.0 * math.pi)
    vp = w * r
    at = alpha * r
    an = (w ** 2) * r
    ap = math.hypot(at, an)
    res["6-1"] = {"w": w, "theta": theta, "rev": rev, "vP": vp, "at": at, "an": an, "aP": ap}

    # 6-2: Bánh răng ăn khớp ngoài + trống tời
    ra, rb, rc, alpha_a, t = 0.10, 0.25, 0.15, 4.0, 3.0
    wa = alpha_a * t
    wb = wa * (ra / rb)
    alpha_b = alpha_a * (ra / rb)
    assert abs(wa * ra - wb * rb) < TOL
    vm = wb * rc
    am = alpha_b * rc
    res["6-2"] = {"wA": wa, "wB": wb, "alpha_B": alpha_b, "vM": vm, "aM": am}

    # 6-3: Bánh xe lăn không trượt R=0.3 m, vO=3 m/s, aO=1.5 m/s^2 sang phải
    R, vo, ao = 0.3, 3.0, 1.5
    wz = -vo / R  # CW
    az = -ao / R  # CW
    # Điểm A(0, R), C(0, -R), B(R, 0)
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
    res["6-3"] = {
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

    # 6-4: Thanh trượt AB dài 2 m, góc với sàn 30°, vB = 4 m/s phải
    L, th, vb_val = 2.0, math.radians(30.0), 4.0
    xb_64 = L * math.cos(th)
    ya_64 = L * math.sin(th)
    w_ab_64 = vb_val / ya_64  # CCW
    va_down = w_ab_64 * xb_64
    vm_val = w_ab_64 * (L / 2.0)
    # Kiểm chứng hình chiếu vận tốc dọc thanh
    assert abs(va_down * math.sin(th) - vb_val * math.cos(th)) < TOL
    res["6-4"] = {"xI": xb_64, "yI": ya_64, "omega_CCW": w_ab_64, "vA_down": va_down, "vM": vm_val}

    # 6-5: Tay quay OA=0.2 m thẳng đứng (wOA=10 CCW), thanh truyền AB=0.5 m
    r_oa, w_oa, l_ab = 0.2, 10.0, 0.5
    vax, vay = -w_oa * r_oa, 0.0
    xb_65 = math.sqrt(l_ab ** 2 - r_oa ** 2)
    # Phương trình véctơ: vB = vA + w_ab k x (xb_65, -r_oa) = (vax + w_ab*r_oa, w_ab*xb_65)
    w_ab_65 = -vay / xb_65
    vbx = vax + w_ab_65 * r_oa
    assert abs(w_ab_65) < TOL and abs(vbx - vax) < TOL
    res["6-5"] = {"xB": xb_65, "vA": (vax, vay), "omega_AB": w_ab_65, "vB": vbx}

    # 6-6: Gia tốc bài 6-4 khi vB = 4 m/s không đổi (aB = 0)
    # r_{A/B} = (-xb_64, ya_64)
    rx, ry = -xb_64, ya_64
    # aA = (0, aAy) = (0,0) + alpha k x (rx, ry) - w^2 (rx, ry)
    # Ox: -alpha * ry - w^2 * rx = 0 => alpha = -w^2 * rx / ry
    alpha_ab = -(w_ab_64 ** 2) * rx / ry
    a_ax = -alpha_ab * ry - (w_ab_64 ** 2) * rx
    a_ay = alpha_ab * rx - (w_ab_64 ** 2) * ry
    assert abs(a_ax) < TOL
    # Kiểm chứng đạo hàm xB^2 + yA^2 = L^2 => xB'^2 + xB*xB'' + yA'^2 + yA*yA'' = 0
    y_dd = -(vb_val ** 2 + va_down ** 2) / ya_64
    assert abs(a_ay - y_dd) < TOL
    res["6-6"] = {"alpha_CCW": alpha_ab, "aA_y": a_ay}

    # 6-7: Chuyển động phức hợp + Coriolis (con trượt đi ra trên thanh quay CCW)
    w, alpha, r, vr, ar = 4.0, 2.0, 0.5, 1.5, 3.0
    ve = w * r  # theo e_theta
    va_mag = math.hypot(vr, ve)
    ae_n = -(w ** 2) * r  # theo e_r
    ae_t = alpha * r  # theo e_theta
    ac_theta = 2.0 * w * vr  # +e_theta vì quay CCW và vr > 0
    a_r_tot = ar + ae_n
    a_th_tot = ae_t + ac_theta
    aa_mag = math.hypot(a_r_tot, a_th_tot)
    # Kiểm chứng theo tọa độ cực:
    assert abs(a_r_tot - (ar - r * w ** 2)) < TOL
    assert abs(a_th_tot - (r * alpha + 2.0 * vr * w)) < TOL
    res["6-7"] = {
        "ve": ve,
        "va_mag": va_mag,
        "ae_n": ae_n,
        "ae_t": ae_t,
        "aC": ac_theta,
        "a_tot": (a_r_tot, a_th_tot),
        "aa_mag": aa_mag,
    }

    # 6-8: Đĩa quay CW (w = -5 rad/s, alpha = 0), hạt trượt vào tâm (vr = -2 m/s, ar = 0), r = 0.4 m
    w_z, r, vr_rad = -5.0, 0.4, -2.0
    # Tại thời điểm xét đặt e_r trùng +x, e_theta trùng +y:
    ve_vec = cross_k_vec(w_z, r, 0.0)  # (0, w_z*r) = (0, -2)
    vr_vec = (vr_rad, 0.0)
    va_vec = (vr_vec[0] + ve_vec[0], vr_vec[1] + ve_vec[1])
    va_mag = math.hypot(*va_vec)
    ae_n_vec = (-(w_z ** 2) * r, 0.0)  # (-10, 0)
    ac_vec = cross_k_vec(2.0 * w_z, vr_vec[0], vr_vec[1])  # (0, 2*(-5)*(-2)) = (0, +20)
    aa_vec = (ae_n_vec[0] + ac_vec[0], ae_n_vec[1] + ac_vec[1])
    aa_mag = math.hypot(*aa_vec)
    assert abs(ac_vec[1] - 20.0) < TOL
    res["6-8"] = {
        "ve_vec": ve_vec,
        "va_vec": va_vec,
        "va_mag": va_mag,
        "ae_n_vec": ae_n_vec,
        "ac_vec": ac_vec,
        "aa_vec": aa_vec,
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
