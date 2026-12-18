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


def main() -> None:
    md_files = sorted(
        glob.glob(os.path.join(ROOT, "**", "*.md"), recursive=True)
    )
    assert len(md_files) == 8, f"Expected 8 md files, got {len(md_files)}: {md_files}"

    all_errors: list[str] = []
    for path in md_files:
        all_errors.extend(check_file(path))

    if all_errors:
        for err in all_errors:
            print("ERROR:", err)
        raise SystemExit(1)

    print(f"Checked {len(md_files)} markdown files:")
    for path in md_files:
        print(f"  OK: {path}")
    print("\nALL_MARKDOWN_CLEAN")


if __name__ == "__main__":
    main()
