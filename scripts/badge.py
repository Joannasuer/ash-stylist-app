"""Build transparent ASH launcher artwork from the original branch-H paths."""
import base64
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
public = root / "public"
mark = (root / "src/assets/ash-mark.svg").read_text()
paths = mark.split(">", 1)[1].split("</svg>")[0]
svg = f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none" aria-label="ASH">
  <defs>
    <filter id="glow" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="1.05"/>
    </filter>
    <g id="emblem" transform="translate(16 16) scale(.36) translate(-32 -32)"
       stroke="#FF5A1F" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round">{paths}</g>
    <clipPath id="disc"><circle cx="16" cy="16" r="16"/></clipPath>
  </defs>
  <circle cx="16" cy="16" r="16" fill="#664539"/>
  <circle cx="16" cy="16" r="15.35" fill="#181414"/>
  <g clip-path="url(#disc)">
    <use href="#emblem" filter="url(#glow)" opacity=".72"/>
    <use href="#emblem"/>
  </g>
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
            if(pixel(x,m)[3]<200 || pixel(m,x)[3]<200) throw Error("Inset circle");
          }
          if(pixel(m,m)[0]<190) throw Error("Missing H");
          return canvas.toDataURL().split(",")[1];
        }""", {"n": n, "svg": base64.b64encode(svg).decode()})
        if n < 180:
            continue
        name = "apple-touch-icon.png" if n == 180 else f"icon-{n}.png"
        (public / name).write_bytes(base64.b64decode(data))
    browser.close()
