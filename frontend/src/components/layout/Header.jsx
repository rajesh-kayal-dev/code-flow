import React from "react"
import { Logo } from "../common/Logo"

export const Header = ({ username, users, typingUsers, onExit }) => {
  return (
    <header className="bg-slate-950/40 backdrop-blur-3xl border-b border-white/5 sticky top-0 z-[60] px-6 py-3 w-full">
      <div className="w-full grid grid-cols-3 items-center">
        
        {/* Left: Branding */}
        <div className="flex items-center gap-4 group cursor-default">
          <Logo size="sm" className="opacity-90 group-hover:opacity-100 group-hover:scale-105" />
          <div className="flex flex-col">
            <h1 className="text-sm font-black text-white tracking-widest uppercase leading-none">
              CodeFlow
            </h1>
            <span className="text-[8px] font-bold text-emerald-500 uppercase tracking-[0.2em] mt-1 drop-shadow-sm">
              Studio PRO
            </span>
          </div>
        </div>
        
        {/* Center: Environment / Activity */}
        <div className="flex justify-center flex-col items-center gap-1.5">
          {typingUsers.size > 0 && Array.from(typingUsers).some(u => u !== username) ? (
            <div className="px-4 py-1.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-black uppercase tracking-[0.1em] rounded-full animate-pulse flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></div>
              {Array.from(typingUsers)
                .filter(u => u !== username)
                .slice(0, 1) // Show only the first typing user for cleaner UI
                .map(u => (
                  <span key={u}>{u} is typing...</span>
                ))}
            </div>
          ) : (
            <div className="px-4 py-1.5 bg-white/5 border border-white/10 text-[9px] font-black uppercase tracking-[0.25em] text-gray-500 rounded-full flex items-center gap-2">
              <div className="w-1 h-1 bg-gray-700 rounded-full"></div>
              Stable Connection
            </div>
          )}
        </div>
        
        {/* Right: User Information */}
        <div className="flex items-center justify-end gap-5">
          <div className="hidden md:flex flex-col items-end">
             <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full shadow-[0_0_8px_rgba(16,185,129,0.5)]"></div>
                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
                  {users.length} Online
                </span>
             </div>
          </div>
          
          <div className="relative group">
            <div className="flex items-center gap-3 bg-white/5 pr-4 pl-1 py-1 rounded-2xl border border-white/5 hover:bg-white/10 transition-all cursor-pointer group">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 via-indigo-600 to-indigo-700 rounded-xl flex items-center justify-center shadow-lg ring-1 ring-white/20 transform group-hover:scale-105 transition-transform">
                <span className="text-[10px] font-black text-white italic tracking-tighter">
                  {username.slice(0, 2).toUpperCase()}
                </span>
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] font-black text-white uppercase tracking-wider truncate max-w-[80px]">
                  {username}
                </span>
                <span className="text-[8px] font-bold text-gray-500 uppercase tracking-tight"> Collaborator </span>
              </div>
              <svg className="w-3 h-3 text-gray-600 group-hover:text-white transition-colors ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
            
            <div className="absolute right-0 top-full mt-2 w-44 bg-gray-900/90 backdrop-blur-3xl border border-white/10 rounded-[1.5rem] shadow-[0_20px_40px_rgba(0,0,0,0.5)] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50 p-1.5">
              <button
                onClick={onExit}
                className="w-full flex items-center gap-3 px-4 py-3 text-[10px] font-black uppercase tracking-widest text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-all rounded-xl"
              >
                <span className="text-sm">🚪</span>
                Terminate
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
