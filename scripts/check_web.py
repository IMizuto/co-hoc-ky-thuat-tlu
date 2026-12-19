"""Kiểm tra toàn bộ tệp web trong D:\\CoHocKyThuat_TLU\\web:
1. Không chứa ký tự '$', lệnh LaTeX thô, hoặc ký tự tổ hợp gây ô vuông trên Windows.
2. Đủ 42 bài tập (25 Tĩnh học + 17 Động học) và đủ 20 loại liên kết.
"""

import glob
import os
import re

WEB_ROOT = r"D:\CoHocKyThuat_TLU\web"
FORBIDDEN = [
    r"\frac",
    r"\vec",
    r"\text",
    r"\implies",
    r"\sqrt",
    "\u0307",
    "\u0308",
    "\u20d7",
]


def main() -> None:
    files = sorted(glob.glob(os.path.join(WEB_ROOT, "**", "*.*"), recursive=True))
    errors = []
    for path in files:
        if os.path.isdir(path):
            continue
        txt = open(path, encoding="utf-8").read()
        if re.search(r"\$(?!\{)", txt):
            errors.append((path, "raw '$' not part of JS template"))
        for tok in FORBIDDEN:
            if tok in txt:
                errors.append((path, repr(tok)))

    assert not errors, f"Found forbidden tokens: {errors}"

    st = open(os.path.join(WEB_ROOT, "data", "chapters-statics.js"), encoding="utf-8").read()
    kn = open(os.path.join(WEB_ROOT, "data", "chapters-kinematics.js"), encoding="utf-8").read()
    gd = open(os.path.join(WEB_ROOT, "data", "guides.js"), encoding="utf-8").read()

    statics_ids = re.findall(r'^\s+id:\s*"((?:1|2|3)-\d+)"', st, re.M)
    kin_ids = re.findall(r'^\s+id:\s*"((?:C5|6)-\d+)"', kn, re.M)
    sup_ids = re.findall(r'id:\s*"((?:2D|3D)-\d+)"', gd)
    quiz_cnt = len(re.findall(r'answerIndex:\s*\d+', gd))

    assert len(statics_ids) == 25, f"Expected 25 statics, got {len(statics_ids)}"
    assert len(kin_ids) == 17, f"Expected 17 kinematics, got {len(kin_ids)}"
    assert len(sup_ids) == 20, f"Expected 20 supports, got {len(sup_ids)}"
    assert quiz_cnt == 10, f"Expected 10 quiz questions, got {quiz_cnt}"

    # Verify formulas.js integrity via Node (dynamic step count match per problem)
    import subprocess
    all_pids = statics_ids + kin_ids
    node_script = r"""
    const fs = require('fs');
    global.window = {};
    eval(fs.readFileSync('D:\\CoHocKyThuat_TLU\\web\\data\\chapters-statics.js', 'utf8'));
    eval(fs.readFileSync('D:\\CoHocKyThuat_TLU\\web\\data\\chapters-kinematics.js', 'utf8'));
    eval(fs.readFileSync('D:\\CoHocKyThuat_TLU\\web\\data\\guides.js', 'utf8'));
    eval(fs.readFileSync('D:\\CoHocKyThuat_TLU\\web\\data\\formulas.js', 'utf8'));
    eval(fs.readFileSync('D:\\CoHocKyThuat_TLU\\web\\svg-diagrams.js', 'utf8'));
    const fMap = window.TLU_FORMULA_MAP;
    const sMap = window.TLU_STEP_FORMULAS;
    if (window.TLU_FORMULAS.length !== 29) throw new Error('Expected 29 formulas, got ' + window.TLU_FORMULAS.length);
    const allChapters = [...window.TLU_STATICS, ...window.TLU_KINEMATICS];
    const probMap = {};
    let stepSvgCount = 0;
    let std42Count = 0;
    for (const ch of allChapters) {
      for (const prob of ch.problems) {
        probMap[prob.id] = prob;
        if (prob.steps.length !== 5) {
          throw new Error('Expected 5 steps for ' + prob.id + ', got ' + prob.steps.length);
        }
        let hasForceTable = false;
        for (let si = 0; si < prob.steps.length; si++) {
          const st = prob.steps[si];
          if (!st.explainHtml || !st.explainHtml.trim()) {
            throw new Error('Missing explainHtml for ' + prob.id + ' step ' + (si + 1));
          }
          if (st.html && st.html.includes('force-table')) hasForceTable = true;
          if (st.svgId) {
            const svg = window.TLU_SVG.renderStepSvg(st.svgId);
            if (!svg || !svg.includes('<svg')) {
              throw new Error('Missing step SVG for ' + prob.id + ' -> ' + st.svgId);
            }
            if (svg.includes('undefined') || svg.includes('NaN')) {
              throw new Error('Bad step SVG (undefined/NaN) for ' + prob.id + ' -> ' + st.svgId);
            }
            stepSvgCount++;
          }
        }
        if (!hasForceTable) {
          throw new Error('Missing .force-table in ' + prob.id);
        }
        std42Count++;
      }
    }
    const quizList = window.TLU_GUIDES.quiz || [];
    const rawSubRe = /_[A-Za-z\u03b8]/;
    for (let qi = 0; qi < quizList.length; qi++) {
      const q = quizList[qi];
      const fields = [q.q, q.explain, ...(q.options || [])];
      for (const txt of fields) {
        if (rawSubRe.test(txt)) {
          throw new Error('Raw underscore subscript in quiz #' + (qi + 1) + ': ' + txt);
        }
      }
    }
    const supports = window.TLU_GUIDES.supports || [];
    for (const sup of supports) {
      const svgShow = window.TLU_SVG.renderSupportSvg(sup.svgType, false);
      const svgHide = window.TLU_SVG.renderSupportSvg(sup.svgType, true);
      if (!svgShow.includes('<svg') || svgShow.includes('>' + sup.svgType.toUpperCase() + '<')) {
        throw new Error('Placeholder support SVG for ' + sup.id + ' (' + sup.svgType + ')');
      }
      if (!svgShow.includes('ẩn')) {
        throw new Error('Shown support SVG missing "ẩn" label for ' + sup.id);
      }
      const hiddenText = svgHide.replace(/<[^>]+>/g, '').trim();
      if (hiddenText.length > 0) {
        throw new Error('Hidden support SVG leaked text for ' + sup.id + ': ' + hiddenText);
      }
    }
    const pids = %s;
    for (const pid of pids) {
      const prob = probMap[pid];
      if (!prob) throw new Error('Missing problem object for ' + pid);
      if (!Array.isArray(sMap[pid]) || sMap[pid].length !== prob.steps.length) {
        throw new Error('Step formula count mismatch for ' + pid + ': got ' + (sMap[pid] && sMap[pid].length) + ', expected ' + prob.steps.length);
      }
      for (const arr of sMap[pid]) {
        for (const fid of arr) {
          if (!fMap[fid]) throw new Error('Unknown formula id ' + fid + ' in ' + pid);
        }
      }
    }
    console.log('FORMULAS_OK:', window.TLU_FORMULAS.length, 'mapped_problems:', pids.length);
    console.log('STEP_SVG_OK:', stepSvgCount);
    console.log('ALL_42_STANDARD_OK:', std42Count);
    console.log('QUIZ_HTML_OK:', quizList.length);
    console.log('SUPPORTS_SVG_OK:', supports.length);
    """ % repr(all_pids)
    proc = subprocess.run(["node", "-e", node_script], capture_output=True, text=True, check=True)
    print(proc.stdout.strip())

    print(
        f"WEB_CHECK_OK: files={len(files)}, statics={len(statics_ids)}, "
        f"kinematics={len(kin_ids)}, total_problems={len(statics_ids)+len(kin_ids)}, "
        f"supports={len(sup_ids)}, quiz={quiz_cnt}"
    )


if __name__ == "__main__":
    main()
