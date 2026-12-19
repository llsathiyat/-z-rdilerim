# Rose - JIN2 (Web)

Browser adaptation of the supplied `rose.py` ASCII rose animation.

## Run
Open `index.html` in a modern browser. No dependencies, build step, server, or external assets are required.

## Controls
- `Space`: pause / resume
- `R`: restart the 20-second cycle

## Notes
The flower geometry, opening curve, stem/leaves/sepals, sway, lighting, particle effects, falling dew, ASCII character palette, glow and HUD are ported to JavaScript Canvas. Browser font rasterization and Canvas compositing differ from Pygame, so pixel-identical output across the two renderers cannot be guaranteed; the animation logic and visual design are retained as closely as a native browser implementation allows.
