import React from "react";
import { MicroscopeImage } from "../types";
import { X, Beaker, HelpCircle, Eye, ShieldAlert, Award } from "lucide-react";

interface ModelPopupProps {
  image: MicroscopeImage | null;
  onClose: () => void;
}

export default function ModelPopup({ image, onClose }: ModelPopupProps) {
  if (!image) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
      
      {/* Dark overlay with fade backdrop */}
      <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
        
        <div 
          onClick={onClose}
          className="fixed inset-0 bg-slate-900/70 backdrop-blur-sm transition-opacity" 
          aria-hidden="true" 
        />

        {/* Trick computer browser into aligning centering */}
        <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

        {/* Modal Primary Content Box */}
        <div className="inline-block align-bottom bg-white dark:bg-slate-900 rounded-3xl text-left overflow-hidden shadow-2xl transform transition-all sm:my-8 sm:align-middle sm:max-w-2xl sm:w-full border border-slate-200 dark:border-slate-800 animate-zoom-in">
          
          {/* Header Banner - Technique style */}
          <div className="relative bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-5 text-white flex justify-between items-start">
            <div>
              <span className="text-[10px] font-bold font-mono uppercase bg-white/20 px-2.5 py-1 rounded tracking-widest text-blue-100">
                Diagnostic Explanation • {image.magnification}
              </span>
              <h3 className="text-xl font-bold tracking-tight text-white mt-1.5" id="modal-title">
                {image.title}
              </h3>
            </div>
            <button
              onClick={onClose}
              type="button"
              className="text-white/80 hover:text-white bg-white/10 hover:bg-white/20 rounded-full p-1.5 transition-all cursor-pointer shadow-sm"
              id="close-explain-modal"
            >
              <X className="h-4.5 w-4.5" />
            </button>
          </div>

          {/* Scientific Info split sheets */}
          <div className="p-6 space-y-5 max-h-[70vh] overflow-y-auto">
            
            {/* Section A: What is being observed */}
            <div className="space-y-1.5">
              <h4 className="text-xs font-bold font-mono text-blue-600 dark:text-blue-400 uppercase tracking-widest flex items-center space-x-1.5">
                <Eye className="h-4 w-4" />
                <span>1. What is Observed</span>
              </h4>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-light">
                {image.explanation.what_observed}
              </p>
            </div>

            {/* Section B: Biological Significance */}
            <div className="space-y-1.5 bg-slate-50 dark:bg-slate-800/40 p-4 rounded-xl border border-slate-100 dark:border-slate-850">
              <h4 className="text-xs font-bold font-mono text-emerald-600 dark:text-emerald-400 uppercase tracking-widest flex items-center space-x-1.5">
                <HelpCircle className="h-4 w-4" />
                <span>2. Biological Significance</span>
              </h4>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-light">
                {image.explanation.biological_significance}
              </p>
            </div>

            {/* Grid structure details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              {/* Stains Used */}
              <div className="border border-slate-100 dark:border-slate-800 p-4 rounded-xl space-y-1.5">
                <h4 className="text-xs font-bold font-mono text-purple-600 dark:text-purple-400 uppercase tracking-widest flex items-center space-x-1.5">
                  <Beaker className="h-4 w-4" />
                  <span>3. Stains & Markers</span>
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {image.explanation.stains_markers}
                </p>
              </div>

              {/* Microscopy Method */}
              <div className="border border-slate-100 dark:border-slate-800 p-4 rounded-xl space-y-1.5">
                <h4 className="text-xs font-bold font-mono text-pink-600 dark:text-pink-400 uppercase tracking-widest flex items-center space-x-1.5">
                  <Beaker className="h-4 w-4" />
                  <span>4. Tech Explanation</span>
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {image.explanation.technique_explanation}
                </p>
              </div>

            </div>

            {/* Visible Subcellular Units */}
            <div className="space-y-2">
              <span className="text-xs font-bold font-mono text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                Visible Structures Index:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {image.explanation.visible_structures.map((struct, idx) => (
                  <span 
                    key={idx}
                    className="px-2.5 py-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[11px] font-medium rounded-md border border-slate-200 dark:border-slate-700"
                  >
                    🔍 {struct}
                  </span>
                ))}
              </div>
            </div>

            {/* Student Study Tips (Highly requested focus) */}
            <div className="bg-amber-500/10 dark:bg-amber-500/5 border border-amber-500/20 rounded-xl p-4 flex items-start space-x-3">
              <Award className="h-5 w-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5 animate-pulse" />
              <div>
                <h5 className="text-xs font-bold text-amber-800 dark:text-amber-400 uppercase tracking-wider">Undergrad Exam Note:</h5>
                <p className="text-xs text-slate-700 dark:text-slate-300 mt-1 leading-relaxed">
                  {image.explanation.learning_notes}
                </p>
              </div>
            </div>

          </div>

          {/* Action button */}
          <div className="bg-slate-50 dark:bg-slate-950/40 px-6 py-4 flex justify-end border-t border-slate-200 dark:border-slate-800">
            <button
              onClick={onClose}
              className="px-5 py-2.5 bg-slate-800 hover:bg-slate-900 border border-slate-300 dark:border-slate-700 text-white dark:text-slate-200 rounded-xl text-xs font-semibold cursor-pointer transition-colors"
            >
              Dismiss Ledger
            </button>
          </div>

        </div>

      </div>

    </div>
  );
}
