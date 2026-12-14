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
  const [image, showImage] = useState("");
  const [drawing, sketch] = useState(null);
  useEffect(() => {
    if (window.parent !== window && document.referrer) {
      const origin = new URL(document.referrer).origin;
      function receive(event) {
        if (event.source !== window.parent || event.origin !== origin || !piece)
          return;
        const data = event.data;
        if (
          data?.type !== "tfh:outfit" ||
          data.title !== piece.title ||
          typeof data.image !== "string"
        )
          return;
        // Restrict the preview to public catalog images on the embedding store.
        if (
          /^\/(?:[a-z0-9_-]+\.webp|api\/garment\/[a-f0-9]{64})$/.test(
            data.image,
          )
        )
          showImage(origin + data.image);
      }
      window.addEventListener("message", receive);
      window.parent.postMessage("ash:ready", origin);
      return () => window.removeEventListener("message", receive);
    }
  }, [piece]);
  return (
    <section className="ash-embed">
      <div hidden={!!drawing}>
        <Boundary>
          <ChatPage
            widget
            piece={piece}
            outfitImage={image}
            onSketch={sketch}
          />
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
