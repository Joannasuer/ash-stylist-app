import { useLocation } from "react-router-dom";
import { useRef } from "react";
import { Boundary, Action, Retry, Panel } from "../ui/Recovery";
import { illustrate } from "../../services/croquis";
import { interpret, titleOf, fabrics as materials, cuts as silhouettes } from "../../services/stylist";
function saveFile(href, name) {
  const link = document.createElement("a");
  link.href = href;
  link.download = name;
  link.click();
}
import React, { useState, useEffect } from "react";
import {
  Layers,
  Loader2,
  Sparkles,
  Lock,
  PenTool,
  Scissors,
  X,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import {
  generateSketch,
  saveSketchToDatabase,
  getUserSketches,
} from "../../utils/sketch";

const DesignerStudio = ({ embedded }) => {
  const { session, userProfile } = useAuth();
  const location = useLocation();
  const route = embedded ? { state: embedded } : location;
  const [sketchPrompt, setSketchPrompt] = useState(route.state?.brief || "");
  const [isSketching, setIsSketching] = useState(false);
  const [generatedSketch, setGeneratedSketch] = useState(null);
  const fabrics = [
    "Silk Charmeuse",
    "Heavy Velvet",
    "Italian Leather",
    "French Lace",
    ...materials.filter(x => !["silk","velvet","leather","lace"].includes(x))
      .map(x => x[0].toUpperCase() + x.slice(1)),
  ];
  const cuts = {
    "Fitted / Bodycon": "Column",
    "A-Line Flowy": "Ball gown",
    "Structured Oversized": "Tailoring",
    "Mermaid Tail": "Mermaid",
    ...Object.fromEntries(silhouettes
      .filter(x => !["Column","Ball gown","Tailoring","Mermaid"].includes(x))
      .map(x => [x,x])),
  };
  function optionsFor(design) {
    return {
      fabric: fabrics.find(x => x.toLowerCase().includes(design?.fabric)) || fabrics[0],
      silhouette: Object.keys(cuts).find(x => cuts[x] === design?.cut) || "Fitted / Bodycon",
    };
  }
  const [designOptions, setDesignOptions] = useState(() => optionsFor(route.state?.design));
  const edited = useRef({});
  const [showMeasurements, setShowMeasurements] = useState(false);
  const [savedSketches, setSavedSketches] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("ash-drawings") || "[]").filter(
        (x) => x?.design && x.options && typeof x.prompt === "string",
      );
    } catch {
      return [];
    }
  });
  const [remote, cloud] = useState([]);
  const [status, notify] = useState("");
  const [issue, fail] = useState(false);
  const [network, offline] = useState(false);
  const [enhanced, setEnhanced] = useState("");
  const preview = useRef();
  const task = useRef(0);
  const started = useRef(false);
  async function restore() {
    if (!session?.user?.id) return;
    try {
      cloud(await getUserSketches(session.user.id));
      offline(false);
    } catch {
      offline(true);
    }
  }
  useEffect(() => {
    cloud([]);
    restore();
  }, [session]);
  function open(drawing) {
    const paper = document.createElement("canvas");
    illustrate(paper, drawing.design, "ASH", 2);
    const image = paper.toDataURL("image/png");
    const options = optionsFor(drawing.design);
    setDesignOptions(options);
    edited.current = {};
    setGeneratedSketch({ ...drawing, options, image });
    setEnhanced(drawing.render || "");
    notify("");
    fail(false);
    if (matchMedia("(min-width: 1024px)").matches && window.scrollY < 80)
      return;
    requestAnimationFrame(() =>
      preview.current?.querySelector("img")?.scrollIntoView({
        block: "center",
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
      }),
    );
  }
  async function handleGenerateSketch(initial) {
    if (!sketchPrompt.trim()) return;
    const request = ++task.current;
    setIsSketching(true);
    try {
      const base = interpret(
        designOptions.silhouette + " " + designOptions.fabric,
      );
      const design = initial?.cut ? initial : interpret(sketchPrompt, base);
      if (!initial?.cut) {
        if (
          edited.current.silhouette ||
          !/dress|gown|mermaid|suit|skirt|jeans|trousers|coat|street|set|sport|track|hoodie|blazer|tailoring|cocktail/i.test(
            sketchPrompt,
          )
        )
          design.cut = cuts[designOptions.silhouette];
        if (edited.current.fabric) design.fabric = base.fabric;
        if (
          !materials.some(x => sketchPrompt.toLowerCase().includes(x))
        )
          design.fabric = base.fabric;
      }
      const drawing = {
        prompt: sketchPrompt.trim(),
        options: { ...designOptions },
        design: { ...design, seed: (generatedSketch?.design.seed || 0) + 1 },
      };
      await new Promise((resolve) => requestAnimationFrame(resolve));
      if (task.current !== request) return;
      open(drawing);
    } catch {
      fail(true);
    } finally {
      setIsSketching(false);
    }
  }
  useEffect(() => {
    if (route.state?.brief && !started.current) {
      started.current = true;
      handleGenerateSketch(route.state.design);
    }
  }, []);
  async function renderRemote() {
    const id = task.current;
    const image = await generateSketch(
      generatedSketch.prompt,
      generatedSketch.options,
      userProfile,
    );
    if (id === task.current) setEnhanced(image);
  }
  async function save() {
    const { image, ...drawing } = generatedSketch;
    if (enhanced) drawing.render = enhanced;
    const next = [
      drawing,
      ...savedSketches.filter(
        (x) => JSON.stringify(x) !== JSON.stringify(drawing),
      ),
    ].slice(0, 100);
    localStorage.setItem("ash-drawings", JSON.stringify(next));
    setSavedSketches(next);
    notify("Saved on this device");
    if (session?.user?.id) {
      const row = await saveSketchToDatabase(
        session.user.id,
        drawing.prompt,
        drawing.options,
        enhanced || image,
      );
      if (!row) throw Error();
      cloud((rows) => [row, ...rows]);
      notify("Saved to your account");
    }
  }
  function download() {
    if (enhanced) return saveFile(enhanced, "ASH-sketch.png");
    const canvas = document.createElement("canvas");
    illustrate(canvas, generatedSketch.design, "ASH", 4);
    saveFile(canvas.toDataURL("image/png"), "ASH-sketch.png");
  }
  return (
    <div className="w-full pb-8 px-4 pt-8 max-w-6xl mx-auto">
      <div className="text-center mb-8 lg:mb-12">
        <h1 className="text-3xl lg:text-5xl font-serif italic mb-4">
          Designer Studio
        </h1>
        <p className="text-gray-500 text-sm max-w-lg mx-auto font-sans">
          Turn words into couture sketches.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start">
        <Boundary>
          <div className="space-y-6 w-full min-w-0">
            {/* CONTROLS */}
            <div className="bg-gray-50 p-6 border border-gray-100 w-full">
              <div className="flex justify-between items-center mb-4">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-400 flex items-center gap-2">
                  <Layers size={14} /> Design Specs
                </label>
                <span className="text-[10px] bg-black text-white px-2 py-1 rounded font-bold uppercase">
                  Couture
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <span className="text-[10px] font-bold text-gray-500 uppercase mb-1 block">
                    Fabric
                  </span>
                  <select
                    className="w-full bg-white border border-gray-200 p-3 text-sm outline-none focus:border-black font-sans"
                    value={designOptions.fabric}
                    aria-label="Fabric"
                    onChange={(e) => {
                      edited.current.fabric = true;
                      setDesignOptions({
                        ...designOptions,
                        fabric: e.target.value,
                      });
                    }}
                  >
                    {fabrics.map(x => <option key={x}>{x}</option>)}
                  </select>
                </div>
                <div>
                  <span className="text-[10px] font-bold text-gray-500 uppercase mb-1 block">
                    Silhouette
                  </span>
                  <select
                    className="w-full bg-white border border-gray-200 p-3 text-sm outline-none focus:border-black font-sans"
                    value={designOptions.silhouette}
                    aria-label="Silhouette"
                    onChange={(e) => {
                      edited.current.silhouette = true;
                      setDesignOptions({
                        ...designOptions,
                        silhouette: e.target.value,
                      });
                    }}
                  >
                    {Object.keys(cuts).map(x => <option key={x}>{x}</option>)}
                  </select>
                </div>
              </div>
            </div>

            {/* TEXT INPUT */}
            <div className="w-full">
              <label className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2 block">
                Your Vision
              </label>
              <textarea
                value={sketchPrompt}
                onChange={(e) => setSketchPrompt(e.target.value)}
                placeholder={`e.g., A ${designOptions.silhouette} gown in ${designOptions.fabric} with a deep V-neck...`}
                className="w-full h-32 p-6 bg-gray-50 border border-gray-200 focus:border-black outline-none resize-none font-serif text-lg"
              ></textarea>
            </div>

            {/* GENERATE BUTTON */}
            <button
              onClick={() => handleGenerateSketch()}
              disabled={isSketching || !sketchPrompt.trim()}
              className={`w-full py-4 text-white font-bold uppercase tracking-widest transition-all flex items-center justify-center gap-2 ${isSketching ? "bg-gray-800" : "bg-black hover:bg-red-600"}`}
            >
              {isSketching ? (
                <>
                  <Loader2 size={16} className="animate-spin" /> Designing...
                </>
              ) : (
                <>
                  <Sparkles size={16} /> Generate Sketch
                </>
              )}
            </button>
            {issue && <Retry run={() => handleGenerateSketch()} />}
            <Boundary>
              {savedSketches.length > 0 && (
                <details>
                  <summary className="cursor-pointer">
                    Saved sketches ({savedSketches.length})
                  </summary>
                  {savedSketches.map((x, i) => (
                    <Action
                      className="block w-full text-left truncate py-2"
                      key={i}
                      run={() => {
                        task.current++;
                        setSketchPrompt(x.prompt);
                        setDesignOptions(x.options);
                        open(x);
                      }}
                    >
                      {x.prompt}
                    </Action>
                  ))}
                </details>
              )}
              {network && <Retry run={restore} />}
              {remote.map((x) => (
                <Action
                  className="block py-2"
                  key={x.id}
                  run={() => {
                    setSketchPrompt(x.prompt);
                    setDesignOptions(x.design_options);
                    open({
                      prompt: x.prompt,
                      options: x.design_options,
                      design: interpret(x.prompt),
                    });
                    if (
                      /^data:image\/(png|jpeg|webp);base64,|^https:\/\//.test(
                        x.image_url,
                      )
                    )
                      setEnhanced(x.image_url);
                  }}
                >
                  Account · {x.prompt}
                </Action>
              ))}
            </Boundary>
          </div>
        </Boundary>

        <Boundary>
          <div ref={preview} className="space-y-6 w-full min-w-0 scroll-mt-20">
            {/* CANVAS AREA - Fixed height so it doesn't collapse */}
            <div className="bg-gray-50 aspect-[3/4] max-h-[70svh] mx-auto border border-gray-200 flex items-center justify-center relative overflow-hidden group shadow-inner w-full rounded-lg min-h-[280px]">
              {!generatedSketch && !isSketching && (
                <div className="text-center text-gray-300">
                  <PenTool size={48} className="mx-auto mb-4 opacity-50" />
                  <p className="font-serif italic">Canvas Empty</p>
                </div>
              )}

              {isSketching && (
                <div className="absolute inset-0 bg-white/90 flex items-center justify-center z-10 flex-col">
                  <div className="w-16 h-16 border-4 border-gray-100 border-t-black rounded-full animate-spin mb-4"></div>
                  <p className="font-serif italic text-gray-600 animate-pulse">
                    Sketching on paper...
                  </p>
                </div>
              )}

              {generatedSketch && !isSketching && (
                <div className="w-full h-full relative animate-fade-in group">
                  <img
                    src={enhanced || generatedSketch.image}
                    onError={() => {
                      setEnhanced("");
                      notify(
                        "Saved preview unavailable. Showing the local drawing.",
                      );
                    }}
                    alt="Generated Sketch"
                    className="w-full h-full object-contain grayscale"
                  />
                  <div className="absolute top-1 right-1 bg-white/90 px-3 py-1 text-[10px] font-bold uppercase tracking-widest border border-gray-200 shadow-sm">
                    {titleOf(generatedSketch.design)}
                  </div>
                </div>
              )}
            </div>
            {generatedSketch && (
              <Boundary>
                <div className="flex gap-3 flex-wrap">
                  <Action run={save} className="ash-action flex-1">
                    Save
                  </Action>
                  <Action run={download} className="ash-action flex-1">
                    Download PNG
                  </Action>
                </div>
                <p role="status" className="text-sm">
                  {status}
                </p>
                <Action run={renderRemote} className="underline text-sm">
                  Render with Pollinations
                </Action>
                <p className="text-xs">
                  Optional. Sends your design brief and fabric settings to
                  Pollinations. The local drawing stays available on failure.
                </p>
                <button
                  onClick={() => setShowMeasurements(true)}
                  className="w-full bg-black text-white py-4 text-sm font-bold uppercase tracking-widest hover:bg-red-600 transition-colors flex items-center justify-center gap-2 shadow-xl"
                >
                  <Scissors size={16} /> Send to Tailor
                </button>
              </Boundary>
            )}
          </div>
        </Boundary>
      </div>
      {showMeasurements && (
        <Panel title="Tailor Specs" close={() => setShowMeasurements(false)}>
          <p className="text-sm mb-4">
            Prepare an email for your tailor. Attach the downloaded PNG before
            sending.
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const data = new FormData(e.currentTarget);
              const body = [
                generatedSketch.prompt,
                titleOf(generatedSketch.design),
                "Height (cm) " + data.get("height"),
                "Weight (kg) " + data.get("weight"),
              ].join("\n");
              window.location.href =
                "mailto:" +
                encodeURIComponent(data.get("email")) +
                "?subject=ASH%20design&body=" +
                encodeURIComponent(body);
            }}
          >
            <input
              className="border p-3 w-full"
              name="email"
              type="email"
              required
              placeholder="Tailor email"
            />
            <input
              className="border p-3 w-full"
              name="height"
              type="number"
              min="1"
              required
              placeholder="Height (cm)"
            />
            <input
              className="border p-3 w-full"
              name="weight"
              type="number"
              min="1"
              required
              placeholder="Weight (kg)"
            />
            <button className="ash-action">Open email draft</button>
          </form>
          <Action className="underline py-2" run={download}>
            Download PNG
          </Action>
        </Panel>
      )}
    </div>
  );
};

export default DesignerStudio;
