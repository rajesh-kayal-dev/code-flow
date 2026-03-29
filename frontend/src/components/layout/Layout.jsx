import React from "react"
import { Footer } from "./Footer"

export const Layout = ({ children }) => {
  return (
    <div className="h-screen bg-gradient-to-br from-slate-950 via-purple-950/20 to-slate-950 overflow-hidden flex flex-col font-mono text-gray-200">
      <main className="flex-1 flex overflow-hidden relative">
        {children}
      </main>
      <Footer />
    </div>
  )
}
