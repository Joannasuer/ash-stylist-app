import React, { createContext, useContext, useState, useEffect } from "react";
import { useAuth } from "./AuthContext";
function picks(key) {
  try {
    const rows = JSON.parse(localStorage.getItem("ash-picks"))?.[key];
    return Array.isArray(rows)
      ? rows.filter(
          (x) => x && typeof x.name === "string" && Number.isFinite(+x.price),
        )
      : [];
  } catch {
    return [];
  }
}

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // --- STATE ---
  const chatMemory = React.useRef(null);
  const [user, setUser] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [cart, setCart] = useState(() => picks("cart"));
  const [closet, setCloset] = useState(() => picks("closet"));
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

  // MODALS
  const [showFitModal, setShowFitModal] = useState(false);
  const [showSizeModal, setShowSizeModal] = useState(false);
  const [showInterrogation, setShowInterrogation] = useState(false);

  // STYLING DATA
  const [suggestedLook, setSuggestedLook] = useState(null);
  const [hasSkippedProfile, setHasSkippedProfile] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [tryOnProduct, setTryOnProduct] = useState(null);

  const [panel, setPanel] = useState("");
  const { session } = useAuth();
  useEffect(() => {
    const email = new URLSearchParams(location.search).get("email");
    setUser(session?.user || (email ? { email, id: "shopify_guest" } : null));
  }, [session]);
  const [storageIssue, issue] = useState(false);
  function persist() {
    try {
      localStorage.setItem("ash-picks", JSON.stringify({ cart, closet }));
      issue(false);
    } catch {
      issue(true);
    }
  }
  useEffect(persist, [cart, closet]);
  // --- ACTIONS ---
  const toggleMobileNav = () => setIsMobileNavOpen(!isMobileNavOpen);

  const toggleCloset = (product) => {
    if (!product) return;
    setCloset((prev) => {
      const exists = prev.find((item) => item.id === product.id);
      return exists
        ? prev.filter((i) => i.id !== product.id)
        : [...prev, product];
    });
  };

  const addToCart = (product) => {
    setCart((prev) => [...prev, product]);
    setPanel("Bag");
  };

  const value = {
    chatMemory,
    user,
    userProfile,
    setUserProfile,
    cart,
    setCart,
    addToCart,
    panel,
    setPanel,
    closet,
    toggleCloset,
    isMobileNavOpen,
    toggleMobileNav,
    showFitModal,
    setShowFitModal,
    showSizeModal,
    setShowSizeModal,
    showInterrogation,
    setShowInterrogation,
    suggestedLook,
    setSuggestedLook,
    hasSkippedProfile,
    setHasSkippedProfile,
    selectedProduct,
    setSelectedProduct,
    tryOnProduct,
    setTryOnProduct,
  };

  return (
    <AppContext.Provider value={value}>
      {storageIssue && (
        <div
          role="alert"
          className="fixed bottom-1 left-1 z-[400] bg-white p-3"
        >
          Session only. <button onClick={persist}>Retry</button>
        </div>
      )}
      {children}
    </AppContext.Provider>
  );
};

// 🟢 CRITICAL EXPORT (This fixes the build error)
export const useApp = () => useContext(AppContext);

export default AppContext;
