import React from "react"
import { Logo } from "../../components/common/Logo"

export const JoinPage = ({ onJoin, isConnecting }) => {
  const handleSubmit = (e) => {
    e.preventDefault()
    const username = e.target.username.value.trim()
    if (username) {
      onJoin(username)
    }
  }

  return (
    <div className="min-h-screen w-full bg-slate-950 relative flex items-center justify-center p-6 overflow-hidden">
      {/* Background Decorative Blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-amber-500/20 rounded-full blur-[120px] animate-pulse"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-orange-600/10 rounded-full blur-[120px]"></div>

      <div className="w-full max-w-[440px] relative z-10">
        <div className="flex justify-center mb-12">
          <Logo size="lg" vertical={false} className="pl-4" />
        </div>

        <div className="bg-white/[0.03] backdrop-blur-3xl rounded-[2.5rem] p-10 border border-white/10 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.6)]">
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="space-y-3">
              <label className="block text-xs font-black uppercase tracking-widest text-gray-500 ml-1">
                Enter your identity
              </label>
              <input
                type="text"
                name="username"
                placeholder="e.g. alex_dev"
                className="w-full px-6 py-5 bg-white/[0.03] border border-white/10 rounded-2xl text-white placeholder-gray-600 
                         focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500/50 
                         transition-all duration-500 text-lg font-medium shadow-inner"
                required
                minLength={2}
                maxLength={16}
                autoFocus
              />
            </div>

            <button
              type="submit"
              disabled={isConnecting}
              className="group w-full py-5 px-8 bg-gradient-to-r from-amber-400 to-orange-500 
                         hover:from-amber-500 hover:to-orange-600 text-gray-950 font-black 
                         rounded-2xl text-lg shadow-2xl shadow-orange-500/20 hover:shadow-orange-500/40 
                         transform transition-all duration-300 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isConnecting ? (
                <span className="flex items-center justify-center gap-3">
                  <div className="w-5 h-5 border-3 border-gray-950 border-t-transparent rounded-full animate-spin"></div>
                  JOINING...
                </span>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  START CODING
                  <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </span>
              )}
            </button>
          </form>
        </div>
        
        <p className="text-center mt-10 text-[10px] text-gray-600 font-bold uppercase tracking-[0.3em]">
          Powered by YJS & Monaco
        </p>
      </div>
    </div>
  )
}
