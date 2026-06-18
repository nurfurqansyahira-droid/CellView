import React, { useState } from "react";
import { Search, BrainCircuit, Activity, HelpCircle, ArrowRight } from "lucide-react";

interface HeroSectionProps {
  onSearch: (query: string) => void;
  onTagClick: (tag: string) => void;
}

export default function HeroSection({ onSearch, onTagClick }: HeroSectionProps) {
  const [inputValue, setInputValue] = useState("");
  
  const popularTags = [
    "Neuron",
    "Red Blood Cell",
    "White Blood Cell",
    "Mitochondria",
    "Cell Division",
    "Stem Cell",
    "Cancer Cell",
    "Bacteria"
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(inputValue);
  };

  const handleQuickTag = (tag: string) => {
    setInputValue(tag);
    onTagClick(tag);
  };

  return (
    <div className="relative bg-gradient-to-b from-blue-50/50 via-white to-white dark:from-slate-900/40 dark:via-slate-900 dark:to-slate-900 duration-200 py-12 md:py-16 text-center border-b border-slate-100 dark:border-slate-800">
      
      {/* Absolute floating accent blur shapes */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] md:w-[600px] h-[300px] bg-blue-400/10 dark:bg-blue-600/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="relative max-w-4xl mx-auto px-4 z-10">
        
        {/* Banner notification */}
        <div className="inline-flex items-center space-x-2 px-3 py-1.2 bg-blue-500/10 dark:bg-blue-400/5 text-blue-700 dark:text-blue-300 rounded-full text-xs font-semibold mb-6 border border-blue-200/40 dark:border-blue-400/10 animate-fade-in">
          <Activity className="h-3.5 w-3.5 animate-pulse" />
          <span>Undergraduate Cytology Microscope Database</span>
        </div>

        {/* Primary scientific title */}
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-4 leading-tight">
          Visualizing the Core Architecture of <span className="bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 bg-clip-text text-transparent">Living Matter</span>
        </h1>
        
        <p className="text-base md:text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-8 font-light leading-relaxed">
          Unlock high-resolution micrographs, 3D Scanning Electron Micrographs (SEM), and transmission sections (TEM) designed specifically for university biomedical students.
        </p>

        {/* Major Central Search Input Box */}
        <form onSubmit={handleSubmit} className="max-w-2xl mx-auto mb-6">
          <div className="relative flex items-center justify-between p-1.5 bg-white dark:bg-slate-800 border-2 border-blue-100 dark:border-slate-700 focus-within:border-blue-500 dark:focus-within:border-blue-400 shadow-xl rounded-2xl transition-all duration-200">
            
            <div className="flex items-center flex-1 pl-3 bg-transparent">
              <Search className="h-5 w-5 text-slate-400 dark:text-slate-500 shrink-0" />
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Search cells, organelles, or biological processes..."
                className="w-full pl-3 pr-2 py-3.5 text-base bg-transparent text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none"
                id="central-search-input"
              />
            </div>

            <button
              type="submit"
              className="px-5 md:px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-xl font-medium shadow-md hover:shadow-lg flex items-center space-x-2 transition-all cursor-pointer text-sm"
            >
              <span>Search</span>
              <ArrowRight className="h-4 w-4 hidden sm:inline" />
            </button>

          </div>
        </form>

        {/* Popular Tags List Below */}
        <div className="flex flex-wrap items-center justify-center gap-2 max-w-3xl mx-auto">
          <span className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mr-2">
            Popular Tags:
          </span>
          {popularTags.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => handleQuickTag(tag)}
              className="px-3.5 py-1.5 bg-slate-50 dark:bg-slate-800/60 hover:bg-blue-50 hover:text-blue-600 dark:hover:bg-slate-700 text-xs font-medium text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700/60 hover:border-blue-200 rounded-full transition-all cursor-pointer"
            >
              {tag}
            </button>
          ))}
        </div>

      </div>
    </div>
  );
}
