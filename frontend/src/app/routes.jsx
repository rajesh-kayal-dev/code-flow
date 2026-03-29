import React from "react"
import { Routes, Route, Navigate } from "react-router-dom"
import { JoinPage } from "../features/auth/JoinPage"
import { EditorPage } from "../features/editor/EditorPage"
import { useAuth } from "../features/auth/useAuth"

export const AppRoutes = () => {
  const { handleJoin, isConnecting } = useAuth()

  return (
    <Routes>
      <Route 
        path="/" 
        element={<JoinPage onJoin={handleJoin} isConnecting={isConnecting} />} 
      />
      <Route 
        path="/editor" 
        element={<EditorPage />} 
      />
      <Route 
        path="*" 
        element={<Navigate to="/" replace />} 
      />
    </Routes>
  )
}
