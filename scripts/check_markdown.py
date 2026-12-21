"""Kiểm tra toàn bộ file .md trong D:\\CoHocKyThuat_TLU:
1. Không còn bất kỳ ký tự '$' (cú pháp LaTeX thô).
2. Không còn lệnh LaTeX ('\\frac', '\\vec', '\\text', '\\implies', '\\sqrt', '\\sum', '\\int', '\\left', '\\right', '{,}', '\\cdot', '\\times', '\\circ', '\\alpha', '\\theta', '\\omega', '\\rho').
3. Mọi bảng Markdown có số lượng cột '|' nhất quán trong từng bảng.
"""

import glob
import os

ROOT = r"D:\CoHocKyThuat_TLU"
FORBIDDEN_TOKENS = [
    "$",
    r"\frac",
    r"\vec",
    r"\text",
    r"\implies",
    r"\sqrt",
    r"\sum",
    r"\int",
    r"\left",
    r"\right",
    "{,}",
    r"\cdot",
    r"\times",
    r"\circ",
    r"\alpha",
    r"\theta",
    r"\omega",
    r"\rho",
    "\u0307",
    "\u0308",
    "\u20d7",
]


def check_file(path: str) -> list[str]:
    errors: list[str] = []
    with open(path, encoding="utf-8") as f:
        lines = f.read().splitlines()

    in_code_block = False
    table_cols: int | None = None

    for idx, line in enumerate(lines, start=1):
        stripped = line.strip()
        if stripped.startswith("```"):
            in_code_block = not in_code_block
            table_cols = None
            continue
        if in_code_block:
            continue

        for tok in FORBIDDEN_TOKENS:
            if tok in line:
                errors.append(f"{os.path.basename(path)}:L{idx} chứa token cấm {tok!r}")

        if stripped.startswith("|") and stripped.endswith("|"):
            cols = line.count("|") - 1
            if table_cols is None:
                table_cols = cols
            elif cols != table_cols:
                errors.append(
                    f"{os.path.basename(path)}:L{idx} lệch số cột bảng ({cols} != {table_cols})"
                )
        else:
            table_cols = None

    return errors


def check_standard_chapter(path: str, expected_count: int) -> list[str]:
    import re

    errors: list[str] = []
    name = os.path.basename(path)
    with open(path, encoding="utf-8") as f:
        text = f.read()

    probs = re.split(r"(?m)^### Bài ", text)[1:]
    if len(probs) != expected_count:
        errors.append(f"{name}: số bài {len(probs)} != {expected_count}")
        return errors

    for pr in probs:
        head = pr.splitlines()[0].strip()
        if "**Đề bài:**" not in pr:
            errors.append(f"{name} ({head}): thiếu **Đề bài:**")
        for step_num in range(1, 6):
            if f"Bước {step_num}" not in pr:
                errors.append(f"{name} ({head}): thiếu Bước {step_num}")
        if "| :---" not in pr:
            errors.append(f"{name} ({head}): thiếu bảng phân tích lực")
        explain_cnt = pr.count("**Giải thích Vì sao:**")
        if explain_cnt < 5:
            errors.append(f"{name} ({head}): chỉ có {explain_cnt}/5 mục **Giải thích Vì sao:**")
        if "**Đáp số:**" not in pr:
            errors.append(f"{name} ({head}): thiếu **Đáp số:**")
        if "**Bẫy cần tránh:**" not in pr:
            errors.append(f"{name} ({head}): thiếu **Bẫy cần tránh:**")

    return errors


def main() -> None:
    md_files = sorted(
        glob.glob(os.path.join(ROOT, "**", "*.md"), recursive=True)
    )
    assert len(md_files) >= 9, f"Expected >= 9 md files, got {len(md_files)}: {md_files}"

    all_errors: list[str] = []
    for path in md_files:
        all_errors.extend(check_file(path))

    standard_chapters = [
        (os.path.join(ROOT, "notes", "chuong-01.md"), 5),
        (os.path.join(ROOT, "notes", "chuong-02.md"), 10),
        (os.path.join(ROOT, "notes", "chuong-03.md"), 10),
        (os.path.join(ROOT, "notes", "chuong-05.md"), 9),
        (os.path.join(ROOT, "notes", "chuong-06.md"), 13),
    ]
    for chap_path, exp_cnt in standard_chapters:
        all_errors.extend(check_standard_chapter(chap_path, exp_cnt))

    if all_errors:
        for err in all_errors:
            print("ERROR:", err)
        raise SystemExit(1)

    for chap_path, exp_cnt in standard_chapters:
        print(f"STANDARD_CHAPTER_OK: {os.path.basename(chap_path)} ({exp_cnt}/{exp_cnt})")
    print(f"Checked {len(md_files)} markdown files:")
    for path in md_files:
        print(f"  OK: {path}")
    print("\nALL_MARKDOWN_CLEAN")


if __name__ == "__main__":
    main()
