import React, { useRef, useEffect } from "react"

export const OutputPanel = ({ output, onRun, isRunning, height, onResizeInit, onClose, language }) => {
  const scrollRef = useRef(null)
  const isJS = language === "javascript"

  // Auto-scroll to bottom as logs come in
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [output])

  const getLogClass = (type) => {
    switch (type) {
      case "command": return "text-white opacity-80"
      case "info": return "text-blue-400"
      case "success": return "text-emerald-400"
      case "error": return "text-red-400"
      default: return "text-gray-300"
    }
  }

  return (
    <div 
      className="flex flex-col bg-gray-950 border-t border-white/10 font-mono text-sm relative select-none"
      style={{ height: `${height}px` }}
    >
      {/* Resize Handle */}
      <div 
        onMouseDown={onResizeInit}
        className="absolute top-0 left-0 w-full h-1 cursor-row-resize bg-transparent hover:bg-emerald-500/50 transition-colors z-50"
      />

      {/* Terminal Header */}
      <div className="flex items-center justify-between px-4 py-2 bg-white/5 border-b border-white/5 flex-shrink-0">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
            <div className="w-3 h-3 rounded-full bg-amber-500/50"></div>
            <div className="w-3 h-3 rounded-full bg-emerald-500/50"></div>
          </div>
          <span className="text-[10px] uppercase font-black tracking-widest text-gray-500 ml-2">
            Terminal — {language}
          </span>
          {!isJS && (
            <span className="text-[9px] bg-amber-500/10 text-amber-500/80 px-2 py-0.5 rounded-full border border-amber-500/20 font-bold ml-2 animate-pulse">
              Execution Coming Soon
            </span>
          )}
        </div>
        
        <div className="flex items-center gap-3">
          <button
            onClick={onRun}
            disabled={isRunning}
            className={`px-4 py-1 rounded-lg text-xs font-bold transition-all transform active:scale-95 ${
              isRunning 
                ? "bg-amber-400/20 text-amber-200 cursor-not-allowed" 
                : isJS 
                  ? "bg-emerald-500 text-gray-950 hover:bg-emerald-400 hover:shadow-lg hover:shadow-emerald-500/20"
                  : "bg-white/5 text-gray-400 hover:bg-white/10"
            }`}
          >
            {isRunning ? (
              <span className="flex items-center gap-2">
                <div className="w-3 h-3 border-2 border-amber-400 border-t-transparent rounded-full animate-spin"></div>
                RUNNING
              </span>
            ) : (
              isJS ? "▶ RUN" : "⚠️ RUN (Soon)"
            )}
          </button>

          <button
            onClick={onClose}
            className="p-1 px-2.5 rounded-lg bg-white/5 hover:bg-red-500/20 hover:text-red-400 text-gray-400 transition-all text-xs border border-white/5"
            title="Minimize Terminal"
          >
            ✕
          </button>
        </div>
      </div>

      {/* Terminal Output */}
      <div 
        ref={scrollRef}
        className="flex-1 p-4 overflow-y-auto space-y-1.5 scroll-smooth custom-scrollbar select-text"
      >
        {output.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-gray-700 opacity-40">
            <svg className="w-10 h-10 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <p className="text-[10px] uppercase tracking-[0.2em]">Ready for execution</p>
          </div>
        ) : (
          output.map((log, index) => (
            <div 
              key={index} 
              className={`leading-relaxed whitespace-pre-wrap ${getLogClass(log.type)}`}
            >
              {log.type === "command" && <span className="text-emerald-500 mr-2">$</span>}
              {log.text}
            </div>
          ))
        )}
      </div>
    </div>
  )
}
