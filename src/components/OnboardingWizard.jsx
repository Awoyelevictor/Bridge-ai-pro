import React from "react";
import { Check, ArrowLeft, CheckCircle, Loader2, Users, Shield, Lock, FileText, Info } from "lucide-react";
import { getTranslation } from "../utils/localization.js";

const LANGUAGES = ["English", "Yoruba", "Hausa", "Igbo", "Swahili", "Pidgin English"];

export default function OnboardingWizard({ 
  user, 
  onboardingStep, 
  setOnboardingStep, 
  onboardingData, 
  setOnboardingData, 
  onComplete, 
  onSignOut,
  isLoading
}) {
  const currentLang = onboardingData.primaryLanguage;

  return (
    <div className="min-h-screen bg-[#faf6f0] text-[#211611] flex flex-col justify-between font-sans selection:bg-[#784d2b]/20">
      <header className="bg-white border-b border-[#f2ebdf] py-3.5 px-6 shadow-xs flex items-center justify-between select-none">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-[#784d2b] flex items-center justify-center text-white">
            <svg viewBox="0 0 24 24" className="w-4.5 h-4.5" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M4 16C4 16 7 11 12 11C17 11 20 16 20 16" strokeLinecap="round" />
              <line x1="2" y1="18.5" x2="22" y2="18.5" strokeLinecap="round" />
            </svg>
          </div>
          <span className="font-sans font-bold text-base text-[#3c2512]">{getTranslation("appName", currentLang)}</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-[11px] font-mono text-[#7c6352] hidden sm:inline">{user?.email}</span>
          <button
            onClick={onSignOut}
            className="py-1 px-2.5 bg-red-50 text-red-600 hover:bg-red-100 rounded-lg text-[10px] font-bold"
          >
            {getTranslation("logoutBtn", currentLang)}
          </button>
        </div>
      </header>

      <main className="flex-grow flex items-center justify-center p-4 md:p-8">
        <div className="max-w-2xl w-full bg-white border border-[#efe1d5] rounded-3xl p-6 md:p-8 shadow-xl space-y-6 md:space-y-8 animate-in fade-in duration-200">
          
          {/* Steps Progress Indicator */}
          <div className="flex items-center justify-between select-none">
            {[1, 2, 3, 4].map((stepNum) => {
              if (stepNum === 2 && onboardingData.accountType === "user") return null;

              let stepTitle = "Account Type";
              if (stepNum === 2) stepTitle = "Organization";
              else if (stepNum === 3) stepTitle = "Languages";
              else if (stepNum === 4) stepTitle = "Main Survey";

              const isActive = onboardingStep === stepNum;
              const isCompleted = onboardingStep > stepNum;

              return (
                <div key={stepNum} className="flex-1 flex flex-col items-center relative">
                  <div className="flex items-center w-full justify-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${isActive ? "bg-[#784d2b] text-white ring-4 ring-[#784d2b]/15" : isCompleted ? "bg-[#337c80] text-white" : "bg-[#f2ebdf] text-[#7c6352]"}`}>
                      {isCompleted ? <Check size={14} strokeWidth={3} /> : stepNum}
                    </div>
                  </div>
                  <span className={`text-[10px] mt-1.5 font-bold transition-all ${isActive ? "text-[#784d2b]" : "text-[#7c6352]/70"}`}>{stepTitle}</span>
                </div>
              );
            })}
          </div>

          {/* =========================================================================
              STEP 1: SELECT ACCOUNT TYPE
              ========================================================================= */}
          {onboardingStep === 1 && (
            <div className="space-y-6 animate-in slide-in-from-right-4 duration-200">
              <div className="text-center space-y-2">
                <h2 className="text-xl font-extrabold text-[#2d1b0f]">
                  {getTranslation("chooseTypeTitle", currentLang)}
                </h2>
                <p className="text-xs text-[#7c6352] max-w-md mx-auto leading-relaxed">
                  {getTranslation("chooseTypeDesc", currentLang)}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Option 1: Local User */}
                <div
                  onClick={() => setOnboardingData({ ...onboardingData, accountType: "user" })}
                  className={`border-2 rounded-2xl p-5 cursor-pointer transition-all hover:scale-[1.01] flex flex-col justify-between h-48 select-none ${onboardingData.accountType === "user" ? "border-[#784d2b] bg-[#784d2b]/5 shadow-sm" : "border-[#efe1d5] bg-[#fffdfb] hover:bg-[#fffdf8]"}`}
                >
                  <div className="space-y-2">
                    <div className="p-2.5 bg-[#784d2b]/10 text-[#784d2b] rounded-xl w-11 h-11 flex items-center justify-center">
                      <Users size={24} />
                    </div>
                    <h3 className="font-extrabold text-sm text-[#2d1b0f]">
                      {getTranslation("userTypeLabel", currentLang)}
                    </h3>
                    <p className="text-[11px] text-[#7c6352] leading-normal">
                      {getTranslation("userTypeDesc", currentLang)}
                    </p>
                  </div>
                  {onboardingData.accountType === "user" && (
                    <span className="self-end text-xs font-bold text-[#784d2b] flex items-center gap-1 animate-pulse">
                      <Check size={14} strokeWidth={2.5} /> Selected
                    </span>
                  )}
                </div>

                {/* Option 2: Organization */}
                <div
                  onClick={() => setOnboardingData({ ...onboardingData, accountType: "organization" })}
                  className={`border-2 rounded-2xl p-5 cursor-pointer transition-all hover:scale-[1.01] flex flex-col justify-between h-48 select-none ${onboardingData.accountType === "organization" ? "border-[#784d2b] bg-[#784d2b]/5 shadow-sm" : "border-[#efe1d5] bg-[#fffdfb] hover:bg-[#fffdf8]"}`}
                >
                  <div className="space-y-2">
                    <div className="p-2.5 bg-[#337c80]/10 text-[#337c80] rounded-xl w-11 h-11 flex items-center justify-center">
                      <FileText size={24} />
                    </div>
                    <h3 className="font-extrabold text-sm text-[#2d1b0f]">
                      {getTranslation("orgTypeLabel", currentLang)}
                    </h3>
                    <p className="text-[11px] text-[#7c6352] leading-normal">
                      {getTranslation("orgTypeDesc", currentLang)}
                    </p>
                  </div>
                  {onboardingData.accountType === "organization" && (
                    <span className="self-end text-xs font-bold text-[#784d2b] flex items-center gap-1 animate-pulse">
                      <Check size={14} strokeWidth={2.5} /> Selected
                    </span>
                  )}
                </div>
              </div>

              <div className="flex justify-end pt-4">
                <button
                  type="button"
                  disabled={!onboardingData.accountType}
                  onClick={() => {
                    if (onboardingData.accountType === "user") {
                      setOnboardingStep(3); // Skip step 2 for user
                    } else {
                      setOnboardingStep(2);
                    }
                  }}
                  className="py-3 px-6 bg-[#784d2b] text-white font-bold text-xs rounded-xl hover:bg-[#633f23] transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-md cursor-pointer flex items-center gap-2"
                >
                  <span>{getTranslation("nextStepBtn", currentLang)}</span>
                  <ArrowLeft size={14} className="rotate-180" />
                </button>
              </div>
            </div>
          )}

          {/* =========================================================================
              STEP 2: ORGANIZATION PROFILE DETAILS
              ========================================================================= */}
          {onboardingStep === 2 && onboardingData.accountType === "organization" && (
            <div className="space-y-6 animate-in slide-in-from-right-4 duration-200">
              <div className="text-center space-y-2">
                <h2 className="text-xl font-extrabold text-[#2d1b0f]">
                  {getTranslation("orgDetailsTitle", currentLang)}
                </h2>
                <p className="text-xs text-[#7c6352] max-w-md mx-auto leading-relaxed">
                  {getTranslation("orgDetailsDesc", currentLang)}
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-[#7c6352] mb-1.5">
                    Organization Name
                  </label>
                  <input
                    type="text"
                    value={onboardingData.orgName}
                    onChange={(e) => setOnboardingData({ ...onboardingData, orgName: e.target.value })}
                    placeholder={getTranslation("orgNamePlaceholder", currentLang)}
                    className="w-full p-3 bg-[#fffdfb] border border-[#efe1d5] rounded-xl text-xs text-[#211611] placeholder-[#a18c7c] outline-none focus:border-[#784d2b] focus:ring-1 focus:ring-[#784d2b]/20 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-[#7c6352] mb-1.5">
                    {getTranslation("orgTypeLabelField", currentLang)}
                  </label>
                  <select
                    value={onboardingData.orgType}
                    onChange={(e) => setOnboardingData({ ...onboardingData, orgType: e.target.value })}
                    className="w-full p-3 bg-[#fffdfb] border border-[#efe1d5] rounded-xl text-xs text-[#211611] outline-none focus:border-[#784d2b] transition-all"
                  >
                    <option value="">-- Select type of organization --</option>
                    {getTranslation("orgTypes", currentLang).map((ot) => (
                      <option key={ot} value={ot}>{ot}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-[#7c6352] mb-1.5">
                    {getTranslation("orgPurposeLabel", currentLang)}
                  </label>
                  <textarea
                    value={onboardingData.orgPurpose}
                    onChange={(e) => setOnboardingData({ ...onboardingData, orgPurpose: e.target.value })}
                    placeholder={getTranslation("orgPurposePlaceholder", currentLang)}
                    className="w-full h-20 p-3 bg-[#fffdfb] border border-[#efe1d5] rounded-xl text-xs text-[#211611] placeholder-[#a18c7c] outline-none focus:border-[#784d2b] focus:ring-1 focus:ring-[#784d2b]/20 transition-all resize-none"
                  />
                </div>
              </div>

              <div className="flex justify-between pt-4">
                <button
                  type="button"
                  onClick={() => setOnboardingStep(1)}
                  className="py-3 px-5 border border-[#efe1d5] text-[#7c6352] font-bold text-xs rounded-xl hover:bg-[#faf6f0] transition-all cursor-pointer"
                >
                  {getTranslation("backStepBtn", currentLang)}
                </button>

                <button
                  type="button"
                  disabled={!onboardingData.orgName || !onboardingData.orgType || !onboardingData.orgPurpose}
                  onClick={() => setOnboardingStep(3)}
                  className="py-3 px-6 bg-[#784d2b] text-white font-bold text-xs rounded-xl hover:bg-[#633f23] transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-md cursor-pointer flex items-center gap-2"
                >
                  <span>{getTranslation("nextStepBtn", currentLang)}</span>
                  <ArrowLeft size={14} className="rotate-180" />
                </button>
              </div>
            </div>
          )}

          {/* =========================================================================
              STEP 3: LANGUAGES SELECTION & PRIMARY SELECTION
              ========================================================================= */}
          {onboardingStep === 3 && (
            <div className="space-y-6 animate-in slide-in-from-right-4 duration-200">
              <div className="text-center space-y-2">
                <h2 className="text-xl font-extrabold text-[#2d1b0f]">
                  {getTranslation("languagesTitle", currentLang)}
                </h2>
                <p className="text-xs text-[#7c6352] max-w-md mx-auto leading-relaxed">
                  {getTranslation("languagesDesc", currentLang)}
                </p>
              </div>

              <div className="space-y-5">
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-[#7c6352] mb-3">
                    Languages you speak or translate (Select all that apply)
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {LANGUAGES.map((langOption) => {
                      const isSelected = onboardingData.languages.includes(langOption);
                      return (
                        <div
                          key={langOption}
                          onClick={() => {
                            let updated = [...onboardingData.languages];
                            if (isSelected) {
                              updated = updated.filter(l => l !== langOption);
                            } else {
                              updated.push(langOption);
                            }
                            setOnboardingData({ ...onboardingData, languages: updated });
                          }}
                          className={`p-3 border rounded-xl text-center text-xs font-bold cursor-pointer transition-all select-none ${isSelected ? "border-[#784d2b] bg-[#784d2b]/5 text-[#784d2b]" : "border-[#efe1d5] text-[#7c6352] hover:bg-[#faf6f0]"}`}
                        >
                          {langOption}
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="border-t border-[#efe1d5] pt-4">
                  <label className="block text-[10px] font-black uppercase tracking-wider text-[#7c6352] mb-2">
                    {getTranslation("primaryLangSelect", currentLang)}
                  </label>
                  <select
                    value={onboardingData.primaryLanguage}
                    onChange={(e) => {
                      const newLang = e.target.value;
                      setOnboardingData({ ...onboardingData, primaryLanguage: newLang });
                    }}
                    className="w-full p-3 bg-[#fffdfb] border border-[#efe1d5] rounded-xl text-xs text-[#211611] font-bold outline-none focus:border-[#784d2b] transition-all"
                  >
                    {LANGUAGES.map((langOption) => (
                      <option key={langOption} value={langOption}>{langOption}</option>
                    ))}
                  </select>
                  <p className="text-[10px] text-[#a77651] mt-1.5 font-bold leading-normal flex items-center gap-1">
                    <Info size={11} className="shrink-0 text-[#a77651]" />
                    <span>Tip: All text on this screen, the dashboards, and generated simplifications will adapt to your choice!</span>
                  </p>
                </div>
              </div>

              <div className="flex justify-between pt-4">
                <button
                  type="button"
                  onClick={() => {
                    if (onboardingData.accountType === "user") {
                      setOnboardingStep(1);
                    } else {
                      setOnboardingStep(2);
                    }
                  }}
                  className="py-3 px-5 border border-[#efe1d5] text-[#7c6352] font-bold text-xs rounded-xl hover:bg-[#faf6f0] transition-all cursor-pointer"
                >
                  {getTranslation("backStepBtn", currentLang)}
                </button>

                <button
                  type="button"
                  disabled={onboardingData.languages.length === 0}
                  onClick={() => setOnboardingStep(4)}
                  className="py-3 px-6 bg-[#784d2b] text-white font-bold text-xs rounded-xl hover:bg-[#633f23] transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-md cursor-pointer flex items-center gap-2"
                >
                  <span>{getTranslation("nextStepBtn", currentLang)}</span>
                  <ArrowLeft size={14} className="rotate-180" />
                </button>
              </div>
            </div>
          )}

          {/* =========================================================================
              STEP 4: INTERACTIVE MAIN SURVEY (DYNAMIC GENERATION)
              ========================================================================= */}
          {onboardingStep === 4 && (
            <div className="space-y-6 animate-in slide-in-from-right-4 duration-200">
              <div className="text-center space-y-2">
                <h2 className="text-xl font-extrabold text-[#2d1b0f]">
                  {onboardingData.accountType === "user" 
                    ? getTranslation("userSurveyTitle", currentLang)
                    : getTranslation("orgSurveyTitle", currentLang)
                  }
                </h2>
                <p className="text-xs text-[#7c6352] max-w-md mx-auto leading-relaxed">
                  {onboardingData.accountType === "user" 
                    ? getTranslation("userSurveyDesc", currentLang)
                    : getTranslation("orgSurveyDesc", currentLang)
                  }
                </p>
              </div>

              <div className="space-y-5 max-h-[350px] overflow-y-auto pr-2">
                {onboardingData.accountType === "user" ? (
                  /* DYNAMIC SURVEY FOR LOCAL USER */
                  <div className="space-y-4">
                    {/* Q1 */}
                    <div className="space-y-2">
                      <label className="block text-[11px] font-bold text-[#2d1b0f]">
                        1. {getTranslation("userQ1", currentLang)}
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {getTranslation("userQ1Options", currentLang).map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setOnboardingData({
                              ...onboardingData,
                              surveyAnswers: { ...onboardingData.surveyAnswers, q1: opt }
                            })}
                            className={`p-2.5 text-left text-xs border rounded-xl transition-all ${onboardingData.surveyAnswers.q1 === opt ? "border-[#784d2b] bg-[#784d2b]/5 font-bold" : "border-[#efe1d5] hover:bg-[#faf6f0]"}`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Q2 */}
                    <div className="space-y-2 pt-2 border-t border-[#f2ebdf]">
                      <label className="block text-[11px] font-bold text-[#2d1b0f]">
                        2. {getTranslation("userQ2", currentLang)}
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {getTranslation("userQ2Options", currentLang).map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setOnboardingData({
                              ...onboardingData,
                              surveyAnswers: { ...onboardingData.surveyAnswers, q2: opt }
                            })}
                            className={`p-2.5 text-left text-xs border rounded-xl transition-all ${onboardingData.surveyAnswers.q2 === opt ? "border-[#784d2b] bg-[#784d2b]/5 font-bold" : "border-[#efe1d5] hover:bg-[#faf6f0]"}`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Q3 */}
                    <div className="space-y-2 pt-2 border-t border-[#f2ebdf]">
                      <label className="block text-[11px] font-bold text-[#2d1b0f]">
                        3. {getTranslation("userQ3", currentLang)}
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        {getTranslation("userQ3Options", currentLang).map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setOnboardingData({
                              ...onboardingData,
                              surveyAnswers: { ...onboardingData.surveyAnswers, q3: opt }
                            })}
                            className={`p-2.5 text-center text-xs border rounded-xl transition-all ${onboardingData.surveyAnswers.q3 === opt ? "border-[#784d2b] bg-[#784d2b]/5 font-bold" : "border-[#efe1d5] hover:bg-[#faf6f0]"}`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  /* DYNAMIC SURVEY FOR ORGANIZATIONS */
                  <div className="space-y-4">
                    {/* Q1 */}
                    <div className="space-y-2">
                      <label className="block text-[11px] font-bold text-[#2d1b0f]">
                        1. {getTranslation("orgQ1", currentLang)}
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {getTranslation("orgQ1Options", currentLang).map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setOnboardingData({
                              ...onboardingData,
                              surveyAnswers: { ...onboardingData.surveyAnswers, q1: opt }
                            })}
                            className={`p-2.5 text-left text-xs border rounded-xl transition-all ${onboardingData.surveyAnswers.q1 === opt ? "border-[#784d2b] bg-[#784d2b]/5 font-bold" : "border-[#efe1d5] hover:bg-[#faf6f0]"}`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Q2 */}
                    <div className="space-y-2 pt-2 border-t border-[#f2ebdf]">
                      <label className="block text-[11px] font-bold text-[#2d1b0f]">
                        2. {getTranslation("orgQ2", currentLang)}
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {getTranslation("orgQ2Options", currentLang).map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setOnboardingData({
                              ...onboardingData,
                              surveyAnswers: { ...onboardingData.surveyAnswers, q2: opt }
                            })}
                            className={`p-2.5 text-left text-xs border rounded-xl transition-all ${onboardingData.surveyAnswers.q2 === opt ? "border-[#784d2b] bg-[#784d2b]/5 font-bold" : "border-[#efe1d5] hover:bg-[#faf6f0]"}`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Q3 */}
                    <div className="space-y-2 pt-2 border-t border-[#f2ebdf]">
                      <label className="block text-[11px] font-bold text-[#2d1b0f]">
                        3. {getTranslation("orgQ3", currentLang)}
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {getTranslation("orgQ3Options", currentLang).map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setOnboardingData({
                              ...onboardingData,
                              surveyAnswers: { ...onboardingData.surveyAnswers, q3: opt }
                            })}
                            className={`p-2.5 text-left text-xs border rounded-xl transition-all ${onboardingData.surveyAnswers.q3 === opt ? "border-[#784d2b] bg-[#784d2b]/5 font-bold" : "border-[#efe1d5] hover:bg-[#faf6f0]"}`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex justify-between pt-4 border-t border-[#efe1d5]">
                <button
                  type="button"
                  onClick={() => setOnboardingStep(3)}
                  className="py-3 px-5 border border-[#efe1d5] text-[#7c6352] font-bold text-xs rounded-xl hover:bg-[#faf6f0] transition-all cursor-pointer"
                >
                  {getTranslation("backStepBtn", currentLang)}
                </button>

                <button
                  type="button"
                  disabled={isLoading || !onboardingData.surveyAnswers.q1 || !onboardingData.surveyAnswers.q2 || !onboardingData.surveyAnswers.q3}
                  onClick={onComplete}
                  className="py-3 px-6 bg-[#337c80] hover:bg-[#275d61] text-white font-extrabold text-xs rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-md cursor-pointer flex items-center gap-2"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Saving Profile...</span>
                    </>
                  ) : (
                    <>
                      <span>{getTranslation("completeBtn", currentLang)}</span>
                      <CheckCircle size={14} />
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

        </div>
      </main>

      <footer className="bg-white border-t border-[#f2ebdf] py-4 text-center select-none text-[10px] font-mono text-[#a18c7c]">
        &copy; 2026 Bridge AI Assistance Network. All user details are stored under secure Firestore policies.
      </footer>
    </div>
  );
}
