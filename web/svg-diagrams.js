(function () {
  const DEFS = `
    <defs>
      <marker id="arr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#1D4ED8"/>
      </marker>
      <marker id="arr-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#DC2626"/>
      </marker>
      <marker id="arr-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#D97706"/>
      </marker>
      <marker id="arr-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#0F766E"/>
      </marker>
      <marker id="arr-dark" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#102A43"/>
      </marker>
    </defs>`;

  const vec = (x1, y1, x2, y2, color, label, lx, ly, dashed) => {
    const map = { blue: "#1D4ED8", red: "#DC2626", amber: "#D97706", teal: "#0F766E", dark: "#102A43" };
    const c = map[color] || "#1D4ED8";
    const dash = dashed ? 'stroke-dasharray="5 3"' : "";
    const txt = label
      ? `<text x="${lx !== undefined ? lx : (x1 + x2) / 2 + 8}" y="${ly !== undefined ? ly : (y1 + y2) / 2 - 6}" font-size="12" font-weight="700" fill="${c}">${label}</text>`
      : "";
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="2.4" ${dash} marker-end="url(#arr-${color})"/>${txt}`;
  };

  const axesBase = (ox, oy, labelX = "x", labelY = "y") => `
    <line x1="${ox - 120}" y1="${oy}" x2="${ox + 150}" y2="${oy}" stroke="#627D98" stroke-width="1.4" stroke-dasharray="4 3" marker-end="url(#arr-dark)"/>
    <line x1="${ox}" y1="${oy + 95}" x2="${ox}" y2="${oy - 115}" stroke="#627D98" stroke-width="1.4" stroke-dasharray="4 3" marker-end="url(#arr-dark)"/>
    <text x="${ox + 156}" y="${oy + 4}" font-size="12" font-weight="700" fill="#486581">${labelX}</text>
    <text x="${ox + 6}" y="${oy - 114}" font-size="12" font-weight="700" fill="#486581">${labelY}</text>
    <text x="${ox - 14}" y="${oy + 15}" font-size="11" fill="#486581">O</text>
  `;

  const pinIcon = (x, y, label) => `
    <polygon points="${x},${y} ${x - 10},${y + 16} ${x + 10},${y + 16}" fill="#E2E8F0" stroke="#334E68" stroke-width="1.6"/>
    <line x1="${x - 14}" y1="${y + 16}" x2="${x + 14}" y2="${y + 16}" stroke="#334E68" stroke-width="2"/>
    <circle cx="${x}" cy="${y}" r="3.5" fill="#FFFFFF" stroke="#102A43" stroke-width="1.5"/>
    ${label ? `<text x="${x - 18}" y="${y + 30}" font-size="12" font-weight="700" fill="#102A43">${label}</text>` : ""}
  `;

  const rollerIcon = (x, y, label) => `
    <circle cx="${x}" cy="${y + 9}" r="7" fill="#E2E8F0" stroke="#334E68" stroke-width="1.6"/>
    <line x1="${x - 14}" y1="${y + 16}" x2="${x + 14}" y2="${y + 16}" stroke="#334E68" stroke-width="2"/>
    <circle cx="${x}" cy="${y}" r="3" fill="#102A43"/>
    ${label ? `<text x="${x - 6}" y="${y + 31}" font-size="12" font-weight="700" fill="#102A43">${label}</text>` : ""}
  `;

  const slopeTri = (x, y, dx, dy, hLabel, vLabel, hypLabel) => `
    <polygon points="${x},${y} ${x + dx},${y} ${x + dx},${y + dy}" fill="#FEF3C7" stroke="#D97706" stroke-width="1.2"/>
    <text x="${x + dx / 2 - 4}" y="${y + (dy > 0 ? -4 : 12)}" font-size="10.5" font-weight="700" fill="#92400E">${hLabel}</text>
    <text x="${x + dx + (dx > 0 ? 4 : -14)}" y="${y + dy / 2 + 4}" font-size="10.5" font-weight="700" fill="#92400E">${vLabel}</text>
    <text x="${x + dx / 2 - 12}" y="${y + dy / 2 + (dy > 0 ? 10 : -4)}" font-size="10.5" font-weight="700" fill="#92400E">${hypLabel}</text>
  `;

  const coupleArc = (cx, cy, cw, label) => {
    const d = cw
      ? `M ${cx - 18} ${cy - 10} A 20 20 0 1 1 ${cx + 18} ${cy + 10}`
      : `M ${cx + 18} ${cy - 10} A 20 20 0 1 0 ${cx - 18} ${cy + 10}`;
    return `<path d="${d}" fill="none" stroke="#D97706" stroke-width="2.3" marker-end="url(#arr-amber)"/>
            <text x="${cx - 24}" y="${cy - 22}" font-size="11.5" font-weight="700" fill="#92400E">${label}</text>`;
  };

  function drawDiagram(id, opts) {
    const fbd = Boolean(opts.showFbd);
    const axes = Boolean(opts.showAxes);
    const hints = Boolean(opts.showHints);
    let body = "";

    switch (id) {
      /* === CHƯƠNG 1 === */
      case "1-1":
      case "1-2":
      case "1-3":
        body = `
          <rect x="45" y="45" width="470" height="210" rx="8" fill="#FFFFFF" stroke="#BCCCDC" stroke-width="1.5"/>
          <text x="280" y="75" text-anchor="middle" font-size="14" font-weight="700" fill="#102A43">${
            id === "1-1" ? "Sơ đồ Quy đổi Đơn vị Kỹ thuật (SI \u2194 US)" :
            id === "1-2" ? "Phân biệt Khối lượng (kg, slug) & Trọng lượng (N, lb)" :
            "Định luật Vạn vật Hấp dẫn giữa 2 quả cầu"
          }</text>
          ${id === "1-3"
            ? `<circle cx="155" cy="160" r="34" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2"/>
               <text x="155" y="164" text-anchor="middle" font-size="12" font-weight="700" fill="#1D4ED8">m1 = 80 kg</text>
               <circle cx="405" cy="160" r="26" fill="#CCFBF1" stroke="#0F766E" stroke-width="2"/>
               <text x="405" y="164" text-anchor="middle" font-size="12" font-weight="700" fill="#0F766E">m2 = 50 kg</text>
               <line x1="155" y1="215" x2="405" y2="215" stroke="#486581" stroke-width="1.5"/>
               <text x="280" y="233" text-anchor="middle" font-size="12" font-weight="700" fill="#102A43">r = 0,4 m</text>
               ${fbd ? vec(195, 160, 250, 160, "red", "F", 220, 150) + vec(375, 160, 320, 160, "red", "F", 340, 150) + vec(405, 186, 405, 240, "amber", "W2 = 490,5 N", 415, 225) : ""}`
            : `<rect x="75" y="110" width="160" height="80" rx="6" fill="#EFF6FF" stroke="#1D4ED8" stroke-width="1.5"/>
               <text x="155" y="145" text-anchor="middle" font-size="13" font-weight="700" fill="#1D4ED8">Hệ Anh (US)</text>
               <text x="155" y="168" text-anchor="middle" font-size="12" fill="#334E68">ft, lb, slug, g = 32,2 ft/s\u00B2</text>
               ${vec(245, 150, 315, 150, "teal", "\u00D7 hệ số", 252, 138)}
               <rect x="325" y="110" width="160" height="80" rx="6" fill="#F0FDFA" stroke="#0F766E" stroke-width="1.5"/>
               <text x="405" y="145" text-anchor="middle" font-size="13" font-weight="700" fill="#0F766E">Hệ SI chuẩn</text>
               <text x="405" y="168" text-anchor="middle" font-size="12" fill="#334E68">m, N, kg, g = 9,81 m/s\u00B2</text>`
          }
        `;
        break;
      case "1-4":
        body = `
          ${axes ? axesBase(130, 220) : ""}
          <circle cx="130" cy="220" r="5" fill="#102A43"/>
          ${vec(130, 220, 290, 220, "blue", "F1 = 300 N", 190, 238)}
          ${vec(130, 220, 230, 50, "blue", "F2 = 400 N", 132, 118)}
          <path d="M 175 220 A 45 45 0 0 0 153 181" fill="none" stroke="#486581" stroke-width="1.5"/>
          <text x="180" y="196" font-size="12" font-weight="700" fill="#334E68">60\u00B0</text>
          ${fbd ? `<line x1="290" y1="220" x2="390" y2="50" stroke="#9FB3C8" stroke-dasharray="5 3" stroke-width="1.6"/>
                   <line x1="230" y1="50" x2="390" y2="50" stroke="#9FB3C8" stroke-dasharray="5 3" stroke-width="1.6"/>
                   ${vec(130, 220, 390, 50, "red", "FR = 608 N", 275, 118)}` : ""}
          ${hints ? `<text x="210" y="210" font-size="11.5" font-weight="700" fill="#D97706">\u03B1 = 34,7\u00B0</text>
                     <text x="295" y="195" font-size="11.5" font-weight="700" fill="#0F766E">góc trong = 120\u00B0</text>` : ""}
        `;
        break;
      case "1-5":
        body = `
          <line x1="110" y1="150" x2="450" y2="150" stroke="#CBD5E1" stroke-dasharray="4 3"/>
          <line x1="280" y1="30" x2="280" y2="275" stroke="#CBD5E1" stroke-dasharray="4 3"/>
          <line x1="280" y1="70" x2="440" y2="162" stroke="#1D4ED8" stroke-width="1.8" stroke-dasharray="5 3"/>
          <text x="444" y="168" font-size="12" font-weight="700" fill="#1D4ED8">trục u (30\u00B0 ngang)</text>
          <line x1="280" y1="70" x2="140" y2="210" stroke="#0F766E" stroke-width="1.8" stroke-dasharray="5 3"/>
          <text x="80" y="220" font-size="12" font-weight="700" fill="#0F766E">trục v (45\u00B0 đứng)</text>
          ${vec(280, 70, 280, 240, "red", "F = 600 N", 290, 232)}
          ${fbd ? vec(280, 70, 395, 136, "blue", "Fu = 439 N", 345, 95) + vec(280, 70, 175, 175, "teal", "Fv = 538 N", 155, 125) : ""}
          ${hints ? `<text x="292" y="112" font-size="11.5" font-weight="700" fill="#D97706">60\u00B0</text><text x="242" y="128" font-size="11.5" font-weight="700" fill="#D97706">45\u00B0</text>` : ""}
        `;
        break;

      /* === CHƯƠNG 2 === */
      case "2-1":
        body = `
          ${axes ? axesBase(180, 150) : `<line x1="80" y1="150" x2="430" y2="150" stroke="#CBD5E1"/><line x1="180" y1="30" x2="180" y2="270" stroke="#CBD5E1"/>`}
          <rect x="140" y="95" width="40" height="110" fill="#E2E8F0" stroke="#486581" stroke-width="1.5"/>
          ${vec(180, 150, 250, 45, "blue", "FA = 400 lb", 256, 52)}
          <text x="190" y="92" font-size="11.5" font-weight="700" fill="#334E68">30\u00B0 (với +y)</text>
          ${vec(180, 150, 295, 255, "blue", "FB = 500 lb", 302, 260)}
          <text x="245" y="176" font-size="11.5" font-weight="700" fill="#D97706">\u03B8 = 43,9\u00B0</text>
          ${fbd ? vec(180, 150, 385, 150, "red", "FR = 561 lb (dọc +x)", 315, 136) : ""}
          ${hints ? `<text x="320" y="95" font-size="11.5" fill="#0F766E">Điều kiện: \u2211Fy = 0</text>` : ""}
        `;
        break;
      case "2-2":
        body = `
          ${axes ? axesBase(260, 150) : `<line x1="100" y1="150" x2="440" y2="150" stroke="#CBD5E1"/><line x1="260" y1="25" x2="260" y2="275" stroke="#CBD5E1"/>`}
          ${vec(260, 150, 395, 240, "blue", "F1 = 850 N", 398, 245)}
          ${vec(260, 150, 200, 255, "blue", "F2 = 625 N", 132, 260)}
          ${vec(260, 150, 165, 55, "blue", "F3 = 750 N", 105, 54)}
          ${hints ? slopeTri(325, 193, 32, 24, "4", "3", "5") + `<text x="220" y="218" font-size="11" fill="#334E68">30\u00B0</text><text x="220" y="95" font-size="11" fill="#334E68">45\u00B0</text>` : ""}
          ${fbd ? vec(260, 150, 228, 260, "red", "FR = 546 N (\u03B8 = 253\u00B0)", 240, 282) : ""}
        `;
        break;
      case "2-3":
        body = `
          ${axes ? axesBase(270, 145) : `<line x1="100" y1="145" x2="440" y2="145" stroke="#CBD5E1"/><line x1="270" y1="25" x2="270" y2="275" stroke="#CBD5E1"/>`}
          ${vec(270, 145, 190, 65, "blue", "F1 = 60 lb", 130, 62)}
          ${vec(270, 145, 165, 205, "blue", "F2 = 70 lb", 100, 215)}
          ${vec(270, 145, 270, 255, "blue", "F3 = 50 lb", 278, 252)}
          ${hints ? slopeTri(220, 95, -22, 0, "1", "1", "\u221A2") + `<text x="242" y="190" font-size="11" fill="#334E68">60\u00B0</text>` : ""}
          ${fbd ? vec(270, 145, 155, 192, "red", "FR = 111 lb (202\u00B0)", 88, 178) : ""}
        `;
        break;
      case "2-4":
        body = `
          ${axes ? axesBase(250, 175) : `<line x1="90" y1="175" x2="440" y2="175" stroke="#CBD5E1"/><line x1="250" y1="25" x2="250" y2="260" stroke="#CBD5E1"/>`}
          <line x1="250" y1="175" x2="420" y2="77" stroke="#0F766E" stroke-width="2" stroke-dasharray="5 3" marker-end="url(#arr-teal)"/>
          <text x="424" y="76" font-size="12" font-weight="700" fill="#0F766E">trục x' (30\u00B0 với +x)</text>
          ${vec(250, 175, 405, 118, "blue", "F1 = 300 N", 408, 124)}
          ${vec(250, 175, 250, 50, "blue", "F2 = 200 N", 258, 55)}
          ${vec(250, 175, 115, 119, "blue", "F3 = 180 N", 55, 114)}
          ${hints ? slopeTri(185, 148, -36, -15, "12", "5", "13") + `<text x="262" y="122" font-size="11" fill="#0F766E">60\u00B0</text><text x="342" y="124" font-size="11" fill="#D97706">\u03B8=10\u00B0</text>` : ""}
          ${fbd ? vec(250, 175, 295, 48, "red", "FR = 389 N (\u03C6x' = 42,7\u00B0)", 305, 44) : ""}
        `;
        break;
      case "2-5":
        body = `
          ${axes ? axesBase(240, 150) : `<line x1="80" y1="150" x2="440" y2="150" stroke="#CBD5E1"/><line x1="240" y1="25" x2="240" y2="275" stroke="#CBD5E1"/>`}
          ${vec(240, 150, 380, 45, "blue", "50 kN", 385, 48)}
          ${vec(240, 150, 355, 265, "blue", "40 kN", 360, 272)}
          ${vec(240, 150, 185, 245, "blue", "F = 20 kN", 125, 255)}
          ${hints ? slopeTri(305, 101, 32, -24, "4", "3", "5") + `<text x="192" y="170" font-size="11" fill="#334E68">60\u00B0</text>` : ""}
          ${fbd ? vec(240, 150, 415, 197, "red", "FR = 60,3 kN (15,0\u00B0 CW)", 350, 218) : ""}
        `;
        break;
      case "2-6":
        body = `
          ${axesBase(130, 150)}
          <circle cx="290" cy="75" r="4.5" fill="#D97706"/>
          <text x="298" y="72" font-size="12" font-weight="700" fill="#D97706">P(4, 3)</text>
          <circle cx="370" cy="150" r="4" fill="#102A43"/>
          <text x="372" y="166" font-size="12" font-weight="700" fill="#102A43">B(6, 0)</text>
          ${vec(370, 150, 415, 42, "blue", "260 N", 422, 48)}
          <circle cx="210" cy="255" r="4" fill="#102A43"/>
          <text x="172" y="272" font-size="12" font-weight="700" fill="#102A43">A(2, -5)</text>
          ${vec(210, 255, 330, 185, "blue", "400 N (30\u00B0)", 335, 190)}
          ${fbd ? `<line x1="290" y1="75" x2="370" y2="150" stroke="#0F766E" stroke-dasharray="4 3"/>
                   <line x1="290" y1="75" x2="210" y2="255" stroke="#0F766E" stroke-dasharray="4 3"/>
                   ${coupleArc(290, 75, false, "MP = 3,15 kN\u00B7m CCW")}` : ""}
        `;
        break;
      case "2-7":
        body = `
          <polygon points="100,80 390,80 390,250 365,250 365,105 100,105" fill="#E2E8F0" stroke="#334E68" stroke-width="1.8"/>
          <circle cx="100" cy="92" r="4.5" fill="#D97706"/>
          <text x="82" y="96" font-size="12" font-weight="700" fill="#D97706">A</text>
          ${vec(155, 25, 190, 80, "blue", "F1 = 300 N", 105, 36)}
          ${vec(390, 80, 428, 25, "blue", "F2 = 400 N", 432, 32)}
          ${vec(390, 250, 435, 290, "red", "F3 = 3,76 kN", 442, 285)}
          ${hints ? slopeTri(402, 260, 18, 24, "3", "4", "5") + `<text x="155" y="122" font-size="11" fill="#486581">2m</text><text x="275" y="122" font-size="11" fill="#486581">3m</text><text x="400" y="175" font-size="11" fill="#486581">4m</text>` : ""}
          ${fbd ? coupleArc(100, 92, true, "MA = 4800 N\u00B7m CW") : ""}
        `;
        break;
      case "2-8":
        body = `
          ${axesBase(240, 240)}
          <circle cx="215" cy="70" r="4" fill="#102A43"/><text x="195" y="65" font-size="12" font-weight="700">A(-0,5; 4)</text>
          ${vec(215, 70, 175, 140, "blue", "5 kN", 130, 138)}
          <circle cx="340" cy="195" r="4" fill="#102A43"/><text x="348" y="205" font-size="12" font-weight="700">B(2; 1)</text>
          ${vec(340, 195, 380, 125, "blue", "5 kN", 386, 126)}
          ${fbd ? `<line x1="215" y1="70" x2="340" y2="195" stroke="#0F766E" stroke-dasharray="4 3"/>
                   ${coupleArc(278, 132, false, "MC = 18,3 kN\u00B7m CCW")}` : ""}
        `;
        break;
      case "2-9":
        body = `
          <rect x="75" y="115" width="320" height="70" fill="#E2E8F0" stroke="#334E68" stroke-width="1.8"/>
          ${vec(330, 115, 250, 115, "blue", "200 lb", 275, 102)}
          ${vec(160, 185, 240, 185, "blue", "200 lb", 190, 204)}
          ${vec(395, 115, 455, 80, "red", "-F (30\u00B0)", 458, 78)}
          ${vec(395, 185, 455, 150, "red", "F = 139 lb", 458, 155)}
          ${hints ? `<text x="112" y="154" font-size="11.5" fill="#486581">d1 = 1,5 ft</text><text x="340" y="154" font-size="11.5" fill="#486581">d2 = 1,25 ft</text>` : ""}
          ${fbd ? coupleArc(280, 150, false, "M_R = 450 lb\u00B7ft CCW") : ""}
        `;
        break;
      case "2-10":
        body = `
          <rect x="90" y="140" width="360" height="24" fill="#CBD5E1" stroke="#334E68" stroke-width="1.6"/>
          <rect x="450" y="70" width="20" height="160" fill="#94A3B8"/>
          <circle cx="445" cy="140" r="4" fill="#D97706"/><text x="434" y="128" font-size="12" font-weight="700" fill="#D97706">O</text>
          <circle cx="110" cy="140" r="4" fill="#102A43"/><text x="95" y="130" font-size="12" font-weight="700">B</text>
          <circle cx="270" cy="164" r="4" fill="#102A43"/><text x="255" y="182" font-size="12" font-weight="700">A</text>
          ${vec(110, 140, 55, 85, "blue", "8 kN", 36, 80)}
          ${vec(110, 140, 138, 92, "blue", "2 kN", 142, 92)}
          ${vec(270, 164, 325, 219, "blue", "8 kN", 330, 224)}
          ${vec(270, 164, 242, 212, "blue", "2 kN", 206, 224)}
          ${fbd ? coupleArc(360, 152, true, "MC = 9,69 kN\u00B7m CW") : ""}
        `;
        break;

      /* === CHƯƠNG 3 === */
      case "3-1":
        body = `
          <line x1="120" y1="45" x2="210" y2="145" stroke="#334E68" stroke-width="2.5"/>
          <line x1="210" y1="145" x2="340" y2="210" stroke="#334E68" stroke-width="2.5"/>
          <line x1="340" y1="210" x2="455" y2="140" stroke="#334E68" stroke-width="2.5"/>
          <circle cx="210" cy="145" r="5" fill="#102A43"/><text x="220" y="142" font-size="12" font-weight="700">B</text>
          <circle cx="340" cy="210" r="5" fill="#102A43"/><text x="345" y="226" font-size="12" font-weight="700">C</text>
          <polygon points="190,235 230,235 218,200 202,200" fill="#FDE68A" stroke="#D97706" stroke-width="1.5"/>
          <line x1="210" y1="145" x2="210" y2="200" stroke="#334E68" stroke-width="2"/>
          ${vec(340, 210, 340, 275, "blue", "F", 348, 268)}
          ${fbd ? vec(210, 145, 165, 95, "red", "TBA=68,0N", 92, 92) + vec(210, 145, 285, 182, "red", "TBC=39,2N", 268, 168) + vec(340, 210, 410, 167, "teal", "TCD=39,2N", 398, 152) : ""}
          ${axes ? axesBase(210, 145) : ""}
        `;
        break;
      case "3-2":
        body = `
          <line x1="120" y1="90" x2="210" y2="90" stroke="#334E68" stroke-width="2.2"/>
          <line x1="210" y1="90" x2="320" y2="35" stroke="#334E68" stroke-width="2.2"/>
          <line x1="210" y1="90" x2="265" y2="175" stroke="#334E68" stroke-width="2.2"/>
          <line x1="265" y1="175" x2="385" y2="175" stroke="#334E68" stroke-width="2.2"/>
          <rect x="252" y="215" width="26" height="65" fill="#475569"/>
          <line x1="265" y1="175" x2="265" y2="215" stroke="#334E68" stroke-width="2"/>
          <circle cx="265" cy="175" r="4.5" fill="#102A43"/><text x="273" y="168" font-size="12" font-weight="700">A</text>
          <circle cx="210" cy="90" r="4.5" fill="#102A43"/><text x="200" y="78" font-size="12" font-weight="700">B</text>
          ${fbd ? vec(265, 175, 226, 114, "red", "TAB=340N", 145, 130) + vec(265, 175, 340, 175, "red", "TAE=170N", 330, 165) + vec(210, 90, 290, 50, "teal", "TBD=491N", 294, 52) + vec(210, 90, 130, 90, "teal", "TBC=562N", 80, 78) : ""}
          ${axes ? axesBase(265, 175) : ""}
        `;
        break;
      case "3-3":
        body = `
          <circle cx="150" cy="60" r="16" fill="#CBD5E1" stroke="#334E68" stroke-width="2"/>
          <line x1="134" y1="60" x2="134" y2="230" stroke="#334E68" stroke-width="2.2"/>
          <line x1="162" y1="50" x2="270" y2="194" stroke="#334E68" stroke-width="2.2"/>
          <line x1="270" y1="194" x2="410" y2="115" stroke="#334E68" stroke-width="2.2"/>
          <rect x="258" y="220" width="24" height="60" fill="#D97706"/>
          <line x1="270" y1="194" x2="270" y2="220" stroke="#334E68" stroke-width="2"/>
          <circle cx="270" cy="194" r="4.5" fill="#102A43"/><text x="278" y="208" font-size="12" font-weight="700">A</text>
          ${vec(134, 160, 134, 235, "blue", "P = 349 lb", 62, 225)}
          ${fbd ? vec(270, 194, 215, 121, "red", "TAB = P", 160, 130) + vec(270, 194, 345, 151, "teal", "TAC=242 lb", 340, 138) + vec(270, 194, 270, 260, "amber", "400 lb", 280, 252) : ""}
          ${hints ? slopeTri(200, 101, 24, 32, "3", "4", "5") : ""}
        `;
        break;
      case "3-4":
        body = `
          <rect x="90" y="135" width="380" height="22" fill="#E2E8F0" stroke="#334E68" stroke-width="1.8"/>
          ${pinIcon(95, 157, "A")}
          ${rollerIcon(340, 157, "B")}
          ${vec(170, 65, 215, 135, "blue", "500 lb", 132, 65)}
          ${coupleArc(450, 146, true, "600 lb\u00B7ft CW")}
          ${fbd ? vec(95, 157, 30, 157, "red", "Ax=300", 25, 145) + vec(95, 157, 95, 85, "red", "Ay=140", 52, 82) + vec(340, 157, 340, 82, "teal", "By=260", 348, 86) : ""}
          ${hints ? slopeTri(185, 88, 18, 24, "3", "4", "5") + `<text x="150" y="182" font-size="11" fill="#486581">5ft | 5ft | 5ft</text>` : ""}
        `;
        break;
      case "3-5":
        body = `
          <rect x="90" y="150" width="380" height="20" fill="#E2E8F0" stroke="#334E68" stroke-width="1.8"/>
          <rect x="268" y="112" width="24" height="38" fill="#CBD5E1" stroke="#334E68" stroke-width="1.5"/>
          ${pinIcon(95, 170, "A")}
          ${rollerIcon(465, 170, "B")}
          ${vec(280, 50, 280, 112, "blue", "500 N", 288, 66)}
          ${vec(280, 125, 365, 125, "blue", "400 N", 355, 114)}
          ${fbd ? vec(95, 170, 30, 170, "red", "Ax=400N", 25, 158) + vec(95, 170, 95, 95, "red", "Ay=200N", 52, 92) + vec(465, 170, 465, 90, "teal", "By=300N", 472, 96) : ""}
          ${hints ? `<text x="290" y="144" font-size="11" fill="#D97706">h = 0,5 m</text><text x="180" y="195" font-size="11" fill="#486581">2 m</text><text x="365" y="195" font-size="11" fill="#486581">2 m</text>` : ""}
        `;
        break;
      case "3-6":
        body = `
          <polygon points="115,245 205,95 435,95 435,112 218,112 135,245" fill="#CBD5E1" stroke="#334E68" stroke-width="1.8"/>
          <line x1="90" y1="245" x2="170" y2="245" stroke="#102A43" stroke-width="3"/>
          <text x="102" y="264" font-size="12" font-weight="700">Ngàm A</text>
          ${vec(280, 38, 280, 95, "blue", "200N", 268, 30)}
          ${vec(355, 38, 355, 95, "blue", "200N", 343, 30)}
          ${vec(430, 38, 430, 95, "blue", "200N", 418, 30)}
          ${vec(435, 103, 505, 143, "blue", "400 N (30\u00B0)", 485, 162)}
          ${fbd ? vec(125, 245, 55, 245, "red", "Ax=346N", 40, 232) + vec(125, 245, 125, 165, "red", "Ay=800N", 65, 175) + coupleArc(125, 245, false, "MA = 3,90 kN\u00B7m") : ""}
          ${hints ? `<text x="155" y="232" font-size="11" fill="#D97706">60\u00B0 | L=3m</text>` : ""}
        `;
        break;
      case "3-7":
        body = `
          <rect x="90" y="185" width="380" height="22" fill="#E2E8F0" stroke="#334E68" stroke-width="1.8"/>
          ${pinIcon(95, 207, "A")}
          <circle cx="215" cy="55" r="14" fill="#CBD5E1" stroke="#334E68" stroke-width="2"/><text x="234" y="58" font-size="12" font-weight="700">C</text>
          <line x1="204" y1="55" x2="204" y2="185" stroke="#1D4ED8" stroke-width="2"/>
          <line x1="224" y1="65" x2="465" y2="185" stroke="#1D4ED8" stroke-width="2"/>
          <text x="192" y="176" font-size="11.5" font-weight="700">D</text><text x="468" y="178" font-size="11.5" font-weight="700">B</text>
          ${vec(340, 207, 340, 272, "blue", "300 lb", 348, 262)}
          ${coupleArc(465, 196, true, "600 lb\u00B7ft CW")}
          ${fbd ? vec(204, 185, 204, 115, "red", "T=268", 162, 122) + vec(465, 185, 400, 152, "red", "T=268", 385, 140) + vec(95, 196, 160, 196, "teal", "Ax=214", 125, 178) + vec(95, 207, 95, 268, "teal", "Ay=129", 52, 262) : ""}
        `;
        break;
      case "3-8":
        body = `
          <line x1="55" y1="115" x2="175" y2="185" stroke="#627D98" stroke-width="3"/>
          <text x="125" y="176" font-size="11.5" font-weight="700" fill="#486581">Dốc 30\u00B0</text>
          <path d="M 110 135 L 405 135 L 405 220" fill="none" stroke="#334E68" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="110" cy="135" r="8" fill="#E2E8F0" stroke="#102A43" stroke-width="2"/><text x="90" y="122" font-size="12" font-weight="700">A</text>
          ${pinIcon(405, 222, "B")}
          ${coupleArc(300, 135, false, "800 lb\u00B7ft CCW")}
          ${vec(440, 60, 405, 135, "blue", "390 lb", 446, 75)}
          ${fbd ? vec(110, 135, 150, 66, "red", "NA = 105 lb", 156, 72) + vec(405, 222, 470, 222, "teal", "Bx=97,4", 460, 212) + vec(405, 222, 405, 152, "teal", "By=269", 412, 168) : ""}
          ${hints ? slopeTri(418, 108, 15, -36, "5", "12", "13") : ""}
        `;
        break;
      case "3-9":
        body = `
          <line x1="120" y1="30" x2="120" y2="275" stroke="#627D98" stroke-width="4"/>
          <line x1="120" y1="245" x2="365" y2="105" stroke="#334E68" stroke-width="8" stroke-linecap="round"/>
          <line x1="120" y1="45" x2="365" y2="105" stroke="#1D4ED8" stroke-width="2"/>
          <circle cx="120" cy="245" r="5" fill="#102A43"/><text x="128" y="258" font-size="12" font-weight="700">A</text>
          <circle cx="268" cy="160" r="4" fill="#102A43"/><text x="274" y="154" font-size="12" font-weight="700">D</text>
          <circle cx="365" cy="105" r="4" fill="#102A43"/><text x="374" y="106" font-size="12" font-weight="700">B</text>
          ${vec(268, 160, 268, 240, "blue", "F1 = 800 N", 210, 232)}
          ${vec(365, 105, 365, 185, "blue", "F2 = 350 N", 372, 178)}
          ${fbd ? vec(365, 105, 285, 85, "red", "TCB = 782 N", 242, 72) + vec(120, 245, 195, 245, "teal", "Ax=625N", 168, 264) + vec(120, 245, 120, 170, "teal", "Ay=681N", 58, 175) : ""}
          ${hints ? slopeTri(220, 69, 32, 24, "4", "3", "5") : ""}
        `;
        break;
      case "3-10":
        body = `
          <polyline points="120,85 280,85 375,245" fill="none" stroke="#334E68" stroke-width="10" stroke-linejoin="round"/>
          ${rollerIcon(120, 88, "A")}
          ${pinIcon(375, 245, "B")}
          ${vec(200, 25, 200, 82, "blue", "10 kN", 208, 42)}
          ${vec(395, 145, 342, 182, "blue", "6 kN (\u22A5 thanh)", 400, 148)}
          ${fbd ? vec(120, 85, 120, 25, "red", "NA = 8,00 kN", 46, 36) + vec(375, 245, 445, 245, "teal", "Bx=5,20", 436, 235) + vec(375, 245, 375, 180, "teal", "By=5,00", 384, 192) : ""}
          ${hints ? `<text x="318" y="232" font-size="11.5" font-weight="700" fill="#D97706">60\u00B0 | d=0,4m</text>` : ""}
        `;
        break;

      /* === CHƯƠNG 5 === */
      case "C5-1":
      case "C5-2":
      case "C5-3":
      case "C5-4":
        body = `
          <rect x="45" y="40" width="470" height="220" rx="8" fill="#FFFFFF" stroke="#BCCCDC"/>
          ${axesBase(110, 205, "t (s)", id === "C5-1" ? "v(t)" : id === "C5-2" ? "v(t)" : "Quỹ đạo 3D")}
          ${id === "C5-1"
            ? `<path d="M 110 205 Q 190 265 260 205 T 390 65" fill="none" stroke="#1D4ED8" stroke-width="2.5"/>
               <circle cx="260" cy="205" r="4.5" fill="#D97706"/><text x="242" y="192" font-size="11.5" font-weight="700" fill="#D97706">t=6s (v=0)</text>
               <text x="305" y="95" font-size="12" font-weight="700" fill="#0F766E">Vị trí s(11) = 80,7 m</text>`
            : id === "C5-2"
            ? `<path d="M 110 75 Q 230 85 280 205" fill="none" stroke="#1D4ED8" stroke-width="2.5"/>
               <circle cx="110" cy="75" r="4" fill="#1D4ED8"/><text x="118" y="74" font-size="11.5" font-weight="700">v0 = 27 m/s</text>
               <circle cx="280" cy="205" r="4.5" fill="#0F766E"/><text x="285" y="198" font-size="11.5" font-weight="700" fill="#0F766E">Dừng: t=3s, s=54,0m</text>`
            : `<path d="M 120 190 Q 250 110 410 85" fill="none" stroke="#1D4ED8" stroke-width="2.5" stroke-dasharray="5 3"/>
               <circle cx="120" cy="190" r="4.5" fill="#102A43"/><text x="125" y="205" font-size="11.5">${id === "C5-3" ? "r0 = (3, 2, 5) ft" : "r0 = (0, 0, 0)"}</text>
               <circle cx="410" cy="85" r="5" fill="#0F766E"/><text x="305" y="72" font-size="12" font-weight="700" fill="#0F766E">${id === "C5-3" ? "t=1s: (5,67; 2,00; 6,00) ft" : "t=2s: (42,7; 16,0; 14,0) m"}</text>`
          }
        `;
        break;
      case "C5-5":
        body = `
          ${axesBase(120, 240, "x (m)", "y (m)")}
          <path d="M 120 190 Q 150 90 360 45" fill="none" stroke="#1D4ED8" stroke-width="2.5"/>
          <circle cx="120" cy="190" r="4" fill="#102A43"/><text x="72" y="194" font-size="11.5">y=40m</text>
          <circle cx="240" cy="92" r="5" fill="#DC2626"/><text x="178" y="84" font-size="12" font-weight="700" fill="#DC2626">y = 80 m</text>
          ${fbd ? vec(240, 92, 300, 92, "teal", "vx=90", 295, 108) + vec(240, 92, 240, 28, "teal", "vy=180", 184, 42) + vec(240, 92, 300, 28, "red", "v=201 m/s", 306, 36) : ""}
          ${hints ? `<text x="280" y="175" font-size="12" font-weight="700" fill="#1D4ED8">(y - 40)\u00B2 = 160x</text><text x="280" y="196" font-size="11.5" fill="#D97706">ax = 405 m/s\u00B2, ay = 0</text>` : ""}
        `;
        break;
      case "C5-6":
        body = `
          <line x1="60" y1="245" x2="470" y2="245" stroke="#486581" stroke-width="2"/>
          <rect x="420" y="45" width="24" height="200" fill="#CBD5E1" stroke="#334E68" stroke-width="1.5"/>
          <circle cx="110" cy="215" r="5" fill="#102A43"/><text x="72" y="218" font-size="11.5">C(0,3)</text>
          <path d="M 110 215 Q 260 65 420 118" fill="none" stroke="#1D4ED8" stroke-width="2.5" stroke-dasharray="5 3"/>
          <circle cx="420" cy="118" r="5" fill="#0F766E"/><text x="348" y="110" font-size="12" font-weight="700" fill="#0F766E">h = 12,9 ft</text>
          ${vec(110, 215, 190, 148, "blue", "vC=48 ft/s (40\u00B0)", 135, 138)}
          ${hints ? `<text x="245" y="264" font-size="11.5" font-weight="700" fill="#D97706">x = 15 ft | Dùng g = 32,2 ft/s\u00B2</text>` : ""}
        `;
        break;
      case "C5-7":
      case "C5-8":
        body = `
          <path d="M 90 250 Q 170 90 360 55" fill="none" stroke="#1D4ED8" stroke-width="2.5"/>
          <circle cx="195" cy="128" r="5.5" fill="#102A43"/>
          ${vec(195, 128, 285, 62, "blue", id === "C5-7" ? "v = 400 ft/s (+t)" : "v = 20 m/s (+t)", 270, 52)}
          ${axes ? vec(195, 128, 260, 218, "teal", "+n (về tâm)", 265, 224, true) : ""}
          ${vec(195, 128, 305, 132, "red", id === "C5-7" ? "a = 70 ft/s\u00B2 (60\u00B0)" : "a = 14 m/s\u00B2 (75\u00B0)", 312, 136)}
          ${hints ? `<text x="245" y="112" font-size="11.5" font-weight="700" fill="#D97706">${id === "C5-7" ? "60\u00B0 | \u03C1 = 2640 ft" : "75\u00B0 | \u03C1 = 29,6 m"}</text>` : ""}
        `;
        break;
      case "C5-9":
        body = `
          <path d="M 105 245 A 175 175 0 0 1 455 245" fill="none" stroke="#CBD5E1" stroke-width="26"/>
          <path d="M 105 245 A 175 175 0 0 1 455 245" fill="none" stroke="#1D4ED8" stroke-width="2" stroke-dasharray="5 3"/>
          <rect x="264" y="60" width="32" height="18" rx="4" fill="#DC2626"/>
          ${vec(296, 69, 375, 69, "blue", "v = 20 m/s (+t)", 340, 54)}
          ${fbd ? vec(280, 69, 280, 145, "teal", "an = 1,33 m/s\u00B2 (+n)", 290, 142) + vec(280, 69, 355, 69, "amber", "at = 4,00", 300, 90) : ""}
          <text x="280" y="250" text-anchor="middle" font-size="12" font-weight="700" fill="#486581">\u03C1 = 300 m | a = 4,22 m/s\u00B2</text>
        `;
        break;

      /* === CHƯƠNG 6 === */
      case "6-1":
        body = `
          <circle cx="230" cy="150" r="85" fill="#EFF6FF" stroke="#1D4ED8" stroke-width="2.5"/>
          <circle cx="230" cy="150" r="5" fill="#102A43"/><text x="214" y="146" font-size="12" font-weight="700">O</text>
          <line x1="230" y1="150" x2="315" y2="150" stroke="#486581" stroke-width="1.8"/>
          <circle cx="315" cy="150" r="5" fill="#DC2626"/><text x="324" y="154" font-size="12" font-weight="700">P (r=0,25m)</text>
          ${coupleArc(230, 150, false, "\u03C9=14 rad/s, \u03B1=3")}
          ${fbd ? vec(315, 150, 315, 75, "blue", "vP = 3,50 m/s", 322, 82) + vec(315, 150, 240, 150, "red", "an=49,0", 242, 168) + vec(315, 150, 315, 118, "amber", "at=0,75", 325, 122) : ""}
        `;
        break;
      case "6-2":
        body = `
          <circle cx="155" cy="150" r="36" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2.2"/>
          <text x="155" y="154" text-anchor="middle" font-size="12" font-weight="700">A</text>
          <circle cx="281" cy="150" r="90" fill="#F0FDFA" stroke="#0F766E" stroke-width="2.2"/>
          <circle cx="281" cy="150" r="54" fill="#FFFFFF" stroke="#486581" stroke-width="1.8" stroke-dasharray="4 3"/>
          <text x="281" y="145" text-anchor="middle" font-size="12" font-weight="700">B (rB=0,25)</text>
          <text x="281" y="162" text-anchor="middle" font-size="11" fill="#486581">Trống C (rC=0,15)</text>
          <line x1="335" y1="150" x2="335" y2="235" stroke="#102A43" stroke-width="2"/>
          <rect x="318" y="235" width="34" height="30" fill="#FDE68A" stroke="#D97706" stroke-width="1.6"/>
          <text x="335" y="255" text-anchor="middle" font-size="12" font-weight="700">M</text>
          ${fbd ? vec(335, 235, 335, 180, "red", "vM=0,720; aM=0,240", 345, 210) : ""}
        `;
        break;
      case "6-3":
        body = `
          <line x1="70" y1="240" x2="490" y2="240" stroke="#334E68" stroke-width="2.5"/>
          <circle cx="270" cy="145" r="95" fill="#EFF6FF" stroke="#1D4ED8" stroke-width="2.4"/>
          <circle cx="270" cy="145" r="4" fill="#102A43"/><text x="255" y="140" font-size="12" font-weight="700">O</text>
          <circle cx="270" cy="50" r="4.5" fill="#102A43"/><text x="258" y="40" font-size="12" font-weight="700">A</text>
          <circle cx="270" cy="240" r="4.5" fill="#0F766E"/><text x="256" y="260" font-size="12" font-weight="700" fill="#0F766E">C (IC)</text>
          <circle cx="365" cy="145" r="4.5" fill="#102A43"/><text x="374" y="142" font-size="12" font-weight="700">B</text>
          ${vec(270, 145, 345, 145, "blue", "vO = 3 m/s", 295, 134)}
          ${fbd ? vec(270, 50, 390, 50, "red", "vA = 6,00 m/s", 345, 38) + vec(270, 240, 270, 175, "teal", "aC = 30,0 m/s\u00B2 (vC=0)", 278, 200) + vec(365, 145, 420, 200, "amber", "vB = 4,24", 418, 214) : ""}
        `;
        break;
      case "6-4":
      case "6-6":
        body = `
          <line x1="120" y1="35" x2="120" y2="245" stroke="#334E68" stroke-width="3"/>
          <line x1="120" y1="245" x2="450" y2="245" stroke="#334E68" stroke-width="3"/>
          <line x1="120" y1="125" x2="328" y2="245" stroke="#1D4ED8" stroke-width="7" stroke-linecap="round"/>
          <circle cx="120" cy="125" r="5" fill="#FFFFFF" stroke="#102A43" stroke-width="2"/><text x="98" y="128" font-size="12" font-weight="700">A</text>
          <circle cx="224" cy="185" r="4" fill="#FFFFFF"/><text x="208" y="198" font-size="12" font-weight="700" fill="#D97706">M</text>
          <circle cx="328" cy="245" r="5" fill="#FFFFFF" stroke="#102A43" stroke-width="2"/><text x="325" y="264" font-size="12" font-weight="700">B</text>
          ${vec(328, 245, 420, 245, "blue", "vB = 4 m/s", 375, 233)}
          ${axes ? `<line x1="120" y1="125" x2="328" y2="125" stroke="#0F766E" stroke-dasharray="5 3" stroke-width="1.8"/>
                    <line x1="328" y1="245" x2="328" y2="125" stroke="#0F766E" stroke-dasharray="5 3" stroke-width="1.8"/>
                    <circle cx="328" cy="125" r="5.5" fill="#0F766E"/>
                    <text x="336" y="122" font-size="12.5" font-weight="700" fill="#0F766E">Tâm I (\u221A3, 1)</text>` : ""}
          ${fbd ? vec(120, 125, 120, 215, "red", id === "6-4" ? "vA=6,93" : "aA=64,0", 56, 200) : ""}
          ${hints ? `<text x="255" y="236" font-size="11.5" font-weight="700" fill="#D97706">30\u00B0 | L = 2 m</text>` : ""}
        `;
        break;
      case "6-5":
        body = `
          <line x1="110" y1="215" x2="470" y2="215" stroke="#627D98" stroke-dasharray="5 3" stroke-width="1.8"/>
          <line x1="160" y1="215" x2="160" y2="105" stroke="#1D4ED8" stroke-width="6" stroke-linecap="round"/>
          <line x1="160" y1="105" x2="395" y2="215" stroke="#0F766E" stroke-width="5" stroke-linecap="round"/>
          <rect x="378" y="198" width="34" height="34" fill="#E2E8F0" stroke="#334E68" stroke-width="2"/>
          <circle cx="160" cy="215" r="4.5" fill="#102A43"/><text x="142" y="232" font-size="12" font-weight="700">O</text>
          <circle cx="160" cy="105" r="4.5" fill="#102A43"/><text x="166" y="98" font-size="12" font-weight="700">A</text>
          <text x="418" y="220" font-size="12" font-weight="700">B</text>
          ${vec(160, 105, 80, 105, "red", "vA = 2,00 m/s", 55, 92)}
          ${fbd ? vec(378, 215, 298, 215, "red", "vB = 2,00 m/s (\u03C9AB=0)", 250, 242) : ""}
          ${axes ? `<line x1="160" y1="40" x2="160" y2="265" stroke="#D97706" stroke-dasharray="4 3"/>
                    <line x1="395" y1="40" x2="395" y2="265" stroke="#D97706" stroke-dasharray="4 3"/>
                    <text x="275" y="55" text-anchor="middle" font-size="12" font-weight="700" fill="#D97706">2 đường \u22A5 song song \u21D2 Tâm I ở \u221E</text>` : ""}
        `;
        break;
      case "6-7":
        body = `
          <line x1="120" y1="185" x2="450" y2="185" stroke="#94A3B8" stroke-width="14" stroke-linecap="round"/>
          <circle cx="120" cy="185" r="6" fill="#102A43"/><text x="102" y="206" font-size="12" font-weight="700">O</text>
          <rect x="275" y="171" width="32" height="28" rx="4" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2"/>
          <text x="291" y="190" text-anchor="middle" font-size="12" font-weight="700" fill="#1D4ED8">M</text>
          ${coupleArc(120, 185, false, "\u03C9=4 CCW, \u03B1=2")}
          ${vec(307, 185, 395, 185, "blue", "vr = 1,5; ar = 3", 335, 206)}
          ${axes ? `<text x="455" y="189" font-size="12" font-weight="700" fill="#486581">+er</text>
                    <line x1="291" y1="171" x2="291" y2="45" stroke="#627D98" stroke-dasharray="4 3" marker-end="url(#arr-dark)"/>
                    <text x="298" y="50" font-size="12" font-weight="700" fill="#486581">+e\u03B8</text>` : ""}
          ${fbd ? vec(275, 185, 190, 185, "red", "aen=8,00", 190, 168) + vec(291, 171, 291, 70, "amber", "aC = 12,0 (+e\u03B8)", 300, 96) : ""}
        `;
        break;
      case "6-8":
        body = `
          <circle cx="260" cy="150" r="115" fill="#F8FAFC" stroke="#486581" stroke-width="2"/>
          <line x1="260" y1="150" x2="375" y2="150" stroke="#94A3B8" stroke-width="10"/>
          <circle cx="260" cy="150" r="5" fill="#102A43"/><text x="242" y="145" font-size="12" font-weight="700">O</text>
          <circle cx="345" cy="150" r="8" fill="#DC2626"/><text x="342" y="175" font-size="12" font-weight="700" fill="#DC2626">P (r=0,4m)</text>
          ${coupleArc(260, 150, true, "\u03C9 = 5 CW")}
          ${vec(337, 150, 275, 150, "blue", "vr = 2 m/s (vào O)", 272, 134)}
          ${fbd ? vec(345, 150, 345, 55, "amber", "aC = +20,0 j (xoay CW 90\u00B0)", 352, 76) + vec(345, 150, 345, 225, "teal", "ve = -2,00 j", 352, 222) : ""}
          ${axes ? `<text x="382" y="154" font-size="12" font-weight="700" fill="#486581">+er (i)</text>` : ""}
        `;
        break;
      default:
        body = `<text x="280" y="150" text-anchor="middle" font-size="14" fill="#486581">Sơ đồ kỹ thuật bài ${id}</text>`;
    }

    return `<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sơ đồ kỹ thuật bài ${id}">${DEFS}${body}</svg>`;
  }

  function renderSupportSvg(type) {
    const map = {
      cable: `<line x1="20" y1="65" x2="70" y2="25" stroke="#334E68" stroke-width="2.5"/><line x1="70" y1="25" x2="105" y2="12" stroke="#1D4ED8" stroke-width="2" stroke-dasharray="4 2"/><text x="95" y="45" font-size="11" font-weight="700" fill="#1D4ED8">T (1 ẩn)</text>`,
      link: `<line x1="25" y1="65" x2="95" y2="25" stroke="#1D4ED8" stroke-width="5" stroke-linecap="round"/><circle cx="25" cy="65" r="4" fill="#FFF" stroke="#102A43" stroke-width="1.5"/><circle cx="95" cy="25" r="4" fill="#FFF" stroke="#102A43" stroke-width="1.5"/><text x="72" y="65" font-size="11" font-weight="700" fill="#1D4ED8">F (1 ẩn)</text>`,
      roller: `<circle cx="60" cy="52" r="12" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2"/><line x1="25" y1="66" x2="95" y2="66" stroke="#334E68" stroke-width="2.5"/><text x="60" y="25" text-anchor="middle" font-size="11" font-weight="700" fill="#1D4ED8">N \u22A5 mặt (1 ẩn)</text>`,
      pin: `<polygon points="60,28 45,58 75,58" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2"/><line x1="35" y1="58" x2="85" y2="58" stroke="#334E68" stroke-width="2.5"/><circle cx="60" cy="28" r="4" fill="#FFF" stroke="#102A43" stroke-width="1.5"/><text x="60" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="#1D4ED8">Fx, Fy (2 ẩn)</text>`,
      fixed2d: `<rect x="25" y="18" width="14" height="54" fill="#94A3B8"/><rect x="39" y="37" width="60" height="16" fill="#CBD5E1" stroke="#334E68" stroke-width="1.5"/><text x="68" y="74" text-anchor="middle" font-size="11" font-weight="700" fill="#D97706">Fx, Fy, M (3 ẩn)</text>`,
      fixed3d: `<rect x="22" y="16" width="18" height="58" fill="#64748B"/><rect x="40" y="36" width="62" height="18" fill="#CBD5E1" stroke="#102A43" stroke-width="1.5"/><text x="68" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="#B91C1C">3 F + 3 M (6 ẩn)</text>`
    };
    const inner = map[type] || `<rect x="28" y="24" width="64" height="40" rx="6" fill="#EFF6FF" stroke="#1D4ED8" stroke-width="1.6"/><text x="60" y="48" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1D4ED8">${type.toUpperCase()}</text>`;
    return `<svg width="150" height="84" viewBox="0 0 130 86" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
  }

  window.TLU_SVG = {
    renderProblemSvg: drawDiagram,
    renderSupportSvg: renderSupportSvg
  };
})();
