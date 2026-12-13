import React, { useState } from "react";
import { Heart, Menu, ShoppingBag, X, Search, User, Ruler } from "lucide-react";
import { useApp } from "../../context/AppContext";
import { Credit, Switcher } from "./Connections";
import { Boundary } from "../ui/Recovery";
import { Mode } from "../../context/Theme";
import AppLogo from "../ui/AppLogo";
import FitProfileModal from "../features/FitProfileModal";
import { useNavigate, useLocation } from "react-router-dom";

const Header = () => {
  const { user, cart, setPanel, isMobileNavOpen, toggleMobileNav } = useApp();
  const [showFitModal, setShowFitModal] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  React.useEffect(() => {
    const key = (e) => {
      if (e.key === "Escape") {
        setShowFitModal(false);
        if (isMobileNavOpen) toggleMobileNav();
      }
    };
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, [isMobileNavOpen]);
  const isActive = (path) => location.pathname === path;

  return (
    <>
      <header className="fixed top-0 left-0 w-full bg-white z-40 py-4 border-b border-gray-100 h-16 transition-all">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-full">
          {/* Logo with Special Text */}
          <div className="ash-brand flex items-center gap-2">
            <Boundary>
              <Switcher />
            </Boundary>
            <button
              aria-label="ASH home"
              className="flex-shrink-0 cursor-pointer flex items-center gap-2"
              onClick={() => navigate("/")}
            >
              <AppLogo className="w-8 h-8" />
              <span className="font-serif font-semibold text-3xl tracking-tight">
                ASH
              </span>
            </button>
          </div>

          {/* Nav Links */}
          <nav className="hidden lg:flex items-center gap-8 text-xs font-bold uppercase tracking-widest">
            <button
              onClick={() => navigate("/")}
              className={`hover:text-red-600 transition-colors ${isActive("/") ? "text-red-600" : "text-gray-500"}`}
            >
              Collection
            </button>
            <button
              onClick={() => navigate("/chat")}
              className={`flex items-center gap-1 hover:text-red-600 transition-colors ${isActive("/chat") ? "text-red-600" : "text-gray-500"}`}
            >
              Ash AI{" "}
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
            </button>
            <button
              onClick={() => navigate("/sketch")}
              className={`hover:text-red-600 transition-colors ${isActive("/sketch") ? "text-red-600" : "text-gray-500"}`}
            >
              Sketch It
            </button>
          </nav>

          {/* Right Icons */}
          <div className="ash-icons flex items-center gap-4 text-gray-500">
            {!isActive("/chat") && (
              <Boundary>
                <Mode />
              </Boundary>
            )}
            <button
              onClick={() => setShowFitModal(true)}
              className="hidden lg:flex items-center gap-1 text-xs font-bold uppercase tracking-widest hover:text-black"
            >
              <Ruler size={16} /> Fit ID
            </button>

            <Credit />
            <button aria-label="Closet" onClick={() => setPanel("Closet")}>
              <Heart size={19} />
            </button>
            <button
              aria-label="Search"
              onClick={() => setPanel("Search")}
              className="p-1 hover:text-black"
            >
              <Search size={20} />
            </button>

            <button
              aria-label="Profile"
              onClick={() => setShowFitModal(true)}
              className="p-1 hover:text-black"
            >
              {user ? (
                <div className="w-6 h-6 bg-black text-white rounded-full flex items-center justify-center text-[10px]">
                  {(user.user_metadata?.name || user.email || "A")[0]}
                </div>
              ) : (
                <User size={20} />
              )}
            </button>

            <button
              aria-label="Shopping bag"
              onClick={() => setPanel("Bag")}
              className="p-1 relative hover:text-black"
            >
              <ShoppingBag size={20} />
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-600 rounded-full border border-white"></span>
              )}
            </button>

            <button
              aria-label="Navigation"
              aria-expanded={isMobileNavOpen}
              onClick={toggleMobileNav}
              className="lg:hidden p-1 hover:text-black"
            >
              {isMobileNavOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
        <Boundary>
          {isMobileNavOpen && (
            <nav className="absolute top-full bg-white border-b left-0 w-full grid lg:hidden shadow-lg">
              {["Collection", "Ash AI", "Sketch It", "Fit ID"].map(
                (label, i) => (
                  <button
                    className="p-3"
                    key={label}
                    onClick={() => {
                      toggleMobileNav();
                      if (i === 3) setShowFitModal(true);
                      else navigate(["/", "/chat", "/sketch"][i]);
                    }}
                  >
                    {label}
                  </button>
                ),
              )}
            </nav>
          )}
        </Boundary>
      </header>

      {showFitModal && (
        <Boundary>
          <FitProfileModal onClose={() => setShowFitModal(false)} />
        </Boundary>
      )}
    </>
  );
};

export default Header;
