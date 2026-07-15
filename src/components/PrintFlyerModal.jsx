import React, { useEffect } from "react";
import { X, Printer, Shield, Eye, HelpCircle, Volume2, FileText, Globe } from "lucide-react";

export default function PrintFlyerModal({ flyer, onClose }) {
  if (!flyer) return null;

  // Trigger browser print
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 bg-[#32221a]/60 z-50 flex items-center justify-center p-4 backdrop-blur-xs select-none overflow-y-auto print:bg-white print:p-0">
      
      {/* Container Card */}
      <div className="bg-[#fffdfb] border-2 border-[#784d2b]/20 rounded-3xl max-w-2xl w-full p-6 md:p-8 shadow-2xl relative animate-in zoom-in-95 duration-200 flex flex-col gap-6 print:border-0 print:shadow-none print:p-0 print:rounded-none">
        
        {/* Modal Controls (Hidden during print) */}
        <div className="flex items-center justify-between border-b border-[#f2ebdf] pb-3 print:hidden">
          <div className="flex items-center gap-2 text-[#784d2b]">
            <Printer size={18} />
            <h3 className="font-sans font-bold text-sm">Printable Community Handout Flyer</h3>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="py-1.5 px-3 bg-[#784d2b] hover:bg-[#633f23] text-white font-bold text-xs rounded-lg transition-all flex items-center gap-1.5 active:scale-95 cursor-pointer shadow-sm"
            >
              <Printer size={13} />
              <span>Print Handout</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 border border-[#efe1d5] bg-white rounded-lg hover:bg-[#faf6f0] text-[#784d2b] cursor-pointer"
            >
              <X size={14} />
            </button>
          </div>
        </div>

        {/* PRINT CONTENT BODY */}
        <div id="printable-flyer-area" className="space-y-6 text-left print:text-black">
          
          {/* Header/Letterhead banner */}
          <div className="border-b-4 border-double border-[#784d2b] pb-4 flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-[10px] uppercase font-mono tracking-wider text-[#7c6352] bg-[#784d2b]/5 px-2.5 py-0.5 rounded-full font-black print:border print:border-black print:bg-none">
                {flyer.audience || "General Audience"}
              </span>
              <h2 className="text-xl md:text-2xl font-black text-[#2d1b0f] tracking-tight">{flyer.title || "Community Announcement"}</h2>
              <p className="text-xs font-bold text-[#7c6352]">
                Prepared by: <span className="text-[#784d2b] underline">{flyer.orgName || "Bridge AI Support Team"}</span>
              </p>
            </div>
            <div className="text-right flex flex-col items-end">
              <div className="w-10 h-10 rounded-xl bg-[#784d2b] text-white flex items-center justify-center font-black text-lg">
                B
              </div>
              <span className="text-[9px] font-mono mt-1 text-[#a18c7c]">Bridge AI Verified</span>
            </div>
          </div>

          {/* Section 1: Target Language Translation */}
          <div className="bg-[#784d2b]/5 border border-[#784d2b]/15 rounded-2xl p-4 md:p-5 space-y-2.5 print:bg-white print:border-2 print:border-black">
            <h4 className="text-[10px] uppercase font-black tracking-wider text-[#784d2b] flex items-center gap-1.5 print:text-black">
              <Globe size={13} className="shrink-0" />
              <span>LOCAL LANGUAGE TRANSLATION ({flyer.primaryLanguage?.toUpperCase() || "NATIVE"})</span>
            </h4>
            <p className="text-sm md:text-base font-bold text-[#2d1b0f] leading-relaxed whitespace-pre-wrap">
              {flyer.translated || "No local translation available."}
            </p>
          </div>

          {/* Grid for Simplified and Original */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Section 2: Simple Plain English */}
            <div className="bg-[#337c80]/5 border border-[#337c80]/15 rounded-xl p-4 space-y-2 print:bg-white print:border print:border-black">
              <h4 className="text-[9px] uppercase font-black tracking-wider text-[#337c80] flex items-center gap-1.5 print:text-black">
                <FileText size={11} className="shrink-0" />
                <span>SIMPLIFIED PLAIN ENGLISH SUMMARY</span>
              </h4>
              <p className="text-xs text-[#211611]/95 leading-relaxed whitespace-pre-wrap font-medium">
                {flyer.simple || "No simplified text available."}
              </p>
            </div>

            {/* Section 3: Original Heavy Content */}
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 space-y-2 print:bg-white print:border print:border-black">
              <h4 className="text-[9px] uppercase font-black tracking-wider text-gray-500 flex items-center gap-1.5 print:text-black">
                <FileText size={11} className="shrink-0" />
                <span>ORIGINAL OFFICIAL TEXT</span>
              </h4>
              <p className="text-[10.5px] text-gray-600 leading-relaxed max-h-[140px] overflow-y-auto print:max-h-none whitespace-pre-wrap italic">
                {flyer.original || "No original content available."}
              </p>
            </div>

          </div>

          {/* Audio Broadcast & Access codes - crucial for offline local users */}
          <div className="border-2 border-dashed border-[#efe1d5] rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3 bg-[#fffdfa] print:border-black">
            <div className="space-y-1 text-center sm:text-left">
              <h4 className="text-[11px] font-black text-[#2d1b0f] flex items-center gap-1.5 justify-center sm:justify-start">
                <Volume2 size={14} className="text-[#e07a5f] shrink-0" />
                <span>Audio Read-Aloud Available</span>
              </h4>
              <p className="text-[10px] text-[#7c6352] leading-normal max-w-sm font-medium">
                Ask community members to dial <span className="font-extrabold text-[#784d2b]">*384*24#</span> on any basic phone, enter access code <span className="font-mono font-extrabold text-xs bg-gray-100 border px-1 rounded text-[#784d2b]">{flyer.accessCode}</span>, and listen to this flyer read aloud in their native accent.
              </p>
            </div>
            <div className="bg-white border border-[#f0e2d5] p-2.5 rounded-xl text-center shadow-3xs flex items-center justify-center shrink-0 w-24 h-24 print:border-black">
              {/* Cute mock QR code representational box */}
              <div className="space-y-1 select-none">
                <div className="w-14 h-14 border border-black mx-auto p-0.5 flex flex-wrap gap-0.5">
                  <div className="w-3.5 h-3.5 bg-black"></div>
                  <div className="w-3.5 h-3.5 bg-transparent"></div>
                  <div className="w-3.5 h-3.5 bg-black"></div>
                  <div className="w-3.5 h-3.5 bg-transparent"></div>
                  <div className="w-3.5 h-3.5 bg-black"></div>
                  <div className="w-3.5 h-3.5 bg-black"></div>
                  <div className="w-3.5 h-3.5 bg-black"></div>
                  <div className="w-3.5 h-3.5 bg-transparent"></div>
                </div>
                <span className="text-[7.5px] font-mono uppercase font-black text-[#a77651]">Scan Audio</span>
              </div>
            </div>
          </div>

        </div>

        {/* Print Overlay CSS to inject */}
        <style dangerouslySetInnerHTML={{__html: `
          @media print {
            body * {
              visibility: hidden;
            }
            #printable-flyer-area, #printable-flyer-area * {
              visibility: visible;
            }
            #printable-flyer-area {
              position: absolute;
              left: 0;
              top: 0;
              width: 100%;
              margin: 0;
              padding: 1.5cm;
              background: white !important;
            }
          }
        `}} />

      </div>
    </div>
  );
}
