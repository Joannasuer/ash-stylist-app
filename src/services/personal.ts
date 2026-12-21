import { advice, interpret, titleOf, type Design } from "./stylist.ts";
import { PRODUCT_DATABASE } from "../utils/constants.js";

type Rules = {
  flats?: boolean;
  modest?: boolean;
  noLeather?: boolean;
  noDress?: boolean;
  budget?: number;
  currency?: string;
  weather?: string;
  occasion?: string;
  anchor?: string;
};
type Piece = { title: string; brief: string; styling?: string };
type Turn = { design?: Design; constraints?: Rules };

function rules(text: string, prior: Rules, prefs: Rules): Rules {
  const r = { ...prior };
  if (/no heels|without heels|flats?\b|walking|comfortable shoes/.test(text))
    r.flats = true;
  if (/heels (are )?(ok|fine)|wear heels/.test(text)) r.flats = false;
  if (/modest|hijab|full coverage|covered arms/.test(text)) r.modest = true;
  if (/no longer modest|less coverage/.test(text)) r.modest = false;
  if (/no leather|without leather|vegan|avoid leather/.test(text))
    r.noLeather = true;
  if (
    /(no|without|avoid|don't wear) (a )?(dress|skirt)|pants only|trousers only/.test(
      text,
    )
  )
    r.noDress = true;
  if (/dress(es)? (are )?(ok|fine)|wear a dress instead/.test(text))
    r.noDress = false;
  if (/rain|wet weather/.test(text)) r.weather = "rain";
  else if (/summer|heat|\bhot\b|humid/.test(text)) r.weather = "heat";
  else if (/winter|cold|snow/.test(text)) r.weather = "cold";
  else if (/indoors|mild weather/.test(text)) delete r.weather;
  const occasion = text.match(
    /wedding guest|wedding|dinner|date night|office|meeting|interview|brunch|gala|weekend|airport|gym|party/,
  );
  if (occasion) r.occasion = occasion[0];
  const cap = text.match(
    /(under|below|up to|max(?:imum)?|budget(?: of)?|less than|no more than)\s*:?\s*(usd|eur|try|[$€₺£])?\s*([\d,]+(?:\.\d+)?)\s*(usd|eur|try|tl|gbp|[$€₺£])?/,
  );
  if (cap && Number.isFinite(Number(cap[3].replaceAll(",", "")))) {
    r.currency = cap[2] || cap[4] || "usd";
    r.budget = Math.max(
      0,
      Number(cap[3].replaceAll(",", "")) -
        (/under|below|less than/.test(cap[1]) ? 0.01 : 0),
    );
  }
  if (/no budget|remove budget|no limit/.test(text)) {
    delete r.currency;
    delete r.budget;
  }
  const item = PRODUCT_DATABASE.find((p) =>
    text.includes(p.name.toLowerCase()),
  );
  if (item) r.anchor = item.id;
  return {
    ...r,
    flats: !!(prefs.flats || r.flats),
    modest: !!(prefs.modest || r.modest),
  };
}

