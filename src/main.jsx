import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import '@fontsource/inter-tight/400.css'
import '@fontsource/inter-tight/500.css'
import './styles/global.css'

window.lenis = new Lenis({
  autoRaf: true,
  anchors: { lerp: 0.04 },
  wheelMultiplier: 0.8,
  lerp: 0.1,
})
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)