# TET3D

[Play in your browser](https://tet3d.waveletlab.chatgpt.site)

Rotate pieces on three axes and send them down a neon well. Fill a complete layer to clear it. Red cells on the landing map warn about hidden gaps.

## Play

Open index.html locally or use the link above. A desktop keyboard is recommended.

| Keys | Action |
| --- | --- |
| Arrow keys | Move across the well |
| A, S, D | Rotate around X, Y, Z |
| Space | Send the piece |
| P | Pause |
| Esc | Main menu |

Play solo, race the computer on matching piece sequences, or watch the demo. The well expands at level 3. Every ten cleared layers increases your level. Scores and recent games stay in your browser.

## Development

The game is a single HTML file containing JavaScript, Canvas rendering and embedded sound effects. No build step or dependencies are required. Run `node test.cjs` for the gameplay checks.

Built with Codex. Effects created with OpenAI Sound.
