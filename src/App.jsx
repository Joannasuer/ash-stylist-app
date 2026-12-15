import logo from "./assets/ash-mark.svg";
import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Boundary } from "./components/ui/Recovery";
import { Shopper, Credit } from "./components/layout/Connections";
import { useLocation, Navigate } from "react-router-dom";
import Header from "./components/layout/Header";
import Embed from "./pages/Embed";
import { ThemeProvider } from "./context/Theme";
import Home from "./pages/Home";
import ChatPage from "./pages/ChatPage";
import SketchPage from "./pages/SketchPage";
import FitProfileModal from "./components/features/FitProfileModal";
import { AppProvider, useApp } from "./context/AppContext";
import { AuthProvider } from "./context/AuthContext";
import InterrogationModal from "./components/features/InterrogationModal";

// Detect if running inside Shopify iframe — if so, hide the React header
const framed = (() => {
  try {
    return window.self !== window.top;
  } catch {
    return true;
  }
})();

const AppContent = () => {
  const location = useLocation();
  const isEmbedded =
    framed || location.pathname.replace(/\/$/, "") === "/embed";
  const [isScrolled, setIsScrolled] = useState(false);
  const { showSizeModal, setShowSizeModal } = useApp();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      onErrorCapture={(e) => {
        const img = e.target;
        if (
          img.tagName === "IMG" &&
          img.src !== new URL(logo, window.location.origin).href
        ) {
          img.classList.add("ash-missing");
          img.src = logo;
        }
      }}
      className="min-h-screen bg-white flex flex-col font-sans text-gray-900 selection:bg-red-100"
    >
      {!isEmbedded && (
        <Boundary>
          <Header isScrolled={isScrolled} />
        </Boundary>
      )}
      {showSizeModal && (
        <Boundary>
          <FitProfileModal onClose={() => setShowSizeModal(false)} />
        </Boundary>
      )}
      <Boundary>
        <InterrogationModal />
      </Boundary>
      <Boundary>
        <Shopper />
      </Boundary>
      <main className={`flex-grow ${isEmbedded ? "pt-0" : "pt-16"}`}>
        <Boundary key={location.key}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/embed" element={<Embed key={location.hash} />} />
            <Route path="/chat" element={<ChatPage />} />
            <Route path="/sketch" element={<SketchPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Boundary>
      </main>
      {location.pathname === "/sketch" && (
        <footer className="py-4 text-center">
          <Credit />
        </footer>
      )}
    </div>
  );
};

const App = () => (
  <AuthProvider>
    <AppProvider>
      <ThemeProvider>
        <Router>
          <AppContent />
        </Router>
      </ThemeProvider>
    </AppProvider>
  </AuthProvider>
);

export default App;
