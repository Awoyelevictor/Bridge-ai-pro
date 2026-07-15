import React from "react";
import { FileText, Languages, Folder, CheckCircle } from "lucide-react";
import { getTranslation } from "../utils/localization.js";

export default function OrgStatsGrid({ currentLang, savedCount, historyCount, folders = [] }) {
  const totalCampaigns = savedCount + historyCount;
  
  // Calculate unique languages supported
  const uniqueLangsCount = 6; // fallback description

  return (
    <div id="org-stats-grid" className="grid grid-cols-2 lg:grid-cols-4 gap-4 animate-in fade-in slide-in-from-top-2 duration-300">
      
      {/* Stat 1: Documents Simplified */}
      <div id="stat-campaigns-card" className="bg-white border border-[#efe1d5] rounded-2xl p-4 shadow-2xs relative overflow-hidden group select-none">
        <div className="absolute top-0 right-0 w-16 h-16 bg-[#784d2b]/3 rounded-bl-full transition-all group-hover:scale-110" />
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-[#784d2b]/10 text-[#784d2b] rounded-lg">
            <FileText size={18} />
          </div>
          <span className="text-[10px] uppercase font-black tracking-wider text-[#7c6352]">Campaigns</span>
        </div>
        <p className="text-2xl font-black text-[#2d1b0f] mt-3">{totalCampaigns}</p>
        <p className="text-[9.5px] text-[#7c6352] mt-1 font-bold">Documents Simplified</p>
      </div>

      {/* Stat 2: Unique Languages Registered */}
      <div id="stat-languages-card" className="bg-white border border-[#efe1d5] rounded-2xl p-4 shadow-2xs relative overflow-hidden group select-none">
        <div className="absolute top-0 right-0 w-16 h-16 bg-[#337c80]/3 rounded-bl-full transition-all group-hover:scale-110" />
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-[#337c80]/10 text-[#337c80] rounded-lg">
            <Languages size={18} />
          </div>
          <span className="text-[10px] uppercase font-black tracking-wider text-[#7c6352]">Languages</span>
        </div>
        <p className="text-2xl font-black text-[#2d1b0f] mt-3">{uniqueLangsCount} Supported</p>
        <p className="text-[9.5px] text-[#7c6352] mt-1 font-bold">
          Yoruba, Hausa, Pidgin, Igbo & more
        </p>
      </div>

      {/* Stat 3: Folders Created */}
      <div id="stat-outreach-card" className="bg-white border border-[#efe1d5] rounded-2xl p-4 shadow-2xs relative overflow-hidden group select-none">
        <div className="absolute top-0 right-0 w-16 h-16 bg-amber-500/3 rounded-bl-full transition-all group-hover:scale-110" />
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-amber-500/10 text-amber-600 rounded-lg">
            <Folder size={18} />
          </div>
          <span className="text-[10px] uppercase font-black tracking-wider text-[#7c6352]">Folders</span>
        </div>
        <p className="text-2xl font-black text-[#2d1b0f] mt-3">{folders.length} Folders</p>
        <p className="text-[9.5px] text-[#7c6352] mt-1 font-bold">Grouping campaign handouts</p>
      </div>

      {/* Stat 4: Handouts Saved */}
      <div id="stat-distributed-card" className="bg-white border border-[#efe1d5] rounded-2xl p-4 shadow-2xs relative overflow-hidden group select-none">
        <div className="absolute top-0 right-0 w-16 h-16 bg-emerald-500/3 rounded-bl-full transition-all group-hover:scale-110" />
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-emerald-500/10 text-emerald-600 rounded-lg">
            <CheckCircle size={18} />
          </div>
          <span className="text-[10px] uppercase font-black tracking-wider text-[#7c6352]">Saved Handouts</span>
        </div>
        <p className="text-2xl font-black text-emerald-600 mt-3">{savedCount} Materials</p>
        <p className="text-[9.5px] text-[#7c6352] mt-1 font-bold">Total active compiled resources</p>
      </div>

    </div>
  );
}
