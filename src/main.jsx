import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import '@fontsource-variable/archivo'
import '@fontsource-variable/overpass'
import './index.css'
import App from './App.jsx'

// HashRouter keeps page links working on GitHub Pages, which can't rewrite URLs.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </StrictMode>,
)
