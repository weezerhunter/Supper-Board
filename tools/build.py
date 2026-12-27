#!/usr/bin/env python3
"""Build the board and the demo from board/src/.

  board/supper-board.html   one self-contained file, ready to publish as a Claude artifact
  docs/index.html           the same page plus sample data, for GitHub Pages

Usage:  python3 tools/build.py
"""
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "board" / "src"
read = lambda name: (SRC / name).read_text(encoding="utf-8")


def swap(page, old, new):
    if page.count(old) != 1:
        raise SystemExit(f"Expected exactly one {old!r} in index.html")
    return page.replace(old, new)


page = read("index.html")
page = swap(page, '<link rel="stylesheet" href="board.css">', "<style>\n" + read("board.css") + "</style>")
for name in ("queue.js", "ask.js"):
    page = swap(page, f'<script src="{name}"></script>', "<script>\n" + read(name) + "</script>")
(ROOT / "board" / "supper-board.html").write_text(page, encoding="utf-8")

demo = page.replace("</head>", '<script src="seed.js"></script>\n<script src="claude-shim.js"></script>\n</head>', 1)
(ROOT / "docs" / "index.html").write_text(demo, encoding="utf-8")
print("Wrote board/supper-board.html and docs/index.html")
