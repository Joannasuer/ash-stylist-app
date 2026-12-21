import React, { useState } from "react";
import { X, Loader2, ShieldCheck } from "lucide-react";
import { supabase } from "../../utils/supabase";

const FitProfileModal = ({ onClose }) => {
  const [error, fail] = useState(false),
    [done, finish] = useState(false);
  const local = !supabase;

  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    height: "",
    weight: "",
    zodiac: "",
    email: "",
    password: "",
  });

  React.useEffect(() => {
    if (local)
      try {
        const data = JSON.parse(localStorage.getItem("ash-fit"));
        if (data) setFormData((old) => ({ ...old, ...data }));
      } catch {}
  }, []);
  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  async function handleFinalSubmit() {
    setIsLoading(true);
    fail(false);
    try {
      const { email, password, ...profile } = formData;
      if (local) localStorage.setItem("ash-fit", JSON.stringify(profile));
      else {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: { data: profile },
        });
        if (error) throw error;
      }
      finish(true);
    } catch {
      fail(true);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
      <div className="bg-white w-full max-w-md shadow-2xl relative p-8 max-h-[90dvh] overflow-auto border border-gray-100">
        <button
          aria-label="Close fit profile"
          onClick={onClose}
          className="absolute top-0 right-0 bg-black text-white p-3 hover:bg-red-600 transition-colors z-50"
        >
          <X size={24} />
        </button>

        <h2 className="text-2xl font-black tracking-tighter text-center mb-2">
          ᴀꜱʜ <span className="text-red-600">✗</span>
        </h2>
        <p className="text-[10px] text-center uppercase tracking-widest text-gray-400 mb-8 font-bold">
          VIP Access • Step {step}/2
        </p>

        {done && (
          <p role="status">
            {local
              ? "Fit ID saved on this device."
              : "Signup submitted. Check your inbox for confirmation."}
          </p>
        )}
        {error && (
          <p role="alert">
            Couldn’t save this profile. Check your details and retry.
          </p>
        )}
        {!done && step === 1 && (
          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              if (step === 1) setStep(2);
              else handleFinalSubmit();
            }}
          >
            {local && formData.name && (
              <button
                type="button"
                className="text-xs underline"
                onClick={() => {
                  try {
                    localStorage.removeItem("ash-fit");
                    setFormData({
                      name: "",
                      height: "",
                      weight: "",
                      zodiac: "",
                      email: "",
                      password: "",
                    });
                    fail(false);
                  } catch {
                    fail(true);
                  }
                }}
              >
                Clear local Fit ID
              </button>
            )}
            <input
              aria-label="Name"
              name="name"
              value={formData.name}
              required
              type="text"
              placeholder="Your Name"
              className="w-full border-b-2 border-gray-100 p-4 text-sm outline-none focus:border-black transition-colors"
              onChange={handleChange}
            />
            <div className="flex gap-4">
              <input
                aria-label="Height in centimeters"
                name="height"
                value={formData.height}
                type="number"
                min="1"
                required
                placeholder="Height (cm)"
                className="w-1/2 border-b-2 border-gray-100 p-4 text-sm outline-none focus:border-black"
                onChange={handleChange}
              />
              <input
                aria-label="Weight in kilograms"
                name="weight"
                value={formData.weight}
                type="number"
                min="1"
                required
                placeholder="Weight (kg)"
                className="w-1/2 border-b-2 border-gray-100 p-4 text-sm outline-none focus:border-black"
                onChange={handleChange}
              />
            </div>
            <select
              name="zodiac"
              value={formData.zodiac}
              className="w-full border-b-2 border-gray-100 p-4 text-sm outline-none focus:border-black bg-white"
              onChange={handleChange}
            >
              <option value="">Select Your Sign</option>
              {[
                "Aries",
                "Taurus",
                "Gemini",
                "Cancer",
                "Leo",
                "Virgo",
                "Libra",
                "Scorpio",
                "Sagittarius",
                "Capricorn",
                "Aquarius",
                "Pisces",
              ].map((z) => (
                <option key={z} value={z}>
                  {z}
                </option>
              ))}
            </select>
            <button
              type="submit"
              className="w-full bg-black text-white py-4 text-xs font-bold uppercase tracking-widest hover:bg-gray-800 mt-4"
            >
              Next Step
            </button>
          </form>
        )}

        {!done && step === 2 && (
          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              if (step === 1) setStep(2);
              else handleFinalSubmit();
            }}
          >
            <button
              type="button"
              className="underline"
              onClick={() => {
                fail(false);
                setStep(1);
              }}
            >
              Back
            </button>
            {local ? (
              <p>
                {formData.name} · {formData.height} cm · {formData.weight} kg ·{" "}
                {formData.zodiac}
                <br />
                Saved only on this device.
              </p>
            ) : (
              <>
                <input
                  required
                  name="email"
                  value={formData.email}
                  type="email"
                  placeholder="Email"
                  className="w-full border-b-2 border-gray-100 p-4 text-sm outline-none focus:border-black"
                  onChange={handleChange}
                />
                <input
                  name="password"
                  value={formData.password}
                  minLength={8}
                  required
                  type="password"
                  placeholder="Password"
                  className="w-full border-b-2 border-gray-100 p-4 text-sm outline-none focus:border-black"
                  onChange={handleChange}
                />
              </>
            )}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-red-600 text-white py-4 text-xs font-bold uppercase tracking-widest hover:bg-black mt-4 shadow-xl flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <Loader2 className="animate-spin" size={16} />
              ) : error ? (
                "Retry"
              ) : local ? (
                "Save Fit ID"
              ) : (
                "Confirm & Join"
              )}
            </button>
            <div className="flex items-center justify-center gap-1 mt-4">
              <ShieldCheck size={12} className="text-green-600" />
              <span className="text-[9px] text-gray-400 font-bold uppercase tracking-widest">
                {local ? "Device only" : "Secure Signup"}
              </span>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default FitProfileModal;
