"""Build transparent ASH launcher artwork from the original branch-H paths."""
import base64
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
public = root / "public"
mark = (root / "src/assets/ash-mark.svg").read_text()
paths = mark.split(">", 1)[1].split("</svg>")[0].replace('stroke-width="5"', 'stroke-width="6"')
svg = f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none" aria-label="ASH">
  <g transform="scale(.5 .5161290323) translate(0 -1)" stroke="#FF5A1F" stroke-width="6"
     stroke-linejoin="round" stroke-linecap="round">{paths}</g>
</svg>
""".encode()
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
          if(pixel(m,m)[0]<190) throw Error("Missing H");
          return canvas.toDataURL().split(",")[1];
        }""", {"n": n, "svg": base64.b64encode(svg).decode()})
        if n < 180:
            continue
        name = "apple-touch-icon.png" if n == 180 else f"icon-{n}.png"
        (public / name).write_bytes(base64.b64decode(data))
    browser.close()
