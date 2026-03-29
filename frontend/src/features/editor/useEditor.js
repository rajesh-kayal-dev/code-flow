import { useRef, useCallback, useState } from "react"
import { MonacoBinding } from "y-monaco"
import { ydoc, getLanguageText } from "../../lib/yjs"

export const useEditor = (username, setTyping, setLastEditor) => {
  const editorRef = useRef(null)
  const bindingRef = useRef(null)
  const [output, setOutput] = useState([])
  const [isRunning, setIsRunning] = useState(false)

  const bindLanguage = useCallback((langId, boilerplate) => {
    if (!editorRef.current) return

    // 1. Destroy existing binding to avoid cross-syncing
    if (bindingRef.current) {
       bindingRef.current.destroy()
    }

    // 2. Get the specific shared text for this language environment
    const langText = getLanguageText(langId)

    // 3. Apply boilerplate ONLY if this buffer is fresh/empty
    if (boilerplate && langText.toString().trim() === "") {
      ydoc.transact(() => {
        langText.delete(0, langText.length)
        langText.insert(0, boilerplate)
      })
    }

    // 4. Re-bind the editor to the new shared language environment
    bindingRef.current = new MonacoBinding(
      langText,
      editorRef.current.getModel(),
      new Set([editorRef.current]),
    )
  }, [])

  const handleMount = useCallback((editor, currentLanguage, initialBoilerplate) => {
    editorRef.current = editor
    
    // Initial binding
    bindLanguage(currentLanguage, initialBoilerplate)

    const timeoutRef = { current: null }
    
    editor.onDidChangeModelContent(() => {
      if (username) {
        setLastEditor(username)
        setTyping(true)
        
        if (timeoutRef.current) {
          clearTimeout(timeoutRef.current)
        }
        
        timeoutRef.current = setTimeout(() => {
          setTyping(false)
        }, 2000)
      }
    })
  }, [username, setTyping, setLastEditor, bindLanguage])

  const runCode = useCallback(async (currentLanguage = "javascript") => {
    if (!editorRef.current || isRunning) return
    
    const code = editorRef.current.getValue()
    setIsRunning(true)
    setOutput([])
    
    const addLog = (text, type = "info") => {
      setOutput((prev) => [...prev, { text, type }])
    }

    const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms))

    if (currentLanguage !== "javascript") {
      addLog(`⚠️ ${currentLanguage.toUpperCase()} execution coming soon!`, "info")
      setIsRunning(false)
      return
    }

    addLog(`$ codeflow run javascript...`, "command")
    await sleep(300)

    try {
      const logs = []
      const originalLog = console.log
      
      console.log = (...args) => {
        logs.push(args.map(arg => 
          typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg)
        ).join(" "))
      }

      try {
        const execute = new Function(code)
        execute()
      } finally {
        console.log = originalLog
      }

      if (logs.length === 0) {
        addLog("No output", "info")
      } else {
        for (const log of logs) {
          addLog(log, "success")
          await sleep(150)
        }
      }
    } catch (err) {
      addLog(`❌ Runtime Error: ${err.message}`, "error")
    } finally {
      setIsRunning(false)
    }
  }, [isRunning])

  const changeLanguage = useCallback((newLanguage, boilerplate) => {
    bindLanguage(newLanguage, boilerplate)
  }, [bindLanguage])

  return {
    editorRef,
    output,
    isRunning,
    handleMount,
    runCode,
    changeLanguage
  }
}
