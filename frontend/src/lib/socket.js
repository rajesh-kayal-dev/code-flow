import { SocketIOProvider } from "y-socket.io"
import { ydoc } from "./yjs"

export const createSocketProvider = (username) => {
  return new SocketIOProvider("/", "monaco", ydoc, {
    autoConnect: true,
  })
}
