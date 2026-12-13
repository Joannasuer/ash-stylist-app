import { atelierBrand as brand } from "../config/brand.config.ts";
import type { Design } from "./stylist.ts";
export const pageWidth = 700,
  pageHeight = 900;
// All coordinates use the same paper space for previews, thumbnails and print exports.
export function illustrate(
  canvas: HTMLCanvasElement,
  d: Design,
  name: string,
  scale = 2,
) {
  canvas.width = pageWidth * scale;
  canvas.height = pageHeight * scale;
  const c = canvas.getContext("2d");
  if (!c) throw Error("canvas");
  const g = c;
  let seed = d.seed * 8721 + 5;
  const rand = () =>
    (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296;
  g.scale(scale, scale);
  g.lineCap = "round";
  g.lineJoin = "round";
  const ink = "#302829",
    pencil = "#634c485c",
    skin = "#eed4bf",
    base = brand.colors[d.color];
  const dark = /black|navy|emerald|burgundy|plum|brown/.test(d.color);
  const soft = /tulle|chiffon|organza|lace/.test(d.fabric);
  const gloss = /satin|silk|taffeta|leather/.test(d.fabric);
  const tailored = [
    "Coat",
    "Tailoring",
    "Track set",
    "Streetwear",
    "Separates",
  ].includes(d.cut);
  const short = d.cut === "Cocktail",
    full = d.cut === "Ball gown",
    slim = d.cut === "Column",
    mermaid = d.cut === "Mermaid",
    coat = d.cut === "Coat",
    sport = d.cut === "Track set" || d.cut === "Streetwear";
  const variant = d.seed % 4;
  function line(s: string, color = ink, w = 1) {
    g.strokeStyle = color;
    g.lineWidth = w;
    g.stroke(new Path2D(s));
  }
  function fill(s: string, color: string | CanvasGradient, stroke = "", w = 1) {
    const shape = new Path2D(s);
    g.fillStyle = color;
    g.fill(shape);
    if (stroke) line(s, stroke, w);
  }
  function dot(x: number, y: number, r: number, color: string) {
    g.beginPath();
    g.arc(x, y, r, 0, 2 * Math.PI);
    g.fillStyle = color;
    g.fill();
  }
  function scratch(s: string, w = 1) {
    line(s, ink, w);
    for (let i = 0; i < 3; i++) {
      g.save();
      g.translate((rand() - 0.5) * 4, (rand() - 0.5) * 4);
      line(s, pencil, 0.32 + rand() * 0.38);
      g.restore();
    }
  }
  function label(t: string, x: number, y: number, font: string, color = ink) {
    g.font = font;
    g.fillStyle = color;
    g.fillText(t, x, y);
  }
  function fabric(
    s: string,
    x: number,
    y: number,
    w: number,
    h: number,
    colour = base,
    pleats = 4,
  ) {
    g.save();
    g.clip(new Path2D(s));
    g.fillStyle = colour;
    g.fillRect(x - 60, y - 60, w + 120, h + 120);
    const shade = g.createLinearGradient(x, y, x + w, y + h * 0.07);
    for (let i = 0; i <= pleats; i++) {
      const a = i / pleats;
      shade.addColorStop(a, "rgba(32,12,26," + (0.26 + rand() * 0.3) + ")");
      if (i < pleats) {
        shade.addColorStop(a + 0.28 / pleats, "#ffffff08");
        shade.addColorStop(
          a + 0.55 / pleats,
          gloss ? "#fffafa95" : soft ? "#fff7ec65" : "#ffffff40",
        );
        shade.addColorStop(a + 0.85 / pleats, "#3d192214");
      }
    }
    g.fillStyle = shade;
    g.fillRect(x - 50, y - 40, w + 100, h + 80);
    for (let i = 0; i < 170; i++) {
      const a = x + rand() * w,
        b = y + rand() * h;
      line(
        "M" + a + " " + b + "l" + (rand() * 12 - 6) + " " + rand() * h * 0.38,
        rand() < 0.55 ? "#ffffff14" : "#26151b0c",
        rand() * 8 + 0.1,
      );
    }
    if (/knit|wool|tweed|denim/.test(d.fabric)) {
      for (let i = x - 60; i < x + w + 50; i += 3)
        line("M" + i + " " + y + "l43 " + h, "#fff5e744", 0.48);
    }
    if (d.fabric === "lace" || d.fabric === "tulle") {
      for (let i = x; i < x + w; i += 7)
        for (let j = y; j < y + h; j += 8)
          dot(i + rand() * 3, j, 0.65, "#fff8f5ab");
    }
    g.restore();
    scratch(s, 1.16);
  }
  g.fillStyle = brand.paper;
  g.fillRect(0, 0, 700, 900);
  // Paper tooth, sulphur pencil guidelines and a pale wash behind the silhouette.
  for (let i = 0; i < 24000; i++)
    dot(rand() * 700, rand() * 900, rand() * 0.9, "#6b4b2d0f");
  for (let i = 0; i < 55; i++) {
    const x = 260 + rand() * 200;
    line(
      "M" + x + " " + (150 + rand() * 290) + "l-110 370",
      base + "08",
      8 + rand() * 25,
    );
  }
  line(
    "M349 43L339 851M203 301L492 298M182 811L541 805M259 177L452 162M239 366L440 380",
    "#8a766945",
    0.7,
  );
  for (let i = 0; i < 70; i++)
    line(
      "M" +
        (180 + rand() * 260) +
        " " +
        (804 + rand() * 16) +
        "l" +
        rand() * 120 +
        " " +
        (-4 + rand() * 5),
      "#52393120",
      rand() * 2,
    );
  // Elongated fashion mannequin, stepping forward with one elbow bent.
  const legA =
    "M308 361Q299 424 329 543 Q334 558 339 604 L309 765 L301 790 L314 799 L328 766 Q351 698 365 639 Q380 590 368 544 L371 364Z";
  const legB =
    "M346 376 Q358 460 366 536 C370 558 356 581 368 639 L400 768 L399 790 L415 801 L413 768 C401 691 423 624 400 562 C392 523 413 431 394 369Z";
  if (!tailored) {
    for (const l of [legB, legA]) fill(l, skin, ink, 1.2);
    fill(
      "M360 493 Q358 577 344 645 L311 775 L337 645 L333 548Z M382 513 Q374 623 409 765 L367 625Z",
      "#ac725560",
    );
  }
  fill(
    "M300 782 Q309 792 319 782 L310 811 L276 814 Q277 810 300 782Z M399 775 Q405 789 414 783 L433 811 Q397 821 397 795Z",
    ink,
  );
  line("M318 790l-3 21M399 788l-2 21", ink, 2);
  const arms =
    "M295 169 Q276 165 265 204 L228 305 Q225 316 235 330 L289 379 L309 367 L251 305 L303 216Z M403 167 Q424 164 429 196 L446 291 Q449 306 447 324 L433 428 L425 455 L422 472 L416 455 L417 430 L426 319 L398 217Z";
  fill(arms, skin, ink, 1.3);
  fill(
    "M279 185 L240 310 L291 370 L248 308 L297 199Z M412 182 L439 310 L420 431 L426 316Z",
    "#b1715650",
  );
  const body =
    "M333 118 L334 144 Q327 158 289 170 L304 224 Q301 237 312 262 L314 302 L297 365 L401 375 L379 301 Q375 282 391 248 L410 168 Q365 158 362 142 L361 115Z";
  fill(body, skin, ink, 1.12);
  fill(
    "M333 123L355 143L332 171L292 172L334 149Z M346 180L373 163L398 169Z M347 176L312 166L330 180Z",
    "#a86a4a70",
  );
  line(
    "M301 168Q333 168 343 182M354 178Q379 159 402 167 M362 147L355 161",
    pencil,
    1.2,
  );
  // Gesture lines, chignon, face and earrings.
  fill(
    "M323 81Q328 49 360 60Q390 73 376 106L361 126L345 139L337 137L317 111Z",
    "#f5dec9",
    ink,
    1,
  );
  fill("M363 83L369 98L354 129L375 111L380 79Z", "#ae795c82");
  fill(
    "M318 109C289 86 311 49 338 50C369 40 390 60 381 92L371 109L366 86Q348 89 326 74Z",
    ink,
  );
  fill("M325 55C307 33 327 20 348 30C371 27 381 43 364 57Z", ink);
  for (let i = 0; i < 32; i++)
    line(
      "M" +
        (317 + rand() * 11) +
        " " +
        (64 + rand() * 16) +
        " Q" +
        (344 + rand() * 13) +
        " " +
        (41 + rand() * 30) +
        " " +
        (371 + rand() * 10) +
        " " +
        (77 + rand() * 24),
      "#f5d5c759",
      rand() * 0.86,
    );
  scratch(
    "M317 119C288 49 335 38 366 56Q394 70 370 122 M335 57Q307 28 345 27Q383 32 365 55 M323 70Q311 88 315 124",
    0.55,
  );
  line(
    "M321 99L332 98M345 96L358 93 M323 103L333 104M346 102L358 99L361 96 M338 102L335 115L340 116",
    ink,
    1.12,
  );
  fill("M333 123L339 121L347 122L340 126Z", "#9a4644");
  for (const x of [317, 372]) {
    line("M" + x + " 106l-2 24", "#986d35", 1);
    dot(x, 107, 2.7, "#e1b355");
    dot(x - 2, 130, 3, "#cfa65a");
  }
  function jewel(x: number, y: number, r: number) {
    dot(x, y, r, "#98642b");
    dot(x - 0.4, y - 0.45, r * 0.76, "#f7db96");
    dot(x - 0.7, y - 0.8, r * 0.38, "#fff");
  }
  if (tailored) {
    for (const side of [0, 1]) {
      const street = d.cut === "Streetwear";
      const pant = side
        ? "M341 306L387 298C438 392 410 523 424 609L" +
          (street ? 477 : 451) +
          " 792Q410 802 369 788L358 592L337 406Z"
        : "M312 302L354 307L344 397L331 592L320 799Q262 812 219 788Q265 657 272 538Q270 344 312 302Z";
      fabric(
        pant,
        side ? 336 : 214,
        294,
        143,
        522,
        sport ? base : d.color === "black" ? "#635b59" : "#555359",
        4,
      );
      if (street) {
        const x = side ? 393 : 268;
        fill("M" + x + " 469h36v62h-42Z", base, ink);
        line("M" + x + " 470l11 16l24-16", ink);
      }
      if (sport)
        line(
          side ? "M397 358Q414 652 441 790" : "M301 335L267 633L230 788",
          "#f8edd8",
          3,
        );
    }
  } else {
    const bottom = short ? 483 : d.cut === "Skirt" ? 672 : full ? 813 : 794;
    const spread = full ? 259 : short ? 140 : mermaid ? 200 : slim ? 83 : 171;
    const left = 346 - spread,
      right = 346 + spread;
    const edge = mermaid
      ? "C277 367 317 485 310 563Q303 674 " + left + " " + bottom
      : slim
        ? "C269 399 311 544 263 794"
        : "Q" + (286 - variant * 6) + " 382 " + left + " " + bottom;
    const returnEdge = mermaid
      ? "Q404 671 395 558C386 469 435 374 379 298"
      : slim
        ? "Q437 367 379 298"
        : "Q" + (414 + variant * 10) + " 389 379 298";
    const skirt =
      "M311 295" +
      edge +
      " Q" +
      (left + 31) +
      " " +
      (bottom - 19) +
      " " +
      (left + 73) +
      " " +
      (bottom + 1) +
      " Q326 " +
      (bottom + 27) +
      " 377 " +
      (bottom - 3) +
      " Q" +
      (right - 40) +
      " " +
      (bottom + 31) +
      " " +
      right +
      " " +
      (bottom - 4) +
      returnEdge +
      "Z";
    fabric(
      skirt,
      left - 10,
      290,
      2 * spread + 20,
      bottom - 255,
      base,
      7 + variant,
    );
    g.save();
    g.clip(new Path2D(skirt));
    for (let i = 0; i < 28; i++) {
      const u = i / 27,
        ex = left + spread * 2 * u,
        ox = 310 + u * 70,
        cy = bottom - 80;
      const cx = (ox + ex) * 0.5 + (rand() - 0.5) * 55;
      const path =
        "M" + ox + " 299Q" + cx + " " + cy + " " + ex + " " + (bottom + 20);
      fill(
        path +
          "l" +
          (8 + rand() * 32) +
          " 0Q" +
          (cx + 15) +
          " " +
          (cy + 45) +
          " " +
          ox +
          " 299",
        i % 3 === 0 ? "#fffaf154" : "#210d262e",
      );
      line(path, i % 3 === 0 ? "#fffcf685" : "#271a2559", 0.36 + rand() * 1.1);
    }
    if (soft)
      for (let i = 0; i < 180; i++)
        line(
          "M" +
            (314 + rand() * 63) +
            " 301L" +
            (left + rand() * spread * 2) +
            " " +
            (bottom + 12),
          "#fffbf31c",
          0.4 + rand(),
        );
    if (d.slit && short) fill("M378 391L363 492L396 492Z", skin, ink);
    else if (d.slit) {
      fill("M373 487Q365 647 323 816L429 824Q399 636 373 487Z", skin, ink);
      fill("M378 568L409 796L421 821L343 819L374 751Z", brand.paper);
    }
    g.restore();
    if (full || mermaid)
      for (let i = 0; i < 6; i++)
        line(
          "M" +
            (left - 20 + rand() * 40) +
            " " +
            (bottom + rand() * 12) +
            " Q300 " +
            (bottom + rand() * 45) +
            " " +
            (right + rand() * 25) +
            " " +
            (bottom + rand() * 16),
          pencil,
          0.65,
        );
  }
  if (d.sleeve !== "Bare") {
    const puff = d.sleeve === "Dramatic",
      cap = d.sleeve === "Short";
    const l = puff
      ? "M308 174C240 108 189 235 224 278Q177 339 281 382L300 362Q255 315 278 293Q306 247 308 174Z"
      : cap
        ? "M299 168Q268 153 250 239L283 253L311 196Z"
        : "M296 167Q269 156 256 215L217 311Q221 344 284 382L302 359L257 305L310 203Z";
    const r = puff
      ? "M397 172C457 104 503 230 463 288Q505 376 434 426L410 421Q400 331 413 285L387 207Z"
      : cap
        ? "M400 167Q432 157 447 238L410 251L393 191Z"
        : "M399 168Q428 152 436 206Q464 297 438 423L412 421L420 310L388 192Z";
    fabric(l, 190, 145, 122, 245);
    fabric(r, 383, 145, 113, 290);
    if (!cap) {
      line("M278 377L300 354M412 412L439 416", ink, 2);
      jewel(431, 418, 3);
    }
  }
  const neckline = {
    Sweetheart: "M297 210Q318 178 345 211Q367 178 397 207",
    V: "M286 171L319 156L346 235L373 155L411 170",
    High: "M287 172L330 147L331 136L364 136L364 147L411 169",
    Asymmetric: "M293 175L317 157Q347 204 395 209",
  }[d.neck];
  const top = neckline + "Q382 270 380 306Q346 319 312 302Q314 263 297 213Z";
  fabric(top, 286, 128, 132, 190, base, 4);
  for (let i = 0; i < 8; i++)
    line(
      "M309 " +
        (220 + i * 6) +
        "Q339 " +
        (247 + i * 8) +
        " 383 " +
        (216 + i * 7),
      i % 2 ? "#fff7eb98" : "#4e292777",
      0.84,
    );
  if (coat || sport || d.cut === "Tailoring") {
    const end = coat ? 745 : sport ? 309 : 402;
    const jacket =
      "M287 174L323 150L349 227L372 150L411 168L389 289L" +
      (coat ? 493 : sport ? 397 : 418) +
      " " +
      end +
      "L" +
      (coat ? 366 : 350) +
      " " +
      (end + 8) +
      "L344 316L" +
      (coat ? 301 : 331) +
      " " +
      (end + 6) +
      "L" +
      (coat ? 163 : sport ? 285 : 270) +
      " " +
      end +
      "L304 285Z";
    fabric(jacket, coat ? 158 : 259, 141, coat ? 346 : 174, end - 125, base, 6);
    if (sport) {
      fill("M310 161L323 136L369 136L385 165L350 196Z", base, ink);
      line("M346 179L345 307M283 300L398 300", "#efe6d6", 3);
      if (d.cut === "Streetwear")
        scratch(
          "M312 171Q248 108 331 137M369 140Q447 101 388 171M314 158L313 226 M380 159L379 230",
        );
    } else {
      fill(
        "M322 150L293 185L313 189L298 203L352 301Z M372 149L405 179L386 188L396 203L343 299Z",
        base,
        ink,
      );
      line("M324 170L345 261L373 154M296 342l32-6M365 336l32 5", ink, 1.6);
      for (let i = 0; i < 3; i++) {
        jewel(348, 276 + i * 24, 3.6);
        if (coat) jewel(322, 276 + i * 24, 3.6);
      }
    }
  }
  if (d.embroidery) {
    for (let i = 0; i < 140; i++) {
      const t = rand(),
        x =
          343 + Math.sin(t * 9 + variant) * 23 + (rand() - 0.5) * (25 + t * 28),
        y = 200 + t * 185;
      const radius = rand() * 3.4 + 1;
      for (let j = 0; j < 5; j++)
        dot(
          x + Math.cos(j * 1.257) * radius,
          y + Math.sin(j * 1.257) * radius,
          radius * 0.54,
          dark ? "#ffefd1bd" : "#fff8e8cd",
        );
      jewel(x, y, radius * 0.6);
    }
    for (let i = 0; i < 230; i++) {
      const t = rand(),
        x = 346 + (rand() - 0.5) * (60 + t * (full ? 240 : 54)),
        y = 315 + t * (short ? 138 : 360);
      jewel(x, y, 0.45 + rand() * 1.32);
    }
  }
  // Fine ink fingers, construction marks and atelier swatches.
  line(
    "M284 373l15 1l17-12 M288 377l15 0l12-9 M420 437l0 21M425 435l-3 24",
    ink,
    0.82,
  );
  for (let i = 0; i < 24; i++)
    line(
      "M" + (222 + rand() * 25) + " " + (305 + rand() * 33) + "l-13 18",
      pencil,
      0.45,
    );
  label(name, 36, 50, "500 24px Georgia");
  label(
    "ATELIER   /   " + String(d.seed).padStart(2, "0"),
    37,
    69,
    "10px Arial",
  );
  for (let i = 0; i < 3; i++) {
    const x = 562 + i * 32;
    for (let j = 0; j < 18; j++)
      line(
        "M" +
          (x + rand() * 19) +
          " " +
          (60 + rand() * 7) +
          "l-6 " +
          (19 + rand() * 12),
        [base + "88", "#cfac7880", "#322e3088"][i],
        3,
      );
  }
  function note(x: number, y: number, txt: string, endX: number, endY: number) {
    line("M" + x + " " + (y + 7) + "l78 -2L" + endX + " " + endY, pencil, 0.85);
    dot(endX, endY, 1.5, ink);
    label(txt, x, y, "italic 17px Georgia");
  }
  note(
    45,
    219,
    d.sleeve === "Bare" ? d.neck + " line" : d.sleeve + " sleeve",
    d.sleeve === "Bare" ? 299 : 263,
    205,
  );
  note(504, 318, d.embroidery ? "hand beading" : "waist seam", 383, 306);
  g.save();
  g.translate(520, 852);
  g.rotate(-0.11);
  label(name, 0, 0, "italic 33px Georgia");
  scratch("M-11 6Q42 -4 109 1", 0.65);
  g.restore();
  label(
    (d.color + "  /  " + d.fabric + "  /  " + d.cut).toUpperCase(),
    37,
    861,
    "12px Arial",
  );
}
