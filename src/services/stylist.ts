import { atelierBrand } from "../config/brand.config.ts";

export const moods = [
  "Seoul Street-Chic",
  "Red Carpet Couture",
  "Effortless Quiet Luxury",
  "Sport-Luxe Edge",
] as const;
export const cuts = [
  "Ball gown",
  "Column",
  "Mermaid",
  "Cocktail",
  "Tailoring",
  "Streetwear",
  "Track set",
  "Coat",
  "Separates",
  "Skirt",
] as const;
export const fabrics = [
  "silk",
  "satin",
  "chiffon",
  "organza",
  "velvet",
  "tulle",
  "crepe",
  "lace",
  "linen",
  "wool",
  "denim",
  "jersey",
  "leather",
  "knit",
  "cotton",
  "tweed",
  "taffeta",
] as const;
export const sleeves = ["Bare", "Long", "Dramatic", "Short"] as const;
export type Color = keyof typeof atelierBrand.colors;
export type Design = {
  cut: (typeof cuts)[number];
  color: Color;
  fabric: (typeof fabrics)[number];
  sleeve: (typeof sleeves)[number];
  embroidery: boolean;
  seed: number;
  neck: "V" | "High" | "Asymmetric" | "Sweetheart";
  slit: boolean;
};
export const original: Design = {
  cut: "Ball gown",
  color: "rose",
  fabric: "organza",
  sleeve: "Bare",
  embroidery: true,
  seed: 1,
  neck: "Sweetheart",
  slit: false,
};
export const titleOf = (d: Design) =>
  [d.color, d.fabric, d.cut.toLowerCase()].join(" ");
