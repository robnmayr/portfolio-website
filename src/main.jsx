import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import '@fontsource-variable/exo-2'
import '@fontsource/work-sans'
import '@fontsource/silkscreen'
import '@fontsource/barlow-condensed/700.css'

import './styles/tokens.css'
import './styles/fonts.css'
import './styles/global.css'

import App from './App.jsx'
import { firstScreenAssets } from './lib/firstScreenAssets'
import { runPreloader } from './lib/preloader'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

runPreloader(firstScreenAssets())
