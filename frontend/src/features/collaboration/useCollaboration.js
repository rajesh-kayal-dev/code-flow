import { useState, useEffect, useMemo } from "react"
import { ydoc } from "../../lib/yjs"
import { createSocketProvider } from "../../lib/socket"

export const useCollaboration = (username) => {
  const [users, setUsers] = useState([])
  const [typingUsers, setTypingUsers] = useState(new Set())
  const [lastEditor, setLastEditor] = useState(null)

  const provider = useMemo(() => {
    if (!username) return null
    return createSocketProvider(username)
  }, [username])

  useEffect(() => {
    if (!provider || !username) return

    provider.awareness.setLocalStateField("user", { username })

    const updateUsers = () => {
      const states = Array.from(provider.awareness.getStates().values())
      const userList = states
        .filter(state => state.user && state.user.username)
        .map(state => state.user)
      setUsers(userList)
      
      const typing = new Set()
      states.forEach(state => {
        if (state.typing && state.user?.username) {
          typing.add(state.user.username)
        }
      })
      setTypingUsers(typing)
    }

    updateUsers()
    provider.awareness.on("change", updateUsers)

    const handleBeforeUnload = () => {
      provider.awareness.setLocalStateField("user", null)
    }

    window.addEventListener("beforeunload", handleBeforeUnload)

    return () => {
      provider?.disconnect()
      window.removeEventListener("beforeunload", handleBeforeUnload)
      provider?.awareness.off("change", updateUsers)
    }
  }, [username, provider])

  const setTyping = (isTyping) => {
    if (provider) {
      provider.awareness.setLocalStateField("typing", isTyping)
    }
  }

  return {
    users,
    typingUsers,
    lastEditor,
    setLastEditor,
    setTyping,
    provider
  }
}
