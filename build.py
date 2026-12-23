#!/usr/bin/env python3
"""Join src/ and data/ into one self-contained index.html, and write sw.js for offline play."""
import hashlib, re
from pathlib import Path

root = Path(__file__).parent
read = lambda p: (root / p).read_text(encoding="utf-8")

# The scripts share one block scope, so they are joined in this order.
# all the game files share one block scope, so they can use each other's names
js = "{\n" + "".join(read(f"src/{f}") for f in ("0-pbr.js", "1-world.js", "2-lifts-and-buildings.js", "3-game.js", "3b-rider.js", "4-jumps.js", "5-swipe.js", "6-arcade.js", "7-spit.js", "8-vr.js", "9-post.js")) + "\n}\n"
html = read("src/page.html").replace("__DATA__", read("data/terrain.json")).replace("__JS__", js)
(root / "index.html").write_text(html, encoding="utf-8")
print(f"index.html: {len(html) // 1024} KB")

sw = read("src/sw.js")
sw = sw.replace("__ENGINE__", re.search(r'src="(https://cdn[^"]+)"', html)[1]).replace("__FONTS__", re.search(r'href="(https://fonts[^"]+)"', html)[1])
sw = sw.replace("__VERSION__", hashlib.sha256((html + sw).encode()).hexdigest()[:10])
(root / "sw.js").write_text(sw, encoding="utf-8")
