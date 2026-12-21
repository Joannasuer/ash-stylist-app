import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDirectory } from "../../config/useDirectory";
import { credit, house } from "../../config/ecosystem.config";
import { PRODUCT_DATABASE } from "../../utils/constants";
import { Panel, Action } from "../ui/Recovery";
import { useApp } from "../../context/AppContext";
export function Credit() {
  return (
    <a className="ash-credit" href={house} target="_blank" rel="noreferrer">
      {credit}
    </a>
  );
}
export function Switcher() {
  const ventures = useDirectory();
  const ref = useRef();
  useEffect(() => {
    const close = (e) => {
      if (!ref.current?.contains(e.target) && ref.current)
        ref.current.open = false;
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("focusin", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("focusin", close);
    };
  }, []);
  return (
    <details
      ref={ref}
      className="relative"
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          ref.current.open = false;
          ref.current.firstChild.focus();
        }
      }}
    >
      <summary aria-label="HUSH ecosystem" className="ash-dots">
        {Array.from({ length: 9 }, (_, i) => (
          <i key={i} />
        ))}
      </summary>
      <div
        className="absolute top-full left-0 w-64 max-h-[70vh] overflow-auto bg-white shadow-lg border p-2"
        onClick={() => (ref.current.open = false)}
      >
        {ventures.map((v) =>
          v.id === "ash" ? (
            <Link key={v.name} className="block p-2 hover:bg-gray-100" to="/">
              {v.name}
            </Link>
          ) : (
            <a
              key={v.name}
              className="block p-2 hover:bg-gray-100"
              href={v.href}
              target="_blank"
              rel="noreferrer"
            >
              {v.name} ↗<small className="block">{v.type}</small>
            </a>
          ),
        )}
      </div>
    </details>
  );
}
export function Shopper() {
  const {
    panel,
    setPanel,
    selectedProduct: p,
    setSelectedProduct: select,
    cart,
    addToCart,
    setCart,
    closet,
    toggleCloset,
    tryOnProduct: tryOn,
    setTryOnProduct: preview,
  } = useApp();
  const [query, filter] = useState("");
  const navigate = useNavigate();
  function close() {
    select(null);
    preview(null);
    setPanel("");
    filter("");
  }
  const rows =
    panel === "Search"
      ? PRODUCT_DATABASE.filter((x) =>
          (x.name + " " + x.description)
            .toLowerCase()
            .includes(query.trim().toLowerCase()),
        )
      : panel === "Closet"
        ? closet
        : cart;
  if (!p && !panel && !tryOn) return null;
  if (tryOn)
    return (
      <Panel title={tryOn.name} close={close}>
        <Preview item={tryOn} />
      </Panel>
    );
  return (
    <Panel key={p?.id || panel} title={p?.name || panel} close={close}>
      {p ? (
        <div className="space-y-3">
          <img
            src={p.image || p.img}
            alt={p.name}
            className="w-full h-52 object-contain"
          />
          <p>
            {p.description || p.desc} · ${Number(p.price).toFixed(2)}
          </p>
          <button
            className="ash-action"
            onClick={() => {
              addToCart(p);
              select(null);
              setPanel("Bag");
            }}
          >
            Add to bag
          </button>
          <button
            className="ash-action"
            onClick={() => {
              close();
              if (window.location.pathname.replace(/\/$/, "") === "/embed") {
                window.dispatchEvent(
                  new CustomEvent("ash:style-product", {
                    detail:
                      "How would you style the " + p.name + " with this look?",
                  }),
                );
                return;
              }
              navigate("/chat", {
                state: {
                  starter:
                    "Style the " + p.name + " — " + (p.description || p.desc),
                },
              });
            }}
          >
            Style with ASH
          </button>
          <button onClick={() => toggleCloset(p)}>
            {closet.some((i) => i.id === p.id)
              ? "Remove from closet"
              : "Save to closet"}
          </button>
          {panel && (
            <button className="ml-4 underline" onClick={() => select(null)}>
              Back to {panel}
            </button>
          )}
        </div>
      ) : (
        <>
          {panel === "Search" && (
            <input
              autoFocus
              type="search"
              className="w-full border p-3"
              placeholder="Search the edit"
              value={query}
              onChange={(e) => filter(e.target.value)}
            />
          )}
          {rows.map((i, n) => (
            <div
              key={n}
              className="flex items-center justify-between gap-3 py-3 border-b"
            >
              <button onClick={() => select(i)} className="text-left">
                {i.name} · ${i.price}
              </button>
              {panel !== "Search" && (
                <button
                  onClick={() =>
                    panel === "Bag"
                      ? setCart(cart.filter((_, j) => n !== j))
                      : toggleCloset(i)
                  }
                >
                  Remove
                </button>
              )}
            </div>
          ))}
          {!rows.length && (
            <p className="py-4">
              {panel === "Search" ? "No matching pieces." : "Nothing here yet."}
            </p>
          )}
          {panel === "Bag" && (
            <p className="my-4">
              Subtotal $
              {cart.reduce((sum, i) => sum + Number(i.price), 0).toFixed(2)} ·
              Preview only
            </p>
          )}
          <button
            className="ash-action"
            onClick={() => {
              close();
              if (window.location.pathname.replace(/\/$/, "") === "/embed") {
                window.dispatchEvent(new Event("ash:browse"));
                return;
              }
              navigate("/");
              setTimeout(
                () => document.getElementById("edit")?.scrollIntoView(),
                50,
              );
            }}
          >
            Browse the edit
          </button>
        </>
      )}
    </Panel>
  );
}
function Preview({ item }) {
  const [photo, set] = useState(""),
    [opacity, blend] = useState(65),
    [scale, resize] = useState(60),
    [y, move] = useState(25),
    [error, fail] = useState(false);
  useEffect(
    () => () => {
      if (photo) URL.revokeObjectURL(photo);
    },
    [photo],
  );
  return (
    <div className="space-y-3">
      <p className="text-sm">
        Compare the product photo over your own image. This overlay stays on
        your device and does not predict fit.
      </p>
      <input
        type="file"
        accept="image/*"
        className="max-w-full"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (!f) return;
          try {
            if (!f.type.startsWith("image/") || f.size > 10000000)
              throw Error();
            set(URL.createObjectURL(f));
            fail(false);
          } catch {
            fail(true);
          }
          e.target.value = "";
        }}
      />
      {error && <p role="alert">Choose another photo under 10 MB.</p>}
      <div className="relative aspect-[3/4] bg-gray-100 overflow-hidden">
        {photo && (
          <img
            className="w-full h-full object-contain"
            src={photo}
            onError={() => {
              set("");
              fail(true);
            }}
            alt="Your reference"
          />
        )}
        <img
          alt={item.name}
          src={item.image || item.img}
          style={
            photo
              ? {
                  position: "absolute",
                  top: y + "%",
                  left: (100 - scale) / 2 + "%",
                  width: scale + "%",
                  opacity: opacity / 100,
                }
              : { width: "100%" }
          }
        />
      </div>
      {photo && (
        <>
          {[
            ["Scale", scale, resize],
            ["Position", y, move],
            ["Opacity", opacity, blend],
          ].map(([name, value, adjust]) => (
            <label className="block" key={name}>
              {name}
              <input
                className="w-full"
                type="range"
                min={name === "Scale" ? 10 : 0}
                value={value}
                onChange={(e) => adjust(+e.target.value)}
              />
            </label>
          ))}
          <button onClick={() => set("")}>Remove photo</button>
        </>
      )}
    </div>
  );
}
