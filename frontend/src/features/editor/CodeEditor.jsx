import React from "react"
import { Editor } from "@monaco-editor/react"
import { DEFAULT_CODE } from "../../utils/constants"

export const CodeEditor = ({ onMount, language }) => {
  return (
    <div className="flex-1 relative overflow-hidden h-full">
      <Editor
        height="100%"
        language={language}
        defaultValue={DEFAULT_CODE}
        theme="vs-dark"
        onMount={onMount}
        options={{
          minimap: { enabled: false },
          fontSize: 15,
          fontFamily: "'JetBrains Mono', 'Fira Code', Consolas, monospace",
          wordWrap: "on",
          scrollBeyondLastLine: false,
          padding: { top: 20, bottom: 20 },
          lineNumbers: "on",
        }}
      />
    </div>
  )
}
