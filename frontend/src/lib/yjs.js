import * as Y from "yjs"

// Central shared yDoc
export const ydoc = new Y.Doc()

// Helper to get language-specific shared text
export const getLanguageText = (langId) => ydoc.getText(langId)
