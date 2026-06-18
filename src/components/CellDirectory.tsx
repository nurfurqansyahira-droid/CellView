import React, { useState } from "react";
import { CellItem } from "../types";
import { Search, Info, Pin, Compass, Dna, HelpCircle, ChevronRight, Bookmark } from "lucide-react";

interface CellDirectoryProps {
  cells: CellItem[];
  activeCell: CellItem | null;
  onSelectCell: (cell: CellItem) => void;
  searchQuery: string;
  setSearchQuery: (val: string) => void;
}

export default function CellDirectory({
  cells,
  activeCell,
  onSelectCell,
  searchQuery,
  setSearchQuery
}: CellDirectoryProps) {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'cell_type' | 'organelle' | 'process'>('all');

  // Filter cells based on local category and universal query search
  const filteredCells = cells.filter(cell => {
    const matchesCategory = selectedCategory === 'all' || cell.category === selectedCategory;
    const matchesQuery = cell.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         cell.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         cell.function.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  const getCategoryTheme = (cat: string) => {
    switch (cat) {
      case 'cell_type': 
        return 'bg-blue-100 text-blue-800 dark:bg-blue-950/60 dark:text-blue-300 border-blue-200';
      case 'organelle':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-950/60 dark:text-purple-300 border-purple-200';
      case 'process':
        return 'bg-pink-100 text-pink-800 dark:bg-pink-950/60 dark:text-pink-300 border-pink-200';
      default:
        return 'bg-slate-100 text-slate-800 border-slate-200';
    }
  };

  const getCleanCategoryName = (cat: string) => {
    if (cat === 'cell_type') return 'Cell Type';
    if (cat === 'organelle') return 'Organelle';
    return 'Process / Cycle';
  };

  return (
    <div className="py-6 transition-all duration-200">
      
      {/* Filtering Header controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-slate-100 dark:border-slate-805 gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center space-x-2">
            <Compass className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            <span>Atlas Subcellular Directory</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Browse authentic structural criteria matching biological exam guidelines.
          </p>
        </div>

        {/* Categories selector */}
        <div className="flex items-center space-x-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg w-fit">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold cursor-pointer transition-colors ${
              selectedCategory === 'all' 
                ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-200 shadow-sm'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            All Items
          </button>
          <button
            onClick={() => setSelectedCategory('cell_type')}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold cursor-pointer transition-colors ${
              selectedCategory === 'cell_type'
                ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-200 shadow-sm'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Cell Types
          </button>
          <button
            onClick={() => setSelectedCategory('organelle')}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold cursor-pointer transition-colors ${
              selectedCategory === 'organelle'
                ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-200 shadow-sm'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Organelles
          </button>
          <button
            onClick={() => setSelectedCategory('process')}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold cursor-pointer transition-colors ${
              selectedCategory === 'process'
                ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-200 shadow-sm'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Processes
          </button>
        </div>
      </div>

      {/* Directory Grid with Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-6">
        {filteredCells.map((cell) => {
          const isActive = activeCell?.id === cell.id;
          return (
            <div
              key={cell.id}
              onClick={() => onSelectCell(cell)}
              className={`p-5 rounded-2xl border cursor-pointer transition-all hover:translate-y-[-2px] hover:shadow-lg flex flex-col justify-between ${
                isActive 
                  ? 'bg-blue-50/70 border-blue-600 dark:bg-blue-950/20 dark:border-blue-400 shadow-md scale-100'
                  : 'bg-white border-slate-200 dark:bg-slate-800/80 dark:border-slate-700 shadow-sm'
              }`}
            >
              
              <div className="space-y-3 pb-4">
                
                {/* Header category label */}
                <div className="flex justify-between items-center">
                  <span className={`px-2 py-0.5 text-[10px] font-bold font-mono tracking-wide rounded-md border ${getCategoryTheme(cell.category)}`}>
                    {getCleanCategoryName(cell.category)}
                  </span>
                  
                  {isActive && (
                    <span className="flex h-2 w-2 relative">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                    </span>
                  )}
                </div>

                {/* Name */}
                <h3 className="text-base font-bold text-slate-850 dark:text-white leading-snug tracking-tight">
                  {cell.name}
                </h3>

                {/* Description */}
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-3 font-light">
                  {cell.description}
                </p>

              </div>

              {/* Specs parameters lists */}
              <div className="pt-3 border-t border-slate-100 dark:border-slate-750/60 text-[11px] space-y-1.5 font-mono text-slate-600 dark:text-slate-400">
                <div className="flex justify-between">
                  <span>Size/Scale:</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">{cell.size}</span>
                </div>
                <div className="flex justify-between truncate gap-2">
                  <span>Location:</span>
                  <span className="font-sans text-slate-800 dark:text-slate-200 text-right max-w-[150px] truncate" title={cell.location}>
                    {cell.location}
                  </span>
                </div>
                
                {/* Micrograph view action trigger */}
                <div className="flex items-center text-blue-600 dark:text-blue-400 text-[10px] font-bold uppercase tracking-wider pt-2">
                  <span>Load Micrograph Plates</span>
                  <ChevronRight className="h-3.5 w-3.5 ml-1 transition-transform group-hover:translate-x-1" />
                </div>
              </div>

            </div>
          );
        })}

        {filteredCells.length === 0 && (
          <div className="col-span-full py-12 text-center border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-2xl">
            <p className="text-sm text-slate-400 tracking-wide">No specimens match your filtering search criteria.</p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory('all');
              }}
              className="mt-3 px-4 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-305 text-xs font-semibold rounded-lg cursor-pointer"
            >
              Reset Search & Filter
            </button>
          </div>
        )}
      </div>

    </div>
  );
}
