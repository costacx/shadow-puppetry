# Shadow Puppetry

**A shadow theatre animation skill for AI agents.** Puppets of cut leather, full of holes like lace, with pins in their joints and rods in their hands, behind a cloth lit by a flame. The farther a puppet is from the cloth, the bigger and softer its shadow. All in code: no image generator and no footage.

<p align="center"><img src="media/demo.webp" width="300" alt="An oil lamp is lit behind a cloth. A lace dragon swims in and roars, a robot throws it a star, and they fly away together until the flame is blown out"></p>

<p align="center"><a href="media/demo.mp4">Watch the full video with sound</a></p>

<p align="center"><img src="media/storyboard.jpg" width="800" alt="Ten frames of the example video"></p>

The storyboard reads from left to right, top row first. A lamp is lit, and soft stains come near the cloth until they become a robot in a forest. A dragon swims in. It roars, and the robot is scared. In the second row the robot throws it a star. The dragon eats it, and its light goes along the whole body. They fly away together, a breath puts out the flame, and the signature appears as light through a big black leather.

## Install

```bash
npx skills add costacx/shadow-puppetry
```

Or copy `skills/shadow-puppetry/` into your agent's skills folder. In the Claude app, zip that folder and upload it as a skill.

## Ask for it

> Use the shadow-puppetry skill. Vertical 5-second video for a travel agency: a lamp is lit, a sailing boat comes into focus between two rows of waves, gulls pass, and "Bon voyage!" appears.

> Use the shadow-puppetry skill. A story for my theatre: a fox steals the moon, the forest goes dark, and an owl brings it back. End with our name cut in light. 12 seconds, 1080x1920.

More prompts, and a step-by-step guide, in the [mini manual](skills/shadow-puppetry/MANUAL.md).

## What it does

- **Leather and holes:** solid pieces, round holes, slits, flowers and spirals.
- **Coloured skins** that let the light through in red, amber or green.
- **True distance:** a puppet far from the cloth is large, soft and pale. Bring it near and it comes into focus.
- **A flame that lives:** it trembles, bends with the wind, goes out, and every shadow trembles with it.
- **Joints with pins, rods and hands** of the puppeteer.
- **Long bodies that swim** along a road, plate by plate.
- **Words** as leather, or as holes with the light behind.
- **MP4 export** in any size, with strings, a drum, a match and a roar.

## Frames

| | | |
|---|---|---|
| ![The dragon roars and the robot raises its arms](media/frame-1.jpg) | ![The robot dances under the dragon](media/frame-2.jpg) | ![The signature, cut in black leather](media/frame-3.jpg) |

## Try it without an agent

You need Python, Chrome and ffmpeg.

```bash
pip install -r skills/shadow-puppetry/scripts/requirements.txt
python3 skills/shadow-puppetry/scripts/capture.py skills/shadow-puppetry/assets sheet   # contact sheet
python3 skills/shadow-puppetry/scripts/capture.py skills/shadow-puppetry/assets video   # 1080x1920 MP4
```

To play it live, without sound, run `python3 -m http.server -d skills/shadow-puppetry/assets` and open `http://localhost:8000`.

## More animation skills

| Skill | Look |
|---|---|
| [claymation](https://github.com/costacx/claymation) | plasticine sculpted by hand, fingerprints included |
| [cubism](https://github.com/costacx/cubism) | front and profile at once, in bold colour planes |
| [linocut](https://github.com/costacx/linocut) | white cuts carved into black ink |
| [pixel-art](https://github.com/costacx/pixel-art) | a true 180x320 grid, dithering and sprites |
| [needle-felting](https://github.com/costacx/needle-felting) | soft wool, fuzzy edges and felt leaves |
| [cardboard](https://github.com/costacx/cardboard) | boxes, tape and corrugated edges in 3D |
| [wooden-puppets](https://github.com/costacx/wooden-puppets) | carved blocks, chipped paint and twisted cord |
| [embroidery](https://github.com/costacx/embroidery) | satin stitch, frayed patches and a needle that sews |
| [cutout](https://github.com/costacx/cutout) | magazine cuttings, halftone dots and ransom-note letters |
| [origami](https://github.com/costacx/origami) | sheets that really fold, cranes and pleated forests |
| [surrealism](https://github.com/costacx/surrealism) | melting shapes, impossible objects and old varnish |
| [post-impressionism](https://github.com/costacx/post-impressionism) | thick strokes that follow a current, painted live |
| [pop-art](https://github.com/costacx/pop-art) | thick ink, dot screens and a big "POW!" |
| [bauhaus](https://github.com/costacx/bauhaus) | circles, squares and triangles that build a poster |
| [ukiyo-e](https://github.com/costacx/ukiyo-e) | a Japanese print, made colour by colour, that comes alive |
| [rubber-hose](https://github.com/costacx/rubber-hose) | a 1930s cartoon, with its worn film and its own band |
| [watercolor](https://github.com/costacx/watercolor) | a storybook page that takes colour where drops fall |
| [charcoal](https://github.com/costacx/charcoal) | a raw drawing that remembers every former pose |

They install the same way: `npx skills add costacx/<name>`.

## Credits

Made by Ricardo Xalma, [CostaCX](https://costacx.com).

MIT licensed. See [NOTICE](NOTICE.md) for the font and the CostaCX brand.
