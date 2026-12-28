---
name: shadow-puppetry
description: >-
  Builds shadow puppet theatre animations, videos and lettering in code: black leather silhouettes cut like lace, joints
  with pins, rods, coloured skins, a cloth lit by a trembling flame, and shadows that grow soft with distance, exported
  as MP4 (vertical 9:16 or any size). Use when something should look like shadow theatre, silhouettes behind a screen or
  a tale told by lamplight, or when the user asks for teatro de sombras, sombras chinescas o marionetas de sombra. Not
  for hand shadows from photos, flat black icons, or copies of traditional or known characters.
license: MIT
metadata:
  author: Ricardo Xalma (CostaCX)
  version: "1.1.0"
---

# Shadow Puppetry

You never see the puppet. You see **the light that it stops, and the light that it lets through**. `assets/shadow.js` has the flame, the cloth and the tools to cut leather, `assets/stage.js` the clock, and `assets/scene.js` a finished example.

Answer, and write the lettering, in the user's language.

## The seven rules

1. **The outline tells everything.** If the silhouette alone is not clear, no hole will save it. Arms away from the body.
2. **Then cut.** A third of each puppet is holes: rows of dots at the edges, one large flower or spiral, slits that follow the form.
3. **One light,** warm and low. All that is not light is brown or black. Coloured skins are small, three colours at most.
4. **Distance is your camera.** `far: 0.8` for who speaks, 1.5 to 2.5 for the wood, 4 to 5 for moon and hills.
5. **Puppets are flat.** To turn round they flip like a card: `sx` from 1 to -1. They never turn in perspective.
6. **Joints are pins.** Shoulder, elbow, hip, neck, jaw. Pieces do not bend, they rotate.
7. **The theatre is seen:** rods, the wood under the cloth, the lamp, the hands.

## Steps

1. **Write a tale of three sentences:** who is there, who arrives, what changes.
2. **Copy** `assets/` to a working folder. Rewrite `scene.js` for the user's subject: it is a CostaCX example, so change the puppets, the words and the signature.
3. **Draw each puppet as a function** around its chest or its deck, with the angles of its joints as options.
4. **Every picture, in this order:** `light`, `cloth`, puppets from far to near, `threads`, `sill`, `hand`, `lamp`, `corners`.
5. **Enter with distance:** from `far: 17` to `0.8` in one second. It is the best trick of this theatre.
6. **Contact sheet:** `python3 scripts/capture.py FOLDER sheet 1 3 5`. Look at one frame at full size too: `sheet 3 --size 1080x1920 --stills`.
7. **Video:** `python3 scripts/capture.py FOLDER video` writes `video.mp4` with sound. Watch it before delivering it.

`MANUAL.md` has every tool, a worked example and ready-made prompts.

`references/style.md` has the numbers behind the look, a palette, times and five subjects: read it before you choose colours and speeds. `examples/boat.js` is a second, shorter scene.

## How it moves

- **From the rods.** The hand moves first, the arm follows, and the body answers a little.
- **Hold and strike.** Puppets stay almost still, breathe, and then make one clear gesture.
- **Anger or fear** is a quick tremble. **Joy** is small jumps.
- **Long animals** follow a road: each plate is where the one in front was a moment ago.
- **The flame takes part:** it bends when somebody roars, and it goes out at the end.
- **Change scene** by blowing out the lamp, or by bringing a big black leather to the cloth.

## Before rendering

- [ ] Each puppet is recognised in black, without its holes.
- [ ] Two dark puppets are not one on top of the other for more than a moment.
- [ ] Rods reach the hands, and go down to the wood.
- [ ] There is a wide clear space of cloth.
- [ ] For vertical social video: nothing important against the right edge or in the bottom fifth, except the signature.

## Do not

- Copy or imitate the characters of living traditions, such as wayang, Karagöz or Chinese opera figures, or mix their sacred signs as decoration. If the user belongs to one of them and asks for it, ask first which characters and how.
- Copy characters from films or books.
- Light puppets from the front, or give them volume.
- Leave "COSTACX", its robot or its website in someone else's video.

## Requirements

`pip install -r scripts/requirements.txt`, Chrome or Chromium, and ffmpeg. The font is included, so it works offline. It has the letters of the western European languages.
