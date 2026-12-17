#!/usr/bin/env python3
"""Join src/ and data/ into one self-contained index.html."""
from pathlib import Path

root = Path(__file__).parent
read = lambda p: (root / p).read_text(encoding="utf-8")

# The scripts share one block scope, so they are joined in this order.
js = "".join(read(f"src/{f}") for f in ("1-world.js", "2-lifts-and-buildings.js", "3-game.js", "4-jumps.js", "5-swipe.js", "6-arcade.js"))
html = read("src/page.html").replace("__DATA__", read("data/terrain.json")).replace("__JS__", js)
(root / "index.html").write_text(html, encoding="utf-8")
print(f"index.html: {len(html) // 1024} KB")
