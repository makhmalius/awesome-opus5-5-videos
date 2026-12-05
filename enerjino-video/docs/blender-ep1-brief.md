# Brief: Enerjino video #1 as a Blender (3D) production

You are Claude Code running on the owner's Windows PC with the Blender MCP (`mcp-for-blender`) connected to a
live Blender. Build the **3D shots** for video #1 (the 60 s Enerjino intro). The owner wants Blender because
rendering happens on their own machine: no AI-video credits, and renders cost no tokens. Tokens are only spent
when you write scripts and look at images, so keep both cheap (see "Working rules").

## What you produce, and what you do NOT

- You produce **8 short shot renders** (one per scene below), vertical **1080x1920, 30 fps**, as
  PNG sequences (`shot01_####.png`) or H.264 mp4, in a folder `renders/ep1/`.
- Keep a clear **safe area**: Persian text, captions and the final logo card are added later in Remotion
  (React) on top of your renders. So **do not put any text inside the 3D scenes** (Blender does not shape
  Persian/Arabic script correctly) and leave the lower ~25% of the frame (y > 1440) and a top band calm.
- You do not do captions, the narration, music, SFX, the logo end card, or the final mix. Those exist in the
  Remotion project (branch `claude/sweet-faraday-2oaseq` of github.com/makhmalius/awesome-opus5-5-videos,
  folder `enerjino-video/`).

## Look (series continuity)

- Brand: Enerjino yellow `#FFD300`, charcoal `#231F20`, white/cream `#F4EFE4`. Use yellow as the single accent.
- Style default (owner may change it): **stylized matte "clay" 3D**, chunky simple forms, soft shadows,
  charcoal gradient background, thin toon outline (Freestyle or inverted-hull) so it matches the earlier
  line-art/comic versions. No photoreal textures. Everything modelled procedurally from primitives, curves
  and modifiers (bevel, array, solidify, screw), so it is original and consistent.
- Camera: slow, deliberate moves (dolly, orbit, push-in). Shot changes land on the narration beats below.
- Keep the same camera/lighting rig across shots (one reusable setup function) so shots feel like one film.

## Timing: use the real narration

The narration audio is already final: `enerjino-video/public/audio/narration.mp3` (59.4 s). Shot durations
below are exact; each shot render must be at least that long (+0.5 s tail for crossfades).

