import React, { useState } from "react";
import { MicroscopeImage, MicroscopeType, AnnotationPoint } from "../types";
import { Info, HelpCircle, Eye, RefreshCw, ZoomIn, Target, Calendar } from "lucide-react";

interface InteractiveViewerProps {
  images: MicroscopeImage[];
  onExplainImage: (image: MicroscopeImage) => void;
  onToggleSaved: (image: MicroscopeImage) => void;
  savedIds: string[];
}

export default function InteractiveViewer({
  images,
  onExplainImage,
  onToggleSaved,
  savedIds
}: InteractiveViewerProps) {
  const [selectedTech, setSelectedTech] = useState<MicroscopeType | 'All'>('All');
  const [activeImage, setActiveImage] = useState<MicroscopeImage | null>(images[0] || null);
  const [digitalZoom, setDigitalZoom] = useState<number>(100); // percentage 100-200
  const [focusLevel, setFocusLevel] = useState<number>(3); // 0 (blurry) to 10 (perfect)
  const [hoveredAnnotation, setHoveredAnnotation] = useState<AnnotationPoint | null>(null);

  const filterOptions: (MicroscopeType | 'All')[] = [
    'All',
    'Brightfield Microscopy',
    'Fluorescence Microscopy',
    'Confocal Microscopy',
    'Phase Contrast Microscopy',
    'SEM (Scanning Electron Microscopy)',
    'TEM (Transmission Electron Microscopy)'
  ];

  const filteredImages = selectedTech === 'All' 
    ? images 
    : images.filter(img => img.microscope_type === selectedTech);

  const selectImage = (image: MicroscopeImage) => {
    setActiveImage(image);
    setDigitalZoom(100);
    setFocusLevel(4); // Reset with light blur for interaction challenge
  };

  const isSaved = (id: string) => savedIds.includes(id);

  // Compute CSS blur based on focus slider. 0 focus level = blur(10px), 10 focus level = blur(0px)
  const getBlurStyle = () => {
    const deviation = Math.abs(10 - focusLevel);
    if (deviation <= 1) return 'blur(0px)';
    return `blur(${deviation * 0.8}px)`;
  };

  return (
    <div className="py-6 transition-all duration-250 animate-fade-in" id="microscopy-atlas-section">
      
      {/* Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center space-x-2">
            <span className="h-6 w-1.5 bg-blue-600 rounded-full"></span>
            <span>Real Micrograph Exploration</span>
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Toggle staining techniques and investigate real intracellular ultrastructure.
          </p>
        </div>

        {/* Saved Count Indicator */}
        <div className="text-xs text-slate-400 dark:text-slate-500 font-mono">
          Showing {filteredImages.length} specimen samples
        </div>
      </div>

      {/* Microscope Filter System Header */}
      <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 dark:bg-slate-800/80 rounded-xl mb-6 overflow-x-auto">
        {filterOptions.map((tech) => (
          <button
            key={tech}
            onClick={() => setSelectedTech(tech)}
            className={`px-3.5 py-2 text-xs font-medium rounded-lg whitespace-nowrap transition-all cursor-pointer ${
              selectedTech === tech
                ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-200 shadow-sm font-semibold'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-white/40 dark:hover:bg-slate-700/50'
            }`}
          >
            {tech === 'All' ? 'All Techniques' : tech.replace(' Microscopy', '')}
          </button>
        ))}
      </div>

      {/* Main Sandbox Interactive Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Side: Microscope view (8 cols) */}
        <div className="lg:col-span-8 space-y-4">
          {activeImage ? (
            <div className="bg-slate-900 rounded-2xl border border-slate-800 shadow-2xl overflow-hidden relative">
              
              {/* Microscope Specimen Viewport */}
              <div className="relative h-[280px] md:h-[450px] overflow-hidden bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-900 via-black to-neutral-950 flex items-center justify-center">
                
                {/* Microscope circular reticle layout */}
                <div className="absolute inset-0 pointer-events-none border-4 border-slate-950 rounded-2xl z-20"></div>
                <div className="absolute h-full w-[1px] left-1/2 bg-white/5 pointer-events-none z-10" />
                <div className="absolute w-full h-[1px] top-1/2 bg-white/5 pointer-events-none z-10" />
                <div className="absolute h-4/5 aspect-square border border-white/5 rounded-full pointer-events-none z-10" />
                <div className="absolute h-2/5 aspect-square border border-white/10 rounded-full pointer-events-none z-10" />

                {/* Actual micro-photo representation */}
                <div 
                  className="w-full h-full relative transition-transform duration-200 flex items-center justify-center cursor-crosshair select-none"
                  style={{
                    transform: `scale(${digitalZoom / 100})`,
                    filter: getBlurStyle()
                  }}
                >
                  <img
                    src={activeImage.image_url}
                    alt={activeImage.title}
                    className="w-full h-full object-cover opacity-85 transition-opacity"
                    referrerPolicy="no-referrer"
                  />

                  {/* Stains glow effect overlays for fluorescent and confocal images */}
                  {(activeImage.microscope_type === "Fluorescence Microscopy" || activeImage.microscope_type === "Confocal Microscopy") && (
                    <div className="absolute inset-0 bg-blue-500/5 mix-blend-screen pointer-events-none animate-pulse" />
                  )}

                  {/* Overlaid Annotation hot points */}
                  {focusLevel >= 8 && activeImage.annotations?.map((marker) => (
                    <button
                      key={marker.id}
                      onMouseEnter={() => setHoveredAnnotation(marker)}
                      onMouseLeave={() => setHoveredAnnotation(null)}
                      type="button"
                      className="absolute w-6 h-6 rounded-full bg-blue-600/95 border-2 border-white flex items-center justify-center text-white text-[10px] font-bold shadow-lg shadow-blue-500/50 hover:scale-125 transition-transform"
                      style={{ left: `${marker.x}%`, top: `${marker.y}%` }}
                    >
                      <Target className="h-3 w-3 text-white pointer-events-none" />
                    </button>
                  ))}
                </div>

                {/* Blur Focus Instruction Shield */}
                {focusLevel < 8 && (
                  <div className="absolute inset-x-0 bottom-6 mx-auto w-fit px-4 py-2 bg-black/85 backdrop-blur border border-red-500/20 rounded-full text-center z-10 animate-pulse">
                    <span className="text-xs text-red-400 font-semibold flex items-center space-x-1.5 justify-center">
                      <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                      <span>Adjust focus slider below for labels</span>
                    </span>
                  </div>
                )}

                {/* Floating Annotation popover details */}
                {hoveredAnnotation && (
                  <div className="absolute top-4 left-4 right-4 bg-slate-950/95 backdrop-blur border border-blue-500/30 p-3 rounded-xl z-30 transition-all shadow-xl max-w-sm animate-fade-in text-left">
                    <h5 className="text-xs font-bold text-blue-400 uppercase tracking-wider">{hoveredAnnotation.label}</h5>
                    <p className="text-[11px] text-slate-300 mt-1 leading-relaxed">{hoveredAnnotation.description}</p>
                  </div>
                )}

                {/* Top-Right specs tag */}
                <div className="absolute top-3 right-3 bg-black/80 backdrop-blur border border-slate-700 px-2.5 py-1 rounded-md text-[10px] font-mono text-blue-300 z-10 flex items-center space-x-1">
                  <span className="h-1.5 w-1.5 bg-emerald-500 rounded-full animate-ping"></span>
                  <span>Mag: {activeImage.magnification}</span>
                </div>

                {/* Bottom-Left Image Title indicator */}
                <div className="absolute bottom-3 left-3 bg-black/80 backdrop-blur border border-slate-800 p-2.5 rounded-lg text-left z-10 max-w-[80%] hidden sm:block">
                  <h4 className="text-xs font-bold text-white tracking-wide truncate">{activeImage.title}</h4>
                  <p className="text-[10px] text-slate-400 mt-0.5 font-mono">{activeImage.microscope_type}</p>
                </div>
              </div>

              {/* Console controls (Digital slider + focus adjustment) */}
              <div className="bg-slate-950 border-t border-slate-800 p-4 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                
                {/* Simulated Focus Wheel */}
                <div className="md:col-span-5 flex items-center space-x-3">
                  <span className="text-[10px] font-bold font-mono text-slate-400 uppercase tracking-wider min-w-[70px]">Focus Control</span>
                  <input
                    type="range"
                    min="0"
                    max="10"
                    step="1"
                    value={focusLevel}
                    onChange={(e) => setFocusLevel(Number(e.target.value))}
                    className="w-full accent-blue-500 bg-slate-800 rounded-lg appearance-none h-1.5 cursor-pointer"
                  />
                  <span className="text-[10px] font-mono text-slate-300 font-bold w-6 text-right">
                    {focusLevel === 10 ? 'MAX' : `${focusLevel * 10}%`}
                  </span>
                </div>

                {/* Zoom Wheel */}
                <div className="md:col-span-5 flex items-center space-x-3">
                  <span className="text-[10px] font-bold font-mono text-slate-400 uppercase tracking-wider min-w-[70px]">Digital Zoom</span>
                  <input
                    type="range"
                    min="100"
                    max="200"
                    step="5"
                    value={digitalZoom}
                    onChange={(e) => setDigitalZoom(Number(e.target.value))}
                    className="w-full accent-indigo-500 bg-slate-800 rounded-lg appearance-none h-1.5 cursor-pointer"
                  />
                  <span className="text-[10px] font-mono text-slate-300 font-bold w-12 text-right">
                    {digitalZoom}%
                  </span>
                </div>

                {/* Explore Modal trigger */}
                <div className="md:col-span-2 flex justify-end">
                  <button
                    onClick={() => onExplainImage(activeImage)}
                    className="w-full md:w-auto px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold flex items-center justify-center space-x-1 cursor-pointer transition-all shadow-md"
                  >
                    <span>Explain Specimen</span>
                  </button>
                </div>

              </div>

            </div>
          ) : (
            <div className="h-[280px] bg-slate-100 dark:bg-slate-800/40 rounded-2xl flex items-center justify-center border border-dashed border-slate-300">
              <span className="text-sm text-slate-500">No specimen images match selected microscope technology filter.</span>
            </div>
          )}

          {/* Quick interactive guide alert */}
          <div className="bg-blue-500/10 dark:bg-blue-400/5 border border-blue-500/20 rounded-xl p-3 flex items-start space-x-3">
            <Info className="h-5 w-5 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
            <div className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
              <span className="font-bold text-blue-800 dark:text-blue-400">Interactive Student Task:</span> Hover over target markers (only visible above 80% focus accuracy) to read diagnostic labels of key organelles like the <strong>Nucleus</strong>, <strong>Soma</strong>, and <strong>Cytoskeleton</strong> networks.
            </div>
          </div>
        </div>

        {/* Right Side: Micrograph Thumbnail Navigator & Specs (4 cols) */}
        <div className="lg:col-span-4 space-y-4">
          
          {/* Microscope Tech details */}
          {activeImage && (
            <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-4 rounded-xl shadow-sm">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-3">Specimen Ledger</h3>
              
              <div className="space-y-2.5 text-xs font-mono">
                <div className="flex justify-between py-1 border-b border-slate-100 dark:border-slate-700/60 pb-1.5">
                  <span className="text-slate-500">Active Stain:</span>
                  <span className="text-slate-800 dark:text-slate-200 text-right max-w-[180px] font-sans truncate" title={activeImage.stain_used}>{activeImage.stain_used}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-100 dark:border-slate-700/60 pb-1.5">
                  <span className="text-slate-500">Microscope:</span>
                  <span className="text-emerald-600 dark:text-emerald-400">{activeImage.microscope_type}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-100 dark:border-slate-700/60 pb-1.5">
                  <span className="text-slate-500">Magnification:</span>
                  <span className="text-indigo-600 dark:text-indigo-400 text-right font-bold">{activeImage.magnification}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-100 dark:border-slate-700/70 pb-1.5">
                  <span className="text-slate-500">Source:</span>
                  <span className="text-slate-800 dark:text-slate-200 text-right max-w-[180px] font-sans truncate" title={activeImage.source}>{activeImage.source}</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-slate-500">Uploaded:</span>
                  <span className="text-slate-600 dark:text-slate-400 flex items-center space-x-1">
                    <Calendar className="h-3 w-3" />
                    <span>{activeImage.date_uploaded}</span>
                  </span>
                </div>
              </div>

              {/* Toggle Bookmark button inside layout */}
              <button
                type="button"
                onClick={() => onToggleSaved(activeImage)}
                className={`w-full mt-4 py-2 rounded-lg text-xs font-semibold cursor-pointer transition-colors text-center border ${
                  isSaved(activeImage.id)
                    ? 'bg-amber-50 dark:bg-amber-950/20 text-amber-700 border-amber-300'
                    : 'bg-slate-50 dark:bg-slate-700/50 hover:bg-slate-100 text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white border-slate-200 dark:border-slate-700'
                }`}
              >
                {isSaved(activeImage.id) ? '★ Bookmarked in My Bio Collection' : '☆ Save Specimen to My Bio'}
              </button>
            </div>
          )}

          {/* Micrograph thumbnails scroll container */}
          <div className="bg-slate-50 dark:bg-slate-800/40 p-4 border border-slate-200 dark:border-slate-700 rounded-xl">
            <h3 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-3">Micrograph Directory ({filteredImages.length})</h3>
            
            <div className="grid grid-cols-2 lg:grid-cols-1 gap-2.5 max-h-[280px] overflow-y-auto pr-1">
              {filteredImages.map((img) => (
                <div
                  key={img.id}
                  onClick={() => selectImage(img)}
                  className={`p-2 rounded-lg border-2 cursor-pointer relative group transition-all flex items-center space-x-2 bg-white dark:bg-slate-800 ${
                    activeImage?.id === img.id
                      ? 'border-blue-600 dark:border-blue-400 ring-2 ring-blue-500/20'
                      : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
                  }`}
                >
                  <img
                    src={img.image_url}
                    alt={img.title}
                    className="w-10 h-10 rounded object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="overflow-hidden">
                    <h5 className="text-[11px] font-bold text-slate-800 dark:text-slate-200 truncate pr-2">{img.title}</h5>
                    <p className="text-[9px] text-slate-500 mt-0.5 truncate">{img.microscope_type.replace(' Microscopy', '')}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
