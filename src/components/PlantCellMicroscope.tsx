import React, { useState } from "react";
import { ZoomIn, ZoomOut, Info, ShieldAlert, Sparkles, Binary } from "lucide-react";

interface Organelle {
  id: string;
  name: string;
  function: string;
  facts: string;
  color: string;
  glowColor: string;
  svgPath: React.ReactNode; // SVG path or elements
  diagramX: number; // centered coordinate representing its callout placement
  diagramY: number;
}

export default function PlantCellMicroscope() {
  const [zoomLevel, setZoomLevel] = useState<"1x" | "10x" | "40x" | "100x">("1x");
  const [selectedOrganelle, setSelectedOrganelle] = useState<string>("cell-wall");
  const [hoveredOrganelle, setHoveredOrganelle] = useState<string | null>(null);

  const zoomFactors = {
    "1x": 1,
    "10x": 1.5,
    "40x": 2.2,
    "100x": 3.4,
  };

  const organelles: Record<string, Organelle> = {
    "cell-wall": {
      id: "cell-wall",
      name: "Cell Wall",
      function: "Provides structural support, rigidity, and protection against mechanical stress. Regulates cell growth and prevents osmotic lysis.",
      facts: "Composed mainly of cellulose microfibrils, hemicellulose, and pectin. Unlike animal cells, this outer shell keeps plants standing vertical without skeleton bones!",
      color: "border-emerald-700/85 text-emerald-800 dark:text-emerald-300",
      glowColor: "#0f766e",
      diagramX: 48,
      diagramY: 10,
      svgPath: (
        <polygon
          points="20,10 480,10 490,390 10,390"
          className="fill-transparent stroke-emerald-600 dark:stroke-emerald-500 transition-all cursor-pointer"
          strokeWidth="10"
          strokeLinejoin="round"
        />
      )
    },
    "cell-membrane": {
      id: "cell-membrane",
      name: "Cell Membrane (Plasma Membrane)",
      function: "A semi-permeable phospholipid bilayer that controls the influx and efflux of ions, cell signaling molecules, and metabolic products.",
      facts: "Pressed tightly against the cell wall due to high internal turgor pressure. This pressure holds up leaf stalks like hydrated hydraulic tubes!",
      color: "border-teal-500 text-teal-700 dark:text-teal-300",
      glowColor: "#14b8a6",
      diagramX: 47,
      diagramY: 14,
      svgPath: (
        <polygon
          points="25,15 475,15 485,385 15,385"
          className="fill-transparent stroke-rose-500/60 dark:stroke-rose-400/55 transition-all cursor-pointer"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
      )
    },
    "cytoplasm": {
      id: "cytoplasm",
      name: "Cytoplasm (Cytosol)",
      function: "The aqueous jelly-like interior housing all cellular components. Hosts glycolysis and acts as a dynamic medium for intracellular molecular diffusion.",
      facts: "Exhibits active streaming (cyclosis). Organelles slide along internal actin rails to accelerate nutrient distribution!",
      color: "border-lime-200 text-lime-800 dark:text-lime-300",
      glowColor: "#a3e635",
      diagramX: 85,
      diagramY: 80,
      svgPath: (
        <polygon
          points="28,18 472,18 482,382 18,382"
          className="fill-emerald-800/10 dark:fill-emerald-400/5 stroke-transparent transition-all pointer-events-none"
        />
      )
    },
    "nucleus": {
      id: "nucleus",
      name: "Nucleus",
      function: "The repository of genetic information. Coordinates replication, transcription, growth, and structural protein synthesis.",
      facts: "Bounded by a protective double lipid envelope studded with complex protein pores. DNA is stored safely as chromatin fibers wrapped around histones.",
      color: "border-indigo-500 text-indigo-700 dark:text-indigo-300",
      glowColor: "#6366f1",
      diagramX: 75,
      diagramY: 35,
      svgPath: (
        <g className="cursor-pointer">
          {/* Outer envelope */}
          <circle cx="360" cy="150" r="48" className="fill-indigo-900/30 stroke-indigo-500" strokeWidth="3" />
        </g>
      )
    },
    "nucleolus": {
      id: "nucleolus",
      name: "Nucleolus",
      function: "Densely packed non-membrane region inside the nucleus. Exclusively synthesizes ribosomal RNA (rRNA) and pre-assembles ribosomes.",
      facts: "Can occupy up to 25% of nuclear volume. Represents a highly active factory for translation complexes!",
      color: "border-purple-600 text-purple-700 dark:text-purple-300",
      glowColor: "#a855f7",
      diagramX: 74,
      diagramY: 37,
      svgPath: (
        <g className="cursor-pointer">
          {/* Inner dense core */}
          <circle cx="355" cy="145" r="16" className="fill-purple-600/80 stroke-purple-400" strokeWidth="1.5" />
        </g>
      )
    },
    "chloroplast": {
      id: "chloroplast",
      name: "Chloroplast",
      function: "The absolute engine of solar conversion. Hosts light-harvesting systems that turn water and carbon dioxide into chemical sugars via the Calvin Cycle.",
      facts: "Contains coin-like thylakoid stacks called grana swimming in stroma. Possesses independent circular DNA (cpDNA), supporting endosymbiotic theory!",
      color: "border-green-600 text-green-700 dark:text-green-300",
      glowColor: "#22c55e",
      diagramX: 18,
      diagramY: 55,
      svgPath: (
        <g className="cursor-pointer">
          {/* Chloroplast 1 - Left upper */}
          <ellipse cx="100" cy="80" rx="36" ry="20" transform="rotate(-15 100 80)" className="fill-green-900/40 stroke-green-500" strokeWidth="2.5" />
          <line x1="80" y1="80" x2="120" y2="80" className="stroke-green-400/60" strokeWidth="2" />
          <line x1="90" y1="75" x2="110" y2="75" className="stroke-green-400/60" strokeWidth="2" />
          <line x1="90" y1="85" x2="110" y2="85" className="stroke-green-400/60" strokeWidth="2" />

          {/* Chloroplast 2 - Left lower */}
          <ellipse cx="110" cy="300" rx="40" ry="22" transform="rotate(25 110 300)" className="fill-green-900/40 stroke-green-500" strokeWidth="2.5" />
          <line x1="90" y1="300" x2="130" y2="300" className="stroke-green-400/60" strokeWidth="2" />
          <line x1="100" y1="293" x2="120" y2="293" className="stroke-green-400/60" strokeWidth="2" />
          <line x1="100" y1="307" x2="120" y2="307" className="stroke-green-400/60" strokeWidth="2" />

          {/* Chloroplast 3 - Bottom right */}
          <ellipse cx="400" cy="320" rx="36" ry="18" transform="rotate(-30 400 320)" className="fill-green-900/40 stroke-green-500" strokeWidth="2.5" />
        </g>
      )
    },
    "large-central-vacuole": {
      id: "large-central-vacuole",
      name: "Large Central Vacuole",
      function: "Maintains optimal turgor pressure against the skeletal cell wall. Stores cellular waste products, water reserves, enzymes, and specialized pigments.",
      facts: "Surrounded by a dedicated single membrane called the tonoplast. Can swell to consume up to 90% of entire active cellular volume!",
      color: "border-sky-500 text-sky-700 dark:text-sky-300",
      glowColor: "#0ea5e9",
      diagramX: 43,
      diagramY: 50,
      svgPath: (
        <g className="cursor-pointer">
          <path
            d="M 140,150 Q 230,100 280,160 T 300,280 Q 220,380 150,300 Z"
            className="fill-sky-400/15 dark:fill-sky-500/10 stroke-sky-400"
            strokeWidth="3.5"
          />
        </g>
      )
    },
    "mitochondria": {
      id: "mitochondria",
      name: "Mitochondria",
      function: "Performs cellular respiration (aerobic phosphorylation), harvesting ATP energy currencies from cellular glucose molecules.",
      facts: "Double membrane structure—the highly folded inner membrane folds are called cristae, increasing the localized reaction surface area.",
      color: "border-amber-600 text-amber-700 dark:text-amber-300",
      glowColor: "#d97706",
      diagramX: 82,
      diagramY: 15,
      svgPath: (
        <g className="cursor-pointer">
          {/* Mitochondrion upper-right */}
          <ellipse cx="400" cy="65" rx="26" ry="14" transform="rotate(40 400 65)" className="fill-amber-900/30 stroke-amber-500" strokeWidth="2.5" />
          <path d="M 390,60 Q 400,75 410,65" className="fill-none stroke-amber-400" strokeWidth="1.5" />

          {/* Mitochondrion lower-left */}
          <ellipse cx="80" cy="190" rx="28" ry="15" transform="rotate(-50 80 190)" className="fill-amber-900/30 stroke-amber-500" strokeWidth="2.5" />
          <path d="M 72,185 Q 80,198 88,188" className="fill-none stroke-amber-400" strokeWidth="1.5" />
        </g>
      )
    },
    "ribosomes": {
      id: "ribosomes",
      name: "Ribosomes",
      function: "Translate mRNA genetic instruction transcripts into chains of active physical polypeptides.",
      facts: "Composed of two specialized ribonucleoprotein subunits (40S and 60S in eukaryotes). Swimming freely in cytoplasm or mounted on the Rough ER.",
      color: "border-gray-400 text-gray-700 dark:text-gray-300",
      glowColor: "#9ca3af",
      diagramX: 18,
      diagramY: 33,
      svgPath: (
        <g className="fill-gray-400 stroke-transparent pointer-events-none">
          {/* Free flowing ribosome dots */}
          <circle cx="150" cy="50" r="3" />
          <circle cx="155" cy="55" r="3" />
          <circle cx="145" cy="60" r="3" />
          <circle cx="210" cy="90" r="3" />
          <circle cx="280" cy="80" r="3" />
          <circle cx="340" cy="230" r="3" />
          <circle cx="350" cy="240" r="3" />
          <circle cx="430" cy="280" r="3" />
          <circle cx="435" cy="290" r="3" />
        </g>
      )
    },
    "golgi-apparatus": {
      id: "golgi-apparatus",
      name: "Golgi Apparatus",
      function: "Sorts, modifies, packages, and tags biosynthetic proteins and liposomes synthesized in the endoplasmic reticulum.",
      facts: "Consists of flattened dynamic disc membranes called cisternae. Synthesizes standard plant cell wall structures like non-cellulose pectins!",
      color: "border-purple-500 text-purple-700 dark:text-purple-300",
      glowColor: "#c084fc",
      diagramX: 84,
      diagramY: 62,
      svgPath: (
        <g className="cursor-pointer stroke-purple-500 fill-none" strokeWidth="3" strokeLinecap="round">
          {/* Stacked curves at bottom right */}
          <path d="M 370,240 Q 390,245 425,235" />
          <path d="M 372,248 Q 395,253 430,242" />
          <path d="M 374,256 Q 398,261 433,250" />
          <path d="M 378,264 Q 401,268 435,258" />
          {/* Small vesicles */}
          <circle cx="360" cy="242" r="3" className="fill-purple-500 stroke-none" />
          <circle cx="442" cy="250" r="3.5" className="fill-purple-500 stroke-none" />
        </g>
      )
    },
    "endoplasmic-reticulum": {
      id: "endoplasmic-reticulum",
      name: "Endoplasmic Reticulum (ER)",
      function: "An continuous series of folded membrane sheets. Rough ER (studded with ribosomes) synthesizes active proteins; Smooth ER regulates lipid synthesis and calcium homeostasis.",
      facts: "The ER membrane envelope is directly continuous with the double nuclear membrane outer layout, forming a seamless bio-highway system.",
      color: "border-yellow-600 text-yellow-700 dark:text-yellow-300",
      glowColor: "#d97706",
      diagramX: 68,
      diagramY: 22,
      svgPath: (
        <g className="cursor-pointer stroke-yellow-600/80 fill-none" strokeWidth="3.5" strokeLinecap="round">
          {/* Folded sheets flanking the Nucleus */}
          <path d="M 310,140 Q 300,120 315,100" />
          <path d="M 300,150 Q 285,130 295,110" />
          <path d="M 290,160 Q 270,140 280,120" />
          <path d="M 320,175 Q 315,195 330,210" />
          <path d="M 310,185 Q 295,205 315,220" />
          {/* Studded ribosome dots on Rough ER */}
          <circle cx="295" cy="120" r="1.5" className="fill-gray-400 stroke-none" />
          <circle cx="285" cy="140" r="1.5" className="fill-gray-400 stroke-none" />
          <circle cx="290" cy="130" r="1.5" className="fill-gray-400 stroke-none" />
          <circle cx="305" cy="110" r="1.5" className="fill-gray-400 stroke-none" />
        </g>
      )
    }
  };

  const getSubcellularIllustration = (id: string) => {
    // Generates highly detailed beautiful visual icons representing the specific selected organelle
    switch (id) {
      case "cell-wall":
        return (
          <svg viewBox="0 0 100 100" className="w-16 h-16 text-emerald-500">
            <rect x="10" y="10" width="80" height="80" rx="8" className="fill-emerald-500/10 stroke-emerald-500" strokeWidth="6" />
            <rect x="22" y="22" width="56" height="56" rx="4" className="fill-none stroke-rose-500/40" strokeWidth="2.5" />
            <line x1="50" y1="10" x2="50" y2="22" className="stroke-emerald-600" strokeWidth="2" />
            <line x1="10" y1="50" x2="22" y2="50" className="stroke-emerald-600" strokeWidth="2" />
          </svg>
        );
      case "cell-membrane":
        return (
          <svg viewBox="0 0 100 100" className="w-16 h-16">
            <circle cx="30" cy="50" r="6" className="fill-rose-500" />
            <circle cx="70" cy="50" r="6" className="fill-rose-500" />
            <line x1="30" y1="56" x2="30" y2="80" className="stroke-rose-400" strokeWidth="3" />
            <line x1="33" y1="56" x2="38" y2="78" className="stroke-rose-400" strokeWidth="2" />
            <line x1="70" y1="56" x2="70" y2="80" className="stroke-rose-400" strokeWidth="3" />
          </svg>
        );
      case "chloroplast":
        return (
          <svg viewBox="0 0 100 100" className="w-16 h-16 text-green-500">
            <ellipse cx="50" cy="50" rx="45" ry="25" className="fill-green-950/20 stroke-green-500" strokeWidth="3" />
            {/* Grana stacks */}
            <rect x="30" y="42" width="12" height="6" rx="1" className="fill-green-400" />
            <rect x="30" y="49" width="12" height="6" rx="1" className="fill-green-400" />
            <rect x="58" y="38" width="12" height="6" rx="1" className="fill-green-400" />
            <rect x="58" y="45" width="12" height="6" rx="1" className="fill-green-400" />
            <rect x="58" y="52" width="12" height="6" rx="1" className="fill-green-400" />
            <line x1="42" y1="46" x2="58" y2="46" className="stroke-green-300" strokeWidth="1.5" />
          </svg>
        );
      case "large-central-vacuole":
        return (
          <svg viewBox="0 0 100 100" className="w-16 h-16 text-sky-400">
            <circle cx="50" cy="50" r="40" className="fill-sky-400/20 stroke-sky-450" strokeWidth="4" strokeDasharray="4 2" />
            <path d="M 35,45 Q 45,35 60,42 T 70,60" className="fill-none stroke-white/40" strokeWidth="2" />
          </svg>
        );
      case "nucleus":
        return (
          <svg viewBox="0 0 100 100" className="w-16 h-16 text-indigo-500">
            <circle cx="50" cy="50" r="42" className="fill-indigo-950/20 stroke-indigo-500" strokeWidth="4" />
            <circle cx="42" cy="42" r="16" className="fill-purple-600/70 stroke-purple-400" strokeWidth="2" />
            {/* Threaded chromatin */}
            <path d="M 60,35 Q 75,55 58,68 T 35,68" className="fill-none stroke-indigo-300/60" strokeWidth="1.5" />
          </svg>
        );
      case "mitochondria":
        return (
          <svg viewBox="0 0 100 100" className="w-16 h-16 text-amber-500">
            <ellipse cx="50" cy="50" rx="44" ry="22" className="fill-amber-950/20 stroke-amber-500" strokeWidth="3.5" />
            {/* Cristae maze folds */}
            <path d="M 18,50 L 30,35 L 42,65 L 54,35 L 66,65 L 78,35 L 82,50" className="fill-none stroke-amber-400" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        );
      default:
        return (
          <svg viewBox="0 0 100 100" className="w-16 h-16 text-blue-500">
            <circle cx="50" cy="50" r="30" className="fill-blue-500/10 stroke-blue-500" strokeWidth="3" />
            <line x1="20" y1="50" x2="80" y2="50" className="stroke-blue-400" strokeWidth="2" />
            <line x1="50" y1="20" x2="50" y2="80" className="stroke-blue-400" strokeWidth="2" />
          </svg>
        );
    }
  };

  const currentOrg = organelles[selectedOrganelle] || organelles["cell-wall"];

  const handleSvgClick = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedOrganelle(id);
  };

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-xl transition-all duration-300" id="plant-cell-viewer-module">
      
      {/* Module Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-5 border-b border-slate-100 dark:border-slate-800">
        <div>
          <span className="text-[10px] uppercase font-mono bg-green-500/10 text-green-700 dark:text-green-300 px-3 py-1 rounded-full font-bold">
            Specimen Focus Module
          </span>
          <h2 className="text-2xl font-bold font-sans mt-2 text-slate-900 dark:text-white flex items-center space-x-2">
            <span>Plant Cell Sandbox (Eukaryote Lab)</span>
          </h2>
          <p className="text-slate-500 mt-1 dark:text-slate-400 text-sm">
            Investigate botanical mechanics. Expand physical scales (1x to 100x) to witness organelle assemblies.
          </p>
        </div>

        {/* Zoom Wheel Selector */}
        <div className="flex items-center space-x-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl max-w-fit">
          <span className="text-[10px] font-bold font-mono text-slate-400 px-2">Objective Lens:</span>
          {(["1x", "10x", "40x", "100x"] as const).map((lvl) => (
            <button
              key={lvl}
              onClick={() => {
                setZoomLevel(lvl);
                // Trigger alerts based on selection
              }}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg cursor-pointer transition-all ${
                zoomLevel === lvl
                  ? "bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-200 shadow-sm"
                  : "text-slate-500 dark:text-slate-400 hover:text-slate-800 hover:bg-slate-200/50"
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>
      </div>

      {/* Main Sandbox Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Left sandbox Interactive Stage (7 cols) */}
        <div className="lg:col-span-7 flex flex-col items-center justify-between bg-slate-50 dark:bg-slate-950/80 rounded-2xl p-5 border border-slate-100 dark:border-slate-900 relative overflow-hidden min-h-[350px] md:min-h-[480px]">
          
          {/* Microscope reticle layers */}
          <div className="absolute inset-0 pointer-events-none border border-slate-300/20 dark:border-slate-800/20 rounded-2xl z-10"></div>
          <div className="absolute h-full w-[1px] left-1/2 bg-slate-400/5 dark:bg-white/5 pointer-events-none z-15" />
          <div className="absolute w-full h-[1px] top-1/2 bg-slate-400/5 dark:bg-white/5 pointer-events-none z-15" />
          <div className="absolute h-[90%] aspect-square border border-slate-400/5 dark:border-white/5 rounded-full pointer-events-none z-15" />

          {/* Interactive Cell SVG Canvas Wrapper */}
          <div className="w-full max-w-[480px] h-full flex items-center justify-center relative overflow-hidden my-auto py-4">
            
            <div
              className="relative w-full aspect-square transition-all duration-300 ease-out select-none"
              style={{
                transform: `scale(${zoomFactors[zoomLevel]})`,
                filter: zoomLevel === "100x" ? "contrast(1.08) saturate(1.1)" : "none",
              }}
            >
              <svg
                viewBox="0 0 500 400"
                className="w-full h-full transition-all duration-200"
                onClick={() => setSelectedOrganelle("cell-wall")}
              >
                {/* 1. Cytoplasm fill behind everything */}
                {organelles["cytoplasm"].svgPath}

                {/* 2. Large Central Vacuole */}
                <g 
                  onClick={(e) => handleSvgClick("large-central-vacuole", e)}
                  onMouseEnter={() => setHoveredOrganelle("large-central-vacuole")}
                  onMouseLeave={() => setHoveredOrganelle(null)}
                  className="transition-all hover:opacity-100"
                  style={{ opacity: selectedOrganelle === "large-central-vacuole" ? 1 : hoveredOrganelle === "large-central-vacuole" ? 0.95 : 0.8 }}
                >
                  {organelles["large-central-vacuole"].svgPath}
                </g>

                {/* 3. Mitochondria */}
                <g
                  onClick={(e) => handleSvgClick("mitochondria", e)}
                  onMouseEnter={() => setHoveredOrganelle("mitochondria")}
                  onMouseLeave={() => setHoveredOrganelle(null)}
                  className="transition-all"
                  style={{ opacity: selectedOrganelle === "mitochondria" ? 1 : hoveredOrganelle === "mitochondria" ? 0.95 : 0.8 }}
                >
                  {organelles["mitochondria"].svgPath}
                </g>

                {/* 4. Endoplasmic Reticulum wrapping the nuclear sphere */}
                <g
                  onClick={(e) => handleSvgClick("endoplasmic-reticulum", e)}
                  onMouseEnter={() => setHoveredOrganelle("endoplasmic-reticulum")}
                  onMouseLeave={() => setHoveredOrganelle(null)}
                  className="transition-all"
                  style={{ opacity: selectedOrganelle === "endoplasmic-reticulum" ? 1 : hoveredOrganelle === "endoplasmic-reticulum" ? 0.95 : 0.8 }}
                >
                  {organelles["endoplasmic-reticulum"].svgPath}
                </g>

                {/* 5. Nucleus with envelope */}
                <g
                  onClick={(e) => handleSvgClick("nucleus", e)}
                  onMouseEnter={() => setHoveredOrganelle("nucleus")}
                  onMouseLeave={() => setHoveredOrganelle(null)}
                  className="transition-all"
                  style={{ opacity: selectedOrganelle === "nucleus" || selectedOrganelle === "nucleolus" ? 1 : hoveredOrganelle === "nucleus" ? 0.95 : 0.8 }}
                >
                  {organelles["nucleus"].svgPath}
                </g>

                {/* 6. Nucleolus inside the Nucleus */}
                <g
                  onClick={(e) => handleSvgClick("nucleolus", e)}
                  onMouseEnter={() => setHoveredOrganelle("nucleolus")}
                  onMouseLeave={() => setHoveredOrganelle(null)}
                  className="transition-all"
                  style={{ opacity: selectedOrganelle === "nucleolus" ? 1 : hoveredOrganelle === "nucleolus" ? 0.95 : 0.8 }}
                >
                  {organelles["nucleolus"].svgPath}
                </g>

                {/* 7. Chloroplast units */}
                <g
                  onClick={(e) => handleSvgClick("chloroplast", e)}
                  onMouseEnter={() => setHoveredOrganelle("chloroplast")}
                  onMouseLeave={() => setHoveredOrganelle(null)}
                  className="transition-all"
                  style={{ opacity: selectedOrganelle === "chloroplast" ? 1 : hoveredOrganelle === "chloroplast" ? 0.95 : 0.8 }}
                >
                  {organelles["chloroplast"].svgPath}
                </g>

                {/* 8. Golgi complex body */}
                <g
                  onClick={(e) => handleSvgClick("golgi-apparatus", e)}
                  onMouseEnter={() => setHoveredOrganelle("golgi-apparatus")}
                  onMouseLeave={() => setHoveredOrganelle(null)}
                  className="transition-all"
                  style={{ opacity: selectedOrganelle === "golgi-apparatus" ? 1 : hoveredOrganelle === "golgi-apparatus" ? 0.95 : 0.8 }}
                >
                  {organelles["golgi-apparatus"].svgPath}
                </g>

                {/* 9. Ribosomes scattered in Cytoplasm */}
                {organelles["ribosomes"].svgPath}

                {/* 10. Cell Membrane border */}
                <g
                  onClick={(e) => handleSvgClick("cell-membrane", e)}
                  className="transition-all"
                >
                  {organelles["cell-membrane"].svgPath}
                </g>

                {/* 11. Cellulose rigid Cell Wall (outermost border) */}
                <g
                  onClick={(e) => handleSvgClick("cell-wall", e)}
                  className="transition-all"
                >
                  {organelles["cell-wall"].svgPath}
                </g>

              </svg>

              {/* Animated HUD Overlay Pins - Visible and responsive when not fully zoomed */}
              {Object.values(organelles).map((item) => {
                const isActive = selectedOrganelle === item.id;
                const isHovered = hoveredOrganelle === item.id;

                return (
                  <button
                    key={item.id}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedOrganelle(item.id);
                    }}
                    className={`absolute rounded-full px-2 py-0.5 text-[9px] font-bold font-sans border shadow-md transition-all z-20 ${
                      isActive
                        ? "bg-blue-600 border-white text-white scale-110 ring-4 ring-blue-500/35"
                        : isHovered
                        ? "bg-slate-800 border-slate-600 text-white scale-105"
                        : "bg-white/95 border-slate-200 text-slate-700 dark:bg-slate-800/90 dark:border-slate-700 dark:text-slate-300"
                    }`}
                    style={{
                      left: `${item.diagramX}%`,
                      top: `${item.diagramY}%`,
                      transform: `translate(-51%, -50%) scale(${isActive ? 1.05 : 0.9})`,
                      display: zoomLevel === "100x" && !isActive ? "none" : "block",
                    }}
                  >
                    {item.name}
                  </button>
                );
              })}

            </div>

          </div>

          {/* Scale ratio badge bar */}
          <div className="w-full flex items-center justify-between text-[10px] font-mono text-slate-400 dark:text-slate-500 z-10 border-t border-slate-100 dark:border-slate-900 pt-3">
            <span className="flex items-center space-x-1">
              <Binary className="h-3 w-3" />
              <span>FOV Focus: {selectedOrganelle ? currentOrg.name : "Cell Wall"}</span>
            </span>
            <span>Digital scale equivalent: {zoomLevel === "1x" ? "Ø 120 µm" : zoomLevel === "10x" ? "Ø 60 µm" : zoomLevel === "40x" ? "Ø 15 µm" : "Ø 4 µm"}</span>
          </div>

        </div>

        {/* Right Detail HUD (5 cols) */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
          
          <div className="bg-slate-50/50 dark:bg-slate-800/40 p-5 rounded-2xl border border-slate-150 dark:border-slate-800/80 space-y-4">
            
            {/* Visual Header */}
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-white dark:bg-slate-800 shadow rounded-xl shrink-0">
                {getSubcellularIllustration(currentOrg.id)}
              </div>
              <div>
                <span className="text-[10px] font-bold font-mono tracking-wider text-emerald-600 uppercase">Subcellular Target Detail</span>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-0.5">{currentOrg.name}</h3>
              </div>
            </div>

            {/* Main Functional description */}
            <div className="space-y-3">
              <div>
                <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Biological Function</h4>
                <p className="text-xs text-slate-700 dark:text-slate-300 mt-1 leading-relaxed">
                  {currentOrg.function}
                </p>
              </div>

              <div className="p-3.5 bg-yellow-500/5 dark:bg-yellow-400/5 border border-yellow-500/10 rounded-xl">
                <h4 className="text-[11px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-500 flex items-center space-x-1.5">
                  <Sparkles className="h-3 w-3" />
                  <span>Interesting Micro-discovery Fact</span>
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                  {currentOrg.facts}
                </p>
              </div>
            </div>

          </div>

          {/* Quick interactive sidebar checklist */}
          <div className="bg-blue-50/50 dark:bg-blue-950/20 p-4 border border-blue-500/10 rounded-xl space-y-3">
            <h4 className="text-xs font-bold text-blue-800 dark:text-blue-400 flex items-center space-x-1.5">
              <Info className="h-3.5 w-3.5" />
              <span>Plant Lab Curriculum Tasks</span>
            </h4>
            <div className="text-[11px] text-slate-600 dark:text-slate-300 space-y-2">
              <div className="flex items-center space-x-2">
                <span className={`h-4 w-4 rounded-full flex items-center justify-center text-[9px] font-bold ${zoomLevel === "100x" ? "bg-emerald-600 text-white" : "bg-slate-200 dark:bg-slate-700"}`}>1</span>
                <span>Zoom up to <strong>100x magnification</strong> to reveal micro-structures.</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className={`h-4 w-4 rounded-full flex items-center justify-center text-[9px] font-bold ${selectedOrganelle === "chloroplast" ? "bg-emerald-600 text-white" : "bg-slate-200 dark:bg-slate-700"}`}>2</span>
                <span>Select <strong>Chloroplast</strong> to study solar Calvin grana structures.</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className={`h-4 w-4 rounded-full flex items-center justify-center text-[9px] font-bold ${selectedOrganelle === "large-central-vacuole" ? "bg-emerald-600 text-white" : "bg-slate-200 dark:bg-slate-700"}`}>3</span>
                <span>Click the <strong>Large Central Vacuole</strong> inside to analyze tonoplast turgor.</span>
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
