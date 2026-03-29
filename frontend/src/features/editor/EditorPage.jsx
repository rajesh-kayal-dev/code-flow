import React, { useState, useCallback, useRef, useEffect } from "react"
import { Sidebar } from "../collaboration/Sidebar"
import { CodeEditor } from "./CodeEditor"
import { OutputPanel } from "./OutputPanel"
import { EditorToolbar } from "./EditorToolbar"
import { useCollaboration } from "../collaboration/useCollaboration"
import { useEditor } from "./useEditor"
import { useAuth } from "../auth/useAuth"
import { DEFAULT_LANGUAGE, CODE_BOILERPLATES } from "../../utils/constants"

export const EditorPage = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [showTerminal, setShowTerminal] = useState(true)
  const [terminalHeight, setTerminalHeight] = useState(250)
  const [language, setLanguage] = useState(DEFAULT_LANGUAGE)
  const isResizing = useRef(false)
  
  const { username, handleExit } = useAuth()
  
  const { 
    users, 
    typingUsers, 
    lastEditor, 
    setLastEditor, 
    setTyping 
  } = useCollaboration(username)

  const { 
    handleMount: baseHandleMount, 
    output, 
    isRunning,
    runCode,
    changeLanguage
  } = useEditor(username, setTyping, setLastEditor)

  // Wrap handleMount to pass initial context
  const handleMount = useCallback((editor) => {
    baseHandleMount(editor, language, CODE_BOILERPLATES[language])
  }, [baseHandleMount, language])

  const handleLanguageChange = useCallback((newLang) => {
    setLanguage(newLang)
    const boilerplate = CODE_BOILERPLATES[newLang]
    changeLanguage(newLang, boilerplate)
  }, [changeLanguage])

  // Simple Resize Handle Logic
  const handleResizeInit = useCallback((e) => {
    isResizing.current = true
    document.body.style.cursor = "row-resize"
    document.body.style.userSelect = "none"
  }, [])

  useEffect(() => {
    const onMouseMove = (e) => {
      if (!isResizing.current) return
      const newHeight = window.innerHeight - e.clientY
      setTerminalHeight(Math.max(100, Math.min(newHeight, window.innerHeight - 200)))
    }

    const onMouseUp = () => {
      isResizing.current = false
      document.body.style.cursor = "default"
      document.body.style.userSelect = "auto"
    }

    window.addEventListener("mousemove", onMouseMove)
    window.addEventListener("mouseup", onMouseUp)
    return () => {
      window.removeEventListener("mousemove", onMouseMove)
      window.removeEventListener("mouseup", onMouseUp)
    }
  }, [])

  return (
    <div className="h-screen bg-slate-950 overflow-hidden flex flex-col font-mono text-gray-200">


      <div className="flex-1 flex overflow-hidden relative">
        <Sidebar 
          isOpen={sidebarOpen} 
          setOpen={setSidebarOpen} 
          users={users} 
          typingUsers={typingUsers} 
          lastEditor={lastEditor}
          currentUsername={username}
        />

        <main className={`flex-1 transition-all duration-300 flex flex-col ${sidebarOpen ? 'ml-0 lg:ml-72' : 'ml-0'}`}>
          <div className="flex-1 flex flex-col min-h-0">
            <EditorToolbar 
              selected={language} 
              onSelect={handleLanguageChange} 
              users={users}
              username={username}
              onExit={handleExit}
            />
            <div className="flex-1 min-h-0 relative">
              <CodeEditor onMount={handleMount} language={language} />
            </div>
            
            {showTerminal && (
              <OutputPanel 
                output={output} 
                onRun={() => runCode(language)} 
                isRunning={isRunning} 
                language={language}
                height={terminalHeight}
                onResizeInit={handleResizeInit}
                onClose={() => setShowTerminal(false)}
              />
            )}

            {!showTerminal && (
              <button 
                onClick={() => setShowTerminal(true)}
                className="fixed bottom-6 right-6 z-50 px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-gray-950 font-bold rounded-xl shadow-2xl transition-all active:scale-95 flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                OPEN TERMINAL
              </button>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}
