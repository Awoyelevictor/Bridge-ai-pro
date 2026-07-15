import React, { useState } from "react";
import { Clock, Plus, LogIn, X, Compass, Globe, Info, HelpCircle } from "lucide-react";
import { SlidingNumber } from "./animate-ui/primitives/texts/sliding-number.jsx";
import { Magnetic } from "./animate-ui/primitives/buttons/magnetic.jsx";
import { AnimatedPlus, AnimatedClock, AnimatedLogin } from "./animate-ui/primitives/icons/animated-icons.jsx";
import { getTranslation } from "../utils/localization.js";

export default function Header({ viewMode, onNewTask, onToggleHistory, historyCount, user, onSignInWithGoogle, onSignOut, language }) {
  const [activeModal, setActiveModal] = useState(null); // 'about' | 'how' | 'languages' | 'signin' | null
  const [typedEmail, setTypedEmail] = useState("awoyelev@gmail.com");
  const [typedPassword, setTypedPassword] = useState("supersecurepwd");

  const closeActiveModal = () => setActiveModal(null);

  const getInitials = (currentUser) => {
    if (!currentUser) return "?";
    if (currentUser.displayName) {
      const parts = currentUser.displayName.split(" ");
      if (parts.length > 1) {
        return (parts[0][0] + parts[1][0]).toUpperCase();
      }
      return parts[0][0].toUpperCase();
    }
    if (currentUser.email) {
      return currentUser.email[0].toUpperCase();
    }
    return "U";
  };

  return (
    <>
      <header className="bg-white border-b border-[#f2ebdf] py-3.5 px-4 md:px-8 select-none sticky top-0 z-40 shadow-xs/60">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Logo & Branding */}
          <div
            onClick={onNewTask}
            className="flex items-center gap-2.5 cursor-pointer group select-none"
          >
            <div className="w-9 h-9 rounded-xl bg-[#784d2b] flex items-center justify-center transform group-hover:rotate-6 transition-all duration-300 shadow-sm">
              {/* Cute responsive bridge arch SVG icon */}
              <svg viewBox="0 0 24 24" className="w-5.5 h-5.5 text-[#fffdf8]" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M4 16C4 16 7 11 12 11C17 11 20 16 20 16" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                <path d="M12 11V16" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3" />
                <path d="M8 12.5V16" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3" />
                <path d="M16 12.5V16" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3" />
                <line x1="2" y1="18.5" x2="22" y2="18.5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
            </div>
            <span className="font-sans font-bold text-lg text-[#3c2512] tracking-tight transition-colors group-hover:text-[#633f23]">
              Bridge AI
            </span>
          </div>

          {/* Middle links: Only shown on Home landing screen */}
          {viewMode === "home" && (
            <nav className="hidden md:flex items-center gap-7">
              <button
                onClick={() => setActiveModal("about")}
                className="font-sans text-xs font-semibold text-[#7c6352] hover:text-[#483324] hover:underline transition-all duration-150 cursor-pointer"
              >
                {getTranslation("aboutNav", language)}
              </button>
              <button
                onClick={() => setActiveModal("how")}
                className="font-sans text-xs font-semibold text-[#7c6352] hover:text-[#483324] hover:underline transition-all duration-150 cursor-pointer"
              >
                {getTranslation("howItWorksNav", language)}
              </button>
              <button
                onClick={() => setActiveModal("languages")}
                className="font-sans text-xs font-semibold text-[#7c6352] hover:text-[#483324] hover:underline transition-all duration-150 cursor-pointer flex items-center gap-1"
              >
                {getTranslation("languagesNav", language)}
              </button>
            </nav>
          )}

          {/* Right actions */}
          <div className="flex items-center gap-3">
            {viewMode === "home" ? (
              user ? (
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-mono text-[#7c6352] hidden sm:inline">{user.email}</span>
                  <button
                    onClick={onSignOut}
                    className="py-1.5 px-3 bg-[#e07a5f]/10 text-[#e07a5f] hover:bg-[#e07a5f]/20 rounded-lg text-xs font-medium transition-all cursor-pointer"
                  >
                    {getTranslation("logoutBtn", language)}
                  </button>
                  {user.photoURL ? (
                    <img 
                      src={user.photoURL} 
                      alt={user.displayName || "User"} 
                      referrerPolicy="no-referrer"
                      className="w-8 h-8 rounded-full border border-[#f1efe9] shadow-xs"
                    />
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-[#784d2b] border border-[#f1efe9] text-white flex items-center justify-center font-bold text-xs font-sans shadow-xs">
                      {getInitials(user)}
                    </div>
                  )}
                </div>
              ) : (
                <button
                  onClick={() => setActiveModal("signin")}
                  className="py-1.5 px-4 bg-[#fdf0e6] text-[#784d2b] hover:bg-[#efe1d5] rounded-xl text-xs font-medium transition-all duration-200 shadow-xs border border-[#784d2b]/15 flex items-center gap-1.5 cursor-pointer"
                >
                  <AnimatedLogin size={18} />
                  <span>{getTranslation("signInNav", language)}</span>
                </button>
              )
            ) : (
              // Results Actions: clock, New Task, User profile
              <div className="flex items-center gap-3 animate-fade-in">
                
                {/* New Task button */}
                <button
                  onClick={onNewTask}
                  className="py-1.5 px-3.5 bg-white border border-[#f2ebdf] text-[#784d2b] hover:bg-[#fcfbf9] rounded-xl text-xs font-medium flex items-center gap-1.5 transition-all active:scale-95 shadow-xs cursor-pointer"
                >
                  <AnimatedPlus size={18} />
                  <span>{getTranslation("newTaskNav", language)}</span>
                </button>
                
                {/* History Clock Trigger */}
                <button
                  onClick={onToggleHistory}
                  title="View Task History Archive"
                  className="p-2 border border-[#f2ebdf] hover:border-[#784d2b]/30 rounded-xl hover:bg-[#fdfbf7] text-[#784d2b] transition-all relative cursor-pointer active:scale-95 flex items-center justify-center"
                >
                  <AnimatedClock size={20} />
                  {historyCount > 0 && (
                    <span className="absolute -top-1 -right-1.5 w-4.5 h-4.5 rounded-full bg-[#e07a5f] text-white font-mono text-[9px] font-bold flex items-center justify-center animate-bounce shadow-xs/80">
                      <SlidingNumber value={historyCount} />
                    </span>
                  )}
                </button>

                {/* Account Avatar Badge */}
                <div className="relative group cursor-pointer hover:scale-105 active:scale-95 transition-all">
                  {user && user.photoURL ? (
                    <img 
                      src={user.photoURL} 
                      alt={user.displayName || "User"} 
                      referrerPolicy="no-referrer"
                      className="w-8 h-8 rounded-full border border-[#f2ebdf] shadow-xs"
                    />
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-[#784d2b] border border-[#f2ebdf] text-white flex items-center justify-center font-bold text-xs font-sans shadow-xs select-none">
                      {getInitials(user)}
                    </div>
                  )}
                  <div className="absolute top-9 right-0 bg-[#32221a] text-[#fdf0e6] text-[9px] py-1 px-2 rounded hidden group-hover:block whitespace-nowrap shadow-md z-50">
                    {user ? `${user.email} (${user.displayName || "User"})` : "Guest User (Guest)"}
                  </div>
                </div>

              </div>
            )}
          </div>

        </div>
      </header>

      {/* --- Overlay Modals for complete navigation UI --- */}
      {activeModal && (
        <div className="fixed inset-0 bg-[#32221a]/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-fade-in select-none">
          <div className="bg-[#fffdfb] border-2 border-[#784d2b]/25 rounded-2xl max-w-md w-full p-6 shadow-2xl relative animate-in zoom-in-95 duration-200">
            
            {/* Close button */}
            <button
              onClick={closeActiveModal}
              className="absolute top-4 right-4 p-1.5 border border-[#f2ebdf] bg-white rounded-lg hover:bg-[#faf6f0] text-[#784d2b] transition-all cursor-pointer"
            >
              <X size={15} />
            </button>

            {/* About Modal */}
            {activeModal === "about" && (
              <div className="space-y-4">
                <div className="flex items-center gap-2.5 text-[#784d2b]">
                  <Info size={20} strokeWidth={2.5} />
                  <h3 className="font-sans font-bold text-lg">{getTranslation("aboutTitle", language)}</h3>
                </div>
                <p className="text-xs text-[#4c3b30] leading-relaxed">
                  {getTranslation("aboutP1", language)}
                </p>
                <p className="text-xs text-[#4c3b30] leading-relaxed">
                  {getTranslation("aboutP2", language)}
                </p>
                <div className="pt-2">
                  <button
                    onClick={closeActiveModal}
                    className="w-full py-2 bg-[#784d2b] text-white hover:bg-[#633f23] font-medium text-xs rounded-xl transition-all"
                  >
                    {getTranslation("getStartedBtn", language)}
                  </button>
                </div>
              </div>
            )}

            {/* How It Works Modal */}
            {activeModal === "how" && (
              <div className="space-y-4">
                <div className="flex items-center gap-2.5 text-[#784d2b]">
                  <HelpCircle size={20} strokeWidth={2.5} />
                  <h3 className="font-sans font-bold text-lg">{getTranslation("howItWorksTitle", language)}</h3>
                </div>
                <div className="space-y-3.5 pt-1">
                  <div className="flex gap-3">
                    <span className="w-5 h-5 rounded-full bg-[#fdf0e6] text-[#784d2b] font-mono text-xs font-bold flex items-center justify-center shrink-0">1</span>
                    <p className="text-xs text-[#4c3b30]"><strong className="text-[#3c2512]">{getTranslation("howStep1Title", language)} </strong>{getTranslation("howStep1Text", language)}</p>
                  </div>
                  <div className="flex gap-3">
                    <span className="w-5 h-5 rounded-full bg-[#fdf0e6] text-[#784d2b] font-mono text-xs font-bold flex items-center justify-center shrink-0">2</span>
                    <p className="text-xs text-[#4c3b30]"><strong className="text-[#3c2512]">{getTranslation("howStep2Title", language)} </strong>{getTranslation("howStep2Text", language)}</p>
                  </div>
                  <div className="flex gap-3">
                    <span className="w-5 h-5 rounded-full bg-[#fdf0e6] text-[#784d2b] font-mono text-xs font-bold flex items-center justify-center shrink-0">3</span>
                    <p className="text-xs text-[#4c3b30]"><strong className="text-[#3c2512]">{getTranslation("howStep3Title", language)} </strong>{getTranslation("howStep3Text", language)}</p>
                  </div>
                </div>
                <div className="pt-2">
                  <button
                    onClick={closeActiveModal}
                    className="w-full py-2 bg-[#784d2b] text-white hover:bg-[#633f23] font-medium text-xs rounded-xl transition-all"
                  >
                    {getTranslation("letsTryItBtn", language)}
                  </button>
                </div>
              </div>
            )}

            {/* Languages Modal */}
            {activeModal === "languages" && (
              <div className="space-y-4">
                <div className="flex items-center gap-2.5 text-[#784d2b]">
                  <Globe size={20} strokeWidth={2.5} />
                  <h3 className="font-sans font-bold text-lg">{getTranslation("supportedDialectsTitle", language)}</h3>
                </div>
                <p className="text-xs text-[#4c3b30] leading-relaxed">
                  {getTranslation("dialectsDesc", language)}
                </p>
                <div className="grid grid-cols-3 gap-2 py-2">
                  {["Yoruba", "Swahili", "Igbo", "Hausa", "Zulu", "Hindi", "Spanish", "Portuguese", "French", "Arabic", "Japanese", "English"].map((l) => (
                    <span key={l} className="text-[10px] text-center bg-[#faf6f0] border border-[#f2ebdf] rounded-md py-1 text-[#5c4a3d] font-medium">✓ {l}</span>
                  ))}
                </div>
                <p className="text-[10px] text-center text-[#7c6352] italic">{getTranslation("geminiMoreDialects", language)}</p>
                <div className="">
                  <button
                    onClick={closeActiveModal}
                    className="w-full py-2 bg-[#784d2b] text-white hover:bg-[#633f23] font-medium text-xs rounded-xl transition-all"
                  >
                    {getTranslation("gotItBtn", language)}
                  </button>
                </div>
              </div>
            )}

            {/* Sign In Real-Time Firebase Modal */}
            {activeModal === "signin" && (
              <div className="space-y-4">
                <div className="text-center pb-2">
                  <h3 className="font-sans font-bold text-[#3c2512] text-lg">{getTranslation("signInHeader", language)}</h3>
                  <p className="text-[11px] text-[#7c6352] mt-1 font-medium">{getTranslation("signInSub", language)}</p>
                </div>
                
                {/* Google Sign In Core Button */}
                <button
                  type="button"
                  onClick={async () => {
                    await onSignInWithGoogle();
                    closeActiveModal();
                  }}
                  className="w-full py-2.5 bg-white border border-[#ebdcb3]/60 hover:border-[#784d2b]/40 rounded-xl text-xs font-bold font-sans text-stone-700 flex items-center justify-center gap-2.5 hover:bg-stone-50 transition-all cursor-pointer shadow-sm active:scale-95 duration-100"
                >
                  <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.85z" />
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.85c.87-2.6 3.3-4.53 6.16-4.53z" />
                  </svg>
                  <span>{getTranslation("loginBtn", language)}</span>
                </button>

                <div className="flex items-center justify-between text-[10px] text-stone-400 font-mono">
                  <span className="h-px bg-stone-150 flex-grow"></span>
                  <span className="px-2 font-bold select-none py-0.5">{getTranslation("orUsePassword", language)}</span>
                  <span className="h-px bg-stone-150 flex-grow"></span>
                </div>

                <form 
                  onSubmit={async (e) => {
                    e.preventDefault();
                    // Custom non-destructive signin or register helper flow in App.jsx
                    closeActiveModal();
                  }} 
                  className="space-y-3"
                >
                  <div>
                    <label className="block text-[10px] uppercase font-mono font-bold text-[#7c6352] mb-1">{getTranslation("emailLabel", language)}</label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. user@gmail.com"
                      value={typedEmail}
                      onChange={(e) => setTypedEmail(e.target.value)}
                      className="w-full px-3 py-2 border border-[#f2ebdf] rounded-xl text-xs bg-[#fefdfb] text-[#3c2512] outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase font-mono font-bold text-[#7c6352] mb-1">{getTranslation("passwordLabel", language)}</label>
                    <input
                      type="password"
                      required
                      placeholder="••••••••"
                      value={typedPassword}
                      onChange={(e) => setTypedPassword(e.target.value)}
                      className="w-full px-3 py-2 border border-[#f2ebdf] rounded-xl text-xs bg-[#fefdfb] text-[#3c2512] outline-none"
                    />
                  </div>
                  <div className="pt-1.5">
                    <button
                      type="submit"
                      className="w-full py-2 bg-[#784d2b] text-white hover:bg-[#633f23] font-semibold text-xs rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer active:scale-95 duration-150"
                    >
                      <AnimatedLogin size={18} />
                      <span>{getTranslation("authorizeBtn", language)}</span>
                    </button>
                  </div>
                </form>
              </div>
            )}

          </div>
        </div>
      )}
    </>
  );
}
