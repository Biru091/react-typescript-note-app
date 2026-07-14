import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { NoteProvider } from './context/Notecontext.tsx'
createRoot(document.getElementById('root')!).render(
  <NoteProvider>
    <App />

  </NoteProvider>
)
