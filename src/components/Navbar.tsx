import React from "react";
import { Microscope, BookOpen, Bookmark, Sun, Moon, HelpCircle } from "lucide-react";

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  onNavigate: (view: 'home' | 'compare' | 'videos' | 'saved') => void;
  activeView: string;
  savedCount: number;
}

export default function Navbar({ 
  darkMode, 
  setDarkMode, 
  onNavigate, 
  activeView,
  savedCount 
}: NavbarProps) {
  return (
    <nav className="sticky top-0 z-40 w-full border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          
          {/* Logo */}
          <div 
            onClick={() => onNavigate('home')} 
            className="flex items-center space-x-3 cursor-pointer group"
          >
            <div className="p-2 bg-blue-50 dark:bg-blue-950/50 rounded-lg text-blue-600 dark:text-blue-400 group-hover:scale-105 transition-transform">
              <Microscope className="h-6 w-6" id="nav-logo-icon" />
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 bg-clip-text text-transparent">
                CellView
              </span>
              <span className="hidden sm:inline-block ml-2 text-xs font-medium px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-full border border-slate-200 dark:border-slate-700">
                Microscopy Atlas v2.5
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex space-x-1 items-center">
            <button
              onClick={() => onNavigate('home')}
              className={`flex items-center space-x-1.5 px-3.5 py-2 rounded-lg text-sm font-medium transition-all ${
                activeView === 'home'
                  ? 'bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              <BookOpen className="h-4 w-4" />
              <span>Explore Atlas</span>
            </button>
            
            <button
              onClick={() => onNavigate('compare')}
              className={`flex items-center space-x-1.5 px-3.5 py-2 rounded-lg text-sm font-medium transition-all ${
                activeView === 'compare'
                  ? 'bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              <Microscope className="h-4 w-4" />
              <span>Compare Tech</span>
            </button>

            <button
              onClick={() => onNavigate('videos')}
              className={`flex items-center space-x-1.5 px-3.5 py-2 rounded-lg text-sm font-medium transition-all relative ${
                activeView === 'videos'
                  ? 'bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              <span className="relative flex h-2 w-2 mr-0.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              <span>Live Processes</span>
            </button>

            <button
              onClick={() => onNavigate('saved')}
              className={`flex items-center space-x-1.5 px-3.5 py-2 rounded-lg text-sm font-medium transition-all ${
                activeView === 'saved'
                  ? 'bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              <Bookmark className="h-4 w-4" />
              <span>My Saved Bio</span>
              {savedCount > 0 && (
                <span className="ml-1 px-1.5 py-0.2 bg-indigo-600 text-white rounded-full text-[10px] font-bold">
                  {savedCount}
                </span>
              )}
            </button>
          </div>

          {/* Right Actions */}
          <div className="flex items-center space-x-2">
            
            {/* Quick Dark Mode */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
              title="Toggle Dark Mode"
              id="theme-toggler"
            >
              {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>

            {/* Quick Mobile Menu Trigger - Styled compact */}
            <div className="flex md:hidden space-x-1">
              <button
                onClick={() => onNavigate('home')}
                className={`p-2 rounded-lg ${activeView === 'home' ? 'text-blue-500' : 'text-slate-500'}`}
                title="Atlas"
              >
                <BookOpen className="h-5 w-5" />
              </button>
              <button
                onClick={() => onNavigate('compare')}
                className={`p-2 rounded-lg ${activeView === 'compare' ? 'text-blue-500' : 'text-slate-500'}`}
                title="Compare"
              >
                <Microscope className="h-5 w-5" />
              </button>
              <button
                onClick={() => onNavigate('videos')}
                className={`p-2 rounded-lg ${activeView === 'videos' ? 'text-blue-500' : 'text-slate-500'}`}
                title="Videos"
              >
                <span className="relative inline-block h-5 w-5">
                  <span className="absolute -top-1 -right-1 block h-2 w-2 rounded-full bg-red-500"></span>
                  <BookOpen className="h-5 w-5 opacity-40" />
                </span>
              </button>
              <button
                onClick={() => onNavigate('saved')}
                className={`p-2 rounded-lg relative ${activeView === 'saved' ? 'text-indigo-500' : 'text-slate-500'}`}
                title="Bookmarks"
              >
                <Bookmark className="h-5 w-5" />
                {savedCount > 0 && (
                  <span className="absolute top-1 right-1 flex h-2.5 w-2.5">
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-indigo-500"></span>
                  </span>
                )}
              </button>
            </div>

          </div>
        </div>
      </div>
    </nav>
  );
}
