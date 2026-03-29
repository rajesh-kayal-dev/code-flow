import React from "react"

export const UserItem = ({ user, isTyping }) => {
  return (
    <div className="group flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 transition-all backdrop-blur-sm">
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center shadow-lg ring-1 ring-white/30 flex-shrink-0 text-xs font-bold text-white ${
        isTyping 
          ? 'bg-gradient-to-br from-emerald-400 to-teal-500 animate-pulse ring-emerald-400/50' 
          : 'bg-gradient-to-br from-indigo-400 to-purple-500'
      }`}>
        {user.username.slice(0, 2).toUpperCase()}
      </div>
      <div className="min-w-0 flex-1">
        <p className="font-semibold text-white text-sm truncate">{user.username}</p>
        <p className={`text-xs font-mono transition-colors ${
          isTyping 
            ? 'text-emerald-300 animate-pulse' 
            : 'text-gray-400'
        }`}>
          {isTyping ? 'typing...' : 'online'}
        </p>
      </div>
    </div>
  )
}
