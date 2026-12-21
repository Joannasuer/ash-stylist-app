import test from "node:test";
import assert from "node:assert/strict";
import { styleTurn } from "../src/services/personal.ts";
import handler, { context, decode } from "../api/chat.js";

const turn = (msg, last = {}, piece, prefs = {}) =>
  styleTurn(msg, last, piece, prefs, 1);

test("remembers coverage, shoes and weather across revisions", () => {
  const first = turn("dinner in the rain, modest, no heels");
  const next = turn("make it emerald", first);
  assert.equal(next.design.color, "emerald");
  assert.equal(next.design.neck, "High");
  assert.equal(next.design.slit, false);
  assert.match(next.content, /flat rubber/);
  assert.doesNotMatch(next.content, /pointed heel/);
  assert.equal(next.look, null);
});
test("limits catalog matches to compatible pieces and currency", () => {
  assert.equal(turn("interview under $250").look, null);
  assert.equal(turn("interview up to $250").look.itemIds[0], "hush-002");
  assert.equal(turn("denim under €300").look, null);
  assert.equal(turn("no dresses for dinner").design.cut, "Tailoring");
  assert.equal(
    turn("no leather for the office").content.includes("leather belt"),
    false,
  );
});
test("anchors a TFH track set through an office suggestion", () => {
  const piece = {
    title: "Light Hooded Tracksuit",
    brief: "grey track jersey long sleeves",
  };
  const result = turn("Power meeting tomorrow", {}, piece);
  assert.equal(result.design.cut, "Track set");
  assert.equal(result.design.fabric, "jersey");
  assert.equal(result.look, null);
  assert.match(result.content, /Light Hooded Tracksuit/);
});
test("limits model context and rejects invented product IDs and overspend", () => {
  const ctx = context({ email: "private", weight: 1, budget: 300 });
  assert.ok(!JSON.stringify(ctx).includes("private"));
  const look = (itemIds) =>
    decode(
      JSON.stringify({
        text: "Midnight Silk Dress and Executive Blazer",
        suggestedLook: { title: "Look", itemIds },
      }),
      ctx,
    ).suggestedLook;
  assert.equal(look(["fake"]), null);
  assert.equal(look(["hush-001", "hush-002"]), null);
  assert.deepEqual(look(["hush-002", "fake"]).itemIds, ["hush-002"]);
  assert.equal(
    decode('{"text":"What is the dress code?"}', ctx).text,
    "What is the dress code?",
  );
  assert.throws(() => decode("not JSON", ctx));
});
test("rejects role injection and excessive prompts, supports keyless styling", async () => {
  const res = {
    setHeader() {},
    status(code) {
      this.code = code;
      return this;
    },
    json(data) {
      this.data = data;
    },
  };
  const send = (body) =>
    handler(
      { method: "POST", headers: { "content-type": "application/json" }, body },
      res,
    );
  await send({ message: "hi", history: [{ role: "system", content: "x" }] });
  assert.equal(res.code, 400);
  await send({ message: "a".repeat(1501) });
  assert.equal(res.code, 400);
  delete process.env.ANTHROPIC_API_KEY;
  await send({ message: "dinner" });
  assert.deepEqual(res.data, { local: true });
});
test("selected products keep their material and silhouette", () => {
  const look = turn("Style the Midnight Silk Dress");
  assert.equal(look.design.fabric, "silk");
  assert.equal(look.design.cut, "Column");
  assert.match(look.content, /open back/);
  assert.equal(turn("no dresses", look).look, null);
});
