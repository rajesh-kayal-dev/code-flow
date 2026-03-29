import React from "react"

export const Logo = ({ size = "md", className = "", showText = true, vertical = false }) => {
  const sizes = {
    sm: "w-8 h-8",
    md: "w-12 h-12",
    lg: "w-16 h-16"
  }

  const textSizes = {
    sm: "text-lg",
    md: "text-2xl",
    lg: "text-3xl"
  }

  return (
    <div className={`flex ${vertical ? 'flex-col items-center gap-6' : 'items-center gap-4'} ${className}`}>
      {/* Icon Container */}
      <div className={`${sizes[size]} relative group`}>
        {/* Glow Effect */}
        <div className="absolute inset-0 bg-orange-600/20 blur-2xl rounded-2xl group-hover:bg-orange-500/40 transition-all duration-700"></div>
        
        {/* SVG Icon */}
        <div className="relative h-full w-full bg-[#0a0a0f] rounded-[1.1rem] border border-white/5 shadow-[0_0_30px_rgba(0,0,0,0.5)] flex items-center justify-center overflow-hidden transform transition-all duration-500 group-hover:scale-105 group-hover:border-white/10 group-hover:shadow-[0_0_40px_rgba(249,115,22,0.15)]">
          <svg viewBox="0 0 100 100" fill="none" className="w-[55%] h-[55%] filter drop-shadow-[0_0_8px_rgba(249,115,22,0.4)]" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="logo_grad" x1="20" y1="20" x2="80" y2="80" gradientUnits="userSpaceOnUse">
                <stop stopColor="#f59e0b" />
                <stop offset="0.5" stopColor="#fb923c" />
                <stop offset="1" stopColor="#f97316" />
              </linearGradient>
            </defs>
            
            {/* Left Bracket < */}
            <path 
              d="M38 32L24 50L38 68" 
              stroke="url(#logo_grad)" 
              strokeWidth="12" 
              strokeLinecap="round" 
              strokeLinejoin="round" 
            />
            
            {/* Right Flow (Slash + >) */}
            <path 
              d="M62 32L76 50L62 68" 
              stroke="url(#logo_grad)" 
              strokeWidth="12" 
              strokeLinecap="round" 
              strokeLinejoin="round" 
            />
            
            <path 
              d="M58 24L42 76" 
              stroke="url(#logo_grad)" 
              strokeWidth="11" 
              strokeLinecap="round" 
              opacity="0.8"
            />
          </svg>
        </div>
      </div>

      {/* Brand Text */}
      {showText && (
        <div className={`flex flex-col ${vertical ? 'items-center text-center' : ''}`}>
          <h1 className={`${textSizes[size]} font-black text-white tracking-tighter leading-none`}>
            Code<span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-400 to-orange-600">Flow</span>
          </h1>
          {size !== "sm" && (
            <span className={`text-[10px] font-bold text-gray-500 uppercase tracking-[0.3em] mt-2 ml-0.5 opacity-60 ${vertical ? 'mr-[-0.3em]' : ''}`}>
              Real-time collaborative coding
            </span>
          )}
        </div>
      )}
    </div>
  )
}