export function styleTurn(
  msg: string,
  last: Turn,
  piece: Piece | undefined,
  prefs: Rules,
  seed: number,
) {
  const text = msg.toLowerCase().replaceAll("-", " ");
  const fresh = /^(start over|new look|reset|new outfit)\b/.test(text);
  const constraints = rules(text, fresh ? {} : last.constraints || {}, prefs);
  const {
    flats,
    modest,
    noLeather,
    noDress,
    weather,
    budget,
    currency,
    occasion,
    anchor,
  } = constraints;
  const item = PRODUCT_DATABASE.find((p) => p.id === anchor);
  const previous =
    (!fresh && last.design) ||
    interpret(piece?.brief || "ivory cotton separates");
  const work = /meeting|interview|boardroom|office|workwear|for work/.test(
    text,
  );
  const base =
    piece &&
    !/change|make it|instead|replace|add |remove |longer|shorter|sleeve/.test(
      text,
    )
      ? previous
      : interpret(
          text.replace(
            /\b(no|without|avoid) (leather|dresses?|skirts?|heels?)\b/g,
            "",
          ),
          previous,
        );
  const design = { ...base };
  if (/\bdenim\b|\bjeans\b/.test(text) && !/jacket|dress|skirt/.test(text))
    Object.assign(design, {
      cut: "Separates",
      color: "navy",
      fabric: "denim",
      embroidery: false,
    });
  if (
    occasion === "weekend" &&
    design.cut === "Separates" &&
    design.fabric === "knit" &&
    !piece &&
    !/knit/.test(text)
  )
    Object.assign(design, { color: "navy", fabric: "denim" });
  if (/tracksuit/.test(text)) design.cut = "Track set";
  if (item && text.includes(item.name.toLowerCase()) && !piece) {
    const descriptions = {
      Dress: "black silk column dress",
      Outerwear: "charcoal wool blazer",
      Bottoms: "black leather pants",
      Denim: "navy denim jeans",
      Athleisure: "grey jersey track set",
    };
    Object.assign(design, interpret(descriptions[item.cat], previous));
  }
  if (
    noDress &&
    ["Column", "Cocktail", "Ball gown", "Mermaid", "Skirt"].includes(design.cut)
  )
    Object.assign(design, {
      cut: "Tailoring",
      embroidery: false,
      slit: false,
      sleeve: "Long",
      neck: "V",
    });
  if (modest) {
    if (design.cut === "Cocktail") design.cut = "Column";
    Object.assign(design, { sleeve: "Long", neck: "High", slit: false });
  }
  if (noLeather && design.fabric === "leather") design.fabric = "cotton";
  if (weather === "heat" && !piece && !/linen|cotton|silk/.test(design.fabric))
    design.fabric = "linen";
  const brief = [piece?.title, msg, modest && "modest", flats && "flat shoes"]
    .filter(Boolean)
    .join(" · ");
  const name = piece?.title || item?.name;
  const notes = [];
  const incompatible =
    (item?.cat === "Dress" && (modest || noDress)) ||
    (item?.cat === "Bottoms" && noLeather);
  if (incompatible)
    notes.push("I’d leave that piece out to respect your preferences.");
  else if (name) notes.push("Start with your " + name + ".");
  if (piece && work && design.cut === "Track set") {
    notes.push(
      "The boardroom can handle one sporty piece. Two and we’re scheduling a relay. For a casual meeting, keep the trousers and add an ivory poplin shirt and charcoal blazer. For a formal meeting, switch to pressed trousers.",
    );
  } else if (piece && work) {
    notes.push(
      "For a meeting, add a crisp poplin layer and a structured tote. Keep the jacket hem at the waist so the proportions stay clean.",
    );
  } else if (/\b(hi|hey|hello)\b/.test(text) && text.length < 14) {
    notes.push(
      "What are we dressing for? Give me the occasion and one piece you’d love to wear.",
    );
  } else if (
    /shoes?|footwear|boots?|heels|flats|accessori[ez]|bag\b/.test(text) &&
    last.design &&
    !work
  ) {
    notes.push(
      "For the " +
        titleOf(design) +
        ", keep the shoe close in tone to the hem. A compact shoulder bag keeps the proportions light.",
    );
  } else if (
    /what colou?r|colour palette|color palette|what goes with|what matches/.test(
      text,
    )
  ) {
    const accent = [
      "navy",
      "blue",
      "black",
      "grey",
      "green",
      "emerald",
    ].includes(design.color)
      ? "ivory and a single burgundy accent"
      : "deep navy and a touch of silver";
    notes.push(
      "Pair " +
        design.color +
        " with " +
        accent +
        ". Use the neutral for the largest layer and repeat the accent once, in a bag or belt.",
    );
  } else if (
    item &&
    !piece &&
    !incompatible &&
    text.includes(item.name.toLowerCase())
  ) {
    notes.push(
      {
        Dress:
          "Let the open back take the spotlight. Add a cropped matte jacket for the arrival and keep the neckline clear. A tiny silver bag picks up the light against black silk.",
        Outerwear:
          "Give the oversized shoulder a clean counterpoint. Tuck a fine ribbed shell into straight trousers and let the blazer fall open. A narrow belt brings the waist back into view.",
        Bottoms:
          "Balance the sheen with a soft cotton shirt. Tuck just the front into the high waist and roll the cuffs twice. Keep the bag matte.",
        Denim:
          "Keep the straight leg clean with a single narrow cuff. Add a tucked stripe shirt and a short navy jacket that ends at the waistband.",
        Athleisure:
          "Keep the set tonal and add a long, unfastened trench. The vertical line sharpens the soft jersey. A small crossbody leaves your hands free.",
      }[item.cat],
    );
  } else if (design.fabric === "denim" && design.cut === "Separates") {
    notes.push(
      seed % 2 === 0
        ? "Change the proportions. Try a relaxed " +
            design.color +
            " jean, a close ribbed top and a cropped jacket that ends at the waistband."
        : "Try straight-leg " +
            design.color +
            " denim with a tucked poplin shirt. Sit down before committing to the rise. If the back gaps, try a contoured waistband. Let the hem just touch the shoe.",
    );
  } else {
    const parts = advice(brief, design, seed).split("\n\n");
    if (occasion && !text.includes(occasion))
      notes.push(
        "For " +
          occasion +
          ", I’d keep the " +
          design.cut.toLowerCase() +
          " silhouette.",
      );
    notes.push(...parts.slice(0, 3));
    if (work && !piece)
      notes.push(
        "For the meeting, let a crisp poplin shirt peek out at the cuff and carry a structured tote.",
      );
    if (!weather && !flats && !noLeather && !modest) notes.push(parts[3]);
  }
  if (modest)
    notes.push(
      "Keep the neckline high, sleeves wrist-length and the lower half opaque to the ankle. Add a matching lining where needed.",
    );
  if (weather === "rain")
    notes.push(
      "Add a water-resistant trench and flat rubber-soled ankle boots. Keep hems above the puddles.",
    );
  else if (weather === "cold")
    notes.push(
      "Layer a thermal base under a long coat with flat, treaded boots.",
    );
  else if (weather === "heat")
    notes.push(
      "Leave room for airflow and finish with breathable woven flats.",
    );
  else if (
    flats ||
    modest ||
    noLeather ||
    (notes.length <= 2 && (last.design || item || design.fabric === "denim"))
  )
    notes.push(
      seed % 2
        ? "Finish with pointed fabric flats and a small woven bag."
        : "Try flat canvas loafers and a slim crossbody.",
    );
  const matches = PRODUCT_DATABASE.filter((p) => {
    if (
      piece ||
      (currency && !["usd", "$"].includes(currency)) ||
      Number(p.price) > (budget ?? Infinity)
    )
      return false;
    if (
      ((noDress || modest) && p.cat === "Dress") ||
      (noLeather && p.cat === "Bottoms")
    )
      return false;
    if (anchor) return p.id === anchor;
    if (design.fabric === "denim") return p.cat === "Denim";
    if (design.cut === "Tailoring") return p.cat === "Outerwear";
    if (design.cut === "Track set") return p.cat === "Athleisure";
    return (
      ["Column", "Cocktail"].includes(design.cut) &&
      design.color === "black" &&
      p.cat === "Dress"
    );
  });
  if (budget !== undefined)
    notes.push(
      matches.length
        ? "The featured piece fits your cap. Use your own accessories to keep the total down."
        : "I can’t verify a catalog match within that budget. Reuse your shoes and bag and spend first on the main piece.",
    );
  const look = matches.length
    ? { title: matches[0].name, itemIds: [matches[0].id] }
    : null;
  return { brief, design, content: notes.join("\n\n"), constraints, look };
}
