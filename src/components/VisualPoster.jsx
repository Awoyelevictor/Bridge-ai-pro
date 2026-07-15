import React, { useState } from "react";
import { Download, Copy, Info, Sun, Cloud, Droplet, Zap, Shield, Brain, Heart, Globe, Book, Leaf, Star, Play, Settings, Check, Activity, AlertCircle, User, Users, Database, ArrowRight, Volume2, Sparkles, HelpCircle, FileText } from "lucide-react";

// Robust map of icon strings to Lucide components
const iconMap = {
  "sun": Sun,
  "cloud": Cloud,
  "droplet": Droplet,
  "zap": Zap,
  "shield": Shield,
  "brain": Brain,
  "heart": Heart,
  "globe": Globe,
  "book": Book,
  "leaf": Leaf,
  "star": Star,
  "play": Play,
  "info": Info,
  "settings": Settings,
  "check": Check,
  "activity": Activity,
  "alert-circle": AlertCircle,
  "user": User,
  "users": Users,
  "database": Database,
  "arrow-right": ArrowRight
};

export default function VisualPoster({ posterData }) {
  const [activeTab, setActiveTab] = useState("storyboard"); // "storyboard" or "network"
  const [hoveredNode, setHoveredNode] = useState(null);
  const [copySuccess, setCopySuccess] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(null);

  if (!posterData) return null;

  const { title, description, nodes = [], connections = [] } = posterData;

  // Local Voice Aloud Synthesizer for low-literacy/illiterate assistance
  const handleSpeakText = (nodeId, textToSpeak) => {
    if (!textToSpeak) return;
    
    try {
      if (!window.speechSynthesis) {
        alert("Your device does not support reading aloud.");
        return;
      }

      // If already speaking, stop
      if (isPlayingAudio === nodeId) {
        window.speechSynthesis.cancel();
        setIsPlayingAudio(null);
        return;
      }

      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(textToSpeak);
      
      // Look for a friendly regional/english voice
      const voices = window.speechSynthesis.getVoices();
      const idealVoice = voices.find(v => v.lang.startsWith("en") && v.name.includes("Google")) || voices[0];
      if (idealVoice) {
        utterance.voice = idealVoice;
      }

      utterance.rate = 0.9; // Friendly, paced voice speed for clarity
      utterance.onstart = () => setIsPlayingAudio(nodeId);
      utterance.onend = () => setIsPlayingAudio(null);
      utterance.onerror = () => setIsPlayingAudio(null);

      window.speechSynthesis.speak(utterance);
    } catch (err) {
      console.warn("Read aloud failed:", err);
      setIsPlayingAudio(null);
    }
  };

  // Canvas size coordinates for SVG Network
  const width = 550;
  const height = 420;

  // Map coordinates from 0-100 relative to our absolute SVG dimensions
  const getCoords = (node) => {
    const x = (node.x / 100) * width;
    // Keep padding from edges
    const paddedX = Math.max(50, Math.min(width - 50, x));
    const y = (node.y / 100) * height;
    const paddedY = Math.max(50, Math.min(height - 50, y));
    return { x: paddedX, y: paddedY };
  };

  // Create an object map for fast node lookup
  const nodeMap = {};
  nodes.forEach(n => {
    nodeMap[n.id] = { ...n, ...getCoords(n) };
  });

  // Handle Download SVG directly from browser
  const handleDownloadSVG = () => {
    const svgElement = document.getElementById("bridge-vector-svg");
    if (!svgElement) return;

    const serializer = new XMLSerializer();
    const svgString = serializer.serializeToString(svgElement);
    const blob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement("a");
    link.href = url;
    link.download = `${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-poster.svg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // Copy Data JSON to Clipboard
  const handleCopyCode = () => {
    navigator.clipboard.writeText(JSON.stringify(posterData, null, 2));
    setCopySuccess(true);
    setTimeout(() => setCopySuccess(false), 2000);
  };

  // Safe color/metaphor matching for illiterate storyboard presentation
  const getStoryboardMeta = (nodeType, label) => {
    const text = (label || "").toLowerCase();
    
    // Default Fallback
    let colorClass = "from-[#fdfcf7] to-[#f5f1e6] border-[#e6dcce]";
    let textClass = "text-[#6b523b]";
    let tagClass = "bg-[#f2ebd9] text-[#784d2b]";
    let safetyColor = "border-l-4 border-l-[#d48d28]";
    let safetyLabel = "⚠️ Review Step";
    let iconColor = "#d48d28";
    let statusBg = "bg-[#fcf9f2]";

    if (nodeType === "input") {
      colorClass = "from-[#fcfcfa] to-[#faf7f0] border-[#ebe2ce]";
      textClass = "text-[#523d24]";
      tagClass = "bg-[#fbf4e2] text-[#c2841b]";
      safetyColor = "border-l-4 border-l-[#d48d28]";
      safetyLabel = "ℹ️ Start Here (Input)";
      iconColor = "#d48d28";
      statusBg = "bg-[#fdf9ee]";
    } else if (nodeType === "process") {
      colorClass = "from-[#f6fbfb] to-[#edf6f7] border-[#cfe2e3]";
      textClass = "text-[#1e4c4f]";
      tagClass = "bg-[#e5f4f5] text-[#2c7578]";
      safetyColor = "border-l-4 border-l-[#2c7578]";
      safetyLabel = "⚙️ Process & Verify";
      iconColor = "#2c7578";
      statusBg = "bg-[#f0fafb]";
    } else if (nodeType === "output" || text.includes("safe") || text.includes("approval")) {
      colorClass = "from-[#f7faf6] to-[#ecf5eb] border-[#d1e4ce]";
      textClass = "text-[#23451b]";
      tagClass = "bg-[#e6f3e4] text-[#2c701f]";
      safetyColor = "border-l-4 border-l-[#3a802d]";
      safetyLabel = "🟢 SAFE TO PROCEED";
      iconColor = "#3a802d";
      statusBg = "bg-[#f3faf1]";
    } else if (nodeType === "center" || nodeType === "important" || text.includes("warning") || text.includes("interest") || text.includes("danger") || text.includes("scam")) {
      colorClass = "from-[#fffbfb] to-[#fdeee9] border-[#f4cfc5]";
      textClass = "text-[#7d2e1c]";
      tagClass = "bg-[#fde9e2] text-[#bd3a1c]";
      safetyColor = "border-l-4 border-l-[#bd3a1c]";
      safetyLabel = "🔴 EXTREME WARNING";
      iconColor = "#bd3a1c";
      statusBg = "bg-[#fff5f2]";
    }

    return { colorClass, textClass, tagClass, safetyColor, safetyLabel, iconColor, statusBg };
  };

  return (
    <div id="visual-poster-container" className="bg-[#fcfbf7] border border-[#f2ebdf] rounded-2xl p-4 sm:p-5 shadow-xs transition-all hover:shadow-sm flex flex-col h-full">
      
      {/* Header controls inside the Poster Panel */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 pb-3 border-b border-[#f3eccf]/40">
        <div className="flex items-center gap-2">
          <div className="bg-[#784d2b]/10 text-[#784d2b] p-1.5 rounded-lg">
            <span className="font-semibold text-xs tracking-wider uppercase font-mono">Visual Poster Panel</span>
          </div>
        </div>
        
        {/* Toggle between Low-Literacy Storyboard and Tech Diagram */}
        <div className="flex items-center gap-1.5 bg-[#f5f1e6] p-1 rounded-xl self-start sm:self-auto border border-[#eadaaf]/20">
          <button
            onClick={() => setActiveTab("storyboard")}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeTab === "storyboard" 
                ? "bg-[#784d2b] text-white shadow-xs" 
                : "text-[#7c6352] hover:bg-[#ebdcb9]/40"
            }`}
          >
            <Sparkles size={13} />
            <span>🌾 Farmer Storyboard</span>
          </button>
          
          <button
            onClick={() => setActiveTab("network")}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeTab === "network" 
                ? "bg-[#784d2b] text-white shadow-xs" 
                : "text-[#7c6352] hover:bg-[#ebdcb9]/40"
            }`}
          >
            <Activity size={13} />
            <span>📊 Process Flow Map</span>
          </button>
        </div>

        <div className="flex items-center gap-2 self-end sm:self-auto">
          <button
            onClick={handleCopyCode}
            title="Copy Poster JSON Data"
            className="p-1.5 px-2.5 rounded-lg border border-[#f2ebdf] bg-white text-xs hover:bg-[#fcfbf9] text-[#784d2b] flex items-center gap-1 transition-all active:scale-95"
          >
            <Copy size={13} />
            <span className="hidden sm:inline">JSON</span>
          </button>
          
          <button
            onClick={handleDownloadSVG}
            disabled={activeTab !== "network"}
            title="Download Vector Poster (Available in Process Flow view)"
            className={`p-1.5 px-2.5 rounded-lg text-xs flex items-center gap-1 transition-all active:scale-95 ${
              activeTab === "network" 
                ? "bg-[#784d2b] text-white hover:bg-[#633f23]" 
                : "bg-gray-100 text-gray-400 cursor-not-allowed border border-gray-200"
            }`}
          >
            <Download size={13} />
            <span>Save SVG</span>
          </button>
        </div>
      </div>

      {/* Main header labels */}
      <div className="text-center mb-4">
        <h3 className="font-sans font-black text-xl text-[#3c2512] tracking-tight">{title}</h3>
        <p className="text-xs sm:text-sm text-[#7c6352] mt-0.5 font-medium">{description}</p>
      </div>

      {/* DYNAMIC MODE VIEWER */}
      {activeTab === "storyboard" ? (
        /* ==================== LOW LITERACY FARMER STORYBOARD MODE ==================== */
        <div className="flex-grow flex flex-col gap-4">
          
          {/* Quick Dialect Helper Warning */}
          <div className="bg-[#fff9eb] border border-[#f5eccb] p-3 rounded-xl flex items-start gap-2.5 text-left shadow-2xs select-none">
            <Volume2 size={18} className="text-[#d48d28] shrink-0 mt-0.5 animate-bounce" />
            <div>
              <p className="text-xs font-black text-[#5c4015]">📢 Farmer Audio & Visual Helper Active!</p>
              <p className="text-[11px] text-[#7c6352] mt-0.5 leading-normal font-medium">
                We've decoded the terms into step-by-step visual scenes. Tap the <strong className="text-[#a77651]">🔊 Listen</strong> buttons on any card to hear the translated warning explained aloud.
              </p>
            </div>
          </div>

          {/* Sequential Comic-Strip Story Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-grow">
            {nodes.map((node, index) => {
              const IconComponent = iconMap[node.icon.toLowerCase()] || Info;
              const meta = getStoryboardMeta(node.type, node.label);
              const isSpeaking = isPlayingAudio === node.id;

              return (
                <div
                  key={node.id}
                  className={`bg-gradient-to-br ${meta.colorClass} border rounded-2xl p-4 text-left shadow-2xs relative flex flex-col justify-between transition-all hover:scale-[1.01] duration-200 ${meta.safetyColor}`}
                >
                  <div>
                    {/* Header bar of comic strip */}
                    <div className="flex items-center justify-between gap-2 mb-2.5 border-b border-black/5 pb-2">
                      <div className="flex items-center gap-1.5">
                        <span className="w-6 h-6 rounded-full bg-[#784d2b] text-white flex items-center justify-center font-mono text-xs font-black shadow-3xs">
                          {index + 1}
                        </span>
                        <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded tracking-wider ${meta.tagClass}`}>
                          {meta.safetyLabel}
                        </span>
                      </div>

                      {/* Large prominent Read Aloud Speaker for illiterate users */}
                      <button
                        onClick={() => handleSpeakText(node.id, `${node.label}. ${node.description}`)}
                        className={`p-1.5 px-3 rounded-full flex items-center gap-1.5 text-[10px] font-bold tracking-wide transition-all ${
                          isSpeaking 
                            ? "bg-[#bd3a1c] text-white animate-pulse" 
                            : "bg-white hover:bg-gray-100 text-[#784d2b] border border-[#ebdcb9]/40 shadow-3xs active:scale-95"
                        }`}
                      >
                        <Volume2 size={12} className={isSpeaking ? "animate-bounce" : ""} />
                        <span>{isSpeaking ? "Speaking..." : "Listen"}</span>
                      </button>
                    </div>

                    {/* Graphic illustration placeholder box inside the comic step */}
                    <div className={`p-3.5 rounded-xl ${meta.statusBg} border border-dashed border-black/5 flex items-center gap-3.5 mb-3`}>
                      <div className="p-3 rounded-full bg-white shadow-3xs border border-black/5 shrink-0">
                        <IconComponent color={meta.iconColor} size={28} strokeWidth={2.5} />
                      </div>
                      <div>
                        <h4 className={`text-sm font-black tracking-tight leading-snug ${meta.textClass}`}>
                          {node.label}
                        </h4>
                        <p className="text-[10px] text-gray-500 font-semibold uppercase tracking-wider mt-0.5">
                          {node.type === "input" ? "Farmer spoken record" : node.type === "center" ? "Audit flag alert" : "Safety Instruction"}
                        </p>
                      </div>
                    </div>

                    {/* Narrative story text explained */}
                    <p className="text-xs text-[#5c4a3c] font-medium leading-relaxed">
                      {node.description || "No specific details logged for this stage."}
                    </p>
                  </div>

                  {/* Footnote matching safety status */}
                  <div className="mt-4 pt-2.5 border-t border-black/5 flex items-center justify-between text-[10px]">
                    <span className="text-gray-400 font-bold">STAGE {index + 1}</span>
                    <span className={`font-black ${meta.textClass}`}>
                      {node.type === "output" ? "✅ Good to Go" : node.type === "important" || node.type === "center" ? "❌ Stop & Double Check" : "📋 Verify Info"}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Quick guide list summary */}
          <div className="bg-[#fcfbf9] border border-[#f2ebdf] p-4 rounded-xl text-left select-none">
            <h4 className="text-xs font-black text-[#3c2512] uppercase tracking-wide mb-2 flex items-center gap-1.5">
              <Check size={14} className="text-[#3a802d]" />
              Quick Rural Safety Checklist (Gbagbọ)
            </h4>
            <ul className="text-xs text-[#7c6352] space-y-2 font-medium">
              <li className="flex items-start gap-1.5">
                <span className="text-[#3a802d] font-black shrink-0">✔</span>
                <span>Do not pay any individual upfront money to secure a farm input loan.</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-[#3a802d] font-black shrink-0">✔</span>
                <span>Compound Interest (15% monthly) means the debt grows very fast. Repay within 30 days to save your collateral assets!</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-[#bd3a1c] font-black shrink-0">⚠️</span>
                <span>Always ask the cooperative worker to press the <strong>🔊 Play Voice</strong> buttons on this screen to explain in Yoruba, Hausa, or Igbo dialects.</span>
              </li>
            </ul>
          </div>

        </div>
      ) : (
        /* ==================== INTERACTIVE PROCESS FLOW MAP MODE ==================== */
        <div className="flex-grow flex flex-col">
          {/* Responsive SVG wrapper */}
          <div className="relative flex-grow bg-[#fffdfa] border border-[#f8f5ee] rounded-xl overflow-hidden min-h-[340px] flex items-center justify-center p-2 shadow-inner">
            <svg
              id="bridge-vector-svg"
              viewBox={`0 0 ${width} ${height}`}
              className="w-full h-full max-h-[380px]"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Custom vector background grids */}
              <defs>
                <pattern id="light-grid" width="30" height="30" patternUnits="userSpaceOnUse">
                  <circle cx="15" cy="15" r="1" fill="#ede6db" opacity="0.8" />
                </pattern>
                {/* Elegant glowing drop shadows */}
                <filter id="node-shadow" x="-20%" y="-20%" width="140%" height="140%">
                  <feDropShadow dx="0" dy="4" stdDeviation="5" floodColor="#784d2b" floodOpacity="0.08" />
                </filter>
                
                {/* Custom SVG arrow marker */}
                <marker
                  id="arrow-marker"
                  viewBox="0 0 10 10"
                  refX="16" // Stand off the target node's border
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#a77651" />
                </marker>
              </defs>

              {/* Grid background */}
              <rect width="100%" height="100%" fill="url(#light-grid)" rx="8" />

              {/* --- Drawing connection paths --- */}
              {connections.map((conn, index) => {
                const start = nodeMap[conn.from];
                const end = nodeMap[conn.to];
                if (!start || !end) return null;

                // Highlight connection if one of its terminal nodes is hovered
                const isHighlighted = hoveredNode === conn.from || hoveredNode === conn.to;
                const hasNoHover = hoveredNode === null;

                // Quadratic curve control point to make lines slightly elegant and non-overlapping
                const midX = (start.x + end.x) / 2;
                const midY = (start.y + end.y) / 2;
                
                // Push middle point slightly depending on orientation to curve
                const diffX = end.x - start.x;
                const diffY = end.y - start.y;
                const dist = Math.sqrt(diffX*diffX + diffY*diffY);
                
                // Perpendicular offset for curved vectors
                const offsetDist = dist * 0.08;
                const normalX = -diffY / dist;
                const normalY = diffX / dist;
                
                const ctrlX = midX + normalX * offsetDist;
                const ctrlY = midY + normalY * offsetDist;

                // Coordinates for text label placement (the vertex peak of the curve)
                const textX = 0.25 * start.x + 0.5 * ctrlX + 0.25 * end.x;
                const textY = 0.25 * start.y + 0.5 * ctrlY + 0.25 * end.y;

                return (
                  <g key={`conn-${index}`} className="transition-all duration-300">
                    {/* Visual back-path (glow) */}
                    <path
                      d={`M ${start.x} ${start.y} Q ${ctrlX} ${ctrlY} ${end.x} ${end.y}`}
                      fill="none"
                      stroke={isHighlighted ? "#784d2b" : "#ede6db"}
                      strokeWidth={isHighlighted ? 6 : 2}
                      className="transition-all duration-200"
                      opacity={isHighlighted ? 0.25 : 0.0}
                    />
                    
                    {/* Main line path */}
                    <path
                      d={`M ${start.x} ${start.y} Q ${ctrlX} ${ctrlY} ${end.x} ${end.y}`}
                      fill="none"
                      stroke={isHighlighted ? "#784d2b" : hasNoHover ? "#b19782" : "#efe6db"}
                      strokeWidth={isHighlighted ? 2.5 : 1.5}
                      strokeDasharray={conn.label === "temporary" || conn.label === "optional" ? "4,4" : "none"}
                      markerEnd="url(#arrow-marker)"
                      className="transition-all duration-200"
                      opacity={isHighlighted || hasNoHover ? 1 : 0.4}
                    />

                    {/* Connection label helper text */}
                    {conn.label && (
                      <g opacity={isHighlighted || hasNoHover ? 1 : 0.3} className="transition-all duration-200">
                        <rect
                          x={textX - (conn.label.length * 3.5) - 4}
                          y={textY - 7}
                          width={conn.label.length * 7 + 8}
                          height="14"
                          rx="3"
                          fill="#fffdfa"
                          stroke={isHighlighted ? "#cfa27e" : "#f1ebd9"}
                          strokeWidth="0.8"
                        />
                        <text
                          x={textX}
                          y={textY + 3.5}
                          textAnchor="middle"
                          fill={isHighlighted ? "#784d2b" : "#7c6352"}
                          fontSize="9"
                          fontWeight={isHighlighted ? "bold" : "normal"}
                          className="select-none font-sans"
                        >
                          {conn.label}
                        </text>
                      </g>
                    )}
                  </g>
                );
              })}

              {/* --- Drawing node visual blocks --- */}
              {nodes.map((node) => {
                const pos = nodeMap[node.id];
                if (!pos) return null;

                const isHovered = hoveredNode === node.id;
                const hasNoHover = hoveredNode === null;
                const IconComponent = iconMap[node.icon.toLowerCase()] || Info;

                // Pick color styling based on the node's type
                let bgColor = "#ffffff";
                let borderColor = "#f2ebdf";
                let iconBg = "#f7f1e7";
                let iconColor = "#784d2b";
                let labelColor = "#3c2512";

                if (node.type === "input") {
                  bgColor = "#fcf9f2";
                  borderColor = "#ebdfcc";
                  iconBg = "#fef8e7";
                  iconColor = "#d48d28";
                } else if (node.type === "process") {
                  bgColor = "#fafcfc";
                  borderColor = "#dce7e8";
                  iconBg = "#ebf7f7";
                  iconColor = "#337c80";
                } else if (node.type === "output") {
                  bgColor = "#f2f8f1";
                  borderColor = "#e3ebd7";
                  iconBg = "#e6f2e4";
                  iconColor = "#2c5222";
                } else if (node.type === "center" || node.type === "important") {
                  bgColor = "#fdf3f0";
                  borderColor = "#f7ded6";
                  iconBg = "#fdeae3";
                  iconColor = "#b84f33";
                }

                return (
                  <g
                    key={node.id}
                    transform={`translate(${pos.x}, ${pos.y})`}
                    onMouseEnter={() => setHoveredNode(node.id)}
                    onMouseLeave={() => setHoveredNode(null)}
                    onClick={() => handleSpeakText(node.id, node.label + ". " + node.description)}
                    className="cursor-pointer transition-transform duration-300"
                    filter="url(#node-shadow)"
                    opacity={isHovered || hasNoHover ? 1 : 0.5}
                  >
                    {/* Glowing Outer circular ring as touch targets & visual anchor */}
                    <circle
                      cx="0"
                      cy="0"
                      r={isHovered ? 26 : 22}
                      fill={bgColor}
                      stroke={isHovered ? iconColor : borderColor}
                      strokeWidth={isHovered ? 2.5 : 1.5}
                      className="transition-all duration-200"
                    />

                    {/* Inner Icon Circle background */}
                    <circle
                      cx="0"
                      cy="0"
                      r={isHovered ? 18 : 15}
                      fill={iconBg}
                      className="transition-all duration-200"
                    />

                    {/* Drawn icon element */}
                    <g transform="translate(-8, -8) scale(0.65)" className="pointer-events-none text-current">
                      <IconComponent color={iconColor} size={24} strokeWidth={2.5} />
                    </g>

                    {/* Primary Card Title label background block for crisp rendering */}
                    <g transform="translate(0, 32)">
                      <rect
                        x={-(node.label.length * 3.5) - 6}
                        y="-10"
                        width={node.label.length * 7 + 12}
                        height="18"
                        rx="4"
                        fill={isHovered ? "#fffdf8" : bgColor}
                        stroke={isHovered ? iconColor : borderColor}
                        strokeWidth="1"
                        className="transition-all duration-200"
                      />
                      <text
                        textAnchor="middle"
                        fill={isHovered ? iconColor : labelColor}
                        fontSize="10"
                        fontWeight={isHovered ? "bold" : "500"}
                        className="font-sans select-none"
                      >
                        {node.label}
                      </text>
                    </g>

                    {/* Description subtag beneath the node title */}
                    {node.description && (
                      <text
                        x="0"
                        y="48"
                        textAnchor="middle"
                        fill="#7c6352"
                        fontSize="8"
                        opacity={isHovered ? 1 : 0.75}
                        className="font-sans select-none pointer-events-none"
                      >
                        {node.description}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>

            {/* Floating tooltip displaying details on hovering a node */}
            {hoveredNode && nodeMap[hoveredNode] && (
              <div className="absolute bottom-3 left-3 right-3 bg-[#32221a]/95 text-white p-2.5 rounded-lg text-left shadow-lg border border-white/10 select-none animate-in fade-in slide-in-from-bottom-2 duration-150 backdrop-blur-xs flex items-start gap-2 max-w-full">
                <Info size={15} className="text-[#ecd2b0] shrink-0 mt-0.5" />
                <div>
                  <p className="font-sans text-xs font-semibold text-[#ecd2b0]">
                    {nodeMap[hoveredNode].label} <span className="text-[10px] uppercase tracking-wide bg-white/10 px-1 rounded ml-1 text-white/80">{nodeMap[hoveredNode].type}</span>
                  </p>
                  {nodeMap[hoveredNode].description ? (
                    <p className="font-sans text-[10px] text-white/90 mt-0.5">{nodeMap[hoveredNode].description}</p>
                  ) : (
                    <p className="font-sans text-[10px] text-white/60 mt-0.5">Active component of the visual breakdown process flow.</p>
                  )}
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center justify-center gap-1.5 text-center text-[11px] text-[#7c6352] bg-[#f8f5ee] py-1.5 px-3 rounded-lg border border-[#f1efe9]/80 mt-3 select-none">
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#337c80] animate-pulse"></span>
            <span>Interactive Diagram: Tap any component to read its details aloud.</span>
          </div>

          {/* Process key legend */}
          <div className="mt-4 border-t border-[#f3eccf]/40 pt-4 text-left select-none">
            <div className="grid grid-cols-2 gap-2 text-[10.5px]">
              <div className="flex items-center gap-2 p-2 rounded-xl bg-[#fcf9f2] border border-[#ebdfcc]">
                <span className="w-2.5 h-2.5 rounded-full bg-[#d48d28] shrink-0"></span>
                <div>
                  <p className="font-extrabold text-[#5c4015] leading-none">Input</p>
                  <p className="text-[9px] text-[#7c6352] mt-0.5">Raw user context.</p>
                </div>
              </div>
              <div className="flex items-center gap-2 p-2 rounded-xl bg-[#fafcfc] border border-[#dce7e8]">
                <span className="w-2.5 h-2.5 rounded-full bg-[#337c80] shrink-0"></span>
                <div>
                  <p className="font-extrabold text-[#1e4e52] leading-none">Process</p>
                  <p className="text-[9px] text-[#7c6352] mt-0.5">Automated safety audit.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
