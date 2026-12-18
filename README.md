# Yemirades Mascot: Blade & Worm

An interactive canvas mascot from [yemirades.cc](https://yemirades.cc/). The guardian follows the pointer, performs several blade moves on click, and meets a giant worm when you scroll to the bottom.

![The guardian riding the worm](./preview.png)

**[Try the live demo](https://yemirades.github.io/yemirades-mascot/)** · **[Watch the full animation](./showcase.mp4)** · **[Visit the portfolio](https://yemirades.cc/)**

## Try it locally

This is a static demo with no package install or build step. Start any local HTTP server in this directory:

```sh
python3 -m http.server 8000
```

Open <http://localhost:8000>. On desktop, move the pointer toward the guardian and click to play a blade move. Shift-click switches blades. Scroll to the bottom to start the worm sequence; the replay button starts it again.

The mobile view skips the fixed guardian and plays the full guardian-and-worm sequence at the bottom. Reduced-motion preferences are respected.

## Files

- `index.html`, `style.css`, `app.js` — standalone interactive demo.
- `scene.js` — canvas drawing and timeline for the mascot, blade moves, sand and worm.
- `assets/` — the nine image layers used by the mascot.
- `showcase.mp4` — a 60 fps recording of the complete animation on the portfolio.

The scene module was reconstructed from the published build of my portfolio, then formatted so the animation can be explored separately. Its compact internal variable names reflect that origin.

Artwork and animation © Mirat Yerbolatov. Publicly viewable; reuse requires permission.
