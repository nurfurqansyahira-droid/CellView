import React, { useState, useRef } from "react";
import { MicroscopeVideo, AnnotationPoint } from "../types";
import { Play, Pause, RotateCcw, FastForward, Activity, MonitorPlay, Eye, HelpCircle } from "lucide-react";

interface VideoGalleryProps {
  videos: MicroscopeVideo[];
}

export default function VideoGallery({ videos }: VideoGalleryProps) {
  const [activeVideo, setActiveVideo] = useState<MicroscopeVideo>(videos[0] || null);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1); // 0.5x, 1x, 2x
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);
  const [activeAnnotation, setActiveAnnotation] = useState<AnnotationPoint | null>(null);

  const videoRef = useRef<HTMLVideoElement | null>(null);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
    } else {
      videoRef.current.play().catch(err => console.error("Video play err:", err));
    }
    setIsPlaying(!isPlaying);
  };

  const resetVideo = () => {
    if (!videoRef.current) return;
    videoRef.current.currentTime = 0;
    videoRef.current.play().catch(() => {});
    setIsPlaying(true);
    setElapsedSeconds(0);
  };

  const handleSpeedChange = (speed: number) => {
    setPlaybackSpeed(speed);
    if (videoRef.current) {
      videoRef.current.playbackRate = speed;
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setElapsedSeconds(Math.floor(videoRef.current.currentTime));
    }
  };

  return (
    <div className="py-6 duration-200 animate-fade-in" id="videos-section">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center space-x-2">
            <MonitorPlay className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
            <span>Live Cellular Dynamics (Micro-Time-lapse)</span>
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Observe real physical motion cycles including Mitosis spindle pull, macrophage crawl networks, and organelle cytoplasmic streams.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Video feed Panel (8 cols) */}
        <div className="lg:col-span-8 space-y-4">
          <div className="bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl relative">
            
            {/* Live Feed Banner Overlay */}
            <div className="absolute top-4 left-4 z-10 bg-red-500 text-white font-mono text-[9px] font-bold tracking-widest px-2.5 py-1 rounded bg-opacity-75 animate-pulse flex items-center space-x-1">
              <span className="h-1.5 w-1.5 bg-white rounded-full"></span>
              <span>LIVE FEED RECORD</span>
            </div>

            {/* Video Viewport Container */}
            <div className="relative aspect-video bg-black flex items-center justify-center">
              <video
                ref={videoRef}
                src={activeVideo?.video_url}
                poster={activeVideo?.poster_url}
                className="w-full h-full object-cover opacity-75"
                loop
                muted
                onTimeUpdate={handleTimeUpdate}
                onClick={togglePlay}
                referrerPolicy="no-referrer"
              />

              {/* High precision crosshair grid styling */}
              <div className="absolute inset-0 pointer-events-none border border-slate-800 z-10"></div>
              <div className="absolute w-[1px] h-full left-1/2 bg-white/5 pointer-events-none"></div>
              <div className="absolute h-[1px] w-full top-1/2 bg-white/5 pointer-events-none"></div>

              {/* Overlaid markers during video */}
              {activeVideo?.interactive_annotations?.map((marker) => (
                <button
                  key={marker.id}
                  onMouseEnter={() => setActiveAnnotation(marker)}
                  onMouseLeave={() => setActiveAnnotation(null)}
                  type="button"
                  className="absolute w-5 h-5 rounded-full bg-emerald-500/90 border border-white z-20 hover:scale-125 transition-transform shadow-lg cursor-pointer"
                  style={{ left: `${marker.x}%`, top: `${marker.y}%` }}
                >
                  <Eye className="h-3 w-3 text-white mx-auto" />
                </button>
              ))}

              {/* Playback instruction when paused */}
              {!isPlaying && (
                <div 
                  onClick={togglePlay}
                  className="absolute inset-0 bg-black/40 flex items-center justify-center cursor-pointer z-20 group"
                >
                  <div className="p-4 bg-emerald-600 group-hover:bg-emerald-500 rounded-full text-white shadow-xl group-hover:scale-105 transition-all">
                    <Play className="h-8 w-8 ml-0.5" />
                  </div>
                </div>
              )}

              {/* Annotation dynamic overlay box inside viewport */}
              {activeAnnotation && (
                <div className="absolute bottom-4 left-4 right-4 bg-slate-900/95 border border-emerald-500/35 p-3 rounded-lg z-30 transition-all text-left">
                  <h5 className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest">{activeAnnotation.label}</h5>
                  <p className="text-[11px] text-slate-300 mt-0.5">{activeAnnotation.description}</p>
                </div>
              )}
            </div>

            {/* Scientific Dynamic play controls */}
            <div className="bg-slate-900 border-t border-slate-800 p-4 flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:items-center justify-between">
              
              {/* Media button sets */}
              <div className="flex items-center space-x-3">
                <button
                  onClick={togglePlay}
                  className="p-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg transition-colors cursor-pointer"
                  title={isPlaying ? "Pause Video" : "Start Video"}
                >
                  {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                </button>

                <button
                  onClick={resetVideo}
                  className="p-2.5 bg-slate-800 hover:bg-slate-750 text-slate-300 rounded-lg transition-colors cursor-pointer"
                  title="Rewind/Restart Loop"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>

                {/* Progress bar info */}
                <div className="text-xs font-mono text-slate-400">
                  Time-lapse: <span className="text-white">{elapsedSeconds}s</span> / loop
                </div>
              </div>

              {/* Speed modifiers */}
              <div className="flex items-center space-x-2">
                <span className="text-[10px] uppercase font-bold text-slate-400 font-mono tracking-wider mr-2">Time-Lapse Speed:</span>
                {[0.5, 1, 2].map((sp) => (
                  <button
                    key={sp}
                    onClick={() => handleSpeedChange(sp)}
                    className={`px-3 py-1 rounded text-xs font-mono font-bold transition-all cursor-pointer ${
                      playbackSpeed === sp 
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                        : 'bg-slate-800 hover:bg-slate-700 text-slate-400 border border-slate-750'
                    }`}
                  >
                    {sp}x
                  </button>
                ))}
              </div>

            </div>

          </div>

          {/* Process scientific explanation footer card */}
          {activeVideo && (
            <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-5 space-y-3">
              <h4 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center space-x-2">
                <Activity className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                <span>Process Breakdown • {activeVideo.title}</span>
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-350 leading-relaxed font-light">
                {activeVideo.explanation}
              </p>
            </div>
          )}

        </div>

        {/* Right Video Playlist Selection Cards (4 cols) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-slate-50 dark:bg-slate-800/40 p-4 border border-slate-200 dark:border-slate-700 rounded-xl">
            <h3 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-3">Video Processes Index</h3>
            
            <div className="space-y-2.5">
              {videos.map((vid) => (
                <div
                  key={vid.id}
                  onClick={() => {
                    setActiveVideo(vid);
                    setIsPlaying(false);
                    setElapsedSeconds(0);
                    setPlaybackSpeed(1);
                  }}
                  className={`p-3.5 rounded-xl border-2 cursor-pointer transition-all bg-white dark:bg-slate-800 ${
                    activeVideo.id === vid.id
                      ? 'border-emerald-600 dark:border-emerald-400 ring-2 ring-emerald-500/10 shadow-md'
                      : 'border-slate-200 dark:border-slate-700 hover:border-slate-300'
                  }`}
                >
                  <h4 className="text-xs font-bold text-slate-800 dark:text-slate-150 tracking-tight">{vid.title}</h4>
                  
                  <div className="flex justify-between items-center mt-2.5">
                    <span className="text-[10px] font-mono text-slate-500">{vid.microscope_type.replace(' Microscopy', '')}</span>
                    <span className="text-[9px] px-1.5 py-0.5 bg-emerald-500/10 text-emerald-700 rounded font-bold uppercase tracking-wider">Time-lapse</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick learning tip */}
          <div className="p-4 bg-emerald-500/5 border border-emerald-500/25 rounded-2xl flex items-start space-x-3">
            <HelpCircle className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
            <div className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              <strong>Observation Trick:</strong> Live cell actions occur at dynamic nanometer measurements. Slow the playback down to <strong>0.5x</strong> to trace single kinesin motor steps transporting stained organelles along cellular microtubules!
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
