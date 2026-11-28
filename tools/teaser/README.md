# Concept teaser builder

15-second, 1280x720 concept teasers used in outreach pitches. Output goes to `public/t/<slug>.mp4`
(served at https://afaq-ali.com/t/<slug>.mp4, unlisted and noindex).

How to make one:
1. Copy an example from `examples/` to `tools/teaser/work/<slug>.html` (it links ../engine.js and ../base.css).
2. Edit the text: intro lines, the two product panels and the outro. Use ONLY what the company's own website says its product does.
   Keep the footer "Concept teaser · afaq-ali.com". Invented customer names and numbers must stay clearly illustrative.
3. Timeline (seconds): intro 0–3.1, panel 1 2.9–8.4, panel 2 8.0–12.6, outro 12.4–15.
   Attributes: data-s="start,end" (scene), data-t="t" (reveal), data-prog="t0,t1" (progress bar), data-type="t0,t1" (typing),
   data-stamp="t" (stamp), data-count="t0|t1|end|decimals|prefix|suffix" (counter). Accent colour: --acc in :root.
4. Render: `python3 tools/teaser/render.py tools/teaser/work/<slug>.html public/t/<slug>.mp4`
5. Check frames 45, 165, 225, 330, 420 with ffmpeg for clipped or overlapping text before publishing.
6. Commit and push to main; GitHub Actions deploys it in about a minute.
