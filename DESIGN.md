# TET3D design

TET3D looks down a well from the open end. A piece travels away from the player. The central design problem is judging whether a landing will leave a hole behind an apparently solid surface.

## Board and movement

Each call to `createBoard` owns a separate simulation. A piece consists of a position and integer cube offsets. X runs right, Y runs down and Z increases toward the far wall. Locked cubes live in a map keyed by their three coordinates.

Arrow keys translate the piece across the opening. A, S and D turn it 90 degrees around X, Y and Z. The rotation code normalizes the new offsets and shifts the piece inside the bounds if needed. A turn that would overlap another cube is rejected. The previews use the same calculation.

Gravity advances the piece one cell at a time. Space finds the last reachable position and animates the drop. When the piece locks, the game counts occupied cells in each Z plane. It removes all full planes together, then moves each surviving cube toward the far wall by the number of cleared planes behind it. A blocked spawn ends the game.

## Controller input

The human board polls the first connected gamepad with a standard mapping once per animation frame. D-pad input takes priority over the left stick. The stick uses the stronger axis and ignores deflections up to 52%. A held direction repeats after 330 ms, then every 120 ms in play or 180 ms in menus.

Rotations, drops and menu selections trigger on a new button press. Holding either bumper reverses the rotation in one step, so the game checks only the intended final orientation. Keyboard and gamepad actions use the same movement and collision rules. See the [button map](README.md#gamepad).

## Scoring and progression

The level starts at 1 and increases every 10 layers. A placement earns `level × (5 × cubes + 500 × layers²)` using the level before the clear and the layers cleared by that placement. The gravity interval starts at 3,150 ms, decreases by 16% per level and has a 360 ms minimum.

| Level | Well | New pieces |
| --- | --- | --- |
| 1–2 | 6 × 6 × 18 | Six flat starting shapes, with all three rotations available |
| 3 | 10 × 10 × 24 | Square and four-cube spatial pieces |
| 4–5 | 10 × 10 × 24 | Five-cube spatial pieces |
| 6+ | 10 × 10 × 24 | Six- and seven-cube pieces |

Expansion adds two cells on each side and six along Z, keeping the stack centered and preserving its height above the floor.

## Reading depth

Canvas draws projected cube faces from back to front. The tunnel is cached. While aiming, the game draws the moving piece on a separate canvas and blends it once at 50% opacity. This keeps overlapping faces from obscuring the stack. The landing map shows the projected height in each column. A height greater than its occupied cube count means there is a gap. Dark red marks existing gaps and brighter red flags gaps under the proposed landing.

## Computer play

The planner searches distinct orientations and reachable placements. It penalizes holes, height and unnecessary moves, and rewards contact with walls and neighboring blocks. In a match, easier settings sometimes select a weaker legal placement. Impossible removes deliberate errors but still uses the same heuristic.

Both boards consume one shared sequence at independent speeds. New shape families unlock once both players qualify. The first blocked spawn loses. Demo mode uses the planner on a single board and excludes results from personal history.

## Files and verification

Open `index.html` directly to play. The game stores best score and recent results in browser local storage. Run `node test.cjs` to exercise the simulation with mocked canvas and browser APIs. Check visuals and sound in a browser.

The four originals in [assets/audio](assets/audio/) match the embedded WAV clips in order: `rotate.wav`, `land.wav`, `layer-clear.wav`, `level-up.wav`. When replacing a sound, update both its file and the matching base64 entry in `clips` so offline play stays self-contained.
