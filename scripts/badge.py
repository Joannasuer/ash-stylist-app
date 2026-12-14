"""Render the approved, full-width ASH badge with the browser test dependencies."""
import base64
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

public = Path(__file__).resolve().parents[1] / "public"
svg = (public / "brand/ash-logo.svg").read_bytes()
(public / "favicon.svg").write_bytes(svg)
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM") or None)
    page = browser.new_page()
    for n in (180, 192, 512):
        data = page.evaluate("""async ({n, svg}) => {
          const img = new Image();
          img.width = n * 4;
          img.height = n * 2;
          img.src = "data:image/svg+xml;base64," + svg;
          await img.decode();
          const canvas = document.createElement("canvas");
          canvas.width = canvas.height = n;
          const ctx = canvas.getContext("2d");
          if (n === 180) {
            ctx.fillStyle = "#fff";
            ctx.fillRect(0,0,n,n);
          }
          ctx.drawImage(img,0,n/4,n,n/2);
          for(const x of [0,n-1]){
            const [r,g,b,a]=ctx.getImageData(x,n/2,1,1).data;
            if(r<245 || g>105 || b>45 || a<240) throw Error("Badge inset");
          }
          return canvas.toDataURL().split(",")[1];
        }""", {"n": n, "svg": base64.b64encode(svg).decode()})
        name = "apple-touch-icon.png" if n == 180 else f"icon-{n}.png"
        (public / name).write_bytes(base64.b64decode(data))
    browser.close()
