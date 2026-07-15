import React from "react";
import { Brain, Globe, Image, Shield, Heart } from "lucide-react";
import { ReadingIllustration, GroupIllustration } from "./Illustrations.jsx";
import { getTranslation } from "../utils/localization.js";

// 1. Feature Section shown on landing/home page (Why Use Bridge AI?)
export function WhyUseSection({ language }) {
  const features = [
    {
      icon: Brain,
      title: getTranslation("featSimplify", language),
      color: "bg-[#784d2b]/10 text-[#784d2b]"
    },
    {
      icon: Globe,
      title: getTranslation("featLang", language),
      color: "bg-[#784d2b]/10 text-[#784d2b]"
    },
    {
      icon: Image,
      title: getTranslation("featVisual", language),
      color: "bg-[#784d2b]/10 text-[#784d2b]"
    },
    {
      icon: Shield,
      title: getTranslation("featAi", language),
      color: "bg-[#784d2b]/10 text-[#784d2b]"
    }
  ];

  return (
    <div className="bg-[#fcf9f2] border border-[#f2ebdf] rounded-2xl p-6 md:p-8 mt-8 select-none transition-all hover:shadow-sm">
      <h3 className="text-center font-sans font-semibold text-[#3c2512] text-xl tracking-tight mb-6">
        {getTranslation("whyUseTitle", language)}
      </h3>
      
      <div className="flex flex-col md:flex-row items-center justify-between gap-8">
        
        {/* Elegant Vector reading illustration */}
        <div className="w-48 h-48 shrink-0 flex items-center justify-center">
          <ReadingIllustration className="w-full h-full" />
        </div>

        {/* Feature Grid with Badges */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 w-full">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div key={idx} className="flex flex-col items-center text-center p-3 transition-transform duration-200 hover:translate-y-[-2px]">
                <div className={`w-12 h-12 rounded-full ${feature.color} flex items-center justify-center shadow-inner mb-3`}>
                  <Icon size={20} />
                </div>
                <span className="font-sans text-xs font-medium text-[#483324] leading-relaxed max-w-[130px]">
                  {feature.title}
                </span>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}

// 2. Standard Footer Banner shown on Results view
export function BridgeFooterBanner({ language }) {
  const text = getTranslation("footerBannerText", language);
  
  // Highlight "Together" or "Lapapo" or "Tare" by styling nicely, or just outputting the text beautifully.
  // We can just output the text beautifully.
  return (
    <div className="bg-[#fcf9f2]/70 border border-[#f2ebdf]/80 rounded-2xl p-4 md:p-5 mt-6 select-none transition-all hover:bg-[#fcf9f2] flex flex-col md:flex-row items-center justify-between gap-5">
      <div className="flex items-center gap-4 text-left w-full md:w-[70%]">
        
        {/* Heart icon wrapper */}
        <div className="w-11 h-11 shrink-0 rounded-full bg-[#e07a5f]/10 text-[#e07a5f] flex items-center justify-center border border-[#e07a5f]/20 shadow-xs">
          <Heart size={18} fill="#e07a5f" className="animate-pulse" />
        </div>
        
        <div>
          <p className="font-sans text-xs md:text-sm font-medium text-[#483324]/90 leading-relaxed">
            {text}
          </p>
        </div>
      </div>

      {/* Vector collaborating buddies */}
      <div className="w-32 h-12 md:h-14 shrink-0 flex items-center justify-end overflow-hidden">
        <GroupIllustration className="w-full h-full opacity-90 hover:opacity-100 transition-opacity" />
      </div>
    </div>
  );
}
