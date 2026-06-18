import React, { useState, useEffect } from "react";
import { Microscope, BookOpen, Bookmark, Sun, Moon, Sparkles, Menu, X, Landmark, Compass, BrainCircuit, PlayCircle } from "lucide-react";

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  onNavigate: (view: 'home' | 'plant-cell' | 'learning' | 'compare' | 'videos' | 'saved') => void;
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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Scroll visibility indicator
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (view: 'home' | 'plant-cell' | 'learning' | 'compare' | 'videos' | 'saved') => {
    onNavigate(view);
    setMobileMenuOpen(false);

    // If home is clicked, smooth scroll to top of page
    if (view === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  interface NavItem {
    id: 'home' | 'plant-cell' | 'learning' | 'compare' | 'videos' | 'saved';
    label: string;
    icon: React.ComponentType<any>;
    badge?: number;
  }

  const navItems: NavItem[] = [
    { id: 'home', label: 'Explore Atlas', icon: BookOpen },
    { id: 'plant-cell', label: 'Plant Cell Sandbox', icon: Sparkles },
    { id: 'learning', label: 'Play Learning Suite', icon: BrainCircuit },
    { id: 'compare', label: 'Compare Tech', icon: Microscope },
    { id: 'videos', label: 'Live Processes', icon: PlayCircle },
    { id: 'saved', label: 'My Saved Bio', icon: Bookmark, badge: savedCount > 0 ? savedCount : undefined }
  ];

  return (
    <nav 
      className={`sticky top-0 z-50 w-full transition-all duration-300 border-b ${
        isScrolled 
          ? "bg-white/85 dark:bg-slate-900/85 backdrop-blur-lg border-slate-200/80 dark:border-slate-800 shadow-md py-1.5" 
          : "bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-900 py-3"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-14 items-center">
          
          {/* Scientific Branding Logo */}
          <div 
            onClick={() => handleNavClick('home')} 
            className="flex items-center space-x-3 cursor-pointer group shrink-0"
          >
            <div className="p-2.5 bg-blue-50 dark:bg-blue-950/45 rounded-xl text-blue-600 dark:text-blue-400 group-hover:scale-105 transition-all shadow-sm">
              <Microscope className="h-5.5 w-5.5" />
            </div>
            <div>
              <span className="text-xl font-bold font-sans tracking-tight bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 bg-clip-text text-transparent">
                CellView
              </span>
              <span className="hidden sm:inline-block ml-2 text-[10px] font-mono px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-full border border-slate-200/40 dark:border-slate-700/60">
                Micrograph Lab v3.0
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex space-x-1.5 items-center">
            {navItems.map((item) => {
              const isActive = activeView === item.id;
              const Icon = item.icon;

              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center space-x-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all relative cursor-pointer ${
                    isActive
                      ? "bg-blue-550/10 dark:bg-blue-400/5 text-blue-600 dark:text-blue-300 shadow-sm border border-blue-500/10"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/60"
                  }`}
                >
                  <Icon className={`h-4 w-4 ${isActive ? 'text-blue-600 dark:text-blue-300' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className="ml-1.5 px-1.5 py-0.2 bg-indigo-600 text-white rounded-full text-[9px] font-extrabold animate-pulse">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Side action controls: theme switch + hamburger menu */}
          <div className="flex items-center space-x-2 shrink-0">
            
            {/* Quick Dark Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800/80 border border-slate-150 dark:border-slate-800 rounded-xl transition-all cursor-pointer shadow-sm"
              title="Toggle Dark Mode"
              id="theme-switch"
            >
              {darkMode ? <Sun className="h-4.5 w-4.5 text-amber-500" /> : <Moon className="h-4.5 w-4.5 text-blue-600" />}
            </button>

            {/* Mobile / Tablet Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800/80 border border-slate-150 dark:border-slate-800 rounded-xl transition-all cursor-pointer shadow-sm"
              title="Open Navigation Menu"
            >
              {mobileMenuOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
            </button>

          </div>

        </div>
      </div>

      {/* Slideout responsive mobile navigation menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden animate-fade-in border-t border-slate-100 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur shadow-2xl py-3 px-4 flex flex-col space-y-1 z-50 relative pb-5">
          <div className="text-[10px] uppercase font-mono tracking-widest text-slate-400 pb-2 pl-3">
            Academic Navigation
          </div>
          {navItems.map((item) => {
            const isActive = activeView === item.id;
            const Icon = item.icon;

            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center justify-between p-3.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  isActive
                    ? "bg-blue-50 text-blue-600 dark:bg-blue-950/40 dark:text-blue-300 font-extrabold"
                    : "text-slate-700 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800"
                }`}
              >
                <div className="flex items-center space-x-3">
                  <Icon className={`h-4.5 w-4.5 ${isActive ? 'text-blue-600 dark:text-blue-300' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span className="px-2 py-0.5 bg-indigo-600 text-white rounded-full text-[9px] font-extrabold">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </nav>
  );
}
