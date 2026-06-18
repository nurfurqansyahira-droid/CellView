import React, { useState } from "react";
import { MicroscopeImage, MicroscopeType } from "../types";
import { Info, HelpCircle, Columns, RefreshCw, ZoomIn, Scaling } from "lucide-react";

interface CompareModeProps {
  images: MicroscopeImage[];
}

export default function CompareMode({ images }: CompareModeProps) {
  // We can group images by cell_id to compare different techniques of the same cell!
  const availableComparisons = [
    {
      id: 'neuron-comparison',
      cellName: 'Motor Neuron Struct',
      leftImageId: 'neuron-fluorescence',
      rightImageId: 'neuron-sem',
      insight: 'Fluorescence exposes map arrays (microtubules, soma boundaries) via light wavelengths, whereas high-vacuum SEM displays the incredible 3D physical landscape of axon cables landing on soma wall structures.'
    },
    {
      id: 'rbc-comparison',
      cellName: 'Red Blood Cell (Erythrocyte)',
      leftImageId: 'rbc-brightfield',
      rightImageId: 'rbc-sem',
      insight: 'Brightfield light transmission shows a hematology Wright-Giemsa stained blood cell smear. SEM displays the pristine 3D mechanical meshwork of fibrin fibers physical locking nodes trapping biconcave blood discs during clotting.'
    },
    {
      id: 'cancer-comparison',
      cellName: 'Carcinoma Cell Contrast',
      leftImageId: 'macrophage-confocal', // Using macrophage active crawl vs cancer cells
      rightImageId: 'cancer-sem',
      insight: 'Confocal laser scans deliver sharp multi-colored fluorescence slicing inside cells (highlighting lysosome cores). SEM captures surface topography mapping Filopodia anchors and blebbing.'
    }
  ];

  const [activeCompareIdx, setActiveCompareIdx] = useState<number>(0);
  const activeComp = availableComparisons[activeCompareIdx];

  const leftImage = images.find(img => img.id === activeComp.leftImageId);
  const rightImage = images.find(img => img.id === activeComp.rightImageId);

  // Synchronized zoom
  const [syncZoom, setSyncZoom] = useState<number>(100);

  return (
    <div className="py-6 duration-200 animate-fade-in" id="compare-tech-section">
      
      {/* Title */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center space-x-2">
          <Columns className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
          <span>Comparative Microscopy Bench</span>
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Simultaneously compare structure morphologies under different physical microscope configurations.
        </p>
      </div>

      {/* Selector pills */}
      <div className="flex flex-wrap items-center gap-2 mb-6 p-1.5 bg-slate-100 dark:bg-slate-800 rounded-xl w-fit">
        {availableComparisons.map((comp, idx) => (
          <button
            key={comp.id}
            onClick={() => {
              setActiveCompareIdx(idx);
              setSyncZoom(100);
            }}
            className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
              activeCompareIdx === idx
                ? 'bg-white dark:bg-slate-750 text-indigo-600 dark:text-indigo-300 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:bg-white/40 dark:hover:bg-slate-700/50'
            }`}
          >
            {comp.cellName}
          </button>
        ))}
      </div>

      {/* Main Compare Workspace */}
      {leftImage && rightImage ? (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Left spec panel */}
            <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl overflow-hidden shadow-md flex flex-col">
              
              {/* Header */}
              <div className="bg-slate-50 dark:bg-slate-800/80 px-4 py-3 border-b border-slate-200 dark:border-slate-700/80 flex justify-between items-center">
                <div>
                  <h3 className="text-xs font-bold font-mono text-slate-400 dark:text-slate-500 uppercase tracking-widest">Left Specimen Frame</h3>
                  <p className="text-sm font-bold text-slate-800 dark:text-white mt-0.5">{leftImage.title}</p>
                </div>
                <span className="px-2.5 py-1 bg-amber-500/10 text-amber-700 dark:bg-amber-400/5 dark:text-amber-300 text-[10px] font-bold font-mono rounded">
                  {leftImage.microscope_type.replace(' Microscopy', '')}
                </span>
              </div>

              {/* Viewport */}
              <div className="relative h-[240px] md:h-[350px] bg-slate-950 flex items-center justify-center overflow-hidden">
                <img
                  src={leftImage.image_url}
                  alt={leftImage.title}
                  className="w-full h-full object-cover opacity-85 transition-transform duration-200"
                  style={{ transform: `scale(${syncZoom / 100})` }}
                  referrerPolicy="no-referrer"
                />
                
                {/* Floating details overlay */}
                <div className="absolute bottom-3 left-3 right-3 bg-black/85 backdrop-blur border border-slate-800 p-2.5 rounded-lg text-left">
                  <div className="grid grid-cols-2 gap-2 text-[10px] font-mono">
                    <div>
                      <span className="text-slate-500">Stain:</span>
                      <span className="text-slate-300 block truncate">{leftImage.stain_used}</span>
                    </div>
                    <div>
                      <span className="text-slate-500">Mag:</span>
                      <span className="text-blue-400 block font-bold">{leftImage.magnification}</span>
                    </div>
                  </div>
                </div>
              </div>

            </div>

            {/* Right spec panel */}
            <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl overflow-hidden shadow-md flex flex-col">
              
              {/* Header */}
              <div className="bg-slate-50 dark:bg-slate-800/80 px-4 py-3 border-b border-slate-200 dark:border-slate-700/80 flex justify-between items-center">
                <div>
                  <h3 className="text-xs font-bold font-mono text-slate-400 dark:text-slate-500 uppercase tracking-widest">Right Specimen Frame</h3>
                  <p className="text-sm font-bold text-slate-800 dark:text-white mt-0.5">{rightImage.title}</p>
                </div>
                <span className="px-2.5 py-1 bg-sky-500/10 text-sky-700 dark:bg-sky-400/5 dark:text-sky-300 text-[10px] font-bold font-mono rounded">
                  {rightImage.microscope_type.replace(' Microscopy', '')}
                </span>
              </div>

              {/* Viewport */}
              <div className="relative h-[240px] md:h-[350px] bg-slate-950 flex items-center justify-center overflow-hidden">
                <img
                  src={rightImage.image_url}
                  alt={rightImage.title}
                  className="w-full h-full object-cover opacity-85 transition-transform duration-200"
                  style={{ transform: `scale(${syncZoom / 100})` }}
                  referrerPolicy="no-referrer"
                />
                
                {/* Floating details overlay */}
                <div className="absolute bottom-3 left-3 right-3 bg-black/85 backdrop-blur border border-slate-800 p-2.5 rounded-lg text-left">
                  <div className="grid grid-cols-2 gap-2 text-[10px] font-mono">
                    <div>
                      <span className="text-slate-500">Stain/Preps:</span>
                      <span className="text-slate-300 block truncate">{rightImage.stain_used}</span>
                    </div>
                    <div>
                      <span className="text-slate-500">Mag:</span>
                      <span className="text-blue-400 block font-bold">{rightImage.magnification}</span>
                    </div>
                  </div>
                </div>
              </div>

            </div>

          </div>

          {/* Synchronized Zoom slider */}
          <div className="p-4 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl flex items-center justify-between gap-6">
            <div className="flex items-center space-x-2 shrink-0">
              <Scaling className="h-4 w-4 text-slate-400" />
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-300 font-mono">Linked Lens Zoom</span>
            </div>
            
            <input
              type="range"
              min="100"
              max="200"
              step="5"
              value={syncZoom}
              onChange={(e) => setSyncZoom(Number(e.target.value))}
              className="flex-1 accent-indigo-600 bg-slate-200 dark:bg-slate-750 rounded-lg appearance-none h-1.5 cursor-pointer"
            />

            <span className="text-xs font-mono font-bold text-slate-700 dark:text-slate-300 w-12 text-right shrink-0">
              {syncZoom}%
            </span>
          </div>

          {/* Interactive Scientific Insight Panel */}
          <div className="bg-indigo-50 dark:bg-indigo-950/20 border border-indigo-200 dark:border-indigo-400/20 rounded-2xl p-5">
            <h4 className="text-xs font-bold text-indigo-700 dark:text-indigo-400 uppercase tracking-widest flex items-center space-x-2">
              <span className="h-1.5 w-1.5 bg-indigo-500 rounded-full animate-ping mr-1"></span>
              <span>Atlas Comparative Insight</span>
            </h4>
            <p className="text-sm text-slate-700 dark:text-slate-300 mt-2.5 leading-relaxed font-light">
              {activeComp.insight}
            </p>
          </div>

        </div>
      ) : (
        <div className="text-center p-12 bg-slate-50 dark:bg-slate-800 border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-xl">
          <p className="text-sm text-slate-500">Image pair configuration was unable to resolve.</p>
        </div>
      )}

    </div>
  );
}
