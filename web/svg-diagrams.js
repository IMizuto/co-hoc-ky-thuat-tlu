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

  const slopeTri = (x, y, dx, dy, hLabel, vLabel, hypLabel) => {
    const len = Math.hypot(dx, dy) || 1;
    const ux = (-Math.sign(dx || 1) * Math.abs(dy)) / len;
    const uy = (Math.sign(dy || 1) * Math.abs(dx)) / len;
    const hx = (x + dx / 2).toFixed(1);
    const hy = (y + (dy > 0 ? -5 : 13)).toFixed(1);
    const vx = (x + dx + (dx > 0 ? 5 : -5)).toFixed(1);
    const vy = (y + dy / 2 + 4).toFixed(1);
    const vAnchor = dx > 0 ? "start" : "end";
    const px = (x + dx / 2 + ux * 12).toFixed(1);
    const py = (y + dy / 2 + uy * 12 + 4).toFixed(1);
    return `<polygon points="${x},${y} ${x + dx},${y} ${x + dx},${y + dy}" fill="#FEF3C7" stroke="#D97706" stroke-width="1.2"/>
            <text x="${hx}" y="${hy}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400E">${hLabel}</text>
            <text x="${vx}" y="${vy}" text-anchor="${vAnchor}" font-size="10.5" font-weight="700" fill="#92400E">${vLabel}</text>
            <text x="${px}" y="${py}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400E">${hypLabel}</text>`;
  };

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
        body = `
          <rect x="45" y="45" width="470" height="210" rx="8" fill="#FFFFFF" stroke="#BCCCDC" stroke-width="1.5"/>
          <text x="280" y="75" text-anchor="middle" font-size="14" font-weight="700" fill="#102A43">${
            id === "1-1" ? "S\u01A1 \u0111\u1ED3 Quy \u0111\u1ED5i \u0110\u01A1n v\u1ECB K\u1EF9 thu\u1EADt (SI \u2194 US)" :
            "Ph\u00E2n bi\u1EC7t Kh\u1ED1i l\u01B0\u1EE3ng (kg, slug) & Tr\u1ECDng l\u01B0\u1EE3ng (N, lb)"
          }</text>
          <rect x="75" y="110" width="160" height="80" rx="6" fill="#EFF6FF" stroke="#1D4ED8" stroke-width="1.5"/>
          <text x="155" y="145" text-anchor="middle" font-size="13" font-weight="700" fill="#1D4ED8">H\u1EC7 Anh (US)</text>
          <text x="155" y="168" text-anchor="middle" font-size="12" fill="#334E68">ft, lb, slug, g = 32,2 ft/s\u00B2</text>
          ${vec(245, 150, 315, 150, "teal", "\u00D7 h\u1EC7 s\u1ED1", 252, 138)}
          <rect x="325" y="110" width="160" height="80" rx="6" fill="#F0FDFA" stroke="#0F766E" stroke-width="1.5"/>
          <text x="405" y="145" text-anchor="middle" font-size="13" font-weight="700" fill="#0F766E">H\u1EC7 SI chu\u1EA9n</text>
          <text x="405" y="168" text-anchor="middle" font-size="12" fill="#334E68">m, N, kg, g = 9,81 m/s\u00B2</text>
        `;
        break;
      case "1-3":
        body = `
          <text x="280" y="32" text-anchor="middle" font-size="13" font-weight="700" fill="#102A43">\u0110\u1ECBnh lu\u1EADt V\u1EA1n v\u1EADt H\u1EA5p d\u1EABn gi\u1EEFa 2 qu\u1EA3 c\u1EA7u</text>
          ${axes ? `<line x1="72" y1="145" x2="492" y2="145" stroke="#627D98" stroke-width="1.3" stroke-dasharray="4 3" marker-end="url(#arr-dark)"/>
                    <text x="498" y="149" font-size="11.5" font-weight="700" fill="#486581">+x</text>
                    <line x1="405" y1="262" x2="405" y2="52" stroke="#627D98" stroke-width="1.3" stroke-dasharray="4 3" marker-end="url(#arr-dark)"/>
                    <text x="413" y="58" font-size="11.5" font-weight="700" fill="#486581">+y</text>` : ""}
          <circle cx="155" cy="145" r="36" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2"/>
          <text x="155" y="141" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1D4ED8">m1</text>
          <text x="155" y="156" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1D4ED8">80 kg</text>
          <circle cx="405" cy="145" r="28" fill="#CCFBF1" stroke="#0F766E" stroke-width="2"/>
          <text x="405" y="141" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0F766E">m2</text>
          <text x="405" y="156" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0F766E">50 kg</text>
          <line x1="155" y1="181" x2="155" y2="214" stroke="#94A3B8" stroke-width="1" stroke-dasharray="3 2"/>
          <line x1="405" y1="173" x2="405" y2="214" stroke="#94A3B8" stroke-width="1" stroke-dasharray="3 2"/>
          ${dimLine(155, 206, 405, 206, "r = 0,4 m", 280, 224, "#486581")}
          ${fbd ? vec(191, 145, 252, 145, "red", "F = 1,67 \u03BCN", 196, 128)
                  + vec(377, 145, 316, 145, "red", "F", 342, 128)
                  + vec(405, 173, 405, 252, "amber", "W2 = 490,5 N", 416, 246) : ""}
          ${hints ? `<text x="280" y="284" text-anchor="middle" font-size="11" font-weight="700" fill="#92400E">F = G\u00B7m1\u00B7m2/r\u00B2 = 1,67 \u03BCN | W2 = 490,5 N | F/W2 = 3,40\u00D710\u207B\u2079</text>` : ""}
        `;
        break;
      case "1-4":
        body = `
          ${axes ? `<line x1="70" y1="225" x2="455" y2="225" stroke="#627D98" stroke-width="1.3" stroke-dasharray="4 3" marker-end="url(#arr-dark)"/>
                    <text x="462" y="229" font-size="11.5" font-weight="700" fill="#486581">+x</text>
                    <line x1="120" y1="262" x2="120" y2="36" stroke="#627D98" stroke-width="1.3" stroke-dasharray="4 3" marker-end="url(#arr-dark)"/>
                    <text x="128" y="42" font-size="11.5" font-weight="700" fill="#486581">+y</text>
                    <text x="106" y="242" text-anchor="end" font-size="11" font-weight="700" fill="#486581">O</text>` : ""}
          <circle cx="120" cy="225" r="4.5" fill="#102A43"/>
          ${vec(120, 225, 264, 225, "blue", "F1 = 300 N", 160, 248)}
          ${vec(120, 225, 216, 59, "blue", "F2 = 400 N", 156, 114)}
          ${angleArc(120, 225, 48, 0, 60, "amber", "60\u00B0", 162, 186)}
          ${fbd ? `<line x1="264" y1="225" x2="360" y2="59" stroke="#9FB3C8" stroke-dasharray="5 3" stroke-width="1.6"/>
                   <line x1="216" y1="59" x2="360" y2="59" stroke="#9FB3C8" stroke-dasharray="5 3" stroke-width="1.6"/>
                   ${vec(120, 225, 360, 59, "red", "FR = 608 N", 368, 56)}` : ""}
          ${hints ? angleArc(120, 225, 78, 0, 34.7, "red", "\u03B1 = 34,7\u00B0", 214, 206)
                    + angleArc(264, 225, 32, 60, 180, "teal", "120\u00B0", 242, 186)
                    + `<text x="280" y="286" text-anchor="middle" font-size="11" font-weight="700" fill="#92400E">FR = \u221A(300\u00B2 + 400\u00B2 \u2212 2\u00B7300\u00B7400\u00B7cos120\u00B0) = 608 N | \u03B1 = 34,7\u00B0</text>` : ""}
        `;
        break;
      case "1-5":
        body = `
          ${axes ? `<line x1="100" y1="68" x2="470" y2="68" stroke="#627D98" stroke-width="1.3" stroke-dasharray="4 3" marker-end="url(#arr-dark)"/>
                    <text x="477" y="72" font-size="11.5" font-weight="700" fill="#486581">+x</text>
                    <line x1="280" y1="30" x2="280" y2="262" stroke="#627D98" stroke-width="1.3" stroke-dasharray="4 3"/>
                    <text x="288" y="36" font-size="11.5" font-weight="700" fill="#486581">y</text>
                    <text x="268" y="58" text-anchor="end" font-size="11" font-weight="700" fill="#486581">O</text>`
                 : `<line x1="110" y1="68" x2="455" y2="68" stroke="#CBD5E1" stroke-dasharray="4 3"/>`}
          <line x1="280" y1="68" x2="460" y2="172" stroke="#1D4ED8" stroke-width="1.7" stroke-dasharray="5 3"/>
          <text x="466" y="178" font-size="11.5" font-weight="700" fill="#1D4ED8">tr\u1EE5c u</text>
          <line x1="280" y1="68" x2="120" y2="228" stroke="#0F766E" stroke-width="1.7" stroke-dasharray="5 3"/>
          <text x="112" y="236" text-anchor="end" font-size="11.5" font-weight="700" fill="#0F766E">tr\u1EE5c v</text>
          ${angleArc(280, 68, 56, 0, -30, "blue", "30\u00B0", 352, 86)}
          ${angleArc(280, 68, 48, -90, -135, "teal", "45\u00B0", 242, 126)}
          ${vec(280, 68, 280, 240, "red", "F = 600 N", 292, 248)}
          <circle cx="280" cy="68" r="4.5" fill="#102A43"/>
          ${fbd ? `<line x1="389" y1="131" x2="280" y2="240" stroke="#94A3B8" stroke-width="1.4" stroke-dasharray="4 3"/>
                   <line x1="171" y1="177" x2="280" y2="240" stroke="#94A3B8" stroke-width="1.4" stroke-dasharray="4 3"/>
                   ${vec(280, 68, 389, 131, "blue", "Fu = 439 N", 398, 126)}
                   ${vec(280, 68, 171, 177, "teal", "Fv = 538 N", 98, 152)}` : ""}
          ${hints ? angleArc(280, 68, 34, -30, -90, "amber", "60\u00B0", 308, 112)
                    + `<text x="348" y="156" font-size="11" font-weight="700" fill="#92400E">75\u00B0</text>
                       <text x="280" y="286" text-anchor="middle" font-size="11" font-weight="700" fill="#92400E">\u0110\u1ECBnh l\u00FD sin: Fu/sin45\u00B0 = Fv/sin60\u00B0 = 600/sin75\u00B0 \u21D2 Fu = 439 N, Fv = 538 N</text>` : ""}
        `;
        break;

      /* === CHƯƠNG 2 === */
      case "2-1":
        body = `
          <rect x="130" y="95" width="35" height="110" fill="#E2E8F0" stroke="#486581" stroke-width="1.5"/>
          ${axes ? `<line x1="95" y1="150" x2="452" y2="150" stroke="#627D98" stroke-width="1.3" stroke-dasharray="4 3" marker-end="url(#arr-dark)"/>
                    <text x="459" y="154" font-size="11.5" font-weight="700" fill="#486581">+x</text>
                    <line x1="165" y1="258" x2="165" y2="30" stroke="#627D98" stroke-width="1.3" stroke-dasharray="4 3" marker-end="url(#arr-dark)"/>
                    <text x="172" y="36" font-size="11.5" font-weight="700" fill="#486581">+y</text>
                    <text x="148" y="168" text-anchor="end" font-size="11" font-weight="700" fill="#486581">O</text>`
                 : `<line x1="95" y1="150" x2="435" y2="150" stroke="#CBD5E1"/><line x1="165" y1="32" x2="165" y2="258" stroke="#CBD5E1"/>`}
          ${vec(165, 150, 223, 50, "blue", "FA = 400 lb", 232, 54)}
          ${angleArc(165, 150, 44, 90, 60, "blue", "30\u00B0", 184, 94)}
          ${vec(165, 150, 264, 246, "blue", "FB = 500 lb", 272, 252)}
          ${angleArc(165, 150, 48, 0, -43.9, "amber", "\u03B8 = 43,9\u00B0", 248, 184)}
          <circle cx="165" cy="150" r="4" fill="#102A43"/>
          ${fbd ? `<line x1="223" y1="50" x2="223" y2="150" stroke="#0F766E" stroke-width="1.2" stroke-dasharray="3 3"/>
                   <line x1="264" y1="246" x2="264" y2="150" stroke="#0F766E" stroke-width="1.2" stroke-dasharray="3 3"/>
                   <text x="230" y="98" font-size="10.5" font-weight="700" fill="#0F766E">FAy = +346</text>
                   <text x="272" y="206" font-size="10.5" font-weight="700" fill="#0F766E">FBy = \u2212346</text>
                   ${vec(165, 150, 365, 150, "red", "FR = 561 lb (d\u1ECDc +x)", 358, 134)}` : ""}
          ${hints ? `<text x="280" y="286" text-anchor="middle" font-size="11" font-weight="700" fill="#92400E">\u2211Fy = 400cos30\u00B0 \u2212 500sin\u03B8 = 0 \u21D2 \u03B8 = 43,9\u00B0 | FR = \u2211Fx = 561 lb</text>` : ""}
        `;
        break;
      case "2-2":
        body = `
          ${axes ? `<line x1="88" y1="145" x2="452" y2="145" stroke="#627D98" stroke-width="1.3" stroke-dasharray="4 3" marker-end="url(#arr-dark)"/>
                    <text x="459" y="149" font-size="11.5" font-weight="700" fill="#486581">+x</text>
                    <line x1="260" y1="258" x2="260" y2="30" stroke="#627D98" stroke-width="1.3" stroke-dasharray="4 3" marker-end="url(#arr-dark)"/>
                    <text x="267" y="36" font-size="11.5" font-weight="700" fill="#486581">+y</text>
                    <text x="246" y="136" text-anchor="end" font-size="11" font-weight="700" fill="#486581">O</text>`
                 : `<line x1="95" y1="145" x2="445" y2="145" stroke="#CBD5E1"/><line x1="260" y1="30" x2="260" y2="258" stroke="#CBD5E1"/>`}
          ${vec(260, 145, 380, 235, "blue", "F1 = 850 N", 386, 244)}
          ${vec(260, 145, 205, 240, "blue", "F2 = 625 N", 122, 248)}
          ${vec(260, 145, 178, 63, "blue", "F3 = 750 N", 104, 56)}
          <circle cx="260" cy="145" r="4" fill="#102A43"/>
          ${hints ? slopeTri(332, 199, 28, 21, "4", "3", "5")
                    + angleArc(260, 145, 38, -90, -120, "amber", "30\u00B0", 224, 182)
                    + angleArc(260, 145, 42, 90, 135, "amber", "45\u00B0", 234, 92)
                    + `<text x="280" y="286" text-anchor="middle" font-size="11" font-weight="700" fill="#92400E">\u2211Fx = \u2212163 N, \u2211Fy = \u2212521 N \u21D2 FR = 546 N, \u03B8 = 253\u00B0 CCW</text>` : ""}
          ${fbd ? angleArc(260, 145, 22, 0, 253, "red", "", 0, 0, true)
                  + `<line x1="274" y1="128" x2="312" y2="104" stroke="#DC2626" stroke-width="1" stroke-dasharray="2 2"/>`
                  + `<text x="348" y="102" text-anchor="middle" font-size="11" font-weight="700" fill="#DC2626">\u03B8 = 253\u00B0 CCW</text>`
                  + vec(260, 145, 229, 245, "red", "FR = 546 N", 270, 260) : ""}
        `;
        break;
      case "2-3":
        body = `
          ${axes ? `<line x1="95" y1="140" x2="455" y2="140" stroke="#627D98" stroke-width="1.3" stroke-dasharray="4 3" marker-end="url(#arr-dark)"/>
                    <text x="462" y="144" font-size="11.5" font-weight="700" fill="#486581">+x</text>
                    <line x1="280" y1="260" x2="280" y2="28" stroke="#627D98" stroke-width="1.3" stroke-dasharray="4 3" marker-end="url(#arr-dark)"/>
                    <text x="288" y="34" font-size="11.5" font-weight="700" fill="#486581">+y</text>
                    <text x="292" y="132" font-size="11" font-weight="700" fill="#486581">O</text>`
                 : `<line x1="95" y1="140" x2="445" y2="140" stroke="#CBD5E1"/><line x1="280" y1="30" x2="280" y2="258" stroke="#CBD5E1"/>`}
          ${vec(280, 140, 200, 60, "blue", "F1 = 60 lb", 128, 54)}
          ${vec(280, 140, 184, 196, "blue", "F2 = 70 lb", 112, 212)}
          ${vec(280, 140, 280, 240, "blue", "F3 = 50 lb", 290, 246)}
          <circle cx="280" cy="140" r="4" fill="#102A43"/>
          ${hints ? `<polygon points="236,96 212,96 212,72" fill="#FEF3C7" stroke="#D97706" stroke-width="1.2"/>
                     <text x="224" y="109" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400E">1</text>
                     <text x="202" y="88" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400E">1</text>
                     <text x="234" y="79" font-size="10.5" font-weight="700" fill="#92400E">\u221A2</text>`
                    + angleArc(280, 140, 34, -90, -150, "amber", "60\u00B0", 254, 186)
                    + `<text x="280" y="286" text-anchor="middle" font-size="11" font-weight="700" fill="#92400E">\u2211Fx = \u2212103 lb, \u2211Fy = \u221242,6 lb \u21D2 FR = 111 lb, \u03B8 = 202\u00B0 CCW</text>` : ""}
          ${fbd ? angleArc(280, 140, 20, 0, 202, "red", "", 0, 0, true)
                  + `<line x1="292" y1="124" x2="326" y2="96" stroke="#DC2626" stroke-width="1" stroke-dasharray="2 2"/>`
                  + `<text x="364" y="94" text-anchor="middle" font-size="11" font-weight="700" fill="#DC2626">\u03B8 = 202\u00B0 CCW</text>`
                  + vec(280, 140, 176, 182, "red", "FR = 111 lb", 92, 168) : ""}
        `;
        break;
      case "2-4":
        body = `
          ${axes ? `<line x1="75" y1="185" x2="455" y2="185" stroke="#627D98" stroke-width="1.3" stroke-dasharray="4 3" marker-end="url(#arr-dark)"/>
                    <text x="462" y="189" font-size="11.5" font-weight="700" fill="#486581">+x</text>
                    <line x1="250" y1="255" x2="250" y2="28" stroke="#627D98" stroke-width="1.3" stroke-dasharray="4 3" marker-end="url(#arr-dark)"/>
                    <text x="236" y="34" text-anchor="end" font-size="11.5" font-weight="700" fill="#486581">+y</text>
                    <text x="236" y="203" text-anchor="end" font-size="11" font-weight="700" fill="#486581">O</text>`
                 : `<line x1="85" y1="185" x2="445" y2="185" stroke="#CBD5E1"/><line x1="250" y1="30" x2="250" y2="252" stroke="#CBD5E1"/>`}
          <line x1="250" y1="185" x2="418" y2="88" stroke="#0F766E" stroke-width="1.8" stroke-dasharray="5 3" marker-end="url(#arr-teal)"/>
          <text x="424" y="84" font-size="11.5" font-weight="700" fill="#0F766E">tr\u1EE5c x'</text>
          ${vec(250, 185, 395, 132, "blue", "F1 = 300 N", 404, 144)}
          ${vec(250, 185, 250, 58, "blue", "F2 = 200 N", 170, 54)}
          ${vec(250, 185, 120, 131, "blue", "F3 = 180 N", 46, 124)}
          <circle cx="250" cy="185" r="4" fill="#102A43"/>
          ${hints ? slopeTri(175, 154, -36, -15, "12", "5", "13")
                    + angleArc(250, 185, 42, 90, 30, "teal", "60\u00B0", 282, 146)
                    + angleArc(250, 185, 118, 30, 20, "amber", "\u03B8 = 10\u00B0", 388, 121)
                    + `<text x="280" y="286" text-anchor="middle" font-size="11" font-weight="700" fill="#92400E">\u2211Fx = +116 N, \u2211Fy = +372 N \u21D2 FR = 389 N, \u03C6x' = 72,7\u00B0 \u2212 30\u00B0 = 42,7\u00B0</text>` : ""}
          ${fbd ? angleArc(250, 185, 90, 30, 72.7, "red", "\u03C6x' = 42,7\u00B0", 334, 98)
                  + vec(250, 185, 292, 51, "red", "FR = 389 N", 302, 46) : ""}
        `;
        break;
      case "2-5":
        body = `
          ${axes ? `<line x1="88" y1="148" x2="462" y2="148" stroke="#627D98" stroke-width="1.3" stroke-dasharray="4 3" marker-end="url(#arr-dark)"/>
                    <text x="469" y="152" font-size="11.5" font-weight="700" fill="#486581">+x</text>
                    <line x1="240" y1="260" x2="240" y2="30" stroke="#627D98" stroke-width="1.3" stroke-dasharray="4 3" marker-end="url(#arr-dark)"/>
                    <text x="247" y="36" font-size="11.5" font-weight="700" fill="#486581">+y</text>
                    <text x="226" y="138" text-anchor="end" font-size="11" font-weight="700" fill="#486581">O</text>`
                 : `<line x1="90" y1="148" x2="450" y2="148" stroke="#CBD5E1"/><line x1="240" y1="30" x2="240" y2="258" stroke="#CBD5E1"/>`}
          ${vec(240, 148, 368, 52, "blue", "50 kN", 376, 54)}
          ${vec(240, 148, 340, 248, "blue", "40 kN", 348, 254)}
          ${vec(240, 148, 186, 242, "blue", "F = 20 kN", 118, 252)}
          <circle cx="240" cy="148" r="4" fill="#102A43"/>
          ${hints ? slopeTri(292, 109, 32, -24, "4", "3", "5")
                    + slopeTri(286, 194, 26, 26, "1", "1", "\u221A2")
                    + angleArc(240, 148, 42, 180, 240, "amber", "60\u00B0", 196, 182)
                    + `<text x="280" y="286" text-anchor="middle" font-size="11" font-weight="700" fill="#92400E">\u2211Fx = +58,3 kN, \u2211Fy = \u221215,6 kN \u21D2 FR = 60,3 kN, \u03C6 = 15,0\u00B0 CW</text>` : ""}
          ${fbd ? angleArc(240, 148, 96, 0, -15, "red", "\u03C6 = 15,0\u00B0 CW", 378, 160)
                  + vec(240, 148, 395, 190, "red", "FR = 60,3 kN", 402, 202) : ""}
        `;
        break;
      case "2-6":
        body = `
          ${axes ? `<line x1="58" y1="155" x2="472" y2="155" stroke="#627D98" stroke-width="1.3" stroke-dasharray="4 3" marker-end="url(#arr-dark)"/>
                    <text x="479" y="159" font-size="11.5" font-weight="700" fill="#486581">+x</text>
                    <line x1="110" y1="262" x2="110" y2="30" stroke="#627D98" stroke-width="1.3" stroke-dasharray="4 3" marker-end="url(#arr-dark)"/>
                    <text x="118" y="36" font-size="11.5" font-weight="700" fill="#486581">+y</text>
                    <text x="100" y="172" text-anchor="end" font-size="11" font-weight="700" fill="#486581">O(0;0)</text>
                    ${pivotRing(254, 95, "P(4; 3)", 218, 82)}`
                 : `<circle cx="254" cy="95" r="4.5" fill="#D97706"/><text x="242" y="84" text-anchor="end" font-size="11.5" font-weight="700" fill="#D97706">P(4; 3)</text>`}
          <circle cx="326" cy="155" r="4" fill="#102A43"/>
          <text x="334" y="172" font-size="11.5" font-weight="700" fill="#102A43">B(6; 0)</text>
          ${vec(326, 155, 372, 44, "blue", "260 N", 380, 48)}
          <circle cx="182" cy="255" r="4" fill="#102A43"/>
          <text x="172" y="268" text-anchor="end" font-size="11.5" font-weight="700" fill="#102A43">A(2; \u22125)</text>
          <line x1="182" y1="255" x2="274" y2="255" stroke="#94A3B8" stroke-width="1.1" stroke-dasharray="3 2"/>
          ${angleArc(182, 255, 42, 0, 30, "amber", "30\u00B0", 242, 244)}
          ${vec(182, 255, 286, 195, "blue", "400 N", 294, 194)}
          ${fbd ? `<line x1="254" y1="95" x2="326" y2="155" stroke="#0F766E" stroke-dasharray="4 3" stroke-width="1.3"/>
                   <line x1="254" y1="95" x2="182" y2="255" stroke="#0F766E" stroke-dasharray="4 3" stroke-width="1.3"/>
                   <path d="M 272 85 A 20 20 0 1 0 236 105" fill="none" stroke="#D97706" stroke-width="2.2" marker-end="url(#arr-amber)"/>
                   <text x="254" y="34" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400E">MP = 3,15 kN\u00B7m CCW</text>` : ""}
          ${hints ? slopeTri(346, 108, 15, -36, "5", "12", "13")
                    + dimLine(254, 72, 326, 72, "\u0394xB=+2", 290, 66, "#0F766E")
                    + dimLine(182, 212, 254, 212, "\u0394xA=\u22122", 152, 216, "#0F766E")
                    + `<text x="280" y="288" text-anchor="middle" font-size="11" font-weight="700" fill="#92400E">MP = 480 + 300 + 2771 \u2212 400 = +3151 N\u00B7m (CCW)</text>` : ""}
        `;
        break;
      case "2-7":
        body = `
          <polygon points="105,85 395,85 395,215 375,215 375,105 105,105" fill="#E2E8F0" stroke="#334E68" stroke-width="1.8"/>
          ${axes ? axesMini(105, 95) + pivotRing(105, 95, "A", 86, 99)
                 : `<circle cx="105" cy="95" r="4.5" fill="#D97706"/><text x="86" y="99" font-size="11.5" font-weight="700" fill="#D97706">A</text>`}
          <line x1="217" y1="36" x2="217" y2="85" stroke="#94A3B8" stroke-width="1.1" stroke-dasharray="3 2"/>
          ${angleArc(217, 85, 30, 90, 120, "amber", "30\u00B0", 204, 48)}
          ${vec(187, 33, 217, 85, "blue", "F1 = 300 N", 122, 42)}
          <line x1="385" y1="85" x2="446" y2="85" stroke="#94A3B8" stroke-width="1.1" stroke-dasharray="3 2"/>
          ${angleArc(385, 85, 30, 0, 60, "amber", "60\u00B0", 428, 70)}
          ${vec(385, 85, 419, 26, "blue", "F2 = 400 N", 426, 34)}
          ${vec(385, 215, 424, 267, "red", "F3 = 3,76 kN", 434, 264)}
          ${hints ? slopeTri(402, 224, 15, 20, "3", "4", "5")
                    + dimLine(105, 130, 217, 130, "2 m", 161, 126, "#486581")
                    + dimLine(217, 130, 375, 130, "3 m", 296, 126, "#486581")
                    + dimLine(352, 105, 352, 215, "4 m", 334, 162, "#486581")
                    + `<text x="280" y="288" text-anchor="middle" font-size="11" font-weight="700" fill="#92400E">\u2211MA = \u22124800 = \u2212519,6 + 1732,1 \u2212 1,6\u00B7F3 \u21D2 F3 = 3,76 kN</text>` : ""}
          ${fbd ? `<path d="M 87 85 A 20 20 0 1 1 123 105" fill="none" stroke="#D97706" stroke-width="2.2" marker-end="url(#arr-amber)"/>
                   <text x="108" y="170" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400E">MA = 4800 N\u00B7m CW</text>` : ""}
        `;
        break;
      case "2-8":
        body = `
          ${axes ? `<line x1="75" y1="235" x2="450" y2="235" stroke="#627D98" stroke-width="1.3" stroke-dasharray="4 3" marker-end="url(#arr-dark)"/>
                    <text x="457" y="239" font-size="11.5" font-weight="700" fill="#486581">+x</text>
                    <line x1="220" y1="262" x2="220" y2="28" stroke="#627D98" stroke-width="1.3" stroke-dasharray="4 3" marker-end="url(#arr-dark)"/>
                    <text x="228" y="34" font-size="11.5" font-weight="700" fill="#486581">+y</text>
                    <text x="206" y="252" text-anchor="end" font-size="11" font-weight="700" fill="#486581">O</text>` : ""}
          <circle cx="195" cy="67" r="4" fill="#102A43"/>
          <text x="186" y="60" text-anchor="end" font-size="11.5" font-weight="700" fill="#102A43">A(\u22120,5; 4)</text>
          <line x1="195" y1="67" x2="195" y2="128" stroke="#94A3B8" stroke-width="1.1" stroke-dasharray="3 2"/>
          ${angleArc(195, 67, 36, -90, -120, "amber", "30\u00B0", 174, 120)}
          ${vec(195, 67, 160, 128, "blue", "5 kN", 116, 126)}
          <circle cx="320" cy="193" r="4" fill="#102A43"/>
          <text x="328" y="206" font-size="11.5" font-weight="700" fill="#102A43">B(2; 1)</text>
          <line x1="320" y1="193" x2="320" y2="132" stroke="#94A3B8" stroke-width="1.1" stroke-dasharray="3 2"/>
          ${angleArc(320, 193, 36, 90, 60, "amber", "30\u00B0", 336, 144)}
          ${vec(320, 193, 355, 132, "blue", "5 kN", 362, 130)}
          ${fbd ? `<line x1="195" y1="67" x2="320" y2="193" stroke="#0F766E" stroke-dasharray="4 3" stroke-width="1.3"/>
                   <path d="M 276 120 A 20 20 0 1 0 240 140" fill="none" stroke="#D97706" stroke-width="2.2" marker-end="url(#arr-amber)"/>
                   <text x="358" y="62" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400E">MC = 18,3 kN\u00B7m CCW</text>` : ""}
          ${hints ? dimLine(195, 214, 320, 214, "\u0394x = 2,5 m", 258, 228, "#0F766E")
                    + dimLine(402, 67, 402, 193, "\u0394y = 3,0 m", 448, 134, "#0F766E")
                    + `<text x="280" y="288" text-anchor="middle" font-size="11" font-weight="700" fill="#92400E">MC = 2,5\u00B74,330 + 3,0\u00B72,500 = +18,3 kN\u00B7m CCW</text>` : ""}
        `;
        break;
      case "2-9":
        body = `
          ${axes ? axesMini(54, 248) : ""}
          <rect x="90" y="115" width="290" height="70" fill="#E2E8F0" stroke="#334E68" stroke-width="1.8"/>
          ${vec(305, 115, 225, 115, "blue", "200 lb", 248, 103)}
          ${vec(155, 185, 235, 185, "blue", "200 lb", 174, 203)}
          <line x1="380" y1="115" x2="314" y2="115" stroke="#94A3B8" stroke-width="1.1" stroke-dasharray="3 2"/>
          <line x1="380" y1="185" x2="446" y2="185" stroke="#94A3B8" stroke-width="1.1" stroke-dasharray="3 2"/>
          ${angleArc(380, 115, 42, 180, 150, "amber", "30\u00B0", 326, 109)}
          ${angleArc(380, 185, 42, 0, -30, "amber", "30\u00B0", 436, 198)}
          ${vec(380, 115, 322, 81, "red", "\u2212F = 139 lb", 246, 74)}
          ${vec(380, 185, 438, 219, "red", "F = 139 lb", 446, 224)}
          ${hints ? dimLine(112, 115, 112, 185, "d1 = 1,5 ft", 150, 154, "#486581")
                    + dimLine(356, 115, 356, 185, "d2 = 1,25 ft", 316, 154, "#486581")
                    + dimLine(155, 224, 305, 224, "2 ft (nhi\u1EC5u)", 230, 240, "#64748B")
                    + `<text x="280" y="286" text-anchor="middle" font-size="11" font-weight="700" fill="#92400E">M1 = +300 lb\u00B7ft | M2 = 1,25\u00B7Fcos30\u00B0 = 150 \u21D2 F = 139 lb</text>` : ""}
          ${fbd ? `<path d="M 253 140 A 20 20 0 1 0 217 160" fill="none" stroke="#D97706" stroke-width="2.2" marker-end="url(#arr-amber)"/>
                   <text x="180" y="48" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400E">MR = 450 lb\u00B7ft CCW</text>` : ""}
        `;
        break;
      case "2-10":
        body = `
          <rect x="108" y="134" width="336" height="26" fill="#CBD5E1" stroke="#334E68" stroke-width="1.6"/>
          <rect x="444" y="66" width="18" height="168" fill="#94A3B8"/>
          ${axes ? axesMini(440, 134) + pivotRing(440, 134, "O", 430, 116) + pivotRing(260, 160, "A", 242, 150)
                 : `<circle cx="440" cy="134" r="4" fill="#D97706"/><text x="428" y="122" font-size="11.5" font-weight="700" fill="#D97706">O</text>
                    <circle cx="260" cy="160" r="4" fill="#102A43"/><text x="242" y="150" font-size="11.5" font-weight="700" fill="#102A43">A</text>`}
          <circle cx="110" cy="134" r="4" fill="#102A43"/>
          <text x="95" y="126" text-anchor="end" font-size="11.5" font-weight="700" fill="#102A43">B</text>
          <line x1="110" y1="134" x2="110" y2="68" stroke="#94A3B8" stroke-width="1.1" stroke-dasharray="3 2"/>
          ${angleArc(110, 134, 32, 90, 135, "amber", "45\u00B0", 82, 92)}
          ${angleArc(110, 134, 38, 90, 60, "teal", "30\u00B0", 124, 76)}
          ${vec(110, 134, 64, 88, "blue", "8 kN", 34, 82)}
          ${vec(110, 134, 136, 88, "blue", "2 kN", 148, 88)}
          <line x1="260" y1="160" x2="260" y2="224" stroke="#94A3B8" stroke-width="1.1" stroke-dasharray="3 2"/>
          ${angleArc(260, 160, 32, -90, -45, "amber", "45\u00B0", 280, 214)}
          ${angleArc(260, 160, 38, -90, -120, "teal", "30\u00B0", 246, 218)}
          ${vec(260, 160, 306, 206, "blue", "8 kN", 314, 212)}
          ${vec(260, 160, 234, 206, "blue", "2 kN", 186, 204)}
          ${fbd ? `<path d="M 340 137 A 20 20 0 1 1 376 157" fill="none" stroke="#D97706" stroke-width="2.2" marker-end="url(#arr-amber)"/>
                   <text x="352" y="48" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400E">MO = MA = 9,69 kN\u00B7m CW</text>` : ""}
          ${hints ? dimLine(110, 238, 260, 238, "1,5 m", 185, 252, "#486581")
                    + dimLine(260, 238, 440, 238, "1,8 m", 350, 252, "#486581")
                    + dimLine(160, 134, 160, 160, "0,3 m", 186, 151, "#0F766E")
                    + `<text x="280" y="286" text-anchor="middle" font-size="11" font-weight="700" fill="#92400E">B(\u22123,3; 0), A(\u22121,8; \u22120,3) \u21D2 MO = MA = \u22129,69 kN\u00B7m (CW)</text>` : ""}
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
          <line x1="100" y1="108" x2="210" y2="108" stroke="#334E68" stroke-width="2.4"/>
          <line x1="210" y1="108" x2="322" y2="24" stroke="#334E68" stroke-width="2.4"/>
          <line x1="210" y1="108" x2="270" y2="178" stroke="#334E68" stroke-width="2.4"/>
          <line x1="270" y1="178" x2="405" y2="178" stroke="#334E68" stroke-width="2.4"/>
          <rect x="255" y="220" width="30" height="54" rx="3" fill="#475569"/>
          <text x="270" y="252" text-anchor="middle" font-size="10" font-weight="700" fill="#FFFFFF">30kg</text>
          <line x1="270" y1="178" x2="270" y2="220" stroke="#334E68" stroke-width="2"/>
          <circle cx="270" cy="178" r="4.5" fill="#102A43"/><text x="277" y="169" font-size="12" font-weight="700">A</text>
          <circle cx="210" cy="108" r="4.5" fill="#102A43"/><text x="196" y="96" font-size="12" font-weight="700">B</text>
          <text x="86" y="112" font-size="11" font-weight="700" fill="#486581">C</text>
          <text x="330" y="28" font-size="11" font-weight="700" fill="#486581">D</text>
          <text x="411" y="182" font-size="11" font-weight="700" fill="#486581">E</text>
          <text x="252" y="212" font-size="10.5" font-weight="700" fill="#486581">F</text>
          ${fbd
            ? vec(270, 178, 228, 129, "red", "TAB = 340 N", 136, 140)
              + vec(270, 178, 355, 178, "red", "TAE = 170 N", 342, 166)
              + vec(270, 178, 270, 218, "amber", "TAF = 294 N", 280, 210)
              + vec(210, 108, 286, 51, "teal", "TBD = 491 N", 162, 48)
              + vec(210, 108, 128, 108, "teal", "TBC = 562 N", 64, 92)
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
               ${slopeTri(264, 72, 28, -21, "4", "3", "5")}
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
            ? vec(280, 194, 226, 128, "red", "TAB = P", 148, 152)
              + vec(280, 194, 362, 149, "teal", "TAC = 242 lb", 322, 122)
              + vec(280, 194, 280, 268, "amber", "400 lb", 290, 262)
            : ""}
          ${axes
            ? `<line x1="248" y1="194" x2="370" y2="194" stroke="#627D98" stroke-width="1.2" stroke-dasharray="3 2" marker-end="url(#arr-dark)"/>
               <text x="376" y="198" font-size="11" font-weight="700" fill="#486581">+x</text>
               <line x1="280" y1="224" x2="280" y2="146" stroke="#627D98" stroke-width="1.2" stroke-dasharray="3 2" marker-end="url(#arr-dark)"/>
               <text x="285" y="147" font-size="11" font-weight="700" fill="#486581">+y</text>`
              + `<rect x="330" y="18" width="210" height="28" rx="6" fill="#F0FDFA" stroke="#99F6E4"/>
                 <text x="435" y="36" text-anchor="middle" font-size="11" font-weight="700" fill="#0F766E">Nút A (2 ẩn: P, TAC)</text>`
            : ""}
          ${hints
            ? `<polygon points="204,88 226,88 226,115" fill="#FEF3C7" stroke="#D97706" stroke-width="1.2"/>
               <text x="215" y="83" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400E">3</text>
               <text x="234" y="105" font-size="10.5" font-weight="700" fill="#92400E">4</text>
               <text x="202" y="112" text-anchor="end" font-size="10.5" font-weight="700" fill="#92400E">5</text>`
              + `<line x1="280" y1="194" x2="365" y2="194" stroke="#D97706" stroke-width="1.2" stroke-dasharray="3 2"/>
                 <path d="M 322 194 A 42 42 0 0 0 316 174" fill="none" stroke="#D97706" stroke-width="1.4"/>
                 <text x="334" y="178" font-size="11" font-weight="700" fill="#B45309">30\u00B0</text>
                 <text x="280" y="290" text-anchor="middle" font-size="11" font-weight="700" fill="#92400E">Puli nhẵn \u21D2 TAB = P</text>`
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
          <text x="80" y="244" text-anchor="middle" font-size="11.5" font-weight="700">Ngàm A</text>
          ${vec(276, 38, 276, 94, "blue", "200N", 262, 30)}
          ${vec(348, 38, 348, 94, "blue", "200N", 334, 30)}
          ${vec(420, 38, 420, 94, "blue", "200N", 406, 30)}
          ${vec(426, 102, 494, 140, "blue", "400 N", 488, 126)}
          ${fbd
            ? vec(128, 224, 58, 224, "red", "Ax=346 N", 16, 212)
              + vec(128, 224, 128, 146, "red", "Ay=800 N", 52, 144)
              + coupleArc(128, 224, false, "")
              + `<text x="12" y="176" font-size="10.5" font-weight="700" fill="#92400E">MA = 3,90 kN\u00B7m</text>`
            : ""}
          ${axes
            ? axesMini(128, 224)
              + pivotRing(128, 224, "Tâm \u2211MA", 128, 258)
              + `<text x="36" y="30" font-size="11" font-weight="700" fill="#0F766E">\u21BA CCW (+)</text>`
            : ""}
          ${hints
            ? vec(426, 102, 502, 102, "amber", "F4x=+346 (CW \u2212)", 424, 82, true)
              + vec(426, 102, 426, 166, "amber", "F4y=\u2212200", 358, 168, true)
              + dimLine(508, 102, 508, 224, "h=2,60m", 534, 166, "#D97706")
              + `<text x="190" y="212" font-size="10.5" font-weight="700" fill="#B45309">60\u00B0 | L=3m</text>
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
          <rect x="85" y="176" width="320" height="22" fill="#E2E8F0" stroke="#334E68" stroke-width="1.8"/>
          ${pinIcon(90, 198, "A")}
          <circle cx="212" cy="46" r="13" fill="#CBD5E1" stroke="#334E68" stroke-width="2"/><text x="232" y="50" font-size="12" font-weight="700">C</text>
          <line x1="200" y1="46" x2="200" y2="176" stroke="#1D4ED8" stroke-width="2.1"/>
          <line x1="224" y1="53" x2="388" y2="176" stroke="#1D4ED8" stroke-width="2.1"/>
          <text x="184" y="168" font-size="11.5" font-weight="700">D</text><text x="412" y="210" font-size="11.5" font-weight="700">B</text>
          ${vec(294, 198, 294, 250, "blue", "300 lb", 302, 240)}
          ${coupleArc(398, 187, true, "")}
          <text x="462" y="166" font-size="10.2" font-weight="700" fill="#92400E">600 lb\u00B7ft CW</text>
          ${fbd
            ? vec(200, 176, 200, 108, "red", "T = 268 lb", 208, 120)
              + vec(388, 176, 332, 134, "red", "T = 268 lb", 344, 106)
              + vec(90, 187, 152, 187, "teal", "Ax=214", 112, 168)
              + vec(90, 198, 90, 252, "teal", "Ay=129 (xuống)", 100, 252)
            : ""}
          ${axes
            ? axesMini(90, 187)
              + pivotRing(90, 187, "Tâm \u2211MA", 138, 226)
              + `<text x="36" y="30" font-size="11" font-weight="700" fill="#0F766E">\u21BA CCW (+)</text>`
            : ""}
          ${hints
            ? slopeTri(286, 100, 28, 21, "4", "3", "5")
              + vec(388, 176, 316, 176, "amber", "TBx=\u22120,8T (d=0)", 352, 232, true)
              + vec(388, 176, 388, 126, "amber", "TBy=+0,6T", 402, 132, true)
              + dimLine(174, 46, 174, 176, "6 ft", 156, 114, "#627D98")
              + dimLine(90, 272, 200, 272, "4 ft", 145, 268)
              + dimLine(200, 272, 294, 272, "4 ft", 247, 268)
              + dimLine(294, 272, 388, 272, "4 ft", 341, 268)
              + `<text x="280" y="290" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400E">Puli nhẵn: cùng lực căng T tại cả D và B</text>`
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
            ? `<line x1="373" y1="222" x2="463" y2="222" stroke="#627D98" stroke-width="1.2" stroke-dasharray="3 2" marker-end="url(#arr-dark)"/>
               <text x="468" y="226" font-size="11" font-weight="700" fill="#486581">+x</text>
               <line x1="405" y1="252" x2="405" y2="174" stroke="#627D98" stroke-width="1.2" stroke-dasharray="3 2" marker-end="url(#arr-dark)"/>
               <text x="386" y="178" text-anchor="end" font-size="11" font-weight="700" fill="#486581">+y</text>`
              + pivotRing(405, 222, "Tâm \u2211MB", 405, 270)
              + `<text x="36" y="30" font-size="11" font-weight="700" fill="#0F766E">\u21BA CCW (+)</text>`
            : ""}
          ${hints
            ? slopeTri(422, 96, 15, -36, "5", "12", "13")
              + vec(120, 135, 180, 135, "amber", "NAx (CW \u2212)", 150, 122, true)
              + vec(120, 135, 120, 68, "amber", "NAy (CW \u2212)", 42, 72, true)
              + `<text x="128" y="92" font-size="10.5" font-weight="700" fill="#B45309">30\u00B0</text>`
              + vec(405, 135, 344, 135, "amber", "Fx=\u2212150 (CCW +)", 280, 158, true)
              + vec(405, 135, 405, 194, "amber", "Fy=\u2212360 (d=0)", 294, 196, true)
              + dimLine(120, 260, 405, 260, "12 ft", 262, 256, "#0F766E")
              + dimLine(518, 135, 518, 222, "3 ft", 536, 182, "#0F766E")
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
              + vec(365, 96, 298, 96, "amber", "Tx=\u22120,8T (+)", 216, 110, true)
              + vec(365, 96, 365, 42, "amber", "Ty=+0,6T (+)", 376, 52, true)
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
              + vec(366, 242, 434, 242, "teal", "Bx=5,20 kN", 434, 224)
              + vec(366, 242, 366, 178, "teal", "By=5,00 kN", 378, 174)
            : ""}
          ${axes
            ? `<line x1="334" y1="242" x2="464" y2="242" stroke="#627D98" stroke-width="1.2" stroke-dasharray="3 2" marker-end="url(#arr-dark)"/>
               <text x="470" y="246" font-size="11" font-weight="700" fill="#486581">+x</text>
               <line x1="366" y1="270" x2="366" y2="158" stroke="#627D98" stroke-width="1.2" stroke-dasharray="3 2" marker-end="url(#arr-dark)"/>
               <text x="354" y="162" text-anchor="end" font-size="11" font-weight="700" fill="#486581">+y</text>`
              + pivotRing(366, 242, "Tâm \u2211MB", 366, 286)
              + `<text x="470" y="30" font-size="11" font-weight="700" fill="#0F766E">\u21BA CCW (+)</text>`
            : ""}
          ${hints
            ? `<path d="M 329 188 L 322 193 L 327 200" fill="none" stroke="#D97706" stroke-width="1.6"/>
               ${dimLine(326, 182, 358, 236, "d=0,4m (CCW +)", 268, 204, "#D97706")}
               ${vec(336, 184, 286, 184, "amber", "F6x=\u22125,20", 222, 180, true)}
               ${vec(336, 184, 336, 224, "amber", "F6y=\u22123,00", 268, 232, true)}
               ${dimLine(198, 252, 366, 252, "d10 = 1,2 m (CCW +)", 268, 248)}
               ${dimLine(120, 278, 366, 278, "dA = 1,8 m (CW \u2212)", 243, 274, "#0F766E")}
               <text x="314" y="138" font-size="11" font-weight="700" fill="#B45309">60\u00B0</text>`
            : ""}
        `;
        break;

      /* === CHƯƠNG 5 === */
      case "C5-1":
        body = `
          ${axes ? `<line x1="72" y1="195" x2="492" y2="195" stroke="#627D98" stroke-width="1.3" stroke-dasharray="4 3" marker-end="url(#arr-dark)"/>
                    <text x="498" y="199" font-size="11.5" font-weight="700" fill="#486581">+t (s)</text>
                    <line x1="95" y1="262" x2="95" y2="32" stroke="#627D98" stroke-width="1.3" stroke-dasharray="4 3" marker-end="url(#arr-dark)"/>
                    <text x="103" y="38" font-size="11.5" font-weight="700" fill="#486581">+v (m/s)</text>
                    <text x="84" y="210" text-anchor="end" font-size="11" font-weight="700" fill="#486581">O</text>
                    <line x1="185" y1="195" x2="185" y2="228" stroke="#94A3B8" stroke-width="1" stroke-dasharray="3 2"/>
                    <line x1="425" y1="62" x2="425" y2="195" stroke="#94A3B8" stroke-width="1" stroke-dasharray="3 2"/>
                    <text x="425" y="212" text-anchor="middle" font-size="10.5" font-weight="700" fill="#486581">t = 11 s</text>`
                 : `<line x1="80" y1="195" x2="475" y2="195" stroke="#CBD5E1"/><line x1="95" y1="36" x2="95" y2="255" stroke="#CBD5E1"/>`}
          ${fbd ? `<path d="M 95 195 Q 185 262 275 195 Z" fill="#FEE2E2" opacity="0.7"/>
                   <path d="M 275 195 Q 355 135 425 62 L 425 195 Z" fill="#CCFBF1" opacity="0.7"/>
                   <text x="364" y="168" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0F766E">s(11) = 80,7 m</text>` : ""}
          <path d="M 95 195 Q 185 262 275 195 Q 355 135 425 62" fill="none" stroke="#1D4ED8" stroke-width="2.5"/>
          <circle cx="185" cy="228" r="3.5" fill="#DC2626"/>
          <text x="185" y="248" text-anchor="middle" font-size="10.5" font-weight="700" fill="#DC2626">t = 3 s (v = \u22129)</text>
          <circle cx="275" cy="195" r="4.5" fill="#D97706"/>
          <text x="275" y="178" text-anchor="middle" font-size="11" font-weight="700" fill="#92400E">t = 6 s (v = 0)</text>
          <circle cx="425" cy="62" r="4.5" fill="#0F766E"/>
          <text x="415" y="54" text-anchor="end" font-size="11.5" font-weight="700" fill="#0F766E">v(11) = 55 m/s</text>
          ${hints ? `<text x="280" y="286" text-anchor="middle" font-size="11" font-weight="700" fill="#92400E">v = \u222Ba dt = t\u00B2 \u2212 6t \u21D2 v(6) = 0 | s = \u222Bv dt = t\u00B3/3 \u2212 3t\u00B2 \u21D2 s(11) = 80,7 m</text>` : ""}
        `;
        break;
      case "C5-2":
        body = `
          ${axes ? `<line x1="75" y1="210" x2="455" y2="210" stroke="#627D98" stroke-width="1.3" stroke-dasharray="4 3" marker-end="url(#arr-dark)"/>
                    <text x="462" y="214" font-size="11.5" font-weight="700" fill="#486581">+t (s)</text>
                    <line x1="115" y1="252" x2="115" y2="34" stroke="#627D98" stroke-width="1.3" stroke-dasharray="4 3" marker-end="url(#arr-dark)"/>
                    <text x="123" y="40" font-size="11.5" font-weight="700" fill="#486581">+v (m/s)</text>
                    <text x="102" y="226" text-anchor="end" font-size="11" font-weight="700" fill="#486581">O</text>
                    <text x="355" y="228" text-anchor="middle" font-size="11" font-weight="700" fill="#486581">t = 3 s</text>`
                 : `<line x1="85" y1="210" x2="435" y2="210" stroke="#CBD5E1"/><line x1="115" y1="36" x2="115" y2="245" stroke="#CBD5E1"/>`}
          ${fbd ? `<path d="M 115 210 L 115 72 Q 260 80 355 210 Z" fill="#CCFBF1" opacity="0.72"/>
                   <text x="218" y="162" text-anchor="middle" font-size="12" font-weight="700" fill="#0F766E">Di\u1EC7n t\u00EDch = s = 54,0 m</text>
                   ${vec(326, 70, 326, 126, "red", "a = \u22126t", 336, 102)}` : ""}
          <path d="M 115 72 Q 260 80 355 210" fill="none" stroke="#1D4ED8" stroke-width="2.5"/>
          <circle cx="115" cy="72" r="4.5" fill="#1D4ED8"/>
          <text x="126" y="68" font-size="11.5" font-weight="700" fill="#1D4ED8">v0 = 27 m/s</text>
          <circle cx="355" cy="210" r="4.5" fill="#0F766E"/>
          <text x="366" y="198" font-size="11.5" font-weight="700" fill="#0F766E">D\u1EEBng (v = 0)</text>
          ${hints ? `<text x="280" y="286" text-anchor="middle" font-size="11" font-weight="700" fill="#92400E">v = 27 \u2212 3t\u00B2 = 0 \u21D2 t = 3 s | s = [27t \u2212 t\u00B3] t\u1EEB 0 \u0111\u1EBFn 3 = 54,0 m</text>` : ""}
        `;
        break;
      case "C5-3":
        body = `
          ${axes ? `<line x1="270" y1="198" x2="270" y2="30" stroke="#334E68" stroke-width="1.5" marker-end="url(#arr-dark)"/>
                    <text x="278" y="36" font-size="11.5" font-weight="700" fill="#334E68">+z (ft)</text>
                    <line x1="270" y1="198" x2="102" y2="252" stroke="#334E68" stroke-width="1.5" marker-end="url(#arr-dark)"/>
                    <text x="92" y="258" text-anchor="end" font-size="11.5" font-weight="700" fill="#334E68">+x (ft)</text>
                    <line x1="270" y1="198" x2="446" y2="232" stroke="#334E68" stroke-width="1.5" marker-end="url(#arr-dark)"/>
                    <text x="454" y="236" font-size="11.5" font-weight="700" fill="#334E68">+y (ft)</text>
                    <text x="256" y="192" text-anchor="end" font-size="11" font-weight="700" fill="#486581">O</text>
                    <line x1="358" y1="215" x2="222" y2="259" stroke="#94A3B8" stroke-width="1.1" stroke-dasharray="3 2"/>
                    <text x="366" y="206" font-size="10.5" font-weight="700" fill="#486581">y = 2 ft</text>
                    <line x1="306" y1="118" x2="306" y2="232" stroke="#94A3B8" stroke-width="1.1" stroke-dasharray="3 2"/>
                    <line x1="222" y1="92" x2="222" y2="259" stroke="#94A3B8" stroke-width="1.1" stroke-dasharray="3 2"/>`
                 : `<line x1="270" y1="198" x2="270" y2="34" stroke="#CBD5E1"/>
                    <line x1="270" y1="198" x2="112" y2="249" stroke="#CBD5E1"/>
                    <line x1="270" y1="198" x2="432" y2="229" stroke="#CBD5E1"/>`}
          <path d="M 306 118 Q 254 114 222 92" fill="none" stroke="#1D4ED8" stroke-width="2.4" stroke-dasharray="5 3"/>
          <circle cx="306" cy="118" r="4.5" fill="#102A43"/>
          <text x="316" y="114" font-size="11.5" font-weight="700" fill="#102A43">P0(3; 2; 5)</text>
          <circle cx="222" cy="92" r="4.5" fill="#0F766E"/>
          <text x="212" y="88" text-anchor="end" font-size="11.5" font-weight="700" fill="#0F766E">P1(5,67; 2,00; 6,00)</text>
          ${fbd ? vec(270, 198, 306, 118, "teal", "r0", 296, 166, true)
                  + vec(270, 198, 222, 92, "red", "r(1s)", 232, 158, true)
                  + vec(222, 92, 178, 56, "amber", "a(1s)", 168, 52) : ""}
          ${hints ? `<text x="280" y="286" text-anchor="middle" font-size="11" font-weight="700" fill="#92400E">a = 16t i + 12t\u00B2 k | ay = 0 \u21D2 y = 2,00 ft kh\u00F4ng \u0111\u1ED5i | t = 1 s: (5,67; 2,00; 6,00) ft</text>` : ""}
        `;
        break;
      case "C5-4":
        body = `
          ${axes ? `<line x1="230" y1="214" x2="230" y2="32" stroke="#334E68" stroke-width="1.5" marker-end="url(#arr-dark)"/>
                    <text x="238" y="38" font-size="11.5" font-weight="700" fill="#334E68">+z (m)</text>
                    <line x1="230" y1="214" x2="88" y2="260" stroke="#334E68" stroke-width="1.5" marker-end="url(#arr-dark)"/>
                    <text x="80" y="266" text-anchor="end" font-size="11.5" font-weight="700" fill="#334E68">+x (m)</text>
                    <line x1="230" y1="214" x2="450" y2="248" stroke="#334E68" stroke-width="1.5" marker-end="url(#arr-dark)"/>
                    <text x="458" y="252" font-size="11.5" font-weight="700" fill="#334E68">+y (m)</text>
                    <text x="218" y="206" text-anchor="end" font-size="11" font-weight="700" fill="#486581">O(0;0;0)</text>
                    <line x1="160" y1="237" x2="288" y2="257" stroke="#94A3B8" stroke-width="1.1" stroke-dasharray="3 2"/>
                    <line x1="358" y1="234" x2="288" y2="257" stroke="#94A3B8" stroke-width="1.1" stroke-dasharray="3 2"/>
                    <line x1="288" y1="86" x2="288" y2="257" stroke="#94A3B8" stroke-width="1.1" stroke-dasharray="3 2"/>
                    <text x="158" y="254" font-size="10.5" font-weight="700" fill="#486581">x = 42,7</text>
                    <text x="364" y="224" font-size="10.5" font-weight="700" fill="#486581">y = 16,0</text>
                    <text x="220" y="102" text-anchor="end" font-size="10.5" font-weight="700" fill="#486581">z = 14,0</text>`
                 : `<line x1="230" y1="214" x2="230" y2="36" stroke="#CBD5E1"/>
                    <line x1="230" y1="214" x2="98" y2="256" stroke="#CBD5E1"/>
                    <line x1="230" y1="214" x2="438" y2="246" stroke="#CBD5E1"/>`}
          <path d="M 230 214 Q 320 190 288 86" fill="none" stroke="#1D4ED8" stroke-width="2.4" stroke-dasharray="5 3"/>
          <circle cx="230" cy="214" r="4" fill="#102A43"/>
          <circle cx="288" cy="86" r="4.5" fill="#0F766E"/>
          <text x="282" y="72" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0F766E">P(42,7; 16,0; 14,0)</text>
          ${fbd ? vec(230, 214, 288, 86, "teal", "r(2s)", 250, 154, true)
                  + vec(288, 86, 362, 62, "blue", "v(2s)", 370, 62)
                  + vec(288, 86, 356, 120, "red", "a = 80,2 m/s\u00B2", 364, 124) : ""}
          ${hints ? `<text x="280" y="286" text-anchor="middle" font-size="11" font-weight="700" fill="#92400E">a = dv/dt = {32t i + 12t\u00B2 j + 5 k} m/s\u00B2 | t = 2 s: a = 80,2 m/s\u00B2, P(42,7; 16,0; 14,0) m</text>` : ""}
        `;
        break;
      case "C5-5":
        body = `
          ${axes ? `<line x1="70" y1="240" x2="455" y2="240" stroke="#627D98" stroke-width="1.3" stroke-dasharray="4 3" marker-end="url(#arr-dark)"/>
                    <text x="462" y="244" font-size="11.5" font-weight="700" fill="#486581">+x (m)</text>
                    <line x1="110" y1="262" x2="110" y2="30" stroke="#627D98" stroke-width="1.3" stroke-dasharray="4 3" marker-end="url(#arr-dark)"/>
                    <text x="118" y="36" font-size="11.5" font-weight="700" fill="#486581">+y (m)</text>
                    <text x="98" y="254" text-anchor="end" font-size="11" font-weight="700" fill="#486581">O</text>`
                 : `<line x1="80" y1="240" x2="445" y2="240" stroke="#CBD5E1"/><line x1="110" y1="34" x2="110" y2="255" stroke="#CBD5E1"/>`}
          <path d="M 110 184 Q 145 104 395 42" fill="none" stroke="#1D4ED8" stroke-width="2.5"/>
          <line x1="245" y1="96" x2="245" y2="240" stroke="#94A3B8" stroke-width="1.1" stroke-dasharray="3 2"/>
          <line x1="110" y1="96" x2="245" y2="96" stroke="#94A3B8" stroke-width="1.1" stroke-dasharray="3 2"/>
          ${dimLine(78, 184, 78, 240, "40 m", 54, 216, "#486581")}
          ${dimLine(110, 258, 245, 258, "x = 10 m", 178, 272, "#486581")}
          <text x="102" y="100" text-anchor="end" font-size="11" font-weight="700" fill="#486581">y = 80 m</text>
          <circle cx="110" cy="184" r="4" fill="#102A43"/>
          <circle cx="245" cy="96" r="4.5" fill="#DC2626"/>
          ${fbd ? `<line x1="310" y1="96" x2="310" y2="32" stroke="#94A3B8" stroke-width="1.1" stroke-dasharray="3 3"/>
                   <line x1="245" y1="32" x2="310" y2="32" stroke="#94A3B8" stroke-width="1.1" stroke-dasharray="3 3"/>
                   ${vec(245, 96, 310, 96, "teal", "vx = 90", 316, 102)}
                   ${vec(245, 96, 245, 32, "teal", "vy = 180", 184, 42)}
                   ${vec(245, 96, 310, 32, "red", "v = 201 m/s", 318, 36)}
                   ${vec(245, 136, 348, 136, "amber", "ax = 405 m/s\u00B2 (ay = 0)", 356, 140)}` : ""}
          ${hints ? `<text x="280" y="288" text-anchor="middle" font-size="11" font-weight="700" fill="#92400E">(y \u2212 40)\u00B2 = 160x | vx = 90, vy = 180 \u21D2 v = 201 m/s | ax = 405 m/s\u00B2, ay = 0</text>` : ""}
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
      case "C5-8": {
        const is7 = id === "C5-7";
        const axEndX = is7 ? 305 : 288;
        const axEndY = is7 ? 177 : 203;
        const atX = is7 ? 244 : 220;
        const atY = is7 ? 93 : 110;
        const anX = is7 ? 256 : 263;
        const anY = is7 ? 212 : 222;
        body = `
          <path d="M 90 250 Q 170 90 360 55" fill="none" stroke="#1D4ED8" stroke-width="2.5"/>
          ${axes ? `<line x1="126" y1="178" x2="316" y2="40" stroke="#627D98" stroke-width="1.3" stroke-dasharray="4 3" marker-end="url(#arr-dark)"/>
                    <text x="322" y="42" font-size="11.5" font-weight="700" fill="#486581">+t</text>
                    <line x1="195" y1="128" x2="274" y2="236" stroke="#0F766E" stroke-width="1.3" stroke-dasharray="4 3" marker-end="url(#arr-teal)"/>
                    <text x="282" y="244" font-size="11.5" font-weight="700" fill="#0F766E">+n (t\u00E2m C)</text>
                    <circle cx="274" cy="236" r="3" fill="#0F766E"/>
                    <text x="184" y="182" text-anchor="end" font-size="11" font-weight="700" fill="#0F766E">\u03C1</text>` : ""}
          ${vec(195, 128, 276, 69, "blue", is7 ? "v = 400 ft/s" : "v = 20 m/s", 174, 58)}
          ${angleArc(195, 128, 38, 36, is7 ? -24 : -39, "amber", is7 ? "60\u00B0" : "75\u00B0", 248, 134)}
          ${vec(195, 128, axEndX, axEndY, "red", is7 ? "a = 70 ft/s\u00B2" : "a = 14 m/s\u00B2", axEndX + 10, axEndY + 4)}
          <circle cx="195" cy="128" r="5" fill="#102A43"/>
          ${fbd ? `<line x1="${atX}" y1="${atY}" x2="${axEndX}" y2="${axEndY}" stroke="#94A3B8" stroke-width="1.1" stroke-dasharray="3 3"/>
                   <line x1="${anX}" y1="${anY}" x2="${axEndX}" y2="${axEndY}" stroke="#94A3B8" stroke-width="1.1" stroke-dasharray="3 3"/>
                   ${vec(195, 128, atX, atY, "amber", "", 0, 0, true)}
                   <text x="${atX + 12}" y="${atY + 2}" font-size="11" font-weight="700" fill="#92400E">${is7 ? "at = 35,0" : "at = 3,62"}</text>
                   ${vec(195, 128, anX, anY, "teal", "", 0, 0, true)}
                   <text x="218" y="220" text-anchor="end" font-size="11" font-weight="700" fill="#0F766E">${is7 ? "an = 60,6" : "an = 13,5"}</text>` : ""}
          ${hints ? `<text x="280" y="286" text-anchor="middle" font-size="11" font-weight="700" fill="#92400E">${is7 ? "at = 70cos60\u00B0 = 35,0 ft/s\u00B2 | an = 70sin60\u00B0 = 60,6 | \u03C1 = v\u00B2/an = 2640 ft" : "at = 14cos75\u00B0 = 3,62 m/s\u00B2 | an = 14sin75\u00B0 = 13,5 | \u03C1 = v\u00B2/an = 29,6 m"}</text>` : ""}
        `;
        break;
      }
      case "C5-9":
        body = `
          <path d="M 105 240 A 175 175 0 0 1 455 240" fill="none" stroke="#CBD5E1" stroke-width="24"/>
          <path d="M 105 240 A 175 175 0 0 1 455 240" fill="none" stroke="#1D4ED8" stroke-width="2" stroke-dasharray="5 3"/>
          ${axes ? `<line x1="280" y1="65" x2="446" y2="65" stroke="#627D98" stroke-width="1.3" stroke-dasharray="4 3" marker-end="url(#arr-dark)"/>
                    <text x="453" y="69" font-size="11.5" font-weight="700" fill="#486581">+t</text>
                    <line x1="280" y1="65" x2="280" y2="232" stroke="#0F766E" stroke-width="1.3" stroke-dasharray="4 3" marker-end="url(#arr-teal)"/>
                    <text x="270" y="214" text-anchor="end" font-size="11.5" font-weight="700" fill="#0F766E">+n</text>
                    <circle cx="280" cy="240" r="3.5" fill="#0F766E"/>
                    <text x="280" y="258" text-anchor="middle" font-size="11" font-weight="700" fill="#0F766E">C (t\u00E2m cong)</text>` : ""}
          ${dimLine(232, 65, 232, 240, "\u03C1 = 300 m", 196, 168, "#486581")}
          <rect x="264" y="56" width="32" height="18" rx="4" fill="#DC2626"/>
          ${vec(296, 65, 386, 65, "blue", "v = 20 m/s", 318, 48)}
          ${fbd ? `<line x1="376" y1="65" x2="376" y2="128" stroke="#94A3B8" stroke-width="1.1" stroke-dasharray="3 3"/>
                   <line x1="280" y1="128" x2="376" y2="128" stroke="#94A3B8" stroke-width="1.1" stroke-dasharray="3 3"/>
                   ${vec(280, 65, 280, 128, "teal", "", 0, 0, true)}
                   <text x="288" y="118" text-anchor="start" font-size="11" font-weight="700" fill="#0F766E">an = 1,33</text>
                   ${vec(280, 65, 376, 65, "amber", "at = 4,00", 394, 56, true)}
                   ${vec(280, 65, 376, 128, "red", "", 0, 0)}
                   <text x="336" y="146" text-anchor="middle" font-size="11.5" font-weight="700" fill="#DC2626">a = 4,22 m/s\u00B2</text>` : ""}
          ${hints ? `<text x="280" y="286" text-anchor="middle" font-size="11" font-weight="700" fill="#92400E">at = (27 \u2212 15)/3 = 4,00 m/s\u00B2 | an = 20\u00B2/300 = 1,33 m/s\u00B2 | a = 4,22 m/s\u00B2</text>` : ""}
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
          <rect x="188" y="37" width="136" height="8" fill="#E2E8F0" stroke="#64748B" stroke-width="1"/>
          <rect x="188" y="73" width="136" height="8" fill="#E2E8F0" stroke="#64748B" stroke-width="1"/>
          ${axes ? `<polygon points="247,204 300,112 247,59" fill="#0F766E" fill-opacity="0.11" stroke="#0F766E" stroke-width="1.3" stroke-dasharray="4 3"/>` : ""}
          <rect x="228" y="45" width="38" height="28" rx="3" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2"/>
          <line x1="247" y1="59" x2="300" y2="112" stroke="#0F766E" stroke-width="6" stroke-linecap="round"/>
          <line x1="210" y1="268" x2="300" y2="112" stroke="#1D4ED8" stroke-width="6.5" stroke-linecap="round"/>
          <circle cx="247" cy="59" r="4.5" fill="#FFFFFF" stroke="#102A43" stroke-width="1.8"/>
          <text x="216" y="63" text-anchor="end" font-size="12" font-weight="700" fill="#102A43">C</text>
          <circle cx="300" cy="112" r="5" fill="#FFFFFF" stroke="#102A43" stroke-width="2"/>
          <text x="313" y="108" font-size="12" font-weight="700" fill="#102A43">B</text>
          ${pinIcon(210, 268, "")}
          <text x="188" y="274" font-size="12" font-weight="700" fill="#102A43">A</text>
          <path d="M 223 216 A 54 54 0 0 1 250 232" fill="none" stroke="#1D4ED8" stroke-width="2.2" marker-end="url(#arr-blue)"/>
          <text x="206" y="210" text-anchor="end" font-size="11.5" font-weight="700" fill="#1D4ED8">\u03C9AB = 4 rad/s (CW)</text>
          ${axes ? `<line x1="210" y1="268" x2="338" y2="268" stroke="#627D98" stroke-width="1.2" stroke-dasharray="4 3" marker-end="url(#arr-dark)"/>
                    <text x="344" y="272" font-size="11.5" font-weight="700" fill="#486581">x</text>
                    <circle cx="247" cy="204" r="5.5" fill="#0F766E"/>
                    <circle cx="247" cy="204" r="9" fill="none" stroke="#0F766E" stroke-width="1.5"/>
                    <text x="262" y="210" font-size="11.5" font-weight="700" fill="#0F766E">IC</text>
                    <text x="251" y="158" font-size="10" font-weight="700" fill="#0F766E">30\u00B0</text>
                    <text x="255" y="96" font-size="10.5" font-weight="700" fill="#0F766E">45\u00B0</text>
                    <text x="285" y="122" text-anchor="end" font-size="10.5" font-weight="700" fill="#0F766E">105\u00B0</text>` : ""}
          ${fbd ? vec(300, 112, 362, 148, "red", "vB = 1,20 m/s", 368, 152) + vec(266, 59, 352, 59, "amber", "vC = 1,64 m/s", 358, 63) + `<text x="328" y="186" font-size="11.5" font-weight="700" fill="#0F766E">\u03C9BC = 6,79 rad/s (CW)</text>` : ""}
          ${hints ? `<text x="206" y="254" text-anchor="end" font-size="10.5" font-weight="700" fill="#92400E">AB = 300 mm</text>
                     <text x="242" y="258" font-size="11" font-weight="700" fill="#92400E">60\u00B0</text>
                     <text x="288" y="84" font-size="10.5" font-weight="700" fill="#92400E">BC = 125 mm</text>
                     <text x="238" y="138" text-anchor="end" font-size="10.5" font-weight="700" fill="#0F766E">rC/IC = 0,241 m</text>
                     <text x="284" y="171" font-size="10.5" font-weight="700" fill="#0F766E">rB/IC = 0,177 m</text>` : ""}
        `;
        break;
      case "6-5":
        body = `
          <line x1="222" y1="202" x2="342" y2="82" stroke="#CBD5E1" stroke-width="26" stroke-linecap="round"/>
          <line x1="222" y1="202" x2="342" y2="82" stroke="#64748B" stroke-width="1.4" stroke-dasharray="4 3"/>
          ${axes ? `<polygon points="168,48 168,152 272,152" fill="#0F766E" fill-opacity="0.11" stroke="#0F766E" stroke-width="1.3" stroke-dasharray="4 3"/>
                    <polyline points="168,140 180,140 180,152" fill="none" stroke="#0F766E" stroke-width="1.4"/>` : ""}
          <line x1="168" y1="256" x2="168" y2="152" stroke="#1D4ED8" stroke-width="7" stroke-linecap="round"/>
          <line x1="168" y1="152" x2="272" y2="152" stroke="#0F766E" stroke-width="6.5" stroke-linecap="round"/>
          <rect x="256" y="136" width="32" height="32" rx="3" transform="rotate(-45 272 152)" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2"/>
          <circle cx="168" cy="152" r="4.5" fill="#FFFFFF" stroke="#102A43" stroke-width="2"/><text x="148" y="156" font-size="12" font-weight="700">B</text>
          <circle cx="272" cy="152" r="4.5" fill="#FFFFFF" stroke="#102A43" stroke-width="2"/><text x="298" y="156" font-size="12" font-weight="700">C</text>
          ${pinIcon(168, 256, "")}
          <text x="148" y="262" font-size="12" font-weight="700">A</text>
          ${vec(272, 152, 336, 88, "blue", "vC = 4 ft/s (45\u00B0)", 344, 86)}
          ${axes ? `<line x1="168" y1="256" x2="360" y2="256" stroke="#627D98" stroke-width="1.2" stroke-dasharray="4 3" marker-end="url(#arr-dark)"/>
                    <text x="366" y="260" font-size="11.5" font-weight="700" fill="#486581">x</text>
                    <circle cx="168" cy="48" r="5.5" fill="#0F766E"/>
                    <circle cx="168" cy="48" r="9" fill="none" stroke="#0F766E" stroke-width="1.5"/>
                    <text x="168" y="30" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0F766E">IC (Tâm tức thời)</text>
                    <text x="176" y="84" font-size="10.5" font-weight="700" fill="#0F766E">45\u00B0</text>
                    <text x="224" y="144" font-size="10.5" font-weight="700" fill="#0F766E">45\u00B0</text>` : ""}
          ${fbd ? vec(168, 152, 232, 152, "red", "", 0, 0) + `<text x="215" y="175" text-anchor="middle" font-size="11" font-weight="700" fill="#DC2626">vB = 2,83 ft/s</text><text x="180" y="232" font-size="11.5" font-weight="700" fill="#1D4ED8">\u03C9AB = 2,83 CW</text><text x="304" y="196" font-size="11.5" font-weight="700" fill="#0F766E">\u03C9BC = 2,83 CCW</text>` : ""}
          ${hints ? `${dimLine(132, 152, 132, 256, "", 0, 0, "#92400E")}<text x="122" y="208" text-anchor="end" font-size="10.5" font-weight="700" fill="#92400E">1 ft</text>${dimLine(132, 48, 132, 152, "", 0, 0, "#0F766E")}<text x="122" y="104" text-anchor="end" font-size="10.5" font-weight="700" fill="#0F766E">rB/IC = 1 ft</text><text x="228" y="88" font-size="10.5" font-weight="700" fill="#0F766E">rC/IC = \u221A2 ft</text><text x="202" y="194" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400E">BC = 1 ft</text><text x="218" y="248" font-size="10.5" font-weight="700" fill="#92400E">45\u00B0</text>` : ""}
        `;
        break;
      case "6-6":
        body = `
          <rect x="95" y="64" width="370" height="14" fill="#CBD5E1" stroke="#334E68" stroke-width="1.8"/>
          <rect x="95" y="222" width="370" height="14" fill="#CBD5E1" stroke="#334E68" stroke-width="1.8"/>
          <circle cx="280" cy="150" r="72" fill="#EFF6FF" stroke="#1D4ED8" stroke-width="2.4"/>
          ${fbd ? `<polygon points="280,78 232,78 280,126" fill="#DC2626" fill-opacity="0.10"/><polygon points="280,126 376,222 280,222" fill="#DC2626" fill-opacity="0.10"/>` : ""}
          <circle cx="280" cy="78" r="4.5" fill="#102A43"/><text x="288" y="92" font-size="12" font-weight="700">A</text>
          <circle cx="280" cy="222" r="4.5" fill="#102A43"/><text x="288" y="216" font-size="12" font-weight="700">B</text>
          <circle cx="280" cy="150" r="3.5" fill="#486581"/><text x="270" y="146" text-anchor="end" font-size="11.5" font-weight="700" fill="#486581">O</text>
          ${vec(200, 50, 120, 50, "blue", "vA = v (trái)", 118, 40)}
          ${vec(340, 250, 445, 250, "blue", "vB = 2v (phải)", 352, 268)}
          ${axes ? `<line x1="280" y1="78" x2="280" y2="222" stroke="#0F766E" stroke-width="1.4" stroke-dasharray="4 3"/>
                    <circle cx="280" cy="126" r="5.5" fill="#0F766E"/>
                    <circle cx="280" cy="126" r="9" fill="none" stroke="#0F766E" stroke-width="1.5"/>
                    <line x1="289" y1="126" x2="358" y2="120" stroke="#0F766E" stroke-width="1" stroke-dasharray="2 2"/>
                    <text x="364" y="123" font-size="11.5" font-weight="700" fill="#0F766E">IC (vIC = 0)</text>` : ""}
          ${fbd ? `<line x1="232" y1="78" x2="376" y2="222" stroke="#DC2626" stroke-width="2.2" stroke-dasharray="5 3"/>
                   <circle cx="232" cy="78" r="3" fill="#DC2626"/><circle cx="376" cy="222" r="3" fill="#DC2626"/>
                   ${vec(280, 150, 304, 150, "red", "", 0, 0)}
                   <text x="364" y="154" font-size="11.5" font-weight="700" fill="#DC2626">vO = v/2</text>
                   <path d="M 261 139 A 22 22 0 0 0 261 161" fill="none" stroke="#D97706" stroke-width="2.3" marker-end="url(#arr-amber)"/>
                   <text x="364" y="186" text-anchor="start" font-size="11.5" font-weight="700" fill="#92400E">\u03C9 = 3v/(2r) CCW</text>` : ""}
          ${hints ? `${dimLine(188, 78, 188, 126, "", 0, 0, "#92400E")}<text x="178" y="106" text-anchor="end" font-size="10.5" font-weight="700" fill="#92400E">rA/IC = 2r/3</text>${dimLine(188, 126, 188, 222, "", 0, 0, "#92400E")}<text x="178" y="178" text-anchor="end" font-size="10.5" font-weight="700" fill="#92400E">rB/IC = 4r/3</text><text x="280" y="290" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0F766E">vA + vB = \u03C9(rA/IC + rB/IC) = 2r\u00B7\u03C9 \u21D2 \u03C9 = 3v/(2r)</text>` : ""}
        `;
        break;
      case "6-7":
        body = `
          <rect x="342" y="76" width="36" height="90" fill="#E2E8F0" stroke="#64748B" stroke-width="1.2"/>
          <rect x="346" y="99" width="28" height="32" rx="3" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2"/>
          ${axes ? `<polygon points="207,115 263,171 360,115" fill="#0F766E" fill-opacity="0.11" stroke="#0F766E" stroke-width="1.3" stroke-dasharray="4 3"/>` : ""}
          <line x1="164" y1="72" x2="263" y2="171" stroke="#1D4ED8" stroke-width="6.5" stroke-linecap="round"/>
          <line x1="263" y1="171" x2="360" y2="115" stroke="#0F766E" stroke-width="6.5" stroke-linecap="round"/>
          <circle cx="164" cy="72" r="5" fill="#FFFFFF" stroke="#102A43" stroke-width="2"/><text x="142" y="76" font-size="12" font-weight="700">A</text>
          <circle cx="263" cy="171" r="5" fill="#FFFFFF" stroke="#102A43" stroke-width="2"/><text x="263" y="192" text-anchor="middle" font-size="12" font-weight="700">B</text>
          <circle cx="360" cy="115" r="4.5" fill="#FFFFFF" stroke="#102A43" stroke-width="2"/><text x="386" y="119" font-size="12" font-weight="700">C</text>
          ${vec(360, 99, 360, 36, "blue", "vC = 12 in/s", 370, 50)}
          ${axes ? `<circle cx="207" cy="115" r="5.5" fill="#0F766E"/>
                    <circle cx="207" cy="115" r="9" fill="none" stroke="#0F766E" stroke-width="1.5"/>
                    <text x="192" y="122" text-anchor="end" font-size="11.5" font-weight="700" fill="#0F766E">IC</text>
                    <text x="234" y="127" font-size="10.5" font-weight="700" fill="#0F766E">45\u00B0</text>
                    <text x="320" y="126" text-anchor="end" font-size="10" font-weight="700" fill="#0F766E">30\u00B0</text>
                    <text x="265" y="156" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0F766E">105\u00B0</text>` : ""}
          ${fbd ? vec(263, 171, 306, 128, "red", "", 0, 0) + `<text x="296" y="84" text-anchor="middle" font-size="11" font-weight="700" fill="#DC2626">vB = 6,21 in/s</text>` + `<path d="M 178 106 A 38 38 0 0 0 198 86" fill="none" stroke="#1D4ED8" stroke-width="2.2" marker-end="url(#arr-blue)"/><text x="176" y="54" font-size="11.5" font-weight="700" fill="#1D4ED8">\u03C9AB = 1,24 CCW</text><text x="312" y="216" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0F766E">\u03C9BC = 2,20 CCW</text>` : ""}
          ${hints ? `<text x="220" y="164" text-anchor="end" font-size="10.5" font-weight="700" fill="#0F766E">rB/IC = 2,83 in.</text><text x="226" y="190" text-anchor="end" font-size="10.5" font-weight="700" fill="#92400E">AB = 5 in.</text><text x="320" y="162" font-size="10.5" font-weight="700" fill="#92400E">BC = 4 in.</text><text x="278" y="106" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0F766E">rC/IC = 5,46 in.</text>` : ""}
        `;
        break;
      case "6-8":
        body = `
          <line x1="144" y1="177" x2="294" y2="27" stroke="#94A3B8" stroke-width="8" stroke-linecap="round"/>
          ${axes ? `<polygon points="299,182 345,102 219,102" fill="#0F766E" fill-opacity="0.11" stroke="#0F766E" stroke-width="1.3" stroke-dasharray="4 3"/>` : ""}
          <line x1="219" y1="102" x2="345" y2="102" stroke="#0F766E" stroke-width="6" stroke-linecap="round"/>
          <line x1="255" y1="258" x2="345" y2="102" stroke="#1D4ED8" stroke-width="6.5" stroke-linecap="round"/>
          <rect x="203" y="88" width="32" height="28" rx="3" transform="rotate(-45 219 102)" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2"/>
          <circle cx="219" cy="102" r="4.5" fill="#FFFFFF" stroke="#102A43" stroke-width="2"/><text x="184" y="106" font-size="12" font-weight="700">C</text>
          <circle cx="345" cy="102" r="5" fill="#FFFFFF" stroke="#102A43" stroke-width="2"/><text x="357" y="104" font-size="12" font-weight="700">B</text>
          ${pinIcon(255, 258, "")}
          <text x="235" y="264" font-size="12" font-weight="700">A</text>
          <path d="M 274 210 A 52 52 0 0 1 298 224" fill="none" stroke="#1D4ED8" stroke-width="2.2" marker-end="url(#arr-blue)"/>
          <text x="230" y="206" text-anchor="end" font-size="11.5" font-weight="700" fill="#1D4ED8">\u03C9AB = 4 rad/s (CW)</text>
          ${axes ? `<line x1="255" y1="258" x2="405" y2="258" stroke="#627D98" stroke-width="1.2" stroke-dasharray="4 3" marker-end="url(#arr-dark)"/>
                    <text x="411" y="262" font-size="11.5" font-weight="700" fill="#486581">x</text>
                    <circle cx="299" cy="182" r="5.5" fill="#0F766E"/>
                    <circle cx="299" cy="182" r="9" fill="none" stroke="#0F766E" stroke-width="1.5"/>
                    <text x="313" y="187" font-size="11.5" font-weight="700" fill="#0F766E">IC</text>
                    <text x="248" y="117" font-size="10.5" font-weight="700" fill="#0F766E">45\u00B0</text>
                    <text x="322" y="117" text-anchor="end" font-size="10.5" font-weight="700" fill="#0F766E">60\u00B0</text>
                    <text x="292" y="160" text-anchor="middle" font-size="10" font-weight="700" fill="#0F766E">75\u00B0</text>` : ""}
          ${fbd ? vec(345, 102, 410, 140, "red", "vB = 2,00 m/s", 416, 130) + vec(219, 102, 275, 46, "amber", "vC = 2,45 m/s", 283, 48) + `<text x="364" y="74" font-size="11.5" font-weight="700" fill="#0F766E">\u03C9CB = 7,81 CW</text>` : ""}
          ${hints ? `<text x="282" y="91" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400E">CB = 350 mm</text><text x="318" y="226" font-size="10.5" font-weight="700" fill="#92400E">AB = 500 mm</text><text x="286" y="248" font-size="11" font-weight="700" fill="#92400E">60\u00B0</text><text x="334" y="160" font-size="10.5" font-weight="700" fill="#0F766E">rB/IC = 0,256 m</text><text x="266" y="168" text-anchor="end" font-size="10.5" font-weight="700" fill="#0F766E">rC/IC = 0,314 m</text>` : ""}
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
          ${axes ? `<polygon points="168,206 279,95 390,206" fill="#0F766E" fill-opacity="0.11" stroke="#0F766E" stroke-width="1.3" stroke-dasharray="4 3"/>
                    <polyline points="270,104 279,113 288,104" fill="none" stroke="#0F766E" stroke-width="1.5"/>` : ""}
          <line x1="168" y1="206" x2="279" y2="95" stroke="#1D4ED8" stroke-width="7" stroke-linecap="round"/>
          <line x1="279" y1="95" x2="390" y2="206" stroke="#0F766E" stroke-width="7" stroke-linecap="round"/>
          <circle cx="168" cy="206" r="5" fill="#FFFFFF" stroke="#102A43" stroke-width="2"/><text x="148" y="210" font-size="12" font-weight="700">A</text>
          <circle cx="279" cy="95" r="5" fill="#FFFFFF" stroke="#102A43" stroke-width="2"/><text x="275" y="78" font-size="12" font-weight="700">B</text>
          <circle cx="390" cy="206" r="4.5" fill="#FFFFFF" stroke="#102A43" stroke-width="2"/><text x="415" y="210" font-size="12" font-weight="700">C</text>
          <path d="M 192 182 A 34 34 0 0 1 206 206" fill="none" stroke="#1D4ED8" stroke-width="2.2" marker-end="url(#arr-blue)"/>
          <text x="156" y="172" text-anchor="end" font-size="11.5" font-weight="700" fill="#1D4ED8">\u03C9AB = 2 rad/s (CW)</text>
          ${axes ? `<circle cx="168" cy="206" r="9" fill="none" stroke="#0F766E" stroke-width="1.8"/>
                    <text x="279" y="232" text-anchor="middle" font-size="11" font-weight="700" fill="#0F766E">Tâm IC \u2261 A (rC/IC = 1,5\u221A2 m)</text>` : ""}
          ${fbd ? vec(279, 95, 336, 152, "red", "vB = 3,00 m/s (\u2225 BC)", 324, 114) + vec(390, 222, 390, 282, "amber", "vC = 4,24 m/s", 400, 268) + `<text x="394" y="152" font-size="11.5" font-weight="700" fill="#0F766E">\u03C9BC = 2,00 CW</text>` : ""}
          ${hints ? `<text x="200" y="138" text-anchor="end" font-size="10.5" font-weight="700" fill="#0F766E">rB/IC = 1,5 m</text><text x="316" y="158" text-anchor="end" font-size="10.5" font-weight="700" fill="#92400E">BC = 1,5 m</text><text x="218" y="198" font-size="10.5" font-weight="700" fill="#0F766E">45\u00B0</text><text x="340" y="198" text-anchor="end" font-size="10.5" font-weight="700" fill="#0F766E">45\u00B0</text>` : ""}
        `;
        break;
      case "6-11":
        body = `
          <line x1="65" y1="236" x2="495" y2="236" stroke="#334E68" stroke-width="2.5"/>
          <circle cx="260" cy="146" r="90" fill="#EFF6FF" stroke="#1D4ED8" stroke-width="2.4"/>
          ${axes ? axesMini(260, 146) + pivotRing(260, 236, "T\u00E2m I \u2261 C (vC = 0)", 260, 266)
                 : `<circle cx="260" cy="236" r="4.5" fill="#0F766E"/><text x="260" y="262" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0F766E">C (IC)</text>`}
          <circle cx="260" cy="146" r="4" fill="#102A43"/><text x="246" y="138" text-anchor="end" font-size="12" font-weight="700">O</text>
          <circle cx="260" cy="56" r="4.5" fill="#102A43"/><text x="246" y="48" text-anchor="end" font-size="12" font-weight="700">A</text>
          <circle cx="350" cy="146" r="4.5" fill="#102A43"/><text x="362" y="142" font-size="12" font-weight="700">B</text>
          <path d="M 184 94 A 92 92 0 0 1 226 62" fill="none" stroke="#D97706" stroke-width="2.1" marker-end="url(#arr-amber)"/>
          <text x="166" y="72" text-anchor="end" font-size="11" font-weight="700" fill="#92400E">\u03C9 = 10 CW, \u03B1 = 5</text>
          ${vec(260, 146, 326, 146, "blue", "", 0, 0)}
          <text x="296" y="132" text-anchor="middle" font-size="11" font-weight="700" fill="#1D4ED8">vO = 3 m/s</text>
          ${fbd ? vec(260, 56, 376, 56, "red", "vA = 6,00 m/s", 336, 42)
                  + vec(260, 152, 296, 152, "teal", "", 0, 0, true)
                  + `<text x="270" y="169" font-size="10.5" font-weight="700" fill="#0F766E">aO = 1,50</text>`
                  + vec(260, 236, 260, 174, "teal", "", 0, 0)
                  + `<text x="268" y="198" text-anchor="start" font-size="10.8" font-weight="700" fill="#0F766E">aC = 30,0</text>`
                  + `<text x="268" y="211" text-anchor="start" font-size="10" font-weight="700" fill="#0F766E">m/s\u00B2</text>`
                  + vec(350, 146, 404, 200, "amber", "vB = 4,24", 410, 208) : ""}
          ${hints ? `<line x1="152" y1="146" x2="170" y2="146" stroke="#94A3B8" stroke-width="1" stroke-dasharray="3 2"/>`
                    + dimLine(152, 146, 152, 236, "R = 0,30 m", 112, 194, "#486581")
                    + `<text x="280" y="288" text-anchor="middle" font-size="11" font-weight="700" fill="#92400E">\u03C9 = vO/R = 10 rad/s | \u03B1 = aO/R = 5 rad/s\u00B2 | aA = 30,1; aB = 28,5 m/s\u00B2</text>` : ""}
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
          <line x1="118" y1="185" x2="440" y2="185" stroke="#94A3B8" stroke-width="14" stroke-linecap="round"/>
          <circle cx="118" cy="185" r="6" fill="#102A43"/><text x="100" y="206" font-size="12" font-weight="700">O</text>
          <rect x="269" y="171" width="32" height="28" rx="4" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2"/>
          <text x="285" y="190" text-anchor="middle" font-size="12" font-weight="700" fill="#1D4ED8">M</text>
          <path d="M 142 167 A 30 30 0 1 0 100 207" fill="none" stroke="#D97706" stroke-width="2.1" marker-end="url(#arr-amber)"/>
          <text x="118" y="128" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400E">\u03C9 = 4 CCW, \u03B1 = 2</text>
          ${vec(301, 185, 396, 185, "blue", "vr = 1,5; ar = 3", 338, 208)}
          ${axes ? `<text x="450" y="189" font-size="12" font-weight="700" fill="#486581">+er</text>
                    <line x1="285" y1="171" x2="285" y2="42" stroke="#627D98" stroke-width="1.3" stroke-dasharray="4 3" marker-end="url(#arr-dark)"/>
                    <text x="294" y="48" font-size="12" font-weight="700" fill="#486581">+e\u03B8</text>
                    <path d="M 285 160 L 296 160 L 296 171" fill="none" stroke="#627D98" stroke-width="1.2"/>` : ""}
          ${fbd ? vec(269, 185, 186, 185, "red", "aen = 8,00", 192, 166)
                  + vec(285, 171, 285, 76, "amber", "aC = 12,0 (Coriolis)", 296, 86)
                  + `<text x="296" y="106" font-size="11" font-weight="700" fill="#0F766E">ve = 2,00; aet = 1,00</text>`
                  + angleArc(285, 185, 48, 0, 90, "amber", "xoay 90\u00B0", 344, 142) : ""}
          ${hints ? dimLine(118, 224, 285, 224, "r = 0,50 m", 202, 240, "#486581")
                    + `<text x="280" y="286" text-anchor="middle" font-size="11" font-weight="700" fill="#92400E">va = 2,50 m/s | aC = 2\u00B74\u00B71,5 = 12,0 m/s\u00B2 (+e\u03B8) | aa = 13,9 m/s\u00B2</text>` : ""}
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
           ${angleArc(175, 108, 40, 180, 252.64, "amber", "\u03B1=72,6\u00B0", 80, 142)}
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
           ${dimLine(175, 118, 245, 118, "\u0394xB=+2m", 216, 134, "#0F766E")}
           ${dimLine(175, 58, 175, 118, "\u0394yB=\u22123m", 142, 92, "#0F766E")}
           ${vec(245, 118, 298, 118, "blue", "FBx=+100", 276, 134)}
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
           <text x="22" y="138" font-size="10.5" font-weight="700" fill="#DC2626">Ng\u1EABu 2 (c\u1EB7p F nghi\u00EAng 30\u00B0)</text>
           <line x1="165" y1="166" x2="165" y2="222" stroke="#486581" stroke-width="1.5"/>
           <circle cx="165" cy="166" r="3" fill="#102A43"/>
           <circle cx="165" cy="222" r="3" fill="#102A43"/>
           ${vec(165, 166, 165, 144, "dark", "Fsin30\u00B0 (d=0)", 174, 150, true)}
           ${vec(165, 222, 165, 242, "dark", "Fsin30\u00B0 (d=0)", 174, 244, true)}
           ${vec(165, 166, 92, 166, "red", "Fcos30\u00B0 (\u2190)", 92, 180)}
           ${vec(165, 222, 238, 222, "red", "Fcos30\u00B0 (\u2192)", 244, 226)}
           ${dimLine(78, 166, 78, 222, "d2=1,25", 42, 198, "#0F766E")}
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
           ${vec(75, 110, 26, 110, "blue", "RBx=\u22124,66", 6, 128)}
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
