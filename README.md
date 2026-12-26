# TET3D

[Play in your browser](https://sergforce.github.io/tet3d/)

Rotate pieces on three axes and send them down a neon well. Fill a complete layer to clear it. Red cells on the landing map warn about hidden gaps.

## Play

Open index.html locally or use the link above. Use a keyboard or a standard browser-compatible gamepad.

### Keyboard

| Keys | Action |
| --- | --- |
| Arrow keys | Move across the well |
| A, S, D | Rotate around X, Y, Z |
| Space | Send the piece |
| P | Pause |
| Esc | Main menu |

### Gamepad

TET3D supports controllers that the browser reports with the standard Gamepad API mapping. The labels below follow the Xbox layout.

Focus the game tab and move the left stick or press the D-pad to activate the controller. While connected, colored gamepad buttons appear beside the keyboard shortcuts for rotating and dropping pieces. If browser audio stays silent, click inside the game once.

| Control | Action |
| --- | --- |
| Left stick or D-pad | Move a piece or navigate menus |
| A | Select an item or send the piece |
| X (blue) | Rotate around X (keyboard A) |
| Y (yellow) | Rotate around Y (keyboard S) |
| B (red) | Rotate around Z (keyboard D) |
| Hold LB or RB with X / Y / B | Turn in the opposite direction |
| Start | Pause or resume |
| B in a menu | Go back or resume from pause |
| Back / View | Return to the main menu |
| X during demo | Toggle turbo |

Disconnecting the active gamepad pauses a human game. Use the keyboard or reconnect the controller to resume.

Play solo, race the computer on matching piece sequences, or watch the demo. The well expands at level 3. Every ten cleared layers increases your level. Scores and recent games stay in your browser.

## Development

The game is a single HTML file containing JavaScript, Canvas rendering and embedded sound effects. No build step or dependencies are required. Run `node test.cjs` for the gameplay checks.

Built with Codex. Effects created with OpenAI Sound.
