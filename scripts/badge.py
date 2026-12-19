"""Build transparent ASH launcher artwork from the original branch-H paths."""
import base64
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
public = root / "public"
svg = (public / "brand/ash-logo.svg").read_bytes()
(public / "favicon.svg").write_bytes(svg)
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM") or None)
    page = browser.new_page()
    for n in (16, 32, 180, 192, 512):
        data = page.evaluate("""async ({n, svg}) => {
          const img = new Image();
          img.src = "data:image/svg+xml;base64," + svg;
          await img.decode();
          const canvas = document.createElement("canvas");
          canvas.width = canvas.height = n;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img,0,0,n,n);
          const m=n/2, end=n-1;
          const pixel=(x,y)=>ctx.getImageData(x,y,1,1).data;
          for(const x of [0,end]) {
            for(const y of [0,end]) if(pixel(x,y)[3]) throw Error("Opaque corner");
            if(!Array.from({length:n},(_,i)=>pixel(x,i)[3]).some(a=>a>100)) throw Error("Inset branch");
            if(!Array.from({length:n},(_,i)=>pixel(i,x)[3]).some(a=>a>100))
              throw Error("Inset tips");
          }
          if(!pixel(m,m)[3]) throw Error("Missing circle");
          return canvas.toDataURL().split(",")[1];
        }""", {"n": n, "svg": base64.b64encode(svg).decode()})
        if n < 180:
            continue
        name = "apple-touch-icon.png" if n == 180 else f"icon-{n}.png"
        (public / name).write_bytes(base64.b64decode(data))
    browser.close()
