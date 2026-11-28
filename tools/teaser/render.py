"""Render a 15-second 1280x720 concept teaser from an HTML scene file.
Usage: python3 tools/teaser/render.py tools/teaser/work/<slug>.html public/t/<slug>.mp4
The HTML must sit next to engine.js and base.css (copy an example into tools/teaser/ first, or keep the relative paths working).
Needs: playwright (python) + Chrome/Chromium, and ffmpeg."""
import asyncio, sys, os, subprocess, tempfile, shutil, pathlib
FPS, DUR = 30, 15.0
async def main(src, out):
    from playwright.async_api import async_playwright
    tmp = tempfile.mkdtemp()
    exe = shutil.which("google-chrome") or shutil.which("chromium") or shutil.which("chromium-browser")
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=exe) if exe else await p.chromium.launch()
        pg = await b.new_page(viewport={"width": 1280, "height": 720})
        await pg.goto(pathlib.Path(src).resolve().as_uri())
        for i in range(int(FPS * DUR)):
            await pg.evaluate(f"render({i/FPS})")
            await pg.screenshot(path=f"{tmp}/f{i:04d}.jpg", type="jpeg", quality=92)
        await b.close()
    os.makedirs(os.path.dirname(out) or ".", exist_ok=True)
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-framerate", "30", "-i", f"{tmp}/f%04d.jpg", "-c:v", "libx264",
                    "-preset", "veryfast", "-crf", "18", "-pix_fmt", "yuv420p", "-movflags", "+faststart", out], check=True)
    shutil.rmtree(tmp)
    print("wrote", out)
if __name__ == "__main__":
    asyncio.run(main(sys.argv[1], sys.argv[2]))
