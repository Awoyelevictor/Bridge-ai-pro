import React from "react";
import { X, Trash2, Clock, Calendar, ArrowRight, ArrowLeftRight } from "lucide-react";
import { SlidingNumber } from "./animate-ui/primitives/texts/sliding-number.jsx";

export default function HistorySidebar({ isOpen, onClose, historyList, onLoadTask, onDeleteTask }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden select-none animate-fade-in font-sans">
      {/* Dark backdrop overlay click to close */}
      <div 
        onClick={onClose}
        className="absolute inset-0 bg-[#32221a]/50 backdrop-blur-xs transition-opacity duration-300"
      />

      <div className="absolute inset-y-0 right-0 max-w-sm w-full bg-white shadow-2xl flex flex-col z-10 border-l border-[#f2ebdf] animate-in slide-in-from-right duration-200">
        
        {/* Drawer Header */}
        <div className="p-4 border-b border-[#f2ebdf] flex items-center justify-between bg-[#fffdfb]">
          <div className="flex items-center gap-2 text-[#784d2b]">
            <Clock size={16} strokeWidth={2.5} />
            <h3 className="font-bold text-sm tracking-tight text-[#3c2512]">Task History Archive</h3>
            <span className="text-[10px] bg-[#784d2b]/10 px-1.5 py-0.5 rounded-full font-bold">
              <SlidingNumber value={historyList.length} />
            </span>
          </div>
          <button 
            onClick={onClose}
            className="p-1 px-1.5 border border-[#f2ebdf] bg-white rounded-lg hover:bg-[#faf6f0] text-[#784d2b] transition-all cursor-pointer"
          >
            <X size={15} />
          </button>
        </div>

        {/* Drawer List Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#faf9f6]/40">
          {historyList.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 opacity-60 mt-10">
              <Clock size={40} className="text-[#a77651]/40 mb-3 stroke-dasharray-[4,4] animate-spin" style={{ animationDuration: "12s" }} />
              <p className="text-xs font-semibold text-[#483324]/80">No saved history found</p>
              <p className="text-[10px] text-[#7c6352] mt-1 pr-4 pl-4 leading-relaxed">
                Your simplified versions will show up here automatically as you create them!
              </p>
            </div>
          ) : (
            historyList.map((item) => {
              const date = new Date(item.timestamp);
              const formattedTime = date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
              
              // Get snippet from initial text
              const snippet = item.text.length > 70 
                ? item.text.substring(0, 70) + "..." 
                : item.text;

              return (
                <div 
                  key={item.id}
                  className="bg-white border border-[#f2ebdf]/90 rounded-xl p-3.5 shadow-xs hover:shadow-sm hover:border-[#784d2b]/35 transition-all flex flex-col gap-2 relative group cursor-pointer"
                  onClick={() => {
                    onLoadTask(item);
                    onClose();
                  }}
                >
                  <div className="flex items-center justify-between pr-6">
                    {/* Time or date badge */}
                    <div className="flex items-center gap-1.5 text-[#e07a5f] bg-[#e07a5f]/10 px-2 py-0.5 rounded-md text-[9px] font-semibold">
                      <Calendar size={10} />
                      <span>{formattedTime}</span>
                    </div>

                    {/* Meta language/audience pill */}
                    <div className="flex items-center gap-1 text-[#784d2b] text-[8.5px] font-mono font-bold bg-[#784d2b]/5 px-1.5 py-0.5 rounded">
                      <span>{item.audience.split(" ")[0]}</span>
                      <ArrowLeftRight size={8} />
                      <span>{item.language}</span>
                    </div>
                  </div>

                  {/* Title of the output */}
                  <h4 className="font-semibold text-xs text-[#3c2512] group-hover:text-[#784d2b] transition-colors pr-2">
                    {item.result.visualPoster?.title || "Simplified Topic Summary"}
                  </h4>

                  {/* Snippet */}
                  <p className="text-[10.5px] text-[#7c6352] font-sans leading-relaxed pt-0.5 pr-2">
                    {snippet}
                  </p>

                  <div className="flex items-center justify-between mt-1 text-[10px] border-t border-[#f8f5ef] pt-2 text-[#784d2b]/80 font-medium">
                    <span className="flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                      <span>Reload Result</span>
                      <ArrowRight size={10} />
                    </span>
                  </div>

                  {/* Delete trace trigger button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation(); // Avoid loading the task
                      onDeleteTask(item.id);
                    }}
                    title="Delete Archive Record"
                    className="absolute top-2 right-2 p-1 bg-[#fff] hover:bg-[#ffebeb] text-[#7c6352] hover:text-[#d93838] border border-transparent hover:border-[#ffd6d6] rounded-md transition-all opacity-0 group-hover:opacity-100 cursor-pointer"
                  >
                    <Trash2 size={11} strokeWidth={2.5} />
                  </button>
                </div>
              );
            })
          )}
        </div>

        {/* Clear All action button drawer footer */}
        {historyList.length > 0 && (
          <div className="p-4 border-t border-[#f2ebdf] bg-[#fffdfa]">
            <button
              onClick={() => {
                if (window.confirm("Are you sure you want to delete all historical tasks from memory?")) {
                  historyList.forEach((it) => onDeleteTask(it.id));
                }
              }}
              className="w-full py-2 border border-[#ffe0e0] text-[#d93838] hover:bg-[#ffebeb] font-semibold text-xs rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5"
            >
              <Trash2 size={13} />
              <span>Clear All Archives</span>
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
