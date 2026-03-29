import React, { useState, useRef, useEffect } from "react"
import { LANGUAGES } from "../../utils/constants"

export const EditorToolbar = ({ selected, onSelect, users, username, onExit }) => {
  const [isLangOpen, setIsLangOpen] = useState(false)
  const [isProfileOpen, setIsProfileOpen] = useState(false)
  const langDropdownRef = useRef(null)
  const profileDropdownRef = useRef(null)
  
  const activeLang = LANGUAGES.find(l => l.id === selected) || LANGUAGES[0]

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (langDropdownRef.current && !langDropdownRef.current.contains(event.target)) {
        setIsLangOpen(false)
      }
      if (profileDropdownRef.current && !profileDropdownRef.current.contains(event.target)) {
        setIsProfileOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const handleLangSelect = (langId) => {
    onSelect(langId)
    setIsLangOpen(false)
  }

  const initials = username?.slice(0, 2).toUpperCase() || "RA"

  return (
    <div className="flex bg-slate-900/50 backdrop-blur-xl border-b border-white/10 p-2 px-4 gap-4 items-center relative z-50">
      
      {/* Left: Environment Selector */}
      <div className="flex items-center gap-4">
        <div className="flex items-center px-1 border-r border-white/10 mr-1">
          <span className="text-[10px] uppercase font-black tracking-widest text-white/40">
            Environment
          </span>
        </div>
        
        <div className="relative" ref={langDropdownRef}>
          <button
            onClick={() => setIsLangOpen(!isLangOpen)}
            className="flex items-center gap-3 px-3 py-1.5 rounded-lg text-sm font-mono bg-white/5 border border-white/10 text-white hover:bg-white/10 hover:border-white/20 transition-all active:scale-95 group"
          >
            <div className="flex items-center gap-2">
              <div className={`w-1.5 h-1.5 rounded-full ${selected === 'javascript' ? 'bg-amber-400' : 'bg-blue-400'}`}></div>
              <span className="font-medium">{activeLang.label}</span>
            </div>
            <svg 
              className={`w-3.5 h-3.5 text-gray-400 transition-transform duration-300 ${isLangOpen ? 'rotate-180' : ''}`} 
              fill="none" stroke="currentColor" viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {/* Lang Dropdown Menu */}
          {isLangOpen && (
            <div className="absolute top-full left-0 mt-2 w-48 bg-gray-900 border border-white/10 rounded-xl shadow-2xl backdrop-blur-xl overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
              <div className="py-1">
                {LANGUAGES.map((lang) => (
                  <button
                    key={lang.id}
                    onClick={() => handleLangSelect(lang.id)}
                    className={`w-full text-left px-4 py-2.5 flex items-center justify-between transition-colors ${
                      selected === lang.id 
                        ? "bg-amber-400/10 text-amber-400" 
                        : "text-gray-400 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-1 h-1 rounded-full ${
                        selected === lang.id ? "bg-amber-400" : "bg-white/20"
                      }`}></div>
                      <span className="font-mono text-xs">{lang.label}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="flex-1"></div>

      {/* Right: Status and Profile */}
      <div className="flex items-center gap-6">
        {/* Online Count */}
        <div className="flex items-center gap-2 px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
          <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.5)]"></div>
          <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest">
            {users?.length || 1} online
          </span>
        </div>

        {/* User Profile */}
        <div className="relative" ref={profileDropdownRef}>
          <button 
            onClick={() => setIsProfileOpen(!isProfileOpen)}
            className="flex items-center gap-3 pl-1 pr-3 py-1 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full transition-all group"
          >
            <div className="w-7 h-7 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-[10px] font-black text-white shadow-lg ring-1 ring-white/10 group-hover:scale-105 transition-transform">
              {initials}
            </div>
            <span className="text-xs font-semibold text-gray-300 group-hover:text-white transition-colors truncate max-w-[100px]">
              {username}
            </span>
            <svg 
              className={`w-3.5 h-3.5 text-gray-500 transition-transform duration-300 ${isProfileOpen ? 'rotate-180' : ''}`} 
              fill="none" stroke="currentColor" viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {/* Profile Dropdown */}
          {isProfileOpen && (
            <div className="absolute top-full right-0 mt-2 w-40 bg-gray-900 border border-white/10 rounded-2xl shadow-2xl backdrop-blur-xl overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
              <div className="p-1.5">
                <button
                  onClick={onExit}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-[10px] font-black uppercase tracking-widest text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-all rounded-xl"
                >
                  <span>🚪</span>
                  Exit session
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
