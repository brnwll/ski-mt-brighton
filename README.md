# Ski Mt. Brighton

A 3D skiing game set on Mt. Brighton in Brighton, Michigan, with the old lift and run names: Red, Black, Blue, Green, Yellow, Orange, Silver, Intermediate and Bunny Hill.

Fan-made. Not affiliated with the resort or its owner.

## Play

Open `index.html` in a browser. It needs an internet connection the first time, to load three.js and the sign font.

| Key | Action |
| --- | --- |
| Left / Right (A / D) | Turn |
| Up (W) | Push off, then tuck |
| Down (S) | Slow down and stop |
| Space | Hop, or pop off a jump |
| Left / Right in the air | Helicopter spin |
| Down in the air | Backflip |
| Up in the air | Front flip |
| Space in the air | Grab |
| J | Build a jump |
| H | Hike back up to your jump |
| B | Skis or snowboard |
| R | Start the slalom race |
| C | First-person view |
| M or Esc | Trail map and menu |
| N | Sound on or off |

On a phone or tablet, one thumb does everything. Put it down anywhere and slide to turn (the farther you slide, the more you turn), push up to tuck, pull down to brake, and tap to jump. In the air, swipe sideways for a helicopter, down for a backflip or up for a front flip, and press and hold to grab. In the moguls, make quick left and right swipes. Two fingers look around. On-screen buttons are still there: switch under Phone controls in the menu. Stop on open snow and a Build a jump button appears.

Ski into the coloured ring at the bottom of a lift to ride it. Time speeds up until you reach the top. You slide off facing uphill, so turn around to head down the run.

### VR

Open the game's web address in the headset's browser and press Drop in: on a Quest it starts in VR by itself. On a computer with a VR headset connected, a Play in VR button appears. Browsers only allow VR on `https://` pages (or `localhost`).

| Control | Action |
| --- | --- |
| Thumbstick | Turn |
| Right trigger | Push off, then tuck |
| Left trigger | Slow down and stop |
| A or X | Hop, or pop off a jump |
| B | Back to the top of the run |
| Y | Edge darkening: off, medium or strong |
| Click the stick | Re-centre the view |

Flips, spins, building jumps and the lodge are left out of VR for now.

### Building jumps

Stop on a slope, point downhill and press J. Hold Space to shovel, then Enter to pack it down. Over 5 ft, the ski patrol comes to smash it. Press F to call friends: they shovel three times faster, and only with their help can a big one be packed before the patrol arrives. Up to six jumps are saved in your browser.

### Moguls

Tap left, right, left, right, about one turn per bump. Skis snap into each turn and swing back to the fall line when you let go; hold an arrow to turn right across the hill. Linked turns build a rhythm count, which lets you carry more speed.

### Slalom

Eleven gates, rounding the inside pole of each. A missed gate adds 2 seconds (`PEN` in `src/3-game.js`). Your best time is kept in your browser, separately for skis and snowboard, and you race its ghost.

<details><summary>Spoiler: there is an easter egg</summary>

Ski in through the doors of the A-frame at the lodge to play *Black Diamond Brawl*, an original one-on-one arcade fighter. Arrows move, Z punch, X kick, C block, V special, Down + Z uppercut, Down + X sweep. Press 2 on its title screen for two players on one keyboard. The code is in `src/6-arcade.js`.

</details>

### On a phone's home screen

Open the game from its own web address (GitHub Pages works well: Settings, Pages, branch `main`). On iPhone, use Safari's Share menu, then Add to Home Screen. On Android, use Chrome's menu, then Install app or Add to Home screen. After the first visit it plays with no signal.

## Change it

Edit the files in `src/`, then rebuild (Python 3, no packages needed):

```
python3 build.py
```

Don't edit `index.html` or the top-level `sw.js` by hand: the build overwrites them.

| File | What's in it |
| --- | --- |
| `src/page.html` | Page markup, styles, menus and on-screen controls |
| `src/0-pbr.js` | Physically based materials: every material is made as a MeshStandardMaterial with roughness, metalness and triplanar detail normal/roughness maps (VR headsets keep the cheaper ones) |
| `src/1-world.js` | Lift and run definitions, terrain, snow, sky, trees, time-of-day settings |
| `src/2-lifts-and-buildings.js` | Signs, lodge, cars, fences, lamps, chairlifts, rope tows, other skiers |
| `src/3-game.js` | Skier and snowboarder, physics, lift riding, camera, sound, trail map, interface |
| `src/3b-rider.js` | Detailed skier and snowboarder gear (skis, boots, poles, helmet, goggles, mittens, board and bindings) that follows the poses in 3-game.js |
| `src/4-jumps.js` | Building jumps, friends and the ski patrol |
| `src/5-swipe.js` | One-thumb phone controls |
| `src/6-arcade.js` | The easter egg |
| `src/7-spit.js` | Riders on the chairs spitting at you as you pass underneath |
| `src/8-vr.js` | VR: headset view, controllers, floating messages |
| `src/9-post.js` | Rendering pipeline: sky-based image lighting (PMREM), ambient occlusion, atmosphere, TAA, motion blur, bloom, ACES tone mapping and grading; the Graphics setting (Auto/Low/Medium/High) and adaptive resolution |
| `src/sw.js` | Offline play; the build turns it into `sw.js` |
| `manifest.webmanifest`, `icons/` | Home screen name and icon |
| `data/terrain.json` | Elevation grid, tree positions, lift end points, ski area boundary |

Positions in `terrain.json` and in the `RUNS` list are on the elevation grid, where one unit is 3.52 m, x runs east and y runs south.

## How true to life it is

- **Terrain** comes from USGS elevation data. Heights are stretched about 25% so the summit is the published 230 ft above the lowest lift base; the raw data shows about 180 ft.
- **Red, Black, Silver, Yellow, the Intermediate tows and the Rapid Tow** follow lift lines mapped in OpenStreetMap.
- **Blue, Green, Orange and the Bunny Hill tow** are estimated from an old trail map.
- **The terrain park** (three jumps and a half pipe beside the Black chair) is placed from memory. Its shape is drawn in code, in the terrain park section of `src/1-world.js`.
- **The moguls and the slalom hill** are also placed from memory. Facing down from the Yellow chair, left to right from the trees: slalom, moguls, lights, groomed Yellow run, chair. Their shapes and the gate layout are next to the terrain park code.
- **Run shapes and difficulty ratings** are approximations.

## Credits

- Elevation: USGS 3DEP, via [AWS Terrain Tiles](https://registry.opendata.aws/terrain-tiles/)
- Lift lines: © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), ODbL
- 3D engine: [three.js](https://threejs.org), MIT