| # | Scene | From → to (s) | Narration (Persian, as spoken) | 3D idea |
|---|---|---|---|---|
| 1 | Everyday energy | 0.00 → 3.70 | نفت، گاز و برق را هر روز مصرف می‌کنیم. | Three fast beats: refinery tower with flare (0.0 "نفت"), pipeline with valve wheel (0.9 "گاز"), lattice pylon with wires (1.4 "برق"). Dusk light, slow orbit. |
| 2 | The question | 3.70 → 8.00 | امّا چطور می‌شود در بازار انرژی سرمایه‌گذاری کرد؟ | Camera pushes between pylons along power lines toward a glowing horizon. Calm lower third. |
| 3 | The fund | 8.00 → 17.70 | انرژینو، صندوق انرژی نوویراست. با خرید واحدهای صندوق، می‌توانید به‌صورت غیرمستقیم در این بازار سرمایه‌گذاری کنید. | A yellow "unit" token (coin/tile) floats in, travels along a path and docks into a miniature energy city (refinery, pylon, wind turbine). 8.0-10.5: hero reveal of the token; 11-17: token flows into the city. |
| 4 | Instruments | 17.70 → 26.10 | بررسی و انتخابِ ابزارهایی مثلِ گواهی‌هایِ مرتبط با نفت یا گواهی‌هایِ صرفه‌جوییِ برق و گاز، با تیمِ مدیریتِ صندوق است. | Two blank 3D certificate cards stand side by side; oil-drop emblem on the first (lights up yellow at 20.3), bolt+flame emblem on the second (lights up at 22.4). Emblems are geometry, not text. |
| 5 | Nahal experience | 26.10 → 31.45 | نُوویرا پیش‌تر در صندوقِ نَهال با همین جِنسِ تصمیم‌ها روبه‌رو بوده. | Stylized crocus (saffron) flower with red stigmas growing in clay style, slow push-in. (Alternative: skip, Remotion reuses licensed saffron footage.) |
| 6 | Portfolio decisions | 31.45 → 43.00 | چه زمانی عرضهٔ زعفران تغییر می‌کند؟ کدام گواهی بیشتر معامله می‌شود؟ و چه وقت باید سهمِ زعفران را در سبد تغییر داد؟ این تجربه حالا در مدیریتِ انرژینو به کار می‌آید. | 3D chart: an extruded yellow line rises over a dark grid; three markers pop at 32.3, 34.3, 36.5 (one per question). At 39.7 camera pulls back to the refinery from shot 1. |
| 7 | Outlook | 43.00 → 49.50 | با اضافه‌شدنِ گواهی‌هایِ تازه به بورسِ اِنِرژی، گزینه‌هایِ بیشتری برایِ بررسی پیشِ رویِ اِنِرژینو قرار می‌گیرد. | The two certificate cards from shot 4 plus a third, semi-transparent/dashed-outline card that fades in and slots next to them (44.4). |
| 8 | Criteria (+ logo in Remotion) | 49.50 → 56.90 | تیمِ صندوق هر ابزار را از نظرِ قیمت، حَجمِ مُعامِلات و نقشی که می‌تواند در سبَد داشته باشد، بررسی می‌کند. | Three simple 3D icons appear one by one (price tag, bars, pie/basket) at 52.6, 53.4, 54.6. After 56.9 Remotion shows the logo card, so you do not render it. |

Total video length: 60 s. Narration words and exact cue times are in
`enerjino-video/src/enerjino/timeline.ts` (SCENES, CAPTIONS) if you need finer sync.

## Technical setup

- Render engine: **EEVEE** (fast) unless a shot needs Cycles; always try EEVEE first. Use the PC's GPU.
- Film: resolution 1080x1920, 30 fps, transparent background where it helps compositing (PNG RGBA) for
  shots 3, 4, 7, 8; opaque for 1, 2, 5, 6.
- Color: Filmic/AgX is fine; keep yellow clearly `#FFD300`-like after tonemapping (check a screenshot).
- Name objects clearly and put each shot in its own collection so it can be re-rendered alone.
- Save the `.blend` often as `ep1.blend` in this folder. Render final frames from the command line, not through
  the chat: `blender -b ep1.blend -P render_shot.py -- --shot 3` (write `render_shot.py` once).

## Working rules (token thrift and safety)

1. **Save before running code.** `execute_blender_code` runs arbitrary Python. Keep Safe mode on.
2. **One script per scene**, saved as a file (`scene01.py`...), instead of dozens of tiny commands.
3. **Look at low-res previews only**: viewport screenshot (max_size 800) or a 540x960 test render.
   Prefer a **contact sheet** (several frames tiled into one image) over many separate screenshots.
4. Do a quick test render of 3 frames (start, middle, end) per shot, check the contact sheet, fix, then run
   the full render from the command line in the background.
5. Reuse functions: lighting rig, camera helper, toon-outline helper, yellow/charcoal material helper.
6. Do not use third-party asset/AI services (Sketchfab, Hyper3D, Meshy, etc.) or paid features. No telemetry.
7. If something is ambiguous or a shot needs a human choice, ask once, briefly, with a default.

## Order of work

1. Build the shared rig and materials, then a 3-frame test of shot 1; show the owner the contact sheet.
2. After approval, shots 2-8 in order, one preview per shot.
3. Full renders to `renders/ep1/`, then tell the owner the folder and frame counts.

Compositing (captions, narration, music, SFX, logo, final mp4) happens afterwards in the Remotion project:
the owner will bring the render folder to a session with that project.
