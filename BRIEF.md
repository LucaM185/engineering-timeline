# Scene brief

You are illustrating scenes for a horizontal timeline of 40 engineering feats. Each is a looping, full-screen animated Canvas 2D painting. The bar is a beautiful, detailed modern vector illustration with cinematic light: something a viewer stops scrolling for. All 40 must look like one artist made them.

First read `kit.js` (drawing helpers, all on global `K`), `scenes/wright.js` (the reference scene: match its quality and structure) and your rows in `manifest.js`. Look at `shots/wright.png`.

## Deliverable
One file per scene, `scenes/<id>.js`, calling `K.scene('<id>',{loop:SECONDS,poster:T,draw(c,t,s){...}})`. Only create your own scene files. Do not edit kit.js, manifest.js, app.js, index.html or anyone else's scene.
- Logical space 1600x900. `t` runs 0..loop, `poster` is the best still moment. `s.px` is about -1..1 as the scene scrolls past: use it for gentle parallax (background a few px, foreground up to 40; `K.layer` caches a margin for this).
- `draw` must be a pure function of t (no state, Math.random, Date, DOM, images or network). Use `K.hash`, `K.noise`, `K.emit`.
- Loop 10 to 18 s, seamless: last frame meets first. Periodic motion must complete whole cycles (sin(t*TAU/loop*n)), or the subject fades/exits before the end and enters after the start. Nothing may pop.

## Composition
- Paint the full frame edge to edge, including the -100..1700 margin. Base the backdrop on `s.sky` (`K.sky(c,s)`), since those colours drift across the timeline and neighbouring scenes cross-fade over their outer 200 px. Keep important things inside x 220..1380.
- A caption sits bottom left over x 240..820, y 580..830. Put nothing important there, only calm scenery. The page darkens the bottom for it already. Controls cover y > 830. Best place for the hero: centre to right, y 120..620.
- One hero, big: it should span roughly 45 to 70% of the width (or height for tall things). Then a background with real depth (3+ layers) and a few small touches that reward looking.

## Drawing
- Get the real object right: silhouette, proportions, distinctive features, correct markings and colours. Think through its actual geometry before you write coordinates. Someone who loves this machine should recognise the exact model at a glance. Curves via bezier paths, not boxes.
- Form comes from gradients: lit from the scene's light source, a dark side, a thin rim highlight, panel lines and small details at low contrast. No black outlines, no flat unshaded shapes, no emoji, no text labels (tiny authentic markings are fine). No swastikas; use plain crosses on German aircraft.
- Moving parts must really move, in a story with a beginning, a peak and an end. Ease everything, add secondary motion (dust, spray, heat, wobble, light flicker).
- Colours harmonise with the scene's sky; use one bright accent.

## Performance
Target under 6 ms a frame at 800 px (shot.sh prints the worst frame). Put static detail in `K.layer` (whole frame) or `K.sprite` (piece). Never use shadowBlur or ctx.filter. Prefix cache keys with your scene id. Particles under about 250. Build a layer's content independent of t. Helpers that take an alpha multiply the current globalAlpha, so you can fade a whole group with it; `K.sea` resets globalAlpha to 1 afterwards.

## Check your work
`tools/shot.sh <id> 0,3,6,9 [frame width]` renders those times to `shots/<id>.png`, reports errors and frame cost. Then open the PNG with Read and judge it harshly: is it recognisable, well proportioned, attached together, well lit, uncluttered, clear of the caption? Fix and repeat. Do at least two look-and-improve rounds per scene, including one large frame (`tools/shot.sh <id> 6 1600`), and check that t=0 matches t=loop-0.01. Do not start other browsers, install anything or spawn agents.

Reply with only: scene ids done, and anything still weak, in one line each.