const occasions = [
  {
    test: /seoul|korean street|street|hoodie|cargo|sneaker|k-pop|streetwear/,
    cut: "Streetwear",
    color: "navy",
    fabric: "denim",
    opening: "Seoul street proportions, with a very deliberate waistline.",
    finish:
      "Add a compact shoulder bag and low-profile sneakers. Show a sliver of ankle or a clean trouser break, never both.",
  },
  {
    test: /sport|gym|tennis|athleisure|track|training/,
    cut: "Track set",
    color: "silver",
    fabric: "jersey",
    opening:
      "Athletic enough for the courts, polished enough for the front row.",
    finish:
      "Echo the piping with slim trainers and a structured nylon bag. Push the cuffs just above your wrists.",
  },
  {
    test: /red carpet|gala|couture|black tie|ball gown|prom/,
    cut: "Ball gown",
    color: "burgundy",
    fabric: "silk",
    opening:
      "Give the entrance a little engineering. We’re building drama from the waist down.",
    finish:
      "A single ear cuff and a pointed pump are plenty. Leave room for a proper stride at the fitting.",
  },
  {
    test: /wedding guest|attending a wedding|ceremony|engagement|katb|nikah|bridesmaid/,
    cut: "Column",
    color: "plum",
    fabric: "chiffon",
    opening:
      "Wedding guest mathematics. One graceful line, one beautiful detail, zero competition with the bride.",
    finish:
      "Try a low slingback and a small satin clutch. A light wrap earns its keep once the room cools.",
  },
  {
    test: /bride|bridal|wedding dress|my wedding|wedding gown/,
    cut: "Ball gown",
    color: "ivory",
    fabric: "tulle",
    opening: "I’d build this around the walk down the aisle.",
    finish:
      "Try a veil with a clean edge and keep crystals near the face. Test the bustle sitting down as well as standing.",
  },
  {
    test: /quiet luxury|interview|boardroom|office|meeting|at work|for work|workwear|business|tailor|\bsuit\b/,
    cut: "Tailoring",
    color: "ivory",
    fabric: "wool",
    opening:
      "Let the proportions do the talking. They have excellent credentials.",
    finish:
      "Wear a narrow leather belt, a low loafer and a structured tote. Set the cuff just at the wrist bone.",
  },
  {
    test: /winter|cold|snow|trench|coat/,
    cut: "Coat",
    color: "brown",
    fabric: "wool",
    opening:
      "Warmth first. The secret is a surprisingly thin layer underneath.",
    finish:
      "Choose a fine merino base, sturdy ankle boots and a compact leather bag. Leave enough room for an extra layer.",
  },
  {
    test: /dinner|party|date|night out|cocktail|birthday|club/,
    cut: "Cocktail",
    color: "black",
    fabric: "velvet",
    opening:
      "Dinner lighting loves texture. Let’s give it something to work with.",
    finish:
      "Pair it with a sculptural earring and a small clutch. A low pointed heel keeps the line long enough for dancing.",
  },
  {
    test: /beach|resort|summer|holiday|\bhot\b|vacation/,
    cut: "Column",
    color: "coral",
    fabric: "linen",
    opening:
      "Give the breeze a job. A little movement will do more than another accessory.",
    finish:
      "Finish with leather slides and a woven bag. A fine cotton lining keeps the silhouette light in sunlight.",
  },
  {
    test: /travel|airport|everyday|casual|brunch|weekend|everyday|errands|university/,
    cut: "Separates",
    color: "butter",
    fabric: "knit",
    opening:
      "A useful little trick for long days. Keep one line crisp and everything else easy.",
    finish:
      "Add a flat shoe and a hands-free bag. Let the hem clear the pavement by a finger width.",
  },
] as const;
const aliases: Record<string, Color> = {
  pink: "rose",
  fuchsia: "rose",
  blush: "rose",
  gold: "champagne",
  golden: "champagne",
  purple: "plum",
  lilac: "lavender",
  oatmeal: "ivory",
  cream: "ivory",
  beige: "ivory",
  pearl: "silver",
  gray: "grey",
  charcoal: "grey",
  graphite: "grey",
  ink: "black",
  yellow: "butter",
  oxblood: "burgundy",
  wine: "burgundy",
  chocolate: "brown",
  mint: "green",
  olive: "green",
  turquoise: "teal",
  cobalt: "blue",
  scarlet: "red",
  ruby: "red",
};
export function interpret(prompt: string, prev: Design = original): Design {
  const s = prompt.toLowerCase().replace(/[-–]/g, " ").trim();
  const occasion = occasions.find((o) => o.test.test(s));
  const reset = moods.some((m) => m.toLowerCase() === prompt.toLowerCase());
  const d = { ...(reset ? original : prev) };
  if (occasion && !/^(change|refine|add|remove|make it|keep|same)/.test(s))
    Object.assign(d, {
      cut: occasion.cut,
      color: occasion.color,
      fabric: occasion.fabric,
    });
  const cut: Design["cut"] | undefined = /mermaid|fishtail|trumpet/.test(s)
    ? "Mermaid"
    : /mini dress|short dress|cocktail dress|little black dress/.test(s)
      ? "Cocktail"
      : /column|slip dress|sheath|bias cut|straight dress|bodycon/.test(s)
        ? "Column"
        : /ball ?gown|princess|full skirt|a line|voluminous skirt/.test(s)
          ? "Ball gown"
          : /trench|overcoat|long coat|coat\b/.test(s)
            ? "Coat"
            : /blazer|tuxedo|pantsuit|\bsuit\b/.test(s)
              ? "Tailoring"
              : /track|athleisure|sport/.test(s)
                ? "Track set"
                : /hoodie|cargo|streetwear|bomber/.test(s)
                  ? "Streetwear"
                  : /skirt/.test(s)
                    ? "Skirt"
                    : /trousers|pants|jeans|knit|sweater|blouse|separates/.test(
                          s,
                        )
                      ? "Separates"
                      : /gown|dress|robe/.test(s) && !occasion
                        ? "Column"
                        : undefined;
  if (cut) d.cut = cut;
  if ((cut && cut !== prev.cut) || occasion || reset) {
    d.sleeve = [
      "Tailoring",
      "Streetwear",
      "Track set",
      "Coat",
      "Separates",
    ].includes(d.cut)
      ? "Long"
      : "Bare";
    d.embroidery = ["Mermaid", "Ball gown"].includes(d.cut);
    d.slit = false;
    d.neck =
      d.cut === "Ball gown"
        ? "Sweetheart"
        : d.cut === "Column"
          ? "Asymmetric"
          : "V";
    if (!occasion && d.cut === "Separates") d.fabric = "knit";
  }
  const words = s.match(/[a-z]+/g) || [];
  const colors = s
    .replace(/red carpet/g, "")
    .split(/[^a-z]+/)
    .map((k) =>
      Object.hasOwn(atelierBrand.colors, k)
        ? k
        : Object.hasOwn(aliases, k)
          ? aliases[k]
          : null,
    )
    .filter(Boolean) as Color[];
  if (colors.length) d.color = colors[0];
  if (/emerald/.test(s)) d.color = "emerald";
  if (/darker|darken/.test(s))
    d.color =
      d.color === "rose" ? "burgundy" : d.color === "blue" ? "navy" : "black";
  if (/lighter|pastel/.test(s))
    d.color = ["plum", "navy"].includes(d.color) ? "lavender" : "ivory";
  for (const w of words)
    if (fabrics.includes(w as Design["fabric"]))
      d.fabric = w as Design["fabric"];
  if (
    /dramatic|bishop|puff|balloon|bell sleeve|statement sleeve|voluminous sleeve/.test(
      s,
    )
  )
    d.sleeve = "Dramatic";
  if (/long sleeve|longer sleeves|covered arms|modest|hijab/.test(s))
    d.sleeve = "Long";
  if (/short sleeve|shorter sleeves|cap sleeve/.test(s)) d.sleeve = "Short";
  if (/sleeveless|bare arms|without sleeves|remove.*sleeves|strapless/.test(s))
    d.sleeve = "Bare";
  if (/one shoulder|asymmetr/.test(s)) d.neck = "Asymmetric";
  if (/sweetheart|strapless/.test(s)) d.neck = "Sweetheart";
  if (/high neck|turtle|modest|hijab/.test(s)) d.neck = "High";
  if (/v neck|plung/.test(s)) d.neck = "V";
  if (/embroid|bead|crystal|sequin|floral|appliqu|lace/.test(s))
    d.embroidery = true;
  if (
    /minimal|plain|clean lines|no embellish|(?:no|remove|without) (?:the )?(embroid|bead|crystal|sequin)/.test(
      s,
    )
  )
    d.embroidery = false;
  if (/make it shorter|shorten the hem|mini length/.test(s)) d.cut = "Cocktail";
  if (/floor length|make it longer|maxi dress/.test(s) && d.cut === "Cocktail")
    d.cut = "Column";
  if (/slit/.test(s)) d.slit = !/no slit|remove.*slit|without.*slit/.test(s);
  if (/modest|hijab/.test(s)) {
    d.slit = false;
    if (d.cut === "Cocktail") d.cut = "Column";
  }
  return d;
}
const lines: Record<Design["cut"], string> = {
  "Ball gown":
    "Fit a boned bodice to the natural waist and release the skirt into deep graduated folds. A narrow horsehair braid inside the hem holds the sweep.",
  Column:
    "Skim the hip with a long column and cut the lining on the bias. Keep the waist shaping in the side seams.",
  Mermaid:
    "Follow the hip to just above the knee, then fan out the hem with inset godets. That extra triangle of fabric is doing serious geometry.",
  Cocktail:
    "Balance a shaped bodice with a flared, above-knee skirt. A faced hem gives the edge its little kick.",
  Tailoring:
    "Cut a single-breasted blazer with a defined shoulder and high-rise, wide-leg trousers. Keep the lapel long and the button at the natural waist.",
  Streetwear:
    "Team a cropped, roomy bomber with high-waisted cargo trousers. Drop the shoulder but keep the jacket hem close to the waistband.",
  "Track set":
    "Match a zip jacket to straight track trousers. Run a single dark line from sleeve to side seam and let the waistband sit flat.",
  Coat: "Layer a long double-breasted coat over fine knit and straight trousers. Deep lapels frame the face and a back vent lets the hem swing.",
  Separates:
    "Tuck a fine top into high-rise, fluid pleated trousers. Leave the pleats free to open as you move.",
  Skirt:
    "Pair a compact fitted top with a softly pleated midi skirt. Start the volume just below the waistband.",
};
export function advice(prompt: string, d: Design, turn = 0) {
  const s = prompt.toLowerCase().replaceAll("-", " "),
    o = occasions.find((x) => x.test.test(s));
  const intro =
    /sleeve|make it|change|remove|add |emerald silk|embroidery/.test(s)
      ? d.sleeve === "Dramatic" && /sleeve/.test(s)
        ? "Volume at the shoulder, precision at the wrist. That’s the trick."
        : /embroidery/.test(s)
          ? d.embroidery
            ? "Fine beading gives the eye somewhere to land."
            : "I’ve cleared the embellishment so the cut takes the lead."
          : "I’d keep the silhouette in focus and let the " +
            d.color +
            " " +
            d.fabric +
            " set the tone."
      : o?.opening ||
        [
          "My vote? One strong line, then a little mischief.",
          "I’ve redrawn the proportions. Here’s where the eye should land.",
          "A small change with excellent tailoring credentials.",
        ][turn % 3];
  const pair = /silk|satin|velvet|taffeta/.test(d.fabric)
    ? "matte crepe to balance the sheen"
    : /chiffon|organza|lace|tulle/.test(d.fabric)
      ? "a smooth opaque slip for coverage"
      : "a fine cotton layer for contrast";
  const sleeve =
    d.sleeve === "Dramatic"
      ? "Gather oversized bishop sleeves into close cuffs."
      : d.sleeve === "Long"
        ? "Finish the long sleeves at the wrist."
        : d.sleeve === "Short"
          ? "Cut the sleeves just above the elbow."
          : "Leave the arms bare to show the shoulder line.";
  let finish =
    o?.finish ||
    [
      "Finish with slim slingbacks and one sculptural cuff.",
      "Try a small top-handle bag and pointed flats.",
      "Keep the shoes tonal and let one bold earring catch the light.",
    ][turn % 3];
  if (/no heels|flat shoes|without heels|comfortable shoes/.test(s))
    finish =
      "Choose almond-toe flats and a compact shoulder bag. Keep the hem clear of the ground.";
  const neckline = {
    V: "A narrow V draws the eye down.",
    High: "Keep the high neckline clean and skip a necklace.",
    Sweetheart:
      "Shape the sweetheart neckline with a lightly structured facing.",
    Asymmetric: "Let the diagonal neckline take the place of a necklace.",
  }[d.neck];
  const detail = ["Track set", "Streetwear", "Coat", "Tailoring"].includes(
    d.cut,
  )
    ? ""
    : neckline;
  return [
    intro,
    lines[d.cut],
    `Use ${d.color} ${d.fabric} with ${pair}. ${sleeve} ${detail} ${d.slit ? "Reinforce the top of the slit with a concealed bar tack." : ""} ${d.embroidery ? "Concentrate fine embroidery at the waist and let it scatter towards the hem." : ""}`,
    finish,
  ].join("\n\n");
}
