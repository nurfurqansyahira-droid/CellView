import React, { useState, useRef, useEffect } from "react";
import { MicroscopeVideo, AnnotationPoint } from "../types";
import { Play, Pause, RotateCcw, Activity, MonitorPlay, Eye, HelpCircle, GraduationCap, Video, Youtube, AlertTriangle, RefreshCw } from "lucide-react";

interface VideoGalleryProps {
  videos: MicroscopeVideo[];
}

export default function VideoGallery({ videos }: VideoGalleryProps) {
  const [activeVideo, setActiveVideo] = useState<MicroscopeVideo>(videos[0] || null);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1); // 0.5x, 1x, 2x
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);
  const [activeAnnotation, setActiveAnnotation] = useState<AnnotationPoint | null>(null);
  
  // Player modes: 'microscope' (Mixkit time-lapse) vs 'lecture' (YouTube embed)
  const [playerMode, setPlayerMode] = useState<'microscope' | 'lecture'>('lecture');
  const [iframeLoading, setIframeLoading] = useState<boolean>(true);
  const [iframeError, setIframeError] = useState<boolean>(false);

  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    // Reset state on switching videos
    setIframeLoading(true);
    setIframeError(false);
    setIsPlaying(false);
    setElapsedSeconds(0);
    setPlaybackSpeed(1);
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.playbackRate = 1;
    }
  }, [activeVideo, playerMode]);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
    } else {
      videoRef.current.play().catch(err => {
        console.error("Video play err:", err);
        setIframeError(true);
      });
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

  const handleIframeLoad = () => {
    setIframeLoading(false);
  };

  const handleIframeError = () => {
    setIframeError(true);
    setIframeLoading(false);
  };

  return (
    <div className="py-2 duration-200 animate-fade-in" id="videos-section">
      
      {/* Scope Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4 border-b border-slate-100 dark:border-slate-800 pb-5">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center space-x-2">
            <MonitorPlay className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
            <span>Interactive Video & Process Lectures</span>
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 pb-1">
            Observe mechanical mitosis spindle splitting, sentinel macrophage crawls, and Elodea leaf cytoplasmic currents.
          </p>
        </div>

        {/* View Mode Actions */}
        {activeVideo?.embed_url && (
          <div className="flex items-center space-x-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
            <button
              onClick={() => setPlayerMode('lecture')}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg cursor-pointer transition-all flex items-center space-x-1.5 ${
                playerMode === 'lecture'
                  ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-200 shadow-sm'
                  : 'text-slate-500 hover:text-slate-850'
              }`}
            >
              <Youtube className="h-3.5 w-3.5 text-red-500" />
              <span>Embedded Lecture</span>
            </button>
            <button
              onClick={() => setPlayerMode('microscope')}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg cursor-pointer transition-all flex items-center space-x-1.5 ${
                playerMode === 'microscope'
                  ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-200 shadow-sm'
                  : 'text-slate-500 hover:text-slate-850'
              }`}
            >
              <Video className="h-3.5 w-3.5 text-teal-600" />
              <span>Timelapse Loop</span>
            </button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Video Panel (8 cols) */}
        <div className="lg:col-span-8 space-y-5">
          <div className="bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl relative">
            
            {/* Banner live overlay */}
            <div className="absolute top-4 left-4 z-20 bg-red-650/90 text-white font-mono text-[9px] font-bold tracking-widest px-2.5 py-1 rounded-md shadow flex items-center space-x-1.5 pointer-events-none">
              <span className="h-1.5 w-1.5 bg-white rounded-full animate-ping"></span>
              <span>{playerMode === 'lecture' ? "YOUTUBE BROADCAST" : "MICROSCOPE FEED"}</span>
            </div>

            {/* 1. Youtube Embed Player Mode */}
            {playerMode === 'lecture' && activeVideo?.embed_url ? (
              <div className="relative aspect-video bg-black rounded-t-xl overflow-hidden flex items-center justify-center">
                {iframeLoading && (
                  <div className="absolute inset-0 bg-slate-900 border border-slate-800 flex flex-col items-center justify-center space-y-3 z-10">
                    <RefreshCw className="h-8 w-8 text-indigo-500 animate-spin" />
                    <span className="text-xs text-slate-400 font-mono">Initializing YouTube Node...</span>
                  </div>
                )}
                
                {iframeError ? (
                  <div className="absolute inset-0 bg-slate-950 flex flex-col items-center justify-center p-6 text-center space-y-4 z-10">
                    <AlertTriangle className="h-12 w-12 text-yellow-500 animate-bounce" />
                    <div>
                      <h4 className="text-sm font-bold text-white">Lecture connection paused</h4>
                      <p className="text-xs text-slate-400 max-w-sm mt-1 leading-relaxed">
                        YouTube sandboxed frames might be restricted by local proxy nodes. Toggle back to Microscope Timelapse mode below.
                      </p>
                    </div>
                    <button
                      onClick={() => setPlayerMode('microscope')}
                      className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 rounded-xl text-xs font-bold cursor-pointer"
                    >
                      Use Direct Timelapse Feed
                    </button>
                  </div>
                ) : (
                  <iframe
                    src={activeVideo.embed_url}
                    title={activeVideo.title}
                    onLoad={handleIframeLoad}
                    onError={handleIframeError}
                    className="w-full h-full border-none"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                )}
              </div>
            ) : (
              /* 2. Direct microscope time-lapse mp4 HTML5 player */
              <div className="relative aspect-video bg-black flex items-center justify-center">
                {iframeError ? (
                  <div className="absolute inset-0 bg-slate-950 flex flex-col items-center justify-center p-6 text-center space-y-3 z-10">
                    <AlertTriangle className="h-8 w-8 text-yellow-500" />
                    <span className="text-xs text-slate-400">Timelapse MP4 feed failed to load.</span>
                  </div>
                ) : (
                  <video
                    ref={videoRef}
                    src={activeVideo?.video_url}
                    poster={activeVideo?.poster_url}
                    className="w-full h-full object-cover opacity-80"
                    loop
                    muted
                    onTimeUpdate={handleTimeUpdate}
                    onClick={togglePlay}
                    onError={() => setIframeError(true)}
                    referrerPolicy="no-referrer"
                  />
                )}

                {/* Overlaid markers during video */}
                {activeVideo?.interactive_annotations?.map((marker) => (
                  <button
                    key={marker.id}
                    onMouseEnter={() => setActiveAnnotation(marker)}
                    onMouseLeave={() => setActiveAnnotation(null)}
                    type="button"
                    className="absolute w-5 h-5 rounded-full bg-emerald-500/95 border border-white z-20 hover:scale-125 transition-transform shadow-lg cursor-pointer"
                    style={{ left: `${marker.x}%`, top: `${marker.y}%` }}
                  >
                    <Eye className="h-3 w-3 text-white mx-auto" />
                  </button>
                ))}

                {/* Playback instruction when paused */}
                {!isPlaying && !iframeError && (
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
                  <div className="absolute bottom-4 left-4 right-4 bg-slate-950/95 border border-emerald-500/35 p-3 rounded-xl z-30 transition-all text-left">
                    <h5 className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest">{activeAnnotation.label}</h5>
                    <p className="text-[11px] text-slate-300 mt-1 leading-relaxed">{activeAnnotation.description}</p>
                  </div>
                )}
              </div>
            )}

            {/* Microscope controls - only shown for direct timelapse loop mode */}
            {playerMode === 'microscope' && (
              <div className="bg-slate-900 border-t border-slate-800 p-4 flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:items-center justify-between">
                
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
                    className="p-2.5 bg-slate-850 hover:bg-slate-800 text-slate-300 rounded-lg transition-colors cursor-pointer"
                    title="Rewind/Restart Loop"
                  >
                    <RotateCcw className="h-4 w-4" />
                  </button>

                  <div className="text-xs font-mono text-slate-400">
                    Time-lapse: <span className="text-white">{elapsedSeconds}s</span> / loop
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <span className="text-[10px] uppercase font-bold text-slate-400 font-mono tracking-wider mr-2">Time-Lapse Speed:</span>
                  {[0.5, 1, 2].map((sp) => (
                    <button
                      key={sp}
                      onClick={() => handleSpeedChange(sp)}
                      className={`px-3 py-1 rounded text-xs font-mono font-bold transition-all cursor-pointer ${
                        playbackSpeed === sp 
                          ? 'bg-emerald-500/25 text-emerald-300 border border-emerald-550/30'
                          : 'bg-slate-800 hover:bg-slate-700 text-slate-400 border border-slate-750'
                      }`}
                    >
                      {sp}x
                    </button>
                  ))}
                </div>

              </div>
            )}

          </div>

          {/* Process scientific explanation block */}
          {activeVideo && (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-4 shadow-sm animate-fade-in">
              <div className="flex items-center space-x-2">
                <Activity className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                <h3 className="text-base font-bold text-slate-900 dark:text-white capitalize">
                  Process: {activeVideo.title}
                </h3>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-350 leading-relaxed">
                {activeVideo.explanation}
              </p>

              {/* Learning Objectives milestones */}
              {activeVideo.learning_objectives && activeVideo.learning_objectives.length > 0 && (
                <div className="bg-indigo-500/5 dark:bg-indigo-400/5 p-4 rounded-xl border border-indigo-500/10 space-y-2.5">
                  <h4 className="text-xs font-extrabold text-indigo-700 dark:text-indigo-400 uppercase tracking-wider flex items-center space-x-1.5">
                    <GraduationCap className="h-4 w-4" />
                    <span>Undergraduate Syllabus Milestones</span>
                  </h4>
                  <ul className="text-xs text-slate-600 dark:text-slate-350 list-disc pl-5 space-y-1.5">
                    {activeVideo.learning_objectives.map((obj, i) => (
                      <li key={i}>{obj}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

        </div>

        {/* Right Playlist index */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-slate-50 dark:bg-slate-850 p-4 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm">
            <h3 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-3">Video Processes Index</h3>
            
            <div className="space-y-2.5">
              {videos.map((vid) => (
                <div
                  key={vid.id}
                  onClick={() => setActiveVideo(vid)}
                  className={`p-3.5 rounded-xl border-2 cursor-pointer transition-all bg-white dark:bg-slate-900 ${
                    activeVideo.id === vid.id
                      ? 'border-emerald-600 dark:border-emerald-400 ring-2 ring-emerald-500/10 shadow-md'
                      : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-750'
                  }`}
                >
                  <h4 className="text-xs font-extrabold text-slate-800 dark:text-slate-150 tracking-tight">{vid.title}</h4>
                  
                  <div className="flex justify-between items-center mt-2.5">
                    <span className="text-[10px] font-mono text-slate-500">{vid.microscope_type.replace(' Microscopy', '')}</span>
                    <span className="text-[9px] px-1.5 py-0.5 bg-emerald-500/10 text-emerald-700 rounded font-bold uppercase tracking-wider">Broadcaster</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 bg-emerald-500/5 dark:bg-emerald-400/5 border border-emerald-550/15 rounded-2xl flex items-start space-x-3">
            <HelpCircle className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
            <div className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              <strong>Observation tips:</strong> YouTube lecture embeds feature expert explanations regarding molecular assemblies, motor speeds & cellular division stages. Select the video tabs above or examine with Timelapse Loop mode anytime!
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
