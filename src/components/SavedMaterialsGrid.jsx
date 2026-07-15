import React, { useState } from "react";
import { Printer, Share2, FileText, Calendar, Folder, Plus, Trash2, FolderPlus } from "lucide-react";

export default function SavedMaterialsGrid({ 
  announcementsList = [], 
  foldersList = [], 
  onCreateFolder, 
  onDeleteFolder, 
  onDeleteMaterial,
  onSelectFlyer, 
  triggerToast 
}) {
  const [selectedFolderId, setSelectedFolderId] = useState("all"); // 'all', 'unassigned', or specific folderId
  const [newFolderNameInput, setNewFolderNameInput] = useState("");
  const [isCreatingFolderInline, setIsCreatingFolderInline] = useState(false);

  const handleCopyCode = (ann) => {
    const text = `Dial *384*24# and enter code ${ann.accessCode} to hear "${ann.title}" read aloud in native ${ann.primaryLanguage}.`;
    navigator.clipboard.writeText(text);
    triggerToast(`Copied offline access code instruction for ${ann.title}!`);
  };

  const handleInlineCreateFolder = async (e) => {
    e.preventDefault();
    if (!newFolderNameInput.trim()) return;
    const folderId = await onCreateFolder(newFolderNameInput);
    if (folderId) {
      setNewFolderNameInput("");
      setIsCreatingFolderInline(false);
      setSelectedFolderId(folderId); // auto-select newly created folder
    }
  };

  // Filter materials based on selected folder
  const filteredMaterials = announcementsList.filter((ann) => {
    if (selectedFolderId === "all") return true;
    if (selectedFolderId === "unassigned") return !ann.folderId;
    return ann.folderId === selectedFolderId;
  });

  // Calculate count for each folder
  const getMaterialCount = (folderId) => {
    if (folderId === "all") return announcementsList.length;
    if (folderId === "unassigned") return announcementsList.filter(ann => !ann.folderId).length;
    return announcementsList.filter(ann => ann.folderId === folderId).length;
  };

  return (
    <div id="saved-materials-section" className="space-y-6 select-none text-left">
      {/* Header with Title and Create Folder Button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#f2ebdf] pb-4">
        <div>
          <h3 className="font-sans font-black text-base text-[#2d1b0f] flex items-center gap-2">
            <Folder size={18} className="text-amber-500 fill-amber-500/10" />
            <span>Campaign folders & materials archive</span>
          </h3>
          <p className="text-[11px] text-[#7c6352] font-semibold">
            Organise and access compiled offline handouts, translations, and SMS audio campaigns
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsCreatingFolderInline(!isCreatingFolderInline)}
          className="self-start sm:self-center py-2 px-3.5 bg-[#784d2b] hover:bg-[#633f23] text-white font-extrabold text-xs rounded-xl transition-all shadow-xs flex items-center gap-1.5 cursor-pointer active:scale-95"
        >
          <FolderPlus size={14} />
          <span>{isCreatingFolderInline ? "Cancel Folder" : "New Folder"}</span>
        </button>
      </div>

      {/* Inline Folder Creation Form */}
      {isCreatingFolderInline && (
        <form 
          onSubmit={handleInlineCreateFolder}
          className="bg-[#fcfaf7] border border-[#f0e2d5] rounded-2xl p-4 flex flex-col sm:flex-row gap-3 items-end sm:items-center animate-in slide-in-from-top-2 duration-200"
        >
          <div className="flex-1 space-y-1 w-full">
            <label className="block text-[10px] font-black text-[#7c6352] uppercase tracking-wider">
              Create Outreach Campaign Folder
            </label>
            <input
              type="text"
              required
              value={newFolderNameInput}
              onChange={(e) => setNewFolderNameInput(e.target.value)}
              placeholder="e.g. Malaria Outreach, Vaccine Seminar, Crop Nutrition..."
              className="w-full p-2.5 bg-white border border-[#efe1d5] rounded-xl text-xs text-[#211611] outline-none focus:border-[#784d2b] font-semibold"
            />
          </div>
          <button
            type="submit"
            className="w-full sm:w-auto py-2.5 px-5 bg-[#337c80] hover:bg-[#275d61] text-white font-black text-xs rounded-xl shadow-xs cursor-pointer transition-all active:scale-95 flex items-center justify-center gap-1.5"
          >
            <Plus size={14} />
            <span>Create Folder</span>
          </button>
        </form>
      )}

      {/* Folder Chips / Horizontal Navigation */}
      <div className="space-y-2">
        <span className="text-[10px] font-black text-[#7c6352] uppercase tracking-wider">
          Filter by Campaign Folder
        </span>
        <div className="flex flex-wrap gap-2">
          {/* All Folder */}
          <button
            type="button"
            onClick={() => setSelectedFolderId("all")}
            className={`py-2 px-3 rounded-xl font-bold text-xs transition-all flex items-center gap-2 border cursor-pointer active:scale-95 ${selectedFolderId === "all" ? "bg-[#784d2b] text-white border-[#784d2b] shadow-2xs" : "bg-white text-[#7c6352] border-[#efe1d5] hover:border-[#784d2b]/30"}`}
          >
            <FileText size={13} />
            <span>All Materials</span>
            <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${selectedFolderId === "all" ? "bg-white/25 text-white" : "bg-gray-100 text-gray-500"}`}>
              {getMaterialCount("all")}
            </span>
          </button>

          {/* Unassigned Folder */}
          <button
            type="button"
            onClick={() => setSelectedFolderId("unassigned")}
            className={`py-2 px-3 rounded-xl font-bold text-xs transition-all flex items-center gap-2 border cursor-pointer active:scale-95 ${selectedFolderId === "unassigned" ? "bg-[#784d2b] text-white border-[#784d2b] shadow-2xs" : "bg-white text-[#7c6352] border-[#efe1d5] hover:border-[#784d2b]/30"}`}
          >
            <Folder size={13} />
            <span>Unassigned Handouts</span>
            <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${selectedFolderId === "unassigned" ? "bg-white/25 text-white" : "bg-gray-100 text-gray-500"}`}>
              {getMaterialCount("unassigned")}
            </span>
          </button>

          {/* Custom Folders */}
          {foldersList.map((f) => {
            const isSelected = selectedFolderId === f.id;
            return (
              <div 
                key={f.id}
                className={`flex items-center rounded-xl border transition-all overflow-hidden ${isSelected ? "bg-[#784d2b] border-[#784d2b] text-white shadow-2xs" : "bg-white border-[#efe1d5] text-[#7c6352] hover:border-[#784d2b]/30"}`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedFolderId(f.id)}
                  className="py-2 pl-3 pr-2 font-bold text-xs flex items-center gap-1.5 cursor-pointer active:scale-95"
                >
                  <Folder size={13} className={isSelected ? "text-white" : "text-amber-500 fill-amber-500/15"} />
                  <span>{f.name}</span>
                  <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${isSelected ? "bg-white/25 text-white" : "bg-amber-100 text-[#784d2b]"}`}>
                    {getMaterialCount(f.id)}
                  </span>
                </button>
                <button
                  type="button"
                  title={`Delete folder "${f.name}"`}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (confirm(`Are you sure you want to delete the folder "${f.name}"? Handouts inside will not be deleted but will become unassigned.`)) {
                      onDeleteFolder(f.id);
                      if (selectedFolderId === f.id) {
                        setSelectedFolderId("all");
                      }
                    }
                  }}
                  className={`py-2 px-2.5 border-l h-full flex items-center justify-center transition-colors cursor-pointer hover:bg-red-50 hover:text-red-600 ${isSelected ? "border-white/10 hover:bg-red-900/45 text-white/80" : "border-[#efe1d5]"}`}
                >
                  <Trash2 size={11} />
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Materials List Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredMaterials.length === 0 ? (
          <div className="col-span-1 md:col-span-2 bg-[#fdfbf7]/50 border border-dashed border-[#efe1d5] rounded-3xl p-10 text-center space-y-2 select-none">
            <div className="w-12 h-12 bg-[#efe1d5]/40 rounded-full flex items-center justify-center mx-auto text-[#7c6352]">
              <FileText size={20} />
            </div>
            <h4 className="font-sans font-bold text-xs text-[#2d1b0f]">No materials found inside this filter</h4>
            <p className="text-[10.5px] text-[#7c6352] max-w-sm mx-auto leading-relaxed">
              Compile simplified translations using Gemini above and save them to this campaign folder.
            </p>
          </div>
        ) : (
          filteredMaterials.map((ann) => (
            <div
              key={ann.id}
              className="bg-white border border-[#efe1d5] rounded-2xl p-4 flex flex-col justify-between gap-4 hover:border-[#784d2b]/30 hover:shadow-xs transition-all animate-in fade-in duration-200"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[9px] uppercase font-mono font-black px-2 py-0.5 rounded-full bg-[#784d2b]/5 text-[#784d2b]">
                      {ann.primaryLanguage}
                    </span>
                    {ann.folderName && (
                      <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-700 flex items-center gap-0.5">
                        <Folder size={8} className="fill-amber-500/10" />
                        {ann.folderName}
                      </span>
                    )}
                  </div>
                  <span className="text-[9px] font-mono font-bold text-gray-400">
                    Code: {ann.accessCode}
                  </span>
                </div>
                
                <h4 className="font-sans font-extrabold text-xs text-[#2d1b0f] line-clamp-1">{ann.title}</h4>
                <p className="text-[10.5px] text-[#7c6352] line-clamp-2 leading-relaxed">
                  {ann.translated || ann.simple}
                </p>
              </div>

              <div className="border-t border-[#f2ebdf] pt-3 flex items-center justify-between gap-2 flex-wrap">
                <span className="text-[9px] text-gray-400 font-semibold flex items-center gap-1">
                  <Calendar size={11} />
                  {new Date(ann.timestamp).toLocaleDateString()}
                </span>
                
                <div className="flex gap-1.5 items-center">
                  <button
                    type="button"
                    onClick={() => onSelectFlyer(ann)}
                    className="py-1 px-2 border border-[#efe1d5] text-[#784d2b] hover:bg-[#faf6f0] font-bold text-[10px] rounded-lg cursor-pointer flex items-center gap-1 shrink-0"
                  >
                    <Printer size={12} />
                    <span>Print Flyer</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCopyCode(ann)}
                    className="py-1 px-2 bg-[#784d2b]/5 hover:bg-[#784d2b]/10 text-[#784d2b] font-bold text-[10px] rounded-lg cursor-pointer flex items-center gap-1 shrink-0"
                  >
                    <Share2 size={12} />
                    <span>Get Code</span>
                  </button>
                  <button
                    type="button"
                    title="Delete Handout"
                    onClick={() => {
                      if (confirm(`Are you sure you want to delete "${ann.title}" permanently?`)) {
                        onDeleteMaterial(ann.id);
                      }
                    }}
                    className="p-1 text-gray-400 hover:text-red-500 rounded-lg transition-colors cursor-pointer"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
