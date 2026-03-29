import React from "react"
import { UserItem } from "./UserItem"

export const Sidebar = ({ isOpen, setOpen, users, typingUsers, lastEditor, currentUsername }) => {
  return (
    <>
      {/* Sidebar Toggle - Always Visible */}
      <button
        onClick={() => setOpen(!isOpen)}
        className="z-30 fixed left-0 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 hover:bg-white/20 
                   backdrop-blur-xl border border-white/20 rounded-r-3xl shadow-xl hover:shadow-2xl 
                   flex items-center justify-center transition-all duration-300 lg:left-72 lg:hover:left-72 lg:-ml-12"
        style={{
          left: isOpen ? '17.5rem' : '0',
          transition: 'left 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
        }}
      >
        <svg className={`w-5 h-5 text-white transition-transform ${isOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      {/* Sidebar Content */}
      <aside className={`fixed inset-y-0 left-0 z-20 bg-white/3 backdrop-blur-xl border-r border-white/5 shadow-2xl transition-transform duration-300 flex flex-col w-72 overflow-hidden lg:relative lg:translate-x-0 ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        
        <div className="px-6 py-5 border-b border-white/5 flex-shrink-0 bg-white/2">
          <div className="flex items-center justify-between mb-1">
            <h2 className="text-sm font-black text-white/90 uppercase tracking-widest">
              Code Group
            </h2>
            <button
              onClick={() => setOpen(false)}
              className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 transition-colors lg:hidden text-gray-400"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <div className="flex items-center gap-1.5 opacity-40">
            <span className="w-1 h-1 bg-emerald-500 rounded-full animate-pulse"></span>
            <p className="text-[10px] text-gray-300 font-bold uppercase tracking-[0.15em]">Live Session</p>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-3 py-4">
          {users.length === 0 ? (
            <div className="text-center py-16 text-gray-500 space-y-3">
              <div className="w-16 h-16 bg-gray-800/30 rounded-2xl flex items-center justify-center mx-auto shadow-lg">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <p className="text-sm font-medium">Waiting for collaborators</p>
            </div>
          ) : (
            <div className="space-y-2">
              {users.map((user) => (
                <UserItem 
                  key={user.username} 
                  user={user} 
                  isTyping={typingUsers.has(user.username)} 
                />
              ))}
            </div>
          )}
        </div>

        {lastEditor && lastEditor !== currentUsername && (
          <div className="p-4 border-t border-white/10 bg-amber-900/20 backdrop-blur-sm">
            <p className="text-xs text-amber-200 font-mono">
              ✏️ Last edit: <span className="font-semibold text-amber-100">@{lastEditor}</span>
            </p>
          </div>
        )}
      </aside>
    </>
  )
}
