import { useEffect, useState } from "react";
import { ArrowLeft } from "lucide-react";
import ChatPage from "./ChatPage";
import DesignerStudio from "../components/features/DesignerStudio";
import { Mode } from "../context/Theme";
import { Boundary } from "../components/ui/Recovery";

function product() {
  const data = new URLSearchParams(location.hash.slice(1));
  const title = data.get("title")?.trim().slice(0, 90);
  if (!title) return;
  return {
    title,
    brief: data.get("brief")?.trim().slice(0, 150) || title,
    styling: data.get("styling")?.trim().slice(0, 500),
  };
}

export default function Embed() {
  const [piece] = useState(product);
  const [drawing, sketch] = useState(null);
  useEffect(() => {
    if (window.parent !== window && document.referrer) {
      window.parent.postMessage("ash:ready", new URL(document.referrer).origin);
    }
  }, []);
  return (
    <section className="ash-embed">
      <div hidden={!!drawing}>
        <Boundary>
          <ChatPage widget piece={piece} onSketch={sketch} />
        </Boundary>
      </div>
      {drawing && (
        <>
          <div className="studio-bar">
            <button
              className="flex items-center gap-2 text-sm"
              onClick={() => sketch(null)}
            >
              <ArrowLeft size={16} />
              Back to chat
            </button>
            <Mode />
          </div>
          <Boundary>
            <DesignerStudio embedded={drawing} />
          </Boundary>
        </>
      )}
    </section>
  );
}
