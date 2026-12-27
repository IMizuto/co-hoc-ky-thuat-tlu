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

  const dimLine = (x1, y1, x2, y2, label, lx, ly, color = "#627D98") => {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    const nx = (-dy / len) * 5;
    const ny = (dx / len) * 5;
    const tx = lx !== undefined ? lx : (x1 + x2) / 2;
    const ty = ly !== undefined ? ly : (y1 + y2) / 2 - 4;
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="1.2" stroke-dasharray="3 2"/>
            <line x1="${x1 - nx}" y1="${y1 - ny}" x2="${x1 + nx}" y2="${y1 + ny}" stroke="${color}" stroke-width="1.3"/>
            <line x1="${x2 - nx}" y1="${y2 - ny}" x2="${x2 + nx}" y2="${y2 + ny}" stroke="${color}" stroke-width="1.3"/>
            ${label ? `<text x="${tx}" y="${ty}" text-anchor="middle" font-size="10.5" font-weight="700" fill="${color}">${label}</text>` : ""}`;
  };

  const pivotRing = (cx, cy, label, lx, ly) => `
    <circle cx="${cx}" cy="${cy}" r="12" fill="none" stroke="#0F766E" stroke-width="1.8" stroke-dasharray="3 2"/>
    <circle cx="${cx}" cy="${cy}" r="3.2" fill="#0F766E"/>
    ${label ? `<text x="${lx !== undefined ? lx : cx}" y="${ly !== undefined ? ly : cy + 28}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0F766E">${label}</text>` : ""}
  `;

  const axesMini = (ox, oy, labelX = "x", labelY = "y") => `
    <line x1="${ox - 32}" y1="${oy}" x2="${ox + 58}" y2="${oy}" stroke="#627D98" stroke-width="1.2" stroke-dasharray="3 2" marker-end="url(#arr-dark)"/>
    <line x1="${ox}" y1="${oy + 30}" x2="${ox}" y2="${oy - 48}" stroke="#627D98" stroke-width="1.2" stroke-dasharray="3 2" marker-end="url(#arr-dark)"/>
    <text x="${ox + 63}" y="${oy + 4}" font-size="11" font-weight="700" fill="#486581">${labelX}</text>
    <text x="${ox + 5}" y="${oy - 47}" font-size="11" font-weight="700" fill="#486581">${labelY}</text>
  `;

  const angleArc = (cx, cy, r, degStart, degEnd, color, label, lx, ly, dashed) => {
    const map = { blue: "#1D4ED8", red: "#DC2626", amber: "#D97706", teal: "#0F766E", dark: "#102A43" };
    const c = map[color] || "#1D4ED8";
    const sRad = (degStart * Math.PI) / 180;
    const eRad = (degEnd * Math.PI) / 180;
    const x1 = +(cx + r * Math.cos(sRad)).toFixed(2);
    const y1 = +(cy - r * Math.sin(sRad)).toFixed(2);
    const x2 = +(cx + r * Math.cos(eRad)).toFixed(2);
    const y2 = +(cy - r * Math.sin(eRad)).toFixed(2);
    const sweepFlag = degEnd >= degStart ? 0 : 1;
    const largeArc = Math.abs(degEnd - degStart) > 180 ? 1 : 0;
    const dash = dashed ? 'stroke-dasharray="4 3"' : "";
    const marker = map[color] ? color : "blue";
    const txt = label
      ? `<text x="${lx !== undefined ? lx : cx + (r + 14) * Math.cos(((degStart + degEnd) / 2) * Math.PI / 180)}" y="${ly !== undefined ? ly : cy - (r + 14) * Math.sin(((degStart + degEnd) / 2) * Math.PI / 180)}" text-anchor="middle" font-size="11" font-weight="700" fill="${c}">${label}</text>`
      : "";
    return `<path d="M ${x1} ${y1} A ${r} ${r} 0 ${largeArc} ${sweepFlag} ${x2} ${y2}" fill="none" stroke="${c}" stroke-width="1.8" ${dash} marker-end="url(#arr-${marker})"/>${txt}`;
  };

  const stepSvgWrap = (svgId, ariaLabel, body, height = 240) =>
    `<svg viewBox="0 0 560 ${height}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${ariaLabel}" data-step-svg="${svgId}">${DEFS}${body}</svg>`;

  const noteBox = (title, lines) => {
    const gap = lines.length >= 9 ? 18 : 20;
    const rows = lines
      .map((item, i) => {
        const obj = typeof item === "string" ? { t: item } : item;
        const fill = obj.c || "#334E68";
        const weight = obj.b ? "700" : "400";
        return `<text x="352" y="${62 + i * gap}" font-size="10.4" font-weight="${weight}" fill="${fill}">${obj.t}</text>`;
      })
      .join("");
    return `<rect x="342" y="16" width="206" height="218" rx="8" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.2"/>
            <text x="352" y="36" font-size="11.2" font-weight="700" fill="#1D4ED8">${title}</text>
            <line x1="352" y1="44" x2="538" y2="44" stroke="#E2E8F0" stroke-width="1"/>
            ${rows}`;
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
          <line x1="280" y1="70" x2="425" y2="154" stroke="#1D4ED8" stroke-width="1.8" stroke-dasharray="5 3"/>
          <text x="415" y="176" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1D4ED8">trục u (30\u00B0 ngang)</text>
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
          ${hints ? `<polygon points="234,109 208,109 208,83" fill="#FEF3C7" stroke="#D97706" stroke-width="1.3"/>
                     <text x="221" y="121" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400E">1</text>
                     <text x="199" y="99" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400E">1</text>
                     <text x="228" y="88" font-size="10.5" font-weight="700" fill="#92400E">\u221A2</text>
                     <text x="242" y="190" font-size="11" fill="#334E68">60\u00B0</text>` : ""}
          ${fbd ? vec(270, 145, 155, 192, "red", "FR = 111 lb (202\u00B0)", 88, 178) : ""}
        `;
        break;
      case "2-4":
        body = `
          ${axes ? axesBase(250, 175) : `<line x1="90" y1="175" x2="440" y2="175" stroke="#CBD5E1"/><line x1="250" y1="25" x2="250" y2="260" stroke="#CBD5E1"/>`}
          <line x1="250" y1="175" x2="410" y2="83" stroke="#0F766E" stroke-width="2" stroke-dasharray="5 3" marker-end="url(#arr-teal)"/>
          <text x="418" y="76" font-size="11.5" font-weight="700" fill="#0F766E">trục x' (30\u00B0)</text>
          ${vec(250, 175, 405, 118, "blue", "F1 = 300 N", 408, 124)}
          ${vec(250, 175, 250, 50, "blue", "F2 = 200 N", 168, 56)}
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
          ${vec(330, 115, 250, 115, "blue", "200 lb", 274, 102)}
          ${vec(160, 185, 240, 185, "blue", "200 lb", 190, 204)}
          <line x1="335" y1="115" x2="395" y2="115" stroke="#94A3B8" stroke-width="1" stroke-dasharray="3 2"/>
          <line x1="395" y1="185" x2="455" y2="185" stroke="#94A3B8" stroke-width="1" stroke-dasharray="3 2"/>
          ${vec(395, 115, 335, 80, "red", "\u2212F = 139 lb", 268, 72)}
          ${vec(395, 185, 455, 220, "red", "F = 139 lb", 442, 242)}
          ${hints ? `<text x="344" y="109" font-size="10.5" font-weight="700" fill="#92400E">30\u00B0</text>
                     <text x="430" y="198" font-size="10.5" font-weight="700" fill="#92400E">30\u00B0</text>
                     <text x="98" y="154" font-size="11.2" fill="#486581">d1 = 1,5 ft</text>
                     <text x="322" y="154" font-size="11.2" fill="#486581">d2 = 1,25 ft</text>` : ""}
          ${fbd ? coupleArc(236, 150, false, "MR = 450 lb\u00B7ft CCW") : ""}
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
          <line x1="120" y1="52" x2="210" y2="145" stroke="#334E68" stroke-width="2.5"/>
          <line x1="210" y1="145" x2="355" y2="210" stroke="#334E68" stroke-width="2.5"/>
          <line x1="355" y1="210" x2="465" y2="142" stroke="#334E68" stroke-width="2.5"/>
          <circle cx="210" cy="145" r="5" fill="#102A43"/><text x="217" y="138" font-size="12" font-weight="700">B</text>
          <circle cx="355" cy="210" r="5" fill="#102A43"/><text x="342" y="226" font-size="12" font-weight="700">C</text>
          <polygon points="190,242 230,242 218,208 202,208" fill="#FDE68A" stroke="#D97706" stroke-width="1.5"/>
          <text x="210" y="232" text-anchor="middle" font-size="10" font-weight="700" fill="#92400E">4 kg</text>
          <line x1="210" y1="145" x2="210" y2="208" stroke="#334E68" stroke-width="2"/>
          ${vec(355, 210, 355, 272, "blue", "F = 39,2 N", 363, 266)}
          ${fbd
            ? vec(210, 145, 162, 95, "red", "TBA = 68,0 N", 72, 92)
              + vec(210, 145, 286, 179, "red", "TBC = 39,2 N", 282, 162)
              + vec(355, 210, 422, 168, "teal", "TCD = 39,2 N", 424, 186)
              + vec(210, 145, 210, 198, "amber", "W = 39,24 N", 122, 192)
            : ""}
          ${axes
            ? axesMini(210, 145)
              + `<rect x="305" y="18" width="235" height="28" rx="6" fill="#F0FDFA" stroke="#99F6E4"/>
                 <text x="422" y="36" text-anchor="middle" font-size="11" font-weight="700" fill="#0F766E">1) Giải nút B (2 ẩn) \u2192 2) Nút C</text>`
            : ""}
          ${hints
            ? `<line x1="145" y1="145" x2="270" y2="145" stroke="#D97706" stroke-width="1.2" stroke-dasharray="3 2"/>
               <line x1="295" y1="210" x2="425" y2="210" stroke="#D97706" stroke-width="1.2" stroke-dasharray="3 2"/>
               <path d="M 183 145 A 27 27 0 0 1 191 126" fill="none" stroke="#D97706" stroke-width="1.4"/>
               <text x="163" y="131" font-size="11" font-weight="700" fill="#B45309">60\u00B0</text>
               <text x="242" y="160" font-size="11" font-weight="700" fill="#B45309">30\u00B0</text>
               <text x="312" y="204" font-size="11" font-weight="700" fill="#B45309">30\u00B0</text>
               <text x="386" y="204" font-size="11" font-weight="700" fill="#B45309">30\u00B0</text>
               <text x="210" y="276" text-anchor="middle" font-size="11" font-weight="700" fill="#92400E">Góc giữa BA và BC = 180\u00B0 \u2212 60\u00B0 \u2212 30\u00B0 = 90\u00B0</text>`
            : ""}
        `;
        break;
      case "3-2":
        body = `
          <line x1="100" y1="95" x2="210" y2="95" stroke="#334E68" stroke-width="2.4"/>
          <line x1="210" y1="95" x2="340" y2="38" stroke="#334E68" stroke-width="2.4"/>
          <line x1="210" y1="95" x2="270" y2="178" stroke="#334E68" stroke-width="2.4"/>
          <line x1="270" y1="178" x2="405" y2="178" stroke="#334E68" stroke-width="2.4"/>
          <rect x="255" y="220" width="30" height="54" rx="3" fill="#475569"/>
          <text x="270" y="252" text-anchor="middle" font-size="10" font-weight="700" fill="#FFFFFF">30kg</text>
          <line x1="270" y1="178" x2="270" y2="220" stroke="#334E68" stroke-width="2"/>
          <circle cx="270" cy="178" r="4.5" fill="#102A43"/><text x="277" y="169" font-size="12" font-weight="700">A</text>
          <circle cx="210" cy="95" r="4.5" fill="#102A43"/><text x="198" y="83" font-size="12" font-weight="700">B</text>
          <text x="86" y="99" font-size="11" font-weight="700" fill="#486581">C</text>
          <text x="346" y="42" font-size="11" font-weight="700" fill="#486581">D</text>
          <text x="411" y="182" font-size="11" font-weight="700" fill="#486581">E</text>
          <text x="252" y="212" font-size="10.5" font-weight="700" fill="#486581">F</text>
          ${fbd
            ? vec(270, 178, 228, 120, "red", "TAB = 340 N", 136, 134)
              + vec(270, 178, 355, 178, "red", "TAE = 170 N", 342, 166)
              + vec(270, 178, 270, 218, "amber", "TAF = 294 N", 280, 210)
              + vec(210, 95, 294, 58, "teal", "TBD = 491 N", 206, 40)
              + vec(210, 95, 128, 95, "teal", "TBC = 562 N", 64, 80)
            : ""}
          ${axes
            ? axesMini(270, 178)
              + `<rect x="20" y="232" width="195" height="28" rx="6" fill="#F0FDFA" stroke="#99F6E4"/>
                 <text x="117" y="250" text-anchor="middle" font-size="11" font-weight="700" fill="#0F766E">Giải nút A trước (2 ẩn)</text>`
            : ""}
          ${hints
            ? `<line x1="205" y1="178" x2="270" y2="178" stroke="#D97706" stroke-width="1.2" stroke-dasharray="3 2"/>
               <path d="M 244 178 A 26 26 0 0 1 255 157" fill="none" stroke="#D97706" stroke-width="1.4"/>
               <text x="220" y="167" font-size="11" font-weight="700" fill="#B45309">60\u00B0</text>
               ${slopeTri(266, 70, 32, -18, "4", "3", "5")}
               <text x="270" y="291" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400E">W = 30 \u00D7 9,81 = 294,3 N \u21D2 TAF = 294 N</text>`
            : ""}
        `;
        break;
      case "3-3":
        body = `
          <circle cx="155" cy="68" r="16" fill="#CBD5E1" stroke="#334E68" stroke-width="2"/>
          <text x="155" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#102A43">B</text>
          <line x1="139" y1="68" x2="139" y2="230" stroke="#334E68" stroke-width="2.2"/>
          <line x1="168" y1="58" x2="280" y2="194" stroke="#334E68" stroke-width="2.2"/>
          <line x1="280" y1="194" x2="430" y2="112" stroke="#334E68" stroke-width="2.2"/>
          <rect x="267" y="224" width="26" height="54" rx="2" fill="#D97706"/>
          <line x1="280" y1="194" x2="280" y2="224" stroke="#334E68" stroke-width="2"/>
          <circle cx="280" cy="194" r="4.5" fill="#102A43"/><text x="289" y="210" font-size="12" font-weight="700">A</text>
          <text x="435" y="114" font-size="11.5" font-weight="700" fill="#486581">C</text>
          ${vec(139, 148, 139, 232, "blue", "P = 349 lb", 58, 224)}
          ${fbd
            ? vec(280, 194, 226, 128, "red", "TAB = P", 162, 136)
              + vec(280, 194, 362, 149, "teal", "TAC = 242 lb", 358, 136)
              + vec(280, 194, 280, 268, "amber", "400 lb", 290, 262)
            : ""}
          ${axes
            ? axesMini(280, 194)
              + `<rect x="330" y="18" width="210" height="28" rx="6" fill="#F0FDFA" stroke="#99F6E4"/>
                 <text x="435" y="36" text-anchor="middle" font-size="11" font-weight="700" fill="#0F766E">Nút A (2 ẩn: P, TAC)</text>`
            : ""}
          ${hints
            ? slopeTri(205, 102, 24, 30, "3", "4", "5")
              + `<line x1="280" y1="194" x2="365" y2="194" stroke="#D97706" stroke-width="1.2" stroke-dasharray="3 2"/>
                 <path d="M 322 194 A 42 42 0 0 0 316 174" fill="none" stroke="#D97706" stroke-width="1.4"/>
                 <text x="328" y="185" font-size="11" font-weight="700" fill="#B45309">30\u00B0</text>
                 <text x="275" y="34" font-size="11" font-weight="700" fill="#92400E">Puli nhẵn \u21D2 TAB = P</text>`
            : ""}
        `;
        break;
      case "3-4":
        body = `
          <rect x="95" y="135" width="380" height="22" fill="#E2E8F0" stroke="#334E68" stroke-width="1.8"/>
          ${pinIcon(100, 157, "A")}
          ${rollerIcon(350, 157, "B")}
          ${vec(178, 66, 225, 135, "blue", "500 lb", 125, 72)}
          ${coupleArc(455, 146, true, "600 lb\u00B7ft CW")}
          ${fbd
            ? vec(100, 157, 36, 157, "red", "Ax=300 lb", 16, 144)
              + vec(100, 157, 100, 82, "red", "Ay=140 lb", 30, 82)
              + vec(350, 157, 350, 82, "teal", "By=260 lb", 358, 86)
            : ""}
          ${axes
            ? axesMini(100, 157)
              + pivotRing(100, 157, "Tâm \u2211MA", 100, 206)
              + `<text x="50" y="30" font-size="11" font-weight="700" fill="#0F766E">\u21BA CCW (+)</text>`
            : ""}
          ${hints
            ? slopeTri(182, 86, 18, 24, "3", "4", "5")
              + vec(225, 135, 295, 135, "amber", "Fx=+300 (d=0)", 230, 124, true)
              + vec(225, 135, 225, 206, "amber", "Fy=\u2212400 (CW \u2212)", 150, 218, true)
              + dimLine(100, 240, 225, 240, "5 ft", 162, 236)
              + dimLine(225, 240, 350, 240, "5 ft", 287, 236)
              + dimLine(350, 240, 475, 240, "5 ft (dư)", 412, 236)
              + dimLine(100, 268, 350, 268, "Tay đòn dB = 10 ft (CCW +)", 225, 264, "#0F766E")
            : ""}
        `;
        break;
      case "3-5":
        body = `
          <rect x="95" y="150" width="375" height="20" fill="#E2E8F0" stroke="#334E68" stroke-width="1.8"/>
          <rect x="270" y="110" width="24" height="40" fill="#CBD5E1" stroke="#334E68" stroke-width="1.5"/>
          ${pinIcon(100, 170, "A")}
          ${rollerIcon(465, 170, "B")}
          ${vec(282, 46, 282, 110, "blue", "500 N", 290, 62)}
          ${vec(282, 122, 368, 122, "blue", "400 N", 342, 110)}
          ${fbd
            ? vec(100, 170, 36, 170, "red", "Ax=400 N", 16, 158)
              + vec(100, 170, 100, 96, "red", "Ay=200 N", 30, 96)
              + vec(465, 170, 465, 92, "teal", "By=300 N", 472, 98)
            : ""}
          ${axes
            ? axesMini(100, 170)
              + pivotRing(100, 170, "Tâm \u2211MA", 100, 220)
              + `<text x="48" y="30" font-size="11" font-weight="700" fill="#0F766E">\u21BA CCW (+)</text>`
            : ""}
          ${hints
            ? dimLine(252, 122, 252, 160, "h=0,5 m", 218, 144, "#D97706")
              + `<text x="306" y="143" font-size="10.2" font-weight="700" fill="#92400E">M(400N) = \u2212200 N\u00B7m</text>`
              + dimLine(100, 238, 282, 238, "2 m (CW \u2212)", 191, 234)
              + dimLine(282, 238, 465, 238, "2 m", 374, 234)
              + dimLine(100, 268, 465, 268, "Tay đòn dB = 4 m (CCW +)", 282, 264, "#0F766E")
            : ""}
        `;
        break;
      case "3-6":
        body = `
          <polygon points="118,224 202,94 426,94 426,110 214,110 136,224" fill="#CBD5E1" stroke="#334E68" stroke-width="1.8"/>
          <line x1="92" y1="224" x2="170" y2="224" stroke="#102A43" stroke-width="3.2"/>
          <text x="80" y="242" text-anchor="middle" font-size="11.5" font-weight="700">Ngàm A</text>
          ${vec(276, 38, 276, 94, "blue", "200N", 262, 30)}
          ${vec(348, 38, 348, 94, "blue", "200N", 334, 30)}
          ${vec(420, 38, 420, 94, "blue", "200N", 406, 30)}
          ${vec(426, 102, 494, 140, "blue", "400 N", 488, 126)}
          ${fbd
            ? vec(128, 224, 58, 224, "red", "Ax=346 N", 16, 212)
              + vec(128, 224, 128, 146, "red", "Ay=800 N", 52, 152)
              + coupleArc(128, 224, false, "")
              + `<text x="10" y="184" font-size="10.5" font-weight="700" fill="#92400E">MA = 3,90 kN\u00B7m</text>`
            : ""}
          ${axes
            ? axesMini(128, 224)
              + pivotRing(128, 224, "Tâm \u2211MA", 128, 260)
              + `<text x="36" y="30" font-size="11" font-weight="700" fill="#0F766E">\u21BA CCW (+)</text>`
            : ""}
          ${hints
            ? vec(426, 102, 502, 102, "amber", "F4x=+346 (CW \u2212)", 424, 82, true)
              + vec(426, 102, 426, 166, "amber", "F4y=\u2212200", 358, 168, true)
              + dimLine(514, 102, 514, 224, "h=2,60m", 514, 186, "#D97706")
              + `<text x="172" y="212" font-size="10.5" font-weight="700" fill="#B45309">60\u00B0 | L=3m</text>
                 <text x="458" y="138" font-size="10.5" font-weight="700" fill="#B45309">30\u00B0</text>`
              + dimLine(128, 274, 208, 274, "1,5", 168, 270)
              + dimLine(208, 274, 276, 274, "2,5", 242, 270)
              + dimLine(276, 274, 348, 274, "3,5", 312, 270)
              + dimLine(348, 274, 420, 274, "4,5 m", 384, 270)
            : ""}
        `;
        break;
      case "3-7":
        body = `
          <rect x="95" y="176" width="370" height="22" fill="#E2E8F0" stroke="#334E68" stroke-width="1.8"/>
          ${pinIcon(100, 198, "A")}
          <circle cx="222" cy="54" r="14" fill="#CBD5E1" stroke="#334E68" stroke-width="2"/><text x="241" y="57" font-size="12" font-weight="700">C</text>
          <line x1="210" y1="54" x2="210" y2="176" stroke="#1D4ED8" stroke-width="2.1"/>
          <line x1="232" y1="64" x2="460" y2="176" stroke="#1D4ED8" stroke-width="2.1"/>
          <text x="197" y="168" font-size="11.5" font-weight="700">D</text><text x="470" y="210" font-size="11.5" font-weight="700">B</text>
          ${vec(340, 198, 340, 250, "blue", "300 lb", 348, 240)}
          ${coupleArc(460, 187, true, "")}
          <text x="476" y="160" font-size="10.2" font-weight="700" fill="#92400E">600 lb\u00B7ft CW</text>
          ${fbd
            ? vec(210, 176, 210, 108, "red", "T = 268 lb", 218, 120)
              + vec(460, 176, 396, 144, "red", "T = 268 lb", 380, 132)
              + vec(100, 187, 162, 187, "teal", "Ax=214", 122, 168)
              + vec(100, 198, 100, 254, "teal", "Ay=129 (xuống)", 110, 254)
            : ""}
          ${axes
            ? axesMini(100, 187)
              + pivotRing(100, 187, "Tâm \u2211MA", 150, 226)
              + `<text x="36" y="30" font-size="11" font-weight="700" fill="#0F766E">\u21BA CCW (+)</text>`
            : ""}
          ${hints
            ? slopeTri(304, 100, 32, 16, "4", "3", "5")
              + vec(460, 176, 386, 176, "amber", "TBx=\u22120,8T (d=0)", 352, 214, true)
              + vec(460, 176, 460, 126, "amber", "TBy=+0,6T", 466, 132, true)
              + dimLine(184, 54, 184, 176, "6 ft", 168, 116, "#627D98")
              + dimLine(100, 272, 210, 272, "4 ft", 155, 268)
              + dimLine(210, 272, 340, 272, "4 ft", 275, 268)
              + dimLine(340, 272, 460, 272, "4 ft", 400, 268)
              + `<text x="315" y="290" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400E">Puli nhẵn: cùng lực căng T tại cả D và B</text>`
            : ""}
        `;
        break;
      case "3-8":
        body = `
          <line x1="65" y1="112" x2="180" y2="178" stroke="#627D98" stroke-width="3"/>
          <text x="80" y="168" font-size="11" font-weight="700" fill="#486581">Dốc 30\u00B0</text>
          <path d="M 120 135 L 405 135 L 405 220" fill="none" stroke="#334E68" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="120" cy="135" r="8" fill="#E2E8F0" stroke="#102A43" stroke-width="2"/><text x="98" y="122" font-size="12" font-weight="700">A</text>
          <text x="415" y="130" font-size="11.5" font-weight="700" fill="#102A43">C</text>
          ${pinIcon(405, 222, "B")}
          ${coupleArc(292, 135, false, "800 lb\u00B7ft CCW")}
          ${vec(438, 60, 405, 135, "blue", "390 lb", 446, 58)}
          ${fbd
            ? vec(120, 135, 158, 69, "red", "NA = 105 lb", 164, 68)
              + vec(405, 222, 474, 222, "teal", "Bx=97,4", 440, 208)
              + vec(405, 222, 405, 154, "teal", "By=269", 416, 154)
            : ""}
          ${axes
            ? axesMini(405, 222)
              + pivotRing(405, 222, "Tâm \u2211MB", 405, 270)
              + `<text x="36" y="30" font-size="11" font-weight="700" fill="#0F766E">\u21BA CCW (+)</text>`
            : ""}
          ${hints
            ? slopeTri(422, 96, 15, -36, "5", "12", "13")
              + vec(120, 135, 180, 135, "amber", "NAx (CW \u2212)", 150, 124, true)
              + vec(120, 135, 120, 68, "amber", "NAy (CW \u2212)", 50, 72, true)
              + `<text x="126" y="88" font-size="10.5" font-weight="700" fill="#B45309">30\u00B0</text>`
              + vec(405, 135, 344, 135, "amber", "Fx=\u2212150 (CCW +)", 280, 156, true)
              + vec(405, 135, 405, 194, "amber", "Fy=\u2212360 (d=0)", 294, 196, true)
              + dimLine(120, 260, 405, 260, "12 ft", 262, 256, "#0F766E")
              + dimLine(518, 135, 518, 222, "3 ft", 538, 182, "#0F766E")
            : ""}
        `;
        break;
      case "3-9":
        body = `
          <line x1="120" y1="30" x2="120" y2="275" stroke="#627D98" stroke-width="4"/>
          <line x1="120" y1="226" x2="365" y2="96" stroke="#334E68" stroke-width="8" stroke-linecap="round"/>
          <line x1="120" y1="38" x2="365" y2="96" stroke="#1D4ED8" stroke-width="2.1"/>
          <circle cx="120" cy="226" r="5" fill="#102A43"/><text x="102" y="232" font-size="12" font-weight="700">A</text>
          <circle cx="267" cy="148" r="4" fill="#102A43"/><text x="272" y="140" font-size="12" font-weight="700">D</text>
          <circle cx="365" cy="96" r="4.5" fill="#102A43"/><text x="373" y="96" font-size="12" font-weight="700">B</text>
          <text x="102" y="42" font-size="11.5" font-weight="700" fill="#486581">C</text>
          ${vec(267, 148, 267, 214, "blue", "800 N", 220, 212)}
          ${vec(365, 96, 365, 168, "blue", "350 N", 373, 166)}
          ${fbd
            ? vec(365, 96, 286, 77, "red", "TCB = 782 N", 242, 64)
              + vec(120, 226, 195, 226, "teal", "Ax=625 N", 142, 245)
              + vec(120, 226, 120, 152, "teal", "Ay=681 N", 52, 160)
            : ""}
          ${axes
            ? axesMini(120, 226)
              + pivotRing(120, 226, "Tâm \u2211MA", 68, 246)
              + `<text x="36" y="30" font-size="11" font-weight="700" fill="#0F766E">\u21BA CCW (+)</text>`
            : ""}
          ${hints
            ? slopeTri(198, 56, 32, 24, "4", "3", "5")
              + vec(365, 96, 298, 96, "amber", "Tx=\u22120,8T (+)", 220, 108, true)
              + vec(365, 96, 365, 42, "amber", "Ty=+0,6T (+)", 372, 52, true)
              + dimLine(120, 268, 267, 268, "xD = 1,30 m", 193, 264)
              + dimLine(120, 290, 365, 290, "xB = 2,17 m", 242, 286, "#0F766E")
              + dimLine(448, 96, 448, 226, "yB = 1,25 m", 494, 166, "#0F766E")
              + `<text x="166" y="216" font-size="11" font-weight="700" fill="#B45309">30\u00B0</text>`
            : ""}
        `;
        break;
      case "3-10":
        body = `
          <polyline points="120,92 276,92 366,242" fill="none" stroke="#334E68" stroke-width="9" stroke-linejoin="round"/>
          ${rollerIcon(120, 95, "A")}
          ${pinIcon(366, 242, "B")}
          ${vec(198, 30, 198, 88, "blue", "10 kN", 206, 48)}
          ${vec(390, 148, 336, 184, "blue", "6 kN (\u22A5 thanh)", 394, 146)}
          ${fbd
            ? vec(120, 92, 120, 30, "red", "NA = 8,00 kN", 20, 42)
              + vec(366, 242, 434, 242, "teal", "Bx=5,20 kN", 436, 234)
              + vec(366, 242, 366, 178, "teal", "By=5,00 kN", 378, 174)
            : ""}
          ${axes
            ? axesMini(366, 242)
              + pivotRing(366, 242, "Tâm \u2211MB", 366, 286)
              + `<text x="470" y="30" font-size="11" font-weight="700" fill="#0F766E">\u21BA CCW (+)</text>`
            : ""}
          ${hints
            ? `<path d="M 329 188 L 322 193 L 327 200" fill="none" stroke="#D97706" stroke-width="1.6"/>
               ${dimLine(326, 182, 358, 236, "d=0,4m (CCW +)", 280, 212, "#D97706")}
               ${vec(336, 184, 286, 184, "amber", "F6x=\u22125,20", 232, 180, true)}
               ${vec(336, 184, 336, 224, "amber", "F6y=\u22123,00", 268, 228, true)}
               ${dimLine(198, 252, 366, 252, "d10 = 1,2 m (CCW +)", 282, 248)}
               ${dimLine(120, 278, 366, 278, "dA = 1,8 m (CW \u2212)", 243, 274, "#0F766E")}
               <text x="314" y="138" font-size="11" font-weight="700" fill="#B45309">60\u00B0</text>`
            : ""}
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
          <line x1="45" y1="240" x2="495" y2="240" stroke="#486581" stroke-width="2"/>
          <rect x="410" y="38" width="24" height="202" fill="#CBD5E1" stroke="#334E68" stroke-width="1.6"/>
          <line x1="82" y1="204" x2="110" y2="204" stroke="#94A3B8" stroke-width="1" stroke-dasharray="3 2"/>
          ${dimLine(82, 204, 82, 240, "3 ft", 64, 226, "#486581")}
          ${dimLine(110, 264, 410, 264, "x = 15 ft", 260, 260, "#486581")}
          <line x1="110" y1="204" x2="220" y2="204" stroke="#627D98" stroke-width="1.2" stroke-dasharray="4 3"/>
          ${angleArc(110, 204, 46, 0, 40, "amber", "40\u00B0", 169, 192)}
          <path d="M 110 204 Q 260 78 410 114" fill="none" stroke="#1D4ED8" stroke-width="2.4" stroke-dasharray="5 3"/>
          ${vec(110, 204, 185, 141, "blue", "vC = 48 ft/s", 142, 126)}
          <circle cx="110" cy="204" r="4.5" fill="#102A43"/>
          <text x="102" y="192" text-anchor="end" font-size="11.5" font-weight="700" fill="#102A43">C(0; 3)</text>
          <circle cx="410" cy="114" r="4.5" fill="#0F766E"/>
          <text x="402" y="100" text-anchor="end" font-size="11.5" font-weight="700" fill="#0F766E">A(15; 12,9)</text>
          <line x1="434" y1="114" x2="452" y2="114" stroke="#0F766E" stroke-width="1" stroke-dasharray="3 2"/>
          ${dimLine(452, 114, 452, 240, "h = 12,9 ft", 500, 181, "#0F766E")}
          ${axes ? `<line x1="76" y1="240" x2="508" y2="240" stroke="#334E68" stroke-width="1.5" marker-end="url(#arr-dark)"/>
                    <text x="514" y="244" font-size="12" font-weight="700" fill="#334E68">+x</text>
                    <line x1="110" y1="254" x2="110" y2="32" stroke="#334E68" stroke-width="1.5" marker-end="url(#arr-dark)"/>
                    <text x="117" y="38" font-size="12" font-weight="700" fill="#334E68">+y</text>
                    <circle cx="110" cy="240" r="4" fill="#0F766E"/>
                    <text x="103" y="257" text-anchor="end" font-size="11.5" font-weight="700" fill="#0F766E">O(0; 0)</text>` : ""}
          ${fbd ? `<line x1="185" y1="141" x2="185" y2="204" stroke="#94A3B8" stroke-width="1.1" stroke-dasharray="3 3"/>
                   <line x1="185" y1="141" x2="110" y2="141" stroke="#94A3B8" stroke-width="1.1" stroke-dasharray="3 3"/>
                   ${vec(110, 204, 185, 204, "teal", "vCx = 36,8", 188, 219, true)}
                   ${vec(110, 204, 110, 141, "teal", "", 0, 0, true)}
                   <text x="102" y="152" text-anchor="end" font-size="11.5" font-weight="700" fill="#0F766E">vCy = 30,9</text>
                   ${vec(305, 40, 305, 84, "red", "g = 32,2 ft/s\u00B2", 315, 66)}` : ""}
          ${hints ? `<text x="280" y="290" text-anchor="middle" font-size="11" font-weight="700" fill="#92400E">ax = 0, ay = \u221232,2 ft/s\u00B2 | t = 15 / 36,77 = 0,408 s | y = 3 + 30,85t \u2212 16,1t\u00B2</text>` : ""}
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

      /* === CHƯƠNG 6 (10 bài PDF: 6-1 -> 6-10 + 3 bài mở rộng: 6-11 -> 6-13) === */
      case "6-1":
        body = `
          <circle cx="245" cy="152" r="88" fill="#EFF6FF" stroke="#1D4ED8" stroke-width="2.4"/>
          <circle cx="245" cy="152" r="4.5" fill="#102A43"/><text x="228" y="146" font-size="12" font-weight="700">O</text>
          <line x1="245" y1="152" x2="333" y2="152" stroke="#486581" stroke-width="1.9"/>
          <circle cx="333" cy="152" r="5" fill="#DC2626"/><text x="342" y="156" font-size="12" font-weight="700" fill="#102A43">A (r = 0,8 m*)</text>
          ${coupleArc(245, 152, false, "\u03C9 = 5t\u00B2 + 2")}
          ${axes ? `<line x1="333" y1="215" x2="333" y2="55" stroke="#627D98" stroke-width="1.2" stroke-dasharray="4 3" marker-end="url(#arr-dark)"/>
                    <text x="340" y="60" font-size="11.5" font-weight="700" fill="#486581">+t</text>
                    <line x1="333" y1="152" x2="188" y2="152" stroke="#627D98" stroke-width="1.2" stroke-dasharray="4 3" marker-end="url(#arr-dark)"/>
                    <text x="168" y="156" font-size="11.5" font-weight="700" fill="#486581">+n</text>` : ""}
          ${fbd ? vec(333, 152, 333, 72, "blue", "vA = 2,60 m/s", 344, 80) + vec(333, 152, 248, 152, "red", "an = 8,45", 252, 174) + vec(333, 152, 333, 108, "amber", "at = 4,00", 344, 114) : ""}
          ${hints ? `<text x="280" y="278" text-anchor="middle" font-size="11" font-weight="600" fill="#486581">*Theo hình gốc Hibbeler 16-1: r = 0,8 m (tại t = 0,5 s: \u03C9 = 3,25 rad/s; \u03B1 = 5,00 rad/s\u00B2)</text>` : ""}
        `;
        break;
      case "6-2":
        body = `
          <circle cx="240" cy="118" r="68" fill="#EFF6FF" stroke="#1D4ED8" stroke-width="2.4"/>
          ${pinIcon(240, 118, "")}
          <text x="220" y="114" font-size="12" font-weight="700" fill="#102A43">A</text>
          ${dimLine(240, 118, 290, 74, "0,15 m", 255, 86, "#334E68")}
          <path d="M 190 66 A 68 68 0 0 1 286 58" fill="none" stroke="#D97706" stroke-width="2.4" marker-end="url(#arr-amber)"/>
          <text x="240" y="34" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400E">\u03C9\u2080 = 6 rad/s (CW), \u03B1A = 0,6t\u00B2 + 0,75</text>
          <line x1="308" y1="118" x2="308" y2="215" stroke="#102A43" stroke-width="2.2"/>
          <rect x="291" y="215" width="34" height="44" rx="3" fill="#CBD5E1" stroke="#334E68" stroke-width="2"/>
          <text x="308" y="241" text-anchor="middle" font-size="12.5" font-weight="700" fill="#102A43">B</text>
          ${axes ? `<line x1="342" y1="126" x2="342" y2="205" stroke="#627D98" stroke-width="1.2" stroke-dasharray="4 3" marker-end="url(#arr-dark)"/>
                    <text x="350" y="164" font-size="11.5" font-weight="700" fill="#486581">+y (xuống)</text>` : ""}
          ${fbd ? vec(336, 215, 336, 272, "red", "vB = 1,37 m/s", 348, 232) + `<text x="348" y="250" font-size="11.5" font-weight="700" fill="#0F766E">aB = 0,473 m/s\u00B2</text>` : ""}
          ${hints ? `<text x="280" y="286" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400E">Khối B đi thẳng đứng \u21D2 aB = at = \u03B1A\u00B7r (KHÔNG cộng an)</text>` : ""}
        `;
        break;
      case "6-3":
        body = `
          <circle cx="165" cy="150" r="36" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2.4"/>
          <circle cx="165" cy="150" r="4" fill="#102A43"/>
          <text x="150" y="144" font-size="12" font-weight="700" fill="#102A43">A</text>
          <text x="165" y="205" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334E68">rA = 0,05 m</text>
          <circle cx="309" cy="150" r="108" fill="#F0FDFA" stroke="#0F766E" stroke-width="2.4"/>
          <circle cx="309" cy="150" r="4.5" fill="#102A43"/>
          <text x="319" y="144" font-size="12" font-weight="700" fill="#102A43">B</text>
          <line x1="309" y1="150" x2="385" y2="226" stroke="#486581" stroke-width="1.6" stroke-dasharray="3 2"/>
          <text x="352" y="198" font-size="11.5" font-weight="700" fill="#334E68">rB = 0,15 m</text>
          <circle cx="201" cy="150" r="5" fill="#DC2626"/>
          <text x="210" y="164" font-size="11.5" font-weight="700" fill="#DC2626">P</text>
          <path d="M 134 114 A 48 48 0 0 1 196 114" fill="none" stroke="#D97706" stroke-width="2.2" marker-end="url(#arr-amber)"/>
          <text x="122" y="96" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400E">(\u03C9A)0 = 20 CW</text>
          ${axes ? `<line x1="201" y1="210" x2="201" y2="62" stroke="#627D98" stroke-width="1.2" stroke-dasharray="4 3"/>
                    <text x="195" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#486581">Tiếp tuyến</text>` : ""}
          ${fbd ? vec(201, 150, 201, 88, "red", "vP = 1,80 m/s", 210, 108) + `<path d="M 358 100 A 70 70 0 0 0 260 100" fill="none" stroke="#0F766E" stroke-width="2.4" marker-end="url(#arr-teal)"/><text x="322" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#0F766E">\u03C9B = 12,0 rad/s (CCW)</text>` : ""}
          ${hints ? `<text x="280" y="284" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400E">Ăn khớp ngoài: \u03C9A = 20 + t\u2074 = 36 rad/s (t = 2 s); \u03C9B = \u03C9A\u00B7(rA/rB), quay ngược chiều</text>` : ""}
        `;
        break;
      case "6-4":
        body = `
          <rect x="195" y="42" width="160" height="8" fill="#E2E8F0" stroke="#64748B" stroke-width="1"/>
          <rect x="195" y="78" width="160" height="8" fill="#E2E8F0" stroke="#64748B" stroke-width="1"/>
          <rect x="234" y="50" width="38" height="28" rx="3" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2"/>
          <circle cx="253" cy="64" r="4.5" fill="#FFFFFF" stroke="#102A43" stroke-width="1.8"/>
          <text x="220" y="68" font-size="12" font-weight="700" fill="#102A43">C</text>
          <line x1="253" y1="64" x2="323" y2="134" stroke="#0F766E" stroke-width="6" stroke-linecap="round"/>
          <line x1="245" y1="268" x2="323" y2="134" stroke="#1D4ED8" stroke-width="6.5" stroke-linecap="round"/>
          <circle cx="323" cy="134" r="5" fill="#FFFFFF" stroke="#102A43" stroke-width="2"/>
          <text x="334" y="138" font-size="12" font-weight="700" fill="#102A43">B</text>
          ${pinIcon(245, 268, "")}
          <text x="225" y="274" font-size="12" font-weight="700" fill="#102A43">A</text>
          <path d="M 254 202 A 28 28 0 0 1 285 212" fill="none" stroke="#1D4ED8" stroke-width="2.2" marker-end="url(#arr-blue)"/>
          <text x="150" y="198" font-size="11.5" font-weight="700" fill="#1D4ED8">\u03C9AB = 4 rad/s (CW)</text>
          ${axes ? `<line x1="245" y1="268" x2="430" y2="268" stroke="#627D98" stroke-width="1.2" stroke-dasharray="4 3" marker-end="url(#arr-dark)"/>
                    <text x="435" y="272" font-size="11.5" font-weight="700" fill="#486581">x</text>
                    <line x1="245" y1="268" x2="245" y2="22" stroke="#627D98" stroke-width="1.2" stroke-dasharray="4 3" marker-end="url(#arr-dark)"/>
                    <text x="252" y="26" font-size="11.5" font-weight="700" fill="#486581">y</text>
                    <line x1="253" y1="64" x2="253" y2="175" stroke="#0F766E" stroke-width="1.2" stroke-dasharray="3 3"/>
                    <text x="260" y="102" font-size="10.5" font-weight="700" fill="#0F766E">\u22A5 vC</text>` : ""}
          ${fbd ? vec(323, 134, 396, 176, "red", "vB = 1,20 m/s", 392, 166) + vec(272, 64, 368, 64, "amber", "vC = 1,64 m/s", 374, 68) : ""}
          ${hints ? `<text x="296" y="216" font-size="11" font-weight="700" fill="#92400E">AB = 300 mm</text>
                     <text x="275" y="256" font-size="11" font-weight="700" fill="#92400E">60\u00B0</text>
                     <text x="296" y="96" font-size="11" font-weight="700" fill="#92400E">BC = 125 mm</text>
                     <text x="282" y="132" font-size="11" font-weight="700" fill="#92400E">45\u00B0</text>
                     <line x1="278" y1="134" x2="323" y2="134" stroke="#D97706" stroke-width="1.2" stroke-dasharray="3 2"/>` : ""}
        `;
        break;
      case "6-5":
        body = `
          <line x1="242" y1="226" x2="392" y2="76" stroke="#CBD5E1" stroke-width="26" stroke-linecap="round"/>
          <line x1="242" y1="226" x2="392" y2="76" stroke="#64748B" stroke-width="1.4" stroke-dasharray="4 3"/>
          <line x1="168" y1="246" x2="168" y2="126" stroke="#1D4ED8" stroke-width="7" stroke-linecap="round"/>
          <line x1="168" y1="126" x2="296" y2="126" stroke="#0F766E" stroke-width="6.5" stroke-linecap="round"/>
          <rect x="280" y="110" width="32" height="32" rx="3" transform="rotate(-45 296 126)" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2"/>
          <circle cx="168" cy="126" r="4.5" fill="#FFFFFF" stroke="#102A43" stroke-width="2"/><text x="148" y="128" font-size="12" font-weight="700">B</text>
          <circle cx="296" cy="126" r="4.5" fill="#FFFFFF" stroke="#102A43" stroke-width="2"/><text x="318" y="138" font-size="12" font-weight="700">C</text>
          ${pinIcon(168, 246, "")}
          <text x="148" y="252" font-size="12" font-weight="700">A</text>
          ${vec(296, 126, 362, 60, "blue", "vC = 4 ft/s (45\u00B0)", 368, 62)}
          ${axes ? `<line x1="168" y1="246" x2="390" y2="246" stroke="#627D98" stroke-width="1.2" stroke-dasharray="4 3" marker-end="url(#arr-dark)"/>
                    <text x="396" y="250" font-size="11.5" font-weight="700" fill="#486581">x</text>
                    <line x1="168" y1="246" x2="168" y2="30" stroke="#627D98" stroke-width="1.2" stroke-dasharray="4 3" marker-end="url(#arr-dark)"/>
                    <text x="174" y="34" font-size="11.5" font-weight="700" fill="#486581">y</text>
                    <line x1="296" y1="126" x2="168" y2="-2" stroke="#0F766E" stroke-width="1.2" stroke-dasharray="3 3"/>
                    <text x="200" y="72" font-size="10.5" font-weight="700" fill="#0F766E">đường \u22A5 vC cắt x=0 tại I</text>` : ""}
          ${fbd ? vec(168, 126, 232, 126, "red", "vB = 2,83 ft/s", 174, 114) + `<text x="178" y="212" font-size="11.5" font-weight="700" fill="#1D4ED8">\u03C9AB = 2,83 CW</text><text x="210" y="158" font-size="11.5" font-weight="700" fill="#0F766E">\u03C9BC = 2,83 CCW</text>` : ""}
          ${hints ? `${dimLine(132, 126, 132, 246, "1 ft", 110, 190, "#92400E")}${dimLine(168, 92, 296, 92, "1 ft", 232, 86, "#92400E")}<text x="258" y="236" font-size="11" font-weight="700" fill="#92400E">45\u00B0</text>` : ""}
        `;
        break;
      case "6-6":
        body = `
          <rect x="95" y="64" width="370" height="14" fill="#CBD5E1" stroke="#334E68" stroke-width="1.8"/>
          <rect x="95" y="222" width="370" height="14" fill="#CBD5E1" stroke="#334E68" stroke-width="1.8"/>
          <circle cx="280" cy="150" r="72" fill="#EFF6FF" stroke="#1D4ED8" stroke-width="2.4"/>
          <circle cx="280" cy="78" r="4.5" fill="#102A43"/><text x="288" y="92" font-size="12" font-weight="700">A</text>
          <circle cx="280" cy="222" r="4.5" fill="#102A43"/><text x="288" y="216" font-size="12" font-weight="700">B</text>
          <circle cx="280" cy="150" r="3.5" fill="#486581"/><text x="289" y="154" font-size="11.5" font-weight="700" fill="#486581">O</text>
          ${vec(200, 50, 120, 50, "blue", "vA = v (trái)", 118, 40)}
          ${vec(340, 250, 445, 250, "blue", "vB = 2v (phải)", 352, 268)}
          ${axes ? `<circle cx="280" cy="126" r="5.5" fill="#0F766E"/>
                    <text x="292" y="118" font-size="12" font-weight="700" fill="#0F766E">Tâm I (vI = 0)</text>
                    <line x1="280" y1="78" x2="280" y2="222" stroke="#0F766E" stroke-width="1.4" stroke-dasharray="4 3"/>` : ""}
          ${fbd ? `<line x1="230" y1="78" x2="380" y2="222" stroke="#DC2626" stroke-width="2.2" stroke-dasharray="5 3"/>
                   ${vec(280, 150, 305, 150, "red", "vO = v/2", 312, 154)}
                   <path d="M 298 140 A 20 20 0 1 0 262 160" fill="none" stroke="#D97706" stroke-width="2.3" marker-end="url(#arr-amber)"/>
                   <text x="364" y="182" text-anchor="start" font-size="11.5" font-weight="700" fill="#92400E">\u03C9 = 3v/(2r) CCW</text>` : ""}
          ${hints ? `${dimLine(188, 78, 188, 126, "2r/3", 162, 106, "#92400E")}${dimLine(188, 126, 188, 222, "4r/3", 162, 178, "#92400E")}${dimLine(280, 150, 229, 99, "r", 242, 134, "#334E68")}` : ""}
        `;
        break;
      case "6-7":
        body = `
          <rect x="380" y="92" width="38" height="90" fill="#E2E8F0" stroke="#64748B" stroke-width="1.2"/>
          <rect x="385" y="114" width="28" height="32" rx="3" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2"/>
          <line x1="158" y1="78" x2="274" y2="194" stroke="#1D4ED8" stroke-width="6.5" stroke-linecap="round"/>
          <line x1="274" y1="194" x2="399" y2="130" stroke="#0F766E" stroke-width="6.5" stroke-linecap="round"/>
          <circle cx="158" cy="78" r="5" fill="#FFFFFF" stroke="#102A43" stroke-width="2"/><text x="136" y="82" font-size="12" font-weight="700">A</text>
          <circle cx="274" cy="194" r="5" fill="#FFFFFF" stroke="#102A43" stroke-width="2"/><text x="270" y="216" font-size="12" font-weight="700">B</text>
          <circle cx="399" cy="130" r="4.5" fill="#FFFFFF" stroke="#102A43" stroke-width="2"/><text x="424" y="134" font-size="12" font-weight="700">C</text>
          ${vec(399, 114, 399, 44, "blue", "vC = 12 in/s", 408, 56)}
          ${axes ? `<line x1="274" y1="194" x2="274" y2="95" stroke="#627D98" stroke-width="1.2" stroke-dasharray="4 3"/>
                    <line x1="274" y1="194" x2="390" y2="194" stroke="#627D98" stroke-width="1.2" stroke-dasharray="4 3"/>
                    <line x1="274" y1="194" x2="352" y2="116" stroke="#0F766E" stroke-width="1.2" stroke-dasharray="3 3"/>
                    <line x1="399" y1="130" x2="310" y2="130" stroke="#0F766E" stroke-width="1.2" stroke-dasharray="3 3"/>` : ""}
          ${fbd ? vec(274, 194, 330, 138, "red", "vB = 6,21 in/s", 316, 122) + `<path d="M 192 98 A 34 34 0 0 1 178 122" fill="none" stroke="#1D4ED8" stroke-width="2.2" marker-end="url(#arr-blue)"/><text x="195" y="114" font-size="11.5" font-weight="700" fill="#1D4ED8">\u03C9AB = 1,24 CCW</text><text x="315" y="232" font-size="11.5" font-weight="700" fill="#0F766E">\u03C9BC = 2,20 CCW</text>` : ""}
          ${hints ? `<text x="180" y="152" font-size="11.5" font-weight="700" fill="#92400E">5 in.</text><text x="242" y="156" font-size="11" font-weight="700" fill="#92400E">45\u00B0</text><text x="342" y="176" font-size="11.5" font-weight="700" fill="#92400E">4 in.</text><text x="322" y="190" font-size="11" font-weight="700" fill="#92400E">30\u00B0</text>` : ""}
        `;
        break;
      case "6-8":
        body = `
          <line x1="128" y1="184" x2="278" y2="34" stroke="#94A3B8" stroke-width="8" stroke-linecap="round"/>
          <line x1="202" y1="110" x2="352" y2="110" stroke="#0F766E" stroke-width="6" stroke-linecap="round"/>
          <line x1="276" y1="242" x2="352" y2="110" stroke="#1D4ED8" stroke-width="6.5" stroke-linecap="round"/>
          <rect x="186" y="96" width="32" height="28" rx="3" transform="rotate(-45 202 110)" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2"/>
          <circle cx="202" cy="110" r="4.5" fill="#FFFFFF" stroke="#102A43" stroke-width="2"/><text x="168" y="114" font-size="12" font-weight="700">C</text>
          <circle cx="352" cy="110" r="5" fill="#FFFFFF" stroke="#102A43" stroke-width="2"/><text x="364" y="112" font-size="12" font-weight="700">B</text>
          ${pinIcon(276, 242, "")}
          <text x="256" y="248" font-size="12" font-weight="700">A</text>
          <path d="M 294 182 A 30 30 0 0 1 324 196" fill="none" stroke="#1D4ED8" stroke-width="2.2" marker-end="url(#arr-blue)"/>
          <text x="172" y="206" font-size="11.5" font-weight="700" fill="#1D4ED8">\u03C9AB = 4 rad/s (CW)</text>
          ${axes ? `<line x1="128" y1="184" x2="210" y2="184" stroke="#627D98" stroke-width="1.2" stroke-dasharray="4 3"/>
                    <line x1="276" y1="242" x2="420" y2="242" stroke="#627D98" stroke-width="1.2" stroke-dasharray="4 3" marker-end="url(#arr-dark)"/>
                    <text x="425" y="246" font-size="11.5" font-weight="700" fill="#486581">x</text>` : ""}
          ${fbd ? vec(352, 110, 422, 150, "red", "vB = 2,00 m/s", 412, 168) + vec(202, 110, 260, 52, "amber", "vC = 2,45 m/s", 268, 54) + `<text x="275" y="96" font-size="11.5" font-weight="700" fill="#0F766E">\u03C9CB = 7,81 CW</text>` : ""}
          ${hints ? `<text x="276" y="132" text-anchor="middle" font-size="11" font-weight="700" fill="#92400E">CB = 350 mm</text><text x="330" y="196" font-size="11" font-weight="700" fill="#92400E">500 mm</text><text x="304" y="232" font-size="11" font-weight="700" fill="#92400E">60\u00B0</text><text x="160" y="176" font-size="11" font-weight="700" fill="#92400E">45\u00B0</text>` : ""}
        `;
        break;
      case "6-9":
        body = `
          <circle cx="130" cy="148" r="56" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2.4"/>
          <circle cx="130" cy="148" r="4" fill="#102A43"/><text x="115" y="144" font-size="12" font-weight="700">A</text>
          <text x="130" y="170" text-anchor="middle" font-size="11" font-weight="700" fill="#334E68">4 in.</text>
          <circle cx="256" cy="148" r="70" fill="#F0FDFA" stroke="#0F766E" stroke-width="2.4"/>
          <circle cx="256" cy="148" r="28" fill="#FEF3C7" stroke="#D97706" stroke-width="2.2"/>
          <circle cx="256" cy="148" r="4" fill="#102A43"/><text x="256" y="138" text-anchor="middle" font-size="12" font-weight="700">B</text>
          <text x="256" y="198" text-anchor="middle" font-size="11" font-weight="700" fill="#0F766E">rB ngoài = 5 in.</text>
          <text x="256" y="168" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400E">2 in.</text>
          <circle cx="326" cy="148" r="42" fill="#E0E7FF" stroke="#3730A3" stroke-width="2.4"/>
          <circle cx="326" cy="148" r="4" fill="#102A43"/><text x="336" y="144" font-size="12" font-weight="700">C</text>
          <text x="326" y="170" text-anchor="middle" font-size="11" font-weight="700" fill="#3730A3">3 in.</text>
          <path d="M 88 94 A 66 66 0 0 1 172 94" fill="none" stroke="#1D4ED8" stroke-width="2.2" marker-end="url(#arr-blue)"/>
          <text x="130" y="68" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1D4ED8">\u03C9A = 3 rad/s (CW)</text>
          ${fbd ? `<path d="M 304 88 A 76 76 0 0 0 212 88" fill="none" stroke="#0F766E" stroke-width="2.2" marker-end="url(#arr-teal)"/><text x="258" y="54" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0F766E">\u03C9B = 2,40 rad/s (CCW)</text>
                   <path d="M 318 96 A 52 52 0 0 1 380 124" fill="none" stroke="#DC2626" stroke-width="2.2" marker-end="url(#arr-red)"/><text x="415" y="102" text-anchor="middle" font-size="11.5" font-weight="700" fill="#DC2626">\u03C9C = 1,60 CW</text>` : ""}
          ${hints ? `<circle cx="186" cy="148" r="4" fill="#DC2626"/><circle cx="284" cy="148" r="4" fill="#DC2626"/>
                     <text x="280" y="256" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400E">Cặp 1 (A–B ngoài): v1 = 3\u00B74 = 12 in/s | Cặp 2 (B trong–C): v2 = 2,4\u00B72 = 4,8 in/s</text>
                     <text x="280" y="276" text-anchor="middle" font-size="11" fill="#486581">Hai vành của B đồng trục nên cùng \u03C9B và cùng chiều quay (CCW)</text>` : ""}
        `;
        break;
      case "6-10":
        body = `
          <rect x="372" y="160" width="36" height="90" fill="#E2E8F0" stroke="#64748B" stroke-width="1.2"/>
          <rect x="376" y="190" width="28" height="32" rx="3" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2"/>
          <line x1="168" y1="206" x2="279" y2="95" stroke="#1D4ED8" stroke-width="7" stroke-linecap="round"/>
          <line x1="279" y1="95" x2="390" y2="206" stroke="#0F766E" stroke-width="7" stroke-linecap="round"/>
          <circle cx="168" cy="206" r="5" fill="#FFFFFF" stroke="#102A43" stroke-width="2"/><text x="148" y="210" font-size="12" font-weight="700">A</text>
          <circle cx="279" cy="95" r="5" fill="#FFFFFF" stroke="#102A43" stroke-width="2"/><text x="275" y="78" font-size="12" font-weight="700">B</text>
          <circle cx="390" cy="206" r="4.5" fill="#FFFFFF" stroke="#102A43" stroke-width="2"/><text x="415" y="210" font-size="12" font-weight="700">C</text>
          <path d="M 192 182 A 34 34 0 0 1 206 206" fill="none" stroke="#1D4ED8" stroke-width="2.2" marker-end="url(#arr-blue)"/>
          <text x="148" y="248" font-size="11.5" font-weight="700" fill="#1D4ED8">\u03C9AB = 2 rad/s (CW)</text>
          ${axes ? `<line x1="168" y1="206" x2="390" y2="206" stroke="#0F766E" stroke-width="1.4" stroke-dasharray="5 3"/>
                    <circle cx="168" cy="206" r="9" fill="none" stroke="#0F766E" stroke-width="1.8"/>
                    <text x="279" y="236" text-anchor="middle" font-size="11" font-weight="700" fill="#0F766E">Tâm I \u2261 A (AC = 1,5\u221A2 m)</text>` : ""}
          ${fbd ? vec(279, 95, 336, 152, "red", "vB = 3,00 m/s (\u2225 BC)", 324, 118) + vec(390, 222, 390, 282, "amber", "vC = 4,24 m/s", 400, 268) + `<text x="392" y="148" font-size="11.5" font-weight="700" fill="#0F766E">\u03C9BC = 2,00 CW</text>` : ""}
          ${hints ? `<text x="200" y="140" font-size="11.5" font-weight="700" fill="#92400E">1,5 m</text><text x="342" y="140" font-size="11.5" font-weight="700" fill="#92400E">1,5 m</text><text x="218" y="198" font-size="11" font-weight="700" fill="#92400E">45\u00B0</text><text x="340" y="198" font-size="11" font-weight="700" fill="#92400E">45\u00B0</text>` : ""}
        `;
        break;
      case "6-11":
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
      case "6-12":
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
          ${fbd ? vec(120, 125, 120, 215, "red", "aA = 64,0", 52, 200) : ""}
          ${hints ? `<text x="208" y="158" text-anchor="middle" font-size="11.5" font-weight="700" fill="#D97706">L = 2 m</text><text x="268" y="239" font-size="11" font-weight="700" fill="#D97706">30\u00B0</text>` : ""}
        `;
        break;
      case "6-13":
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
      default:
        body = `<text x="280" y="150" text-anchor="middle" font-size="14" fill="#486581">Sơ đồ kỹ thuật bài ${id}</text>`;
    }

    return `<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sơ đồ kỹ thuật bài ${id}">${DEFS}${body}</svg>`;
  }

  function renderSupportSvg(type, hideAnswer = false) {
    const h = Boolean(hideAnswer);
    const arrowDefs = `<defs>
      <marker id="sa-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 1.5 L9 5 L0 8.5 z" fill="#1D4ED8"/></marker>
      <marker id="sa-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 1.5 L9 5 L0 8.5 z" fill="#DC2626"/></marker>
      <marker id="sa-a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 1.5 L9 5 L0 8.5 z" fill="#D97706"/></marker>
    </defs>`;
    const rArr = (x1, y1, x2, y2, m = "sa-r", c = "#DC2626") =>
      `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="1.8" marker-end="url(#${m})"/>`;
    const mArc = (cx, cy, r = 10, c = "#D97706") =>
      `<path d="M ${cx + r} ${cy - 3} A ${r} ${r} 0 1 0 ${cx - r + 1} ${cy + 5}" fill="none" stroke="${c}" stroke-width="1.7" marker-end="url(#sa-a)"/>`;
    const lbl = (x, y, txt, c = "#1D4ED8", anchor = "middle") =>
      `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="9.5" font-weight="700" fill="${c}">${txt}</text>`;
    const hatch = (x1, y, x2) => {
      let s = `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="#334E68" stroke-width="2"/>`;
      for (let x = x1 + 4; x < x2; x += 8) s += `<line x1="${x}" y1="${y}" x2="${x - 5}" y2="${y + 6}" stroke="#64748B" stroke-width="1.1"/>`;
      return s;
    };
    const hatchV = (x, y1, y2) => {
      let s = `<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}" stroke="#334E68" stroke-width="2"/>`;
      for (let y = y1 + 4; y < y2; y += 8) s += `<line x1="${x}" y1="${y}" x2="${x - 6}" y2="${y + 5}" stroke="#64748B" stroke-width="1.1"/>`;
      return s;
    };

    const map = {
      cable: () =>
        `<rect x="14" y="18" width="12" height="46" fill="#94A3B8"/>${hatchV(26, 18, 64)}`
        + `<line x1="26" y1="30" x2="72" y2="52" stroke="#1D4ED8" stroke-width="2.4"/>`
        + `<circle cx="72" cy="52" r="5" fill="#DBEAFE" stroke="#102A43" stroke-width="1.6"/>`
        + (h ? "" : rArr(72, 52, 38, 36, "sa-r") + lbl(72, 76, "T (1 ẩn)", "#1D4ED8")),
      link: () =>
        `<rect x="18" y="60" width="24" height="6" fill="#94A3B8"/>`
        + `<line x1="30" y1="60" x2="88" y2="26" stroke="#1D4ED8" stroke-width="5.5" stroke-linecap="round"/>`
        + `<circle cx="30" cy="60" r="4" fill="#FFF" stroke="#102A43" stroke-width="1.5"/>`
        + `<circle cx="88" cy="26" r="4" fill="#FFF" stroke="#102A43" stroke-width="1.5"/>`
        + (h ? "" : rArr(88, 26, 112, 12, "sa-r") + lbl(76, 76, "F dọc thanh (1 ẩn)", "#1D4ED8")),
      roller: () =>
        `${hatch(26, 62, 104)}`
        + `<polygon points="65,30 50,48 80,48" fill="#E2E8F0" stroke="#334E68" stroke-width="1.6"/>`
        + `<circle cx="57" cy="55" r="5.5" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="1.6"/>`
        + `<circle cx="73" cy="55" r="5.5" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="1.6"/>`
        + `<circle cx="65" cy="30" r="3.2" fill="#FFF" stroke="#102A43" stroke-width="1.5"/>`
        + (h ? "" : rArr(65, 30, 65, 11, "sa-r") + lbl(65, 80, "N \u22A5 mặt (1 ẩn)", "#1D4ED8")),
      slot: () =>
        `<path d="M 28 60 L 82 22 L 92 36 L 38 74 Z" fill="#E2E8F0" stroke="#334E68" stroke-width="1.6"/>`
        + `<line x1="36" y1="64" x2="84" y2="30" stroke="#94A3B8" stroke-width="6" stroke-linecap="round"/>`
        + `<circle cx="60" cy="47" r="6" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="1.8"/>`
        + (h ? "" : rArr(60, 47, 42, 22, "sa-r") + lbl(88, 76, "N \u22A5 rãnh (1 ẩn)", "#1D4ED8")),
      rocker: () =>
        `${hatch(28, 62, 102)}`
        + `<path d="M 48 48 A 18 18 0 0 0 82 48 L 65 28 Z" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="1.8"/>`
        + `<circle cx="65" cy="28" r="3.2" fill="#FFF" stroke="#102A43" stroke-width="1.5"/>`
        + (h ? "" : rArr(65, 28, 65, 10, "sa-r") + lbl(65, 80, "N \u22A5 mặt (1 ẩn)", "#1D4ED8")),
      smooth: () =>
        `${hatch(24, 60, 106)}`
        + `<rect x="44" y="28" width="42" height="32" rx="4" fill="#CBD5E1" stroke="#334E68" stroke-width="1.8"/>`
        + `<circle cx="65" cy="57" r="2.2" fill="#DC2626"/>`
        + (h ? "" : rArr(65, 57, 65, 12, "sa-r") + lbl(65, 80, "N \u22A5 sàn (1 ẩn)", "#1D4ED8")),
      collar: () =>
        `<line x1="22" y1="62" x2="108" y2="24" stroke="#64748B" stroke-width="5" stroke-linecap="round"/>`
        + `<rect x="52" y="34" width="24" height="18" rx="3" transform="rotate(-24 64 43)" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="1.8"/>`
        + `<circle cx="64" cy="43" r="3.2" fill="#FFF" stroke="#102A43" stroke-width="1.5"/>`
        + (h ? "" : rArr(64, 43, 50, 14, "sa-r") + lbl(72, 78, "N \u22A5 thanh (1 ẩn)", "#1D4ED8")),
      pin: () =>
        `${hatch(32, 60, 98)}`
        + `<polygon points="65,28 48,60 82,60" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="1.8"/>`
        + `<circle cx="65" cy="28" r="3.8" fill="#FFF" stroke="#102A43" stroke-width="1.5"/>`
        + (h ? "" : rArr(65, 28, 92, 28, "sa-r") + rArr(65, 28, 65, 8, "sa-r") + lbl(65, 80, "Fx, Fy (2 ẩn)", "#1D4ED8")),
      fixedcollar: () =>
        `<line x1="22" y1="62" x2="108" y2="24" stroke="#64748B" stroke-width="5" stroke-linecap="round"/>`
        + `<rect x="52" y="33" width="24" height="20" rx="2" transform="rotate(-24 64 43)" fill="#FDE68A" stroke="#D97706" stroke-width="1.8"/>`
        + `<line x1="64" y1="43" x2="88" y2="62" stroke="#102A43" stroke-width="3.5" stroke-linecap="round"/>`
        + (h ? "" : rArr(64, 43, 52, 16, "sa-r") + mArc(64, 43, 14) + lbl(64, 80, "N, M (2 ẩn)", "#D97706")),
      fixed2d: () =>
        `<rect x="18" y="16" width="14" height="50" fill="#94A3B8"/>${hatchV(32, 16, 66)}`
        + `<rect x="32" y="33" width="60" height="16" fill="#CBD5E1" stroke="#334E68" stroke-width="1.6"/>`
        + (h ? "" : rArr(32, 41, 58, 41, "sa-b", "#1D4ED8") + rArr(32, 41, 32, 14, "sa-r") + mArc(46, 41, 13) + lbl(70, 78, "Fx, Fy, M (3 ẩn)", "#D97706")),
      ball: () =>
        `<ellipse cx="65" cy="54" rx="24" ry="8" fill="#CBD5E1" stroke="#334E68" stroke-width="1.5"/>`
        + `<path d="M 46 52 A 19 19 0 0 1 84 52" fill="#E2E8F0" stroke="#334E68" stroke-width="1.6"/>`
        + `<circle cx="65" cy="40" r="10" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="1.8"/>`
        + `<line x1="65" y1="30" x2="65" y2="16" stroke="#102A43" stroke-width="3.5"/>`
        + (h ? "" : rArr(65, 40, 96, 40, "sa-r") + rArr(65, 40, 65, 10, "sa-r") + rArr(65, 40, 42, 54, "sa-b", "#1D4ED8") + lbl(65, 79, "Fx, Fy, Fz (3 ẩn)", "#1D4ED8")),
      journal: () =>
        `<ellipse cx="64" cy="40" rx="22" ry="18" fill="#E2E8F0" stroke="#334E68" stroke-width="1.8"/>`
        + `<rect x="24" y="31" width="80" height="18" fill="#CBD5E1" stroke="#334E68" stroke-width="1.5"/>`
        + `<ellipse cx="64" cy="40" rx="11" ry="9" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="1.8"/>`
        + (h ? "" : rArr(64, 40, 64, 10, "sa-r") + rArr(64, 40, 94, 24, "sa-r") + mArc(64, 40, 15) + lbl(65, 79, "2 F + 2 M (4 ẩn)", "#D97706")),
      squarejournal: () =>
        `<ellipse cx="64" cy="40" rx="22" ry="18" fill="#E2E8F0" stroke="#334E68" stroke-width="1.8"/>`
        + `<rect x="24" y="30" width="80" height="20" fill="#CBD5E1" stroke="#334E68" stroke-width="1.5"/>`
        + `<rect x="53" y="29" width="22" height="22" fill="#FDE68A" stroke="#D97706" stroke-width="1.8"/>`
        + (h ? "" : rArr(64, 40, 64, 10, "sa-r") + mArc(64, 40, 16) + lbl(65, 79, "2 F + 3 M (5 ẩn)", "#B91C1C")),
      thrust: () =>
        `<rect x="44" y="20" width="40" height="40" rx="4" fill="#E2E8F0" stroke="#334E68" stroke-width="1.8"/>`
        + `<rect x="20" y="31" width="86" height="18" fill="#CBD5E1" stroke="#334E68" stroke-width="1.5"/>`
        + `<rect x="38" y="26" width="8" height="28" fill="#1D4ED8"/>`
        + `<rect x="82" y="26" width="8" height="28" fill="#1D4ED8"/>`
        + (h ? "" : rArr(64, 40, 64, 10, "sa-r") + rArr(64, 40, 100, 40, "sa-r") + mArc(64, 40, 15) + lbl(65, 79, "3 F + 2 M (5 ẩn)", "#B91C1C")),
      pin3d: () =>
        `<path d="M 38 56 L 38 28 Q 64 16 90 28 L 90 56 Z" fill="#E2E8F0" stroke="#334E68" stroke-width="1.6"/>`
        + `<rect x="26" y="36" width="76" height="10" rx="5" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="1.8"/>`
        + `<circle cx="38" cy="41" r="4" fill="#FFF" stroke="#102A43" stroke-width="1.4"/>`
        + `<circle cx="90" cy="41" r="4" fill="#FFF" stroke="#102A43" stroke-width="1.4"/>`
        + (h ? "" : rArr(64, 41, 64, 10, "sa-r") + rArr(64, 41, 100, 41, "sa-r") + mArc(64, 41, 14) + lbl(65, 79, "3 F + 2 M (5 ẩn)", "#B91C1C")),
      hinge3d: () =>
        `<rect x="30" y="24" width="26" height="34" fill="#CBD5E1" stroke="#334E68" stroke-width="1.6"/>`
        + `<rect x="74" y="24" width="26" height="34" fill="#E2E8F0" stroke="#334E68" stroke-width="1.6"/>`
        + `<rect x="56" y="22" width="18" height="38" rx="4" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="1.8"/>`
        + `<line x1="56" y1="34" x2="74" y2="34" stroke="#1D4ED8" stroke-width="1.5"/>`
        + `<line x1="56" y1="48" x2="74" y2="48" stroke="#1D4ED8" stroke-width="1.5"/>`
        + (h ? "" : rArr(65, 41, 65, 10, "sa-r") + mArc(65, 41, 16) + lbl(65, 79, "3 F + 2 M (5 ẩn)", "#B91C1C")),
      fixed3d: () =>
        `<rect x="18" y="16" width="18" height="50" fill="#64748B"/>${hatchV(36, 16, 66)}`
        + `<polygon points="36,30 88,24 102,34 102,52 50,58 36,48" fill="#CBD5E1" stroke="#102A43" stroke-width="1.6"/>`
        + (h ? "" : rArr(36, 40, 62, 40, "sa-b", "#1D4ED8") + rArr(36, 40, 36, 12, "sa-r") + mArc(48, 40, 13) + lbl(68, 79, "3 F + 3 M (6 ẩn)", "#B91C1C"))
    };
    const fn = map[type];
    const inner = fn ? fn() : `<rect x="28" y="24" width="64" height="40" rx="6" fill="#EFF6FF" stroke="#1D4ED8" stroke-width="1.6"/>`;
    return `<svg width="150" height="84" viewBox="0 0 130 86" xmlns="http://www.w3.org/2000/svg">${arrowDefs}${inner}</svg>`;
  }

  function renderStepSvg(svgId) {
    switch (svgId) {
      case "step-2-1":
        return stepSvgWrap(
          svgId,
          "Phân tích góc theta bài 2-1: FAy triệt tiêu FBy",
          `<line x1="45" y1="130" x2="315" y2="130" stroke="#627D98" stroke-width="1.4" stroke-dasharray="4 3" marker-end="url(#arr-dark)"/>
           <line x1="125" y1="232" x2="125" y2="24" stroke="#627D98" stroke-width="1.4" stroke-dasharray="4 3" marker-end="url(#arr-dark)"/>
           <text x="319" y="134" font-size="11.5" font-weight="700" fill="#486581">+x</text>
           <text x="131" y="28" font-size="11.5" font-weight="700" fill="#486581">+y</text>
           <text x="110" y="144" font-size="10.5" fill="#486581">O</text>
           <line x1="175" y1="43" x2="175" y2="130" stroke="#0F766E" stroke-width="1.2" stroke-dasharray="3 2"/>
           <line x1="215" y1="130" x2="215" y2="217" stroke="#D97706" stroke-width="1.2" stroke-dasharray="3 2"/>
           ${vec(125, 130, 175, 43, "blue", "FA = 400 lb", 182, 46)}
           ${vec(110, 130, 110, 43, "teal", "FAy=+346,4", 22, 86)}
           ${angleArc(125, 130, 34, 90, 60, "blue", "30\u00B0", 144, 84)}
           ${vec(125, 130, 215, 217, "amber", "FB = 500 lb", 222, 224)}
           ${vec(110, 130, 110, 217, "amber", "FBy=\u2212346,4", 22, 182)}
           ${angleArc(125, 130, 46, 0, -43.85, "amber", "\u03B8=43,9\u00B0", 198, 162)}
           ${vec(125, 130, 295, 130, "red", "FR = 561 lb", 220, 118)}
           ${noteBox("V\u00EC sao sin(\u03B8) = 346,4 / 500?", [
             "FR h\u01B0\u1EDBng d\u1ECDc +x \u21D2 FRy = 0.",
             "Do \u0111\u00F3 FAy v\u00E0 FBy tri\u1EC7t ti\u00EAu:",
             { t: "FAy = +400\u00B7cos30\u00B0 = +346,4 lb", c: "#0F766E" },
             { t: "FBy = \u2212500\u00B7sin(\u03B8) = \u2212346,4 lb", c: "#D97706" },
             "G\u00F3c 30\u00B0 \u0111o t\u1EEB +y n\u00EAn d\u00F9ng cos.",
             "Suy ra sin(\u03B8) = 0,69282",
             { t: "\u21D2 \u03B8 = 43,9\u00B0  |  FR = 561 lb", c: "#DC2626", b: true }
           ])}`,
          250
        );
      case "step-2-2":
        return stepSvgWrap(
          svgId,
          "Tìm góc theta bài 2-2 ở góc phần tư III: 180 + alpha = 253 độ",
          `<rect x="45" y="108" width="130" height="122" fill="#FEF2F2" opacity="0.6"/>
           <text x="48" y="224" font-size="9.6" font-weight="700" fill="#B91C1C">G\u00F3c ph\u1EA7n t\u01B0 III (\u2212,\u2212)</text>
           <line x1="45" y1="108" x2="305" y2="108" stroke="#627D98" stroke-width="1.4" stroke-dasharray="4 3" marker-end="url(#arr-dark)"/>
           <line x1="175" y1="234" x2="175" y2="22" stroke="#627D98" stroke-width="1.4" stroke-dasharray="4 3" marker-end="url(#arr-dark)"/>
           <text x="309" y="112" font-size="11.5" font-weight="700" fill="#486581">+x</text>
           <text x="181" y="26" font-size="11.5" font-weight="700" fill="#486581">+y</text>
           <line x1="141" y1="108" x2="141" y2="216" stroke="#94A3B8" stroke-width="1.2" stroke-dasharray="3 2"/>
           <line x1="141" y1="216" x2="175" y2="216" stroke="#94A3B8" stroke-width="1.2" stroke-dasharray="3 2"/>
           ${vec(175, 108, 141, 108, "blue", "FRx=\u2212162,8", 22, 96)}
           ${vec(175, 108, 175, 216, "teal", "FRy=\u2212520,9", 184, 185)}
           ${vec(175, 108, 141, 216, "red", "FR = 546 N", 52, 192)}
           ${angleArc(175, 108, 40, 180, 252.64, "amber", "\u03B1=72,6\u00B0", 88, 134)}
           ${angleArc(175, 108, 64, 0, 252.64, "red", "\u03B8=253\u00B0 (CCW)", 246, 44)}
           ${noteBox("V\u00EC sao ph\u1EA3i c\u1ED9ng th\u00EAm 180\u00B0?", [
             { t: "FRx = \u2212162,83 N < 0 (tr\u00E1i)", c: "#1D4ED8" },
             { t: "FRy = \u2212520,94 N < 0 (d\u01B0\u1EDBi)", c: "#0F766E" },
             "\u21D2 FR thu\u1ED9c g\u00F3c ph\u1EA7n t\u01B0 III.",
             "M\u00E1y t\u00EDnh ch\u1EC9 cho g\u00F3c nh\u1ECDn:",
             { t: "\u03B1 = arctan(520,94 / 162,83)", c: "#D97706" },
             { t: "\u03B1 = 72,64\u00B0 (t\u1EEB tr\u1EE5c \u2212x)", c: "#D97706" },
             "C\u1ED9ng n\u1EEDa v\u00F2ng \u0111o t\u1EEB +x:",
             { t: "\u03B8 = 180\u00B0 + 72,64\u00B0 = 253\u00B0", c: "#DC2626", b: true }
           ])}`,
          250
        );
      case "step-2-3":
        return stepSvgWrap(
          svgId,
          "Tìm góc theta bài 2-3 ở góc phần tư III: 180 + 22,45 = 202 độ",
          `<rect x="42" y="118" width="163" height="108" fill="#FEF2F2" opacity="0.6"/>
           <text x="50" y="218" font-size="10.2" font-weight="700" fill="#B91C1C">G\u00F3c ph\u1EA7n t\u01B0 III (\u2212, \u2212)</text>
           <line x1="42" y1="118" x2="312" y2="118" stroke="#627D98" stroke-width="1.4" stroke-dasharray="4 3" marker-end="url(#arr-dark)"/>
           <line x1="205" y1="230" x2="205" y2="24" stroke="#627D98" stroke-width="1.4" stroke-dasharray="4 3" marker-end="url(#arr-dark)"/>
           <text x="316" y="122" font-size="11.5" font-weight="700" fill="#486581">+x</text>
           <text x="211" y="28" font-size="11.5" font-weight="700" fill="#486581">+y</text>
           <line x1="79" y1="118" x2="79" y2="170" stroke="#94A3B8" stroke-width="1.2" stroke-dasharray="3 2"/>
           <line x1="79" y1="170" x2="205" y2="170" stroke="#94A3B8" stroke-width="1.2" stroke-dasharray="3 2"/>
           ${vec(205, 118, 79, 118, "blue", "FRx=\u2212103,0 lb", 22, 105)}
           ${vec(205, 118, 205, 170, "teal", "FRy=\u221242,6 lb", 214, 152)}
           ${vec(205, 118, 79, 170, "red", "FR = 111 lb", 48, 192)}
           ${angleArc(205, 118, 56, 180, 202.45, "amber", "\u03B1=22,5\u00B0", 104, 134)}
           ${angleArc(205, 118, 74, 0, 202.45, "red", "\u03B8=202\u00B0 (CCW)", 254, 46)}
           ${noteBox("V\u00EC sao \u03B8 = 180\u00B0 + 22,45\u00B0?", [
             { t: "FRx = \u2212103,05 lb < 0 (tr\u00E1i)", c: "#1D4ED8" },
             { t: "FRy = \u221242,57 lb < 0 (d\u01B0\u1EDBi)", c: "#0F766E" },
             "\u21D2 FR thu\u1ED9c g\u00F3c ph\u1EA7n t\u01B0 III.",
             "G\u00F3c nh\u1ECDn ph\u1EE5 t\u1EEB tr\u1EE5c \u2212x:",
             { t: "\u03B1 = arctan(42,57 / 103,05)", c: "#D97706" },
             { t: "\u03B1 = 22,45\u00B0", c: "#D97706" },
             "C\u1ED9ng th\u00EAm 180\u00B0 t\u1EEB +x CCW:",
             { t: "\u03B8 = 180\u00B0 + 22,45\u00B0 = 202\u00B0", c: "#DC2626", b: true }
           ])}`,
          250
        );
      case "step-2-4":
        return stepSvgWrap(
          svgId,
          "Chuyển gốc đo sang trục nghiêng x' bài 2-4: 72,7 trừ 30 bằng 42,7 độ",
          `<rect x="105" y="30" width="200" height="175" fill="#F0FDFA" opacity="0.6"/>
           <line x1="45" y1="205" x2="312" y2="205" stroke="#627D98" stroke-width="1.4" stroke-dasharray="4 3" marker-end="url(#arr-dark)"/>
           <line x1="105" y1="235" x2="105" y2="22" stroke="#627D98" stroke-width="1.4" stroke-dasharray="4 3" marker-end="url(#arr-dark)"/>
           <text x="316" y="209" font-size="11.5" font-weight="700" fill="#486581">+x</text>
           <text x="111" y="26" font-size="11.5" font-weight="700" fill="#486581">+y</text>
           <line x1="105" y1="205" x2="287" y2="100" stroke="#0F766E" stroke-width="1.9" stroke-dasharray="5 3" marker-end="url(#arr-teal)"/>
           <text x="290" y="96" font-size="11" font-weight="700" fill="#0F766E">tr\u1EE5c x'</text>
           <line x1="153" y1="205" x2="153" y2="51" stroke="#94A3B8" stroke-width="1.2" stroke-dasharray="3 2"/>
           <line x1="105" y1="51" x2="153" y2="51" stroke="#94A3B8" stroke-width="1.2" stroke-dasharray="3 2"/>
           ${vec(105, 205, 153, 205, "blue", "FRx=+115,8", 112, 224)}
           ${vec(105, 205, 105, 51, "blue", "FRy=+371,8", 22, 128)}
           ${vec(105, 205, 153, 51, "red", "FR = 389 N", 160, 48)}
           ${angleArc(105, 205, 58, 0, 30, "teal", "30\u00B0", 180, 192)}
           ${angleArc(105, 205, 84, 30, 72.71, "red", "\u03C6x'=42,7\u00B0", 160, 112)}
           ${angleArc(105, 205, 136, 0, 72.71, "amber", "\u03C6x=72,7\u00B0", 278, 162, true)}
           ${noteBox("V\u00EC sao ph\u1EA3i tr\u1EEB \u0111i 30\u00B0?", [
             "Tr\u1EE5c x' h\u1EE3p +y g\u00F3c 60\u00B0",
             { t: "\u21D2 h\u1EE3p +x g\u00F3c 90\u00B0 \u2212 60\u00B0 = 30\u00B0", c: "#0F766E" },
             "T\u00EDnh g\u00F3c FR so v\u1EDBi +x:",
             { t: "\u03C6x = arctan(371,84/115,75)", c: "#D97706" },
             { t: "\u03C6x = 72,71\u00B0 (g\u00F3c ph\u1EA7n t\u01B0 I)", c: "#D97706" },
             "\u0110\u1EC1 h\u1ECFi g\u00F3c CCW t\u1EEB tr\u1EE5c x':",
             { t: "\u03C6x' = 72,71\u00B0 \u2212 30\u00B0 = 42,7\u00B0", c: "#DC2626", b: true },
             "D\u1EC5 nh\u1EA7m n\u1ED9p 72,7\u00B0!"
           ])}`,
          250
        );
      case "step-2-5":
        return stepSvgWrap(
          svgId,
          "Góc CW từ +x bài 2-5 ở góc phần tư IV: 15,0 độ đối chiếu 345 độ CCW",
          `<rect x="105" y="118" width="200" height="104" fill="#FFFBEB" opacity="0.7"/>
           <text x="192" y="214" font-size="10.2" font-weight="700" fill="#B45309">G\u00F3c ph\u1EA7n t\u01B0 IV (+, \u2212)</text>
           <line x1="42" y1="118" x2="312" y2="118" stroke="#627D98" stroke-width="1.4" stroke-dasharray="4 3" marker-end="url(#arr-dark)"/>
           <line x1="105" y1="230" x2="105" y2="24" stroke="#627D98" stroke-width="1.4" stroke-dasharray="4 3" marker-end="url(#arr-dark)"/>
           <text x="316" y="122" font-size="11.5" font-weight="700" fill="#486581">+x</text>
           <text x="111" y="28" font-size="11.5" font-weight="700" fill="#486581">+y</text>
           <line x1="280" y1="118" x2="280" y2="165" stroke="#94A3B8" stroke-width="1.2" stroke-dasharray="3 2"/>
           <line x1="105" y1="165" x2="280" y2="165" stroke="#94A3B8" stroke-width="1.2" stroke-dasharray="3 2"/>
           ${vec(105, 118, 280, 118, "blue", "FRx=+58,28 kN", 165, 107)}
           ${vec(105, 118, 105, 165, "teal", "FRy=\u221215,60", 14, 184)}
           ${vec(105, 118, 280, 165, "red", "FR = 60,3 kN", 206, 188)}
           ${angleArc(105, 118, 108, 0, -15, "red", "\u03C6CW=15,0\u00B0", 288, 144)}
           ${angleArc(105, 118, 36, 0, 345, "amber", "CCW=345\u00B0", 54, 68, true)}
           ${noteBox("V\u00EC sao l\u1EA5y 15,0\u00B0 CW?", [
             { t: "FRx = +58,28 kN > 0 (ph\u1EA3i)", c: "#1D4ED8" },
             { t: "FRy = \u221215,60 kN < 0 (d\u01B0\u1EDBi)", c: "#0F766E" },
             "\u21D2 FR n\u1EB1m g\u00F3c ph\u1EA7n t\u01B0 IV.",
             "G\u00F3c nh\u1ECDn d\u01B0\u1EDBi +x (chi\u1EC1u CW):",
             { t: "\u03C6 = arctan(15,60 / 58,28)", c: "#DC2626" },
             { t: "\u03C6CW = 15,0\u00B0 (theo y\u00EAu c\u1EA7u)", c: "#DC2626", b: true },
             "N\u1EBFu \u0111\u1EC1 h\u1ECFi CCW t\u1EEB +x:",
             { t: "\u03B8CCW = 360\u00B0 \u2212 15\u00B0 = 345\u00B0", c: "#D97706" }
           ])}`,
          250
        );
      case "step-2-6":
        return stepSvgWrap(
          svgId,
          "Định lý Varignon bài 2-6 quanh tâm P(4, 3)",
          `${pivotRing(175, 58, "P(4, 3)", 175, 25)}
           ${angleArc(175, 58, 17, -25, 195, "red", "", 175, 58, true)}
           <circle cx="245" cy="118" r="3.5" fill="#102A43"/>
           <text x="252" y="114" font-size="10.2" font-weight="700" fill="#102A43">B(6,0)</text>
           ${dimLine(175, 118, 245, 118, "\u0394xB=+2m", 210, 134, "#0F766E")}
           ${dimLine(175, 58, 175, 118, "\u0394yB=\u22123m", 142, 92, "#0F766E")}
           ${vec(245, 118, 298, 118, "blue", "FBx=+100", 268, 134)}
           ${vec(245, 118, 245, 62, "red", "FBy=+240", 252, 74)}
           <circle cx="105" cy="210" r="3.5" fill="#102A43"/>
           <text x="48" y="216" font-size="10.2" font-weight="700" fill="#102A43">A(2,\u22125)</text>
           ${dimLine(105, 58, 175, 58, "\u0394xA=\u22122m", 118, 46, "#0F766E")}
           ${dimLine(105, 58, 105, 210, "\u0394yA=\u22128m", 66, 138, "#0F766E")}
           ${vec(105, 210, 200, 210, "blue", "FAx=+346,4", 128, 228)}
           ${vec(105, 210, 105, 152, "amber", "FAy=+200", 112, 166)}
           ${noteBox("Chi\u1EC1u quay quanh P (CCW +)", [
             "MP = \u0394x\u00B7Fy \u2212 \u0394y\u00B7Fx",
             { t: "B: +2\u00B7240 = +480 (CCW)", c: "#DC2626" },
             { t: "B: \u2212(\u22123)\u00B7100 = +300 (CCW)", c: "#1D4ED8" },
             { t: "A: (\u22122)\u00B7200 = \u2212400 (CW)", c: "#D97706" },
             { t: "A: \u2212(\u22128)\u00B7346,4 = +2771 (CCW)", c: "#1D4ED8" },
             "T\u1ED5ng m\u00F4men quanh P:",
             { t: "MP = +3151 N\u00B7m", c: "#0F766E", b: true },
             { t: "\u2248 3,15 kN\u00B7m (CCW)", c: "#DC2626", b: true }
           ])}`,
          250
        );
      case "step-2-7":
        return stepSvgWrap(
          svgId,
          "Tách F3x và F3y tại (5, -4) quanh tâm A bài 2-7",
          `<polygon points="60,65 257,65 257,200 243,200 243,79 60,79" fill="#E2E8F0" stroke="#486581" stroke-width="1.4"/>
           ${pivotRing(60, 72, "T\u00E2m A(0,0)", 60, 50)}
           <line x1="60" y1="200" x2="250" y2="200" stroke="#94A3B8" stroke-width="1.2" stroke-dasharray="3 2"/>
           ${dimLine(60, 96, 250, 96, "\u0394x = 5 m", 168, 110, "#DC2626")}
           ${dimLine(60, 72, 60, 200, "4 m", 36, 140, "#0F766E")}
           ${vec(136, 72, 136, 122, "blue", "F1y (CW \u2212)", 84, 136)}
           ${vec(250, 72, 250, 24, "teal", "F2y (CCW +)", 256, 38)}
           ${vec(250, 200, 316, 200, "teal", "F3x (+)", 276, 218)}
           ${vec(250, 200, 250, 242, "red", "F3y (\u2212)", 188, 238)}
           ${noteBox("V\u00EC sao F3x v\u00E0 F3y ng\u01B0\u1EE3c d\u1EA5u?", [
             "F1x, F2x \u0111i qua A \u21D2 M = 0.",
             "M(F1y) = \u2212519,6 N\u00B7m (CW)",
             "M(F2y) = +1732,1 N\u00B7m (CCW)",
             "T\u1EA1i (5, \u22124) x\u00E9t ri\u00EAng F3:",
             { t: "F3y xu\u1ED1ng, d=5 \u21D2 \u22124,0\u00B7F3", c: "#DC2626" },
             { t: "F3x ph\u1EA3i, d=4 \u21D2 +2,4\u00B7F3", c: "#0F766E" },
             "Hai m\u00F4men ng\u01B0\u1EE3c chi\u1EC1u quay!",
             { t: "M(F3) = \u22124 + 2,4 = \u22121,6\u00B7F3", c: "#DC2626", b: true }
           ])}`,
          250
        );
      case "step-2-8":
        return stepSvgWrap(
          svgId,
          "Tính mômen ngẫu lực 5 kN bài 2-8 chọn tâm tại A",
          `<line x1="45" y1="215" x2="310" y2="215" stroke="#94A3B8" stroke-width="1.2" stroke-dasharray="4 3" marker-end="url(#arr-dark)"/>
           <line x1="115" y1="232" x2="115" y2="22" stroke="#94A3B8" stroke-width="1.2" stroke-dasharray="4 3" marker-end="url(#arr-dark)"/>
           <text x="314" y="219" font-size="10.5" fill="#486581">x</text>
           <text x="120" y="30" font-size="10.5" fill="#486581">y</text>
           <text x="103" y="229" font-size="10" fill="#627D98">O</text>
           ${pivotRing(95, 55, "A(\u22120,5; 4)", 60, 34)}
           <circle cx="220" cy="175" r="4" fill="#102A43"/>
           <text x="226" y="194" font-size="10.5" font-weight="700" fill="#102A43">B(2; 1)</text>
           <line x1="95" y1="175" x2="220" y2="175" stroke="#94A3B8" stroke-width="1.2" stroke-dasharray="3 2"/>
           ${dimLine(95, 55, 220, 55, "\u0394x = +2,5 m", 172, 46, "#0F766E")}
           ${dimLine(95, 55, 95, 175, "\u0394y=\u22123m", 58, 120, "#0F766E")}
           ${vec(220, 175, 282, 175, "blue", "FBx=+2,5", 242, 166)}
           ${vec(220, 175, 220, 95, "red", "FBy=+4,33", 228, 116)}
           ${angleArc(155, 125, 30, -35, 205, "amber", "CCW (+)", 155, 129)}
           ${noteBox("Ch\u1ECDn t\u00E2m A \u0111\u1EC3 b\u1ECF l\u1EF1c FA", [
             "A n\u1EB1m TR\u00C1I tr\u1EE5c y (\u22120,5),",
             "B n\u1EB1m PH\u1EA2I tr\u1EE5c y (+2):",
             { t: "\u0394x = 2 \u2212 (\u22120,5) = +2,5 m", c: "#0F766E" },
             { t: "\u0394y = 1 \u2212 4 = \u22123,0 m", c: "#0F766E" },
             "Quay quanh A (c\u1EA3 hai CCW):",
             { t: "FBy: 2,5\u00B74,330 = +10,825", c: "#DC2626" },
             { t: "FBx: \u2212(\u22123)\u00B72,5 = +7,500", c: "#1D4ED8" },
             { t: "MC = +18,3 kN\u00B7m (CCW)", c: "#DC2626", b: true }
           ])}`,
          250
        );
      case "step-2-9":
        return stepSvgWrap(
          svgId,
          "Phân tích cánh tay đòn thực hai ngẫu lực bài 2-9",
          `<text x="22" y="28" font-size="10.5" font-weight="700" fill="#1D4ED8">Ng\u1EABu 1 (200 lb ngang)</text>
           <line x1="65" y1="48" x2="270" y2="48" stroke="#94A3B8" stroke-width="1" stroke-dasharray="3 2"/>
           <line x1="65" y1="96" x2="270" y2="96" stroke="#94A3B8" stroke-width="1" stroke-dasharray="3 2"/>
           ${vec(235, 48, 155, 48, "blue", "200 lb (\u2190)", 150, 39)}
           ${vec(95, 96, 175, 96, "blue", "200 lb (\u2192)", 110, 114)}
           ${dimLine(262, 48, 262, 96, "d1=1,5ft", 300, 76, "#0F766E")}
           ${dimLine(95, 72, 235, 72, "2 ft (nhi\u1EC5u)", 165, 68, "#94A3B8")}
           ${angleArc(56, 72, 16, -30, 200, "amber", "+300", 56, 76)}
           <line x1="20" y1="124" x2="328" y2="124" stroke="#CBD5E1" stroke-width="1" stroke-dasharray="4 3"/>
           <text x="22" y="140" font-size="10.5" font-weight="700" fill="#DC2626">Ng\u1EABu 2 (c\u1EB7p F nghi\u00EAng 30\u00B0)</text>
           <line x1="165" y1="158" x2="165" y2="216" stroke="#486581" stroke-width="1.5"/>
           <circle cx="165" cy="158" r="3" fill="#102A43"/>
           <circle cx="165" cy="216" r="3" fill="#102A43"/>
           ${vec(165, 158, 165, 136, "dark", "Fsin30\u00B0 (d=0)", 174, 144, true)}
           ${vec(165, 216, 165, 238, "dark", "Fsin30\u00B0 (d=0)", 174, 238, true)}
           ${vec(165, 158, 92, 158, "red", "Fcos30\u00B0 (\u2190)", 40, 152)}
           ${vec(165, 216, 238, 216, "red", "Fcos30\u00B0 (\u2192)", 244, 220)}
           ${dimLine(78, 158, 78, 216, "d2=1,25", 42, 190, "#0F766E")}
           ${noteBox("C\u00E1nh tay \u0111\u00F2n vu\u00F4ng g\u00F3c th\u1EF1c", [
             "L\u1EF1c ngang \u2192 \u0111o d theo \u0110\u1EE8NG:",
             { t: "M1 = +200\u00B71,5 = +300 lb\u00B7ft", c: "#1D4ED8" },
             "2 ft song song l\u1EF1c \u21D2 B\u1ECE!",
             "C\u1EB7p F: 2 \u0111i\u1EC3m c\u00F9ng \u0111\u01B0\u1EDDng \u0111\u1EE9ng",
             "\u21D2 Fsin30\u00B0 c\u00F3 d = 0 (tri\u1EC7t ti\u00EAu).",
             { t: "M2 = +1,25\u00B7F\u00B7cos30\u00B0 (CCW)", c: "#DC2626" },
             "Gi\u1EA3i 300 + M2 = 450:",
             { t: "F = 138,6 \u2248 139 lb", c: "#DC2626", b: true }
           ])}`,
          250
        );
      case "step-2-10":
        return stepSvgWrap(
          svgId,
          "Chứng minh tính bất biến của ngẫu lực bài 2-10 quanh O và A",
          `<rect x="75" y="110" width="230" height="24" fill="#E2E8F0" stroke="#334E68" stroke-width="1.5"/>
           <rect x="305" y="72" width="14" height="96" fill="#94A3B8"/>
           ${pivotRing(305, 110, "O(0,0)", 295, 86)}
           ${pivotRing(180, 134, "A(\u22121,8;\u22120,3)", 128, 166)}
           <circle cx="75" cy="110" r="3.5" fill="#102A43"/>
           <text x="22" y="156" font-size="10.2" font-weight="700" fill="#102A43">B(\u22123,3;0)</text>
           ${vec(75, 110, 26, 110, "blue", "RBx=\u22124,66", 16, 98)}
           ${vec(75, 110, 75, 42, "red", "RBy=+7,39", 82, 54)}
           ${vec(180, 134, 225, 134, "blue", "RAx", 228, 146, true)}
           ${vec(180, 134, 180, 182, "red", "RAy", 186, 182, true)}
           ${dimLine(75, 196, 180, 196, "\u0394x = \u22121,5 m", 128, 210, "#0F766E")}
           ${dimLine(180, 196, 305, 196, "1,8 m", 242, 210, "#627D98")}
           ${dimLine(75, 228, 305, 228, "xB = \u22123,3 m (t\u1EDBi O)", 190, 242, "#1D4ED8")}
           ${dimLine(146, 110, 146, 134, "0,3m", 122, 126, "#0F766E")}
           ${noteBox("\u0110\u1ED5i t\u00E2m O \u2192 A: M kh\u00F4ng \u0111\u1ED5i!", [
             "RB = (\u22124,657; +7,389) kN",
             "RA = \u2212RB = (+4,657; \u22127,389)",
             { t: "C\u00E1ch (a) quanh O(0,0):", c: "#1D4ED8", b: true },
             "MO(B) = (\u22123,3)(7,389) = \u221224,383",
             "MO(A) = +13,300+1,397 = +14,697",
             { t: "\u21D2 MO = \u22129,686 kN\u00B7m (CW)", c: "#DC2626" },
             { t: "C\u00E1ch (b) quanh A (\u22121,5; +0,3):", c: "#0F766E", b: true },
             "MA = \u221211,083 + 1,397 = \u22129,686",
             { t: "MO = MA = 9,69 kN\u00B7m CW", c: "#DC2626", b: true }
           ])}`,
          250
        );
      default:
        return "";
    }
  }

  const layerSupportCache = {};
  function getSupportedLayers(id) {
    if (!layerSupportCache[id]) {
      const base = drawDiagram(id, { showFbd: false, showAxes: false, showHints: false });
      layerSupportCache[id] = {
        fbd: drawDiagram(id, { showFbd: true, showAxes: false, showHints: false }) !== base,
        axes: drawDiagram(id, { showFbd: false, showAxes: true, showHints: false }) !== base,
        hints: drawDiagram(id, { showFbd: false, showAxes: false, showHints: true }) !== base
      };
    }
    return layerSupportCache[id];
  }

  window.TLU_SVG = {
    renderProblemSvg: drawDiagram,
    renderSupportSvg: renderSupportSvg,
    renderStepSvg: renderStepSvg,
    getSupportedLayers: getSupportedLayers
  };
})();
