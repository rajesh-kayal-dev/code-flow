import React, { createContext, useState, useCallback, useEffect } from "react"
import { useNavigate, useLocation } from "react-router-dom"

export const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  const navigate = useNavigate()
  const location = useLocation()
  
  const [username, setUsername] = useState(() => {
    return new URLSearchParams(window.location.search).get("username") || ""
  })
  const [isConnecting, setIsConnecting] = useState(false)

  // Side Effect: Dynamic Page Title
  useEffect(() => {
    if (username && location.pathname === "/editor") {
      document.title = `${username} • CodeFlow`
    } else {
      document.title = `CodeFlow Studio`
    }
  }, [username, location.pathname])

  const handleJoin = useCallback((newUsername) => {
    if (!newUsername) return
    setIsConnecting(true)
    setUsername(newUsername)
    navigate(`/editor?username=${encodeURIComponent(newUsername)}`)
  }, [navigate])

  const handleExit = useCallback(() => {
    setIsConnecting(false) // Fixed the bug: Reset connecting state
    setUsername("")
    navigate("/")
  }, [navigate])

  return (
    <AuthContext.Provider value={{ username, isConnecting, handleJoin, handleExit }}>
      {children}
    </AuthContext.Provider>
  )
}
