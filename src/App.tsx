import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar.js";
import HeroSection from "./components/HeroSection.js";
import CellDirectory from "./components/CellDirectory.js";
import InteractiveViewer from "./components/InteractiveViewer.js";
import CompareMode from "./components/CompareMode.js";
import VideoGallery from "./components/VideoGallery.js";
import AITutor from "./components/AITutor.js";
import ModelPopup from "./components/ModelPopup.js";

import PlantCellMicroscope from "./components/PlantCellMicroscope.js";
import InteractiveLearning from "./components/InteractiveLearning.js";

import { CELLS_DATA, IMAGES_DATA, VIDEOS_DATA, MICROSCOPES_INFO } from "./data/microscopyDataset.js";
import { CellItem, MicroscopeImage, MicroscopeVideo } from "./types.js";
import { BookOpen, Sparkles, Filter, Bookmark, Download, Check, Clipboard, Flame, Award, Trophy, GraduationCap, Star } from "lucide-react";

export default function App() {
  const [activeCell, setActiveCell] = useState<CellItem>(CELLS_DATA[0]);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeView, setActiveView] = useState<'home' | 'plant-cell' | 'learning' | 'compare' | 'videos' | 'saved'>('home');
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const [explainImage, setExplainImage] = useState<MicroscopeImage | null>(null);

  // Gamification & Student Progress State
  const [studentXP, setStudentXP] = useState<number>(350);
  const [streakCounter, setStreakCounter] = useState<number>(4);
  const [completionsCount, setCompletionsCount] = useState<number>(1);
  const [unlockedBadges, setUnlockedBadges] = useState<string[]>(["dapi-analyst"]);

  // Bookmarking System
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [copiedCitationId, setCopiedCitationId] = useState<string | null>(null);

  // Filtered lists matching current active Cell selection
  const activeCellImages = IMAGES_DATA.filter(img => img.cell_id === activeCell.id);

  // Toggle Dark Mode Classes dynamically
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const handleToggleSaved = (image: MicroscopeImage) => {
    if (savedIds.includes(image.id)) {
      setSavedIds(prev => prev.filter(id => id !== image.id));
    } else {
      setSavedIds(prev => [...prev, image.id]);
      // Reward Student XP
      setStudentXP(prev => prev + 25);
    }
  };

  const handleSelectCell = (cell: CellItem) => {
    setActiveCell(cell);
    // Smooth scroll down to interactive microscope screen immediately
    const viewerSection = document.getElementById("microscopy-atlas-section");
    if (viewerSection) {
      viewerSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    // Expand list results
    const matchingCell = CELLS_DATA.find(c => 
      c.name.toLowerCase().includes(query.toLowerCase()) ||
      c.description.toLowerCase().includes(query.toLowerCase())
    );
    if (matchingCell) {
      setActiveCell(matchingCell);
    }
  };

  // Manage Quiz / Matching Pass rewards
  const handleQuizPass = (score: number) => {
    const gainedXP = score * 50;
    setStudentXP(prev => prev + gainedXP);
    setStreakCounter(p => p + 1);
    setCompletionsCount(p => p + 1);

    // Dynamic badge unlock
    if (score >= 3 && !unlockedBadges.includes("syllabus-master")) {
      setUnlockedBadges(prev => [...prev, "syllabus-master"]);
    }
    if (score === 4 && !unlockedBadges.includes("clinical-cytologist")) {
      setUnlockedBadges(prev => [...prev, "clinical-cytologist"]);
    }
  };

  // Automated academic Citation generator
  const generateCitation = (img: MicroscopeImage, format: 'APA' | 'MLA' | 'Chicago') => {
    const author = "CellView Digital Education Database";
    const year = img.date_uploaded.split('-')[0];
    const title = img.title;
    const source = img.source;
    const url = "https://cellview.educational.atlas";

    switch (format) {
      case 'APA':
        return `${author}. (${year}). *${title} [Micrograph]*. ${source}. Retrieved from ${url}`;
      case 'MLA':
        return `"${title}." *${source}*, Microscopic photo database, ${year}, CellView, ${url}. Accessed June 2026.`;
      case 'Chicago':
        return `"${title}." *${source}*, ${year}. Medium: ${img.microscope_type}. Available at ${url}.`;
      default:
        return "";
    }
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCitationId(id);
    setTimeout(() => setCopiedCitationId(null), 2000);
  };

  return (
    <div className="min-h-screen bg-slate-50/30 dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors duration-200">
      
      {/* Primary header navbar */}
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        onNavigate={(view) => {
          setActiveView(view);
          if (view === 'home') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }}
        activeView={activeView}
        savedCount={savedIds.length}
      />

      {/* Gamified Ribbon Scoreboard HUD */}
      <div className="bg-slate-900 border-b border-slate-800 py-3 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-3 text-xs">
          <div className="flex items-center space-x-2">
            <GraduationCap className="h-4 w-4 text-blue-400" />
            <span className="font-semibold text-slate-300">Undergraduate Academic Scoreboard:</span>
          </div>

          <div className="flex items-center space-x-6">
            
            {/* 1. Learning Streak */}
            <div className="flex items-center space-x-1.5" title="Daily study streak counter">
              <Flame className="h-4.5 w-4.5 text-amber-500 fill-amber-500 animate-pulse" />
              <span className="font-mono font-bold text-amber-400">{streakCounter} Day Streak</span>
            </div>

            {/* 2. Total XP Gained */}
            <div className="flex items-center space-x-1.5" title="Academic experience points">
              <Star className="h-4.5 w-4.5 text-yellow-450 fill-yellow-400" />
              <span className="font-mono font-bold text-yellow-300">{studentXP} XP</span>
            </div>

            {/* 3. Syllabus percentage solved */}
            <div className="flex items-center space-x-1.5" title="Syllabus chapters completed">
              <Trophy className="h-4 w-4 text-emerald-400" />
              <span className="font-medium text-slate-300">Chapters Completed: {completionsCount} of 4</span>
            </div>

            {/* 4. Badges */}
            <div className="flex items-center space-x-1">
              <span className="text-slate-400 text-[10px] uppercase font-mono mr-1">Badges:</span>
              <div className="flex -space-x-1.5">
                {unlockedBadges.includes("dapi-analyst") && (
                  <span className="h-5 w-5 rounded-full bg-blue-600 text-white flex items-center justify-center font-extrabold text-[9px] border border-slate-900 cursor-help" title="DAPI Nuclear Analyst badge unlocked">🔬</span>
                )}
                {unlockedBadges.includes("syllabus-master") && (
                  <span className="h-5 w-5 rounded-full bg-yellow-500 text-white flex items-center justify-center font-extrabold text-[9px] border border-slate-900 cursor-help" title="Cytology Exam Master badge unlocked">🏆</span>
                )}
                {unlockedBadges.includes("clinical-cytologist") && (
                  <span className="h-5 w-5 rounded-full bg-emerald-600 text-white flex items-center justify-center font-extrabold text-[9px] border border-slate-900 cursor-help" title="Clinical Diagnostics Master badge unlocked">🕵️</span>
                )}
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Primary app viewport container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-20">
        
        {/* VIEW A: HOME / EXPLORE ATLAS SCREEN */}
        {activeView === 'home' && (
          <div className="space-y-6">
            
            {/* Dynamic visual branding tag query blocks */}
            <HeroSection
              onSearch={handleSearch}
              onTagClick={(tag) => {
                setSearchQuery(tag);
                const match = CELLS_DATA.find(c => c.name.toLowerCase().includes(tag.toLowerCase()));
                if (match) setActiveCell(match);
              }}
            />

            {/* Split explore interface: Directory & AI Tutor & Micrograph Sandbox */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mt-6">
              
              {/* Central panels (8 cols) */}
              <div className="lg:col-span-8 space-y-8">
                
                {/* Cell selection directory grids */}
                <CellDirectory
                  cells={CELLS_DATA}
                  activeCell={activeCell}
                  onSelectCell={handleSelectCell}
                  searchQuery={searchQuery}
                  setSearchQuery={setSearchQuery}
                />

                {/* Main active interactive view deck */}
                <InteractiveViewer
                  images={IMAGES_DATA.filter(img => img.cell_id === activeCell.id)}
                  onExplainImage={(img) => {
                    setExplainImage(img);
                    // Add badge on viewing micrograph details
                    if (!unlockedBadges.includes("dapi-analyst")) {
                      setUnlockedBadges(prev => [...prev, "dapi-analyst"]);
                      setStudentXP(prev => prev + 100);
                    }
                  }}
                  onToggleSaved={handleToggleSaved}
                  savedIds={savedIds}
                />

              </div>

              {/* Side Assistance panels (4 cols) */}
              <div className="lg:col-span-4 sticky top-20 z-10 space-y-6">
                
                {/* Embedded dynamic scientific index info box */}
                <div className="bg-white dark:bg-slate-900/65 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
                  <h3 className="text-xs font-bold font-mono text-slate-400 uppercase tracking-widest mb-3 flex items-center space-x-1.5">
                    <BookOpen className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                    <span>Focus Specimen Specs</span>
                  </h3>
                  <h4 className="text-base font-bold text-slate-900 dark:text-white leading-snug">{activeCell.name}</h4>
                  
                  <div className="space-y-3 mt-4 text-[13px] text-slate-650 dark:text-slate-350 font-light">
                    <div>
                      <strong className="text-slate-800 dark:text-slate-200 block font-semibold text-xs uppercase tracking-wider font-mono">Biological Action:</strong>
                      <p className="mt-0.5 leading-relaxed">{activeCell.function}</p>
                    </div>
                    <div>
                      <strong className="text-slate-800 dark:text-slate-200 block font-semibold text-xs uppercase tracking-wider font-mono">Location coordinates:</strong>
                      <p className="mt-0.5 leading-relaxed">{activeCell.location}</p>
                    </div>
                  </div>
                </div>

                {/* AI Tutor Assistant module */}
                <AITutor 
                  currentCellId={activeCell.id}
                  activeMicroscope={activeCellImages[0]?.microscope_type}
                />

              </div>

            </div>

          </div>
        )}

        {/* VIEW B: VIRTUAL MICROSCOPE (PLANT CELL FOCUS) */}
        {activeView === 'plant-cell' && (
          <div className="space-y-6">
            <PlantCellMicroscope />
          </div>
        )}

        {/* VIEW C: INTERACTIVE STUDY CENTRE (FLASHCARDS, BENCH MATCHING, MULTI-CHOICE EXAMS) */}
        {activeView === 'learning' && (
          <div className="space-y-6">
            <InteractiveLearning 
              onQuizPass={handleQuizPass}
              completedQuizzesCount={completionsCount}
            />
          </div>
        )}

        {/* VIEW D: COMPARE BENCH MARK MODE */}
        {activeView === 'compare' && (
          <CompareMode images={IMAGES_DATA} />
        )}

        {/* VIEW E: LIVE VIDEOS OF PROCESSES */}
        {activeView === 'videos' && (
          <VideoGallery videos={VIDEOS_DATA} />
        )}

        {/* VIEW F: MY SAVED BOOKMARKS AND BIBLIOGRAPHY CITATIONS */}
        {activeView === 'saved' && (
          <div className="py-2 duration-200 animate-fade-in space-y-8" id="bookmarks-section">
            
            {/* Page header */}
            <div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center space-x-2">
                <Bookmark className="h-6 w-6 text-amber-500" />
                <span>My Biology Specimen Collection</span>
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                Export bibliographic citation blocks for undergraduate biology laboratories and reports.
              </p>
            </div>

            {savedIds.length > 0 ? (
              <div className="grid grid-cols-1 gap-8">
                
                {/* Layout list of saved images */}
                {IMAGES_DATA.filter(img => savedIds.includes(img.id)).map((img) => (
                  <div 
                    key={img.id}
                    className="p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-sm flex flex-col lg:flex-row gap-6 items-start"
                  >
                    
                    {/* Compact Image */}
                    <img
                      src={img.image_url}
                      alt={img.title}
                      className="w-full lg:w-48 h-36 object-cover rounded-2xl border border-slate-100 dark:border-slate-705"
                      referrerPolicy="no-referrer"
                    />

                    {/* Metadata & citation generators */}
                    <div className="flex-1 space-y-3 w-full">
                      <div className="flex justify-between items-start flex-wrap gap-2">
                        <div>
                          <h4 className="text-base font-bold text-slate-900 dark:text-white leading-snug">{img.title}</h4>
                          <span className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400">{img.microscope_type}</span>
                        </div>
                        
                        <button
                          onClick={() => handleToggleSaved(img)}
                          className="px-3 py-1.2 text-[10px] text-red-600 bg-red-500/10 hover:bg-red-500/15 rounded-lg font-bold border border-red-200 hover:border-red-350 transition-colors cursor-pointer"
                        >
                          Remove Bookmark
                        </button>
                      </div>

                      {/* Citation block generators */}
                      <div className="bg-slate-50 dark:bg-slate-950/60 p-4 rounded-2xl border border-slate-150 dark:border-slate-800 space-y-3.5">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">Citation Exporter Blocks:</span>
                        
                        {/* Format sets */}
                        {(['APA', 'MLA', 'Chicago'] as const).map((format) => {
                          const cit = generateCitation(img, format);
                          const copyId = `${img.id}-${format}`;
                          return (
                            <div key={format} className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs border-b border-dashed border-slate-205 dark:border-slate-800 pb-2.5 last:border-0 last:pb-0">
                              <div className="space-y-1 pr-4">
                                <span className="px-1.5 py-0.5 bg-blue-100 text-blue-800 dark:bg-blue-950/60 dark:text-blue-300 rounded font-bold text-[10px] uppercase font-mono">{format}</span>
                                <p className="text-slate-650 dark:text-slate-350 italic mt-1 font-light leading-relaxed">{cit}</p>
                              </div>
                              <button
                                onClick={() => copyToClipboard(cit, copyId)}
                                className="px-3.5 py-1.5 bg-white hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-750 border border-slate-200 dark:border-slate-700 rounded-lg font-semibold flex items-center space-x-1 hover:text-blue-600 transition-all text-[11px] shrink-0 cursor-pointer self-start sm:self-center"
                              >
                                {copiedCitationId === copyId ? (
                                  <>
                                    <Check className="h-3 w-3 text-emerald-500" />
                                    <span className="text-emerald-600 font-bold">Copied!</span>
                                  </>
                                ) : (
                                  <>
                                    <Clipboard className="h-3 w-3 text-slate-400" />
                                    <span>Copy Citation</span>
                                  </>
                                )}
                              </button>
                            </div>
                          );
                        })}
                      </div>

                    </div>

                  </div>
                ))}
              </div>
            ) : (
              <div className="py-20 text-center border-2 border-dashed border-slate-205 dark:border-slate-800 rounded-3xl max-w-2xl mx-auto bg-slate-50/50 dark:bg-slate-900/30">
                <Bookmark className="h-10 w-10 text-slate-300 dark:text-slate-750 mx-auto animate-pulse" />
                <h4 className="text-base font-bold text-slate-800 dark:text-white mt-4">Your collection is empty</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-sm mx-auto font-light leading-relaxed">
                  As you study, click the **"☆ Save Specimen to My Bio"** markers inside dynamic cells to easily export academic citation blocks for reports!
                </p>
                <button
                  onClick={() => setActiveView('home')}
                  className="mt-5 px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold cursor-pointer shadow-md"
                >
                  Return to Exploration Directory
                </button>
              </div>
            )}

          </div>
        )}

      </main>

      {/* Explanatory Overlay Modal Popup */}
      <ModelPopup
        image={explainImage}
        onClose={() => setExplainImage(null)}
      />

    </div>
  );
}
