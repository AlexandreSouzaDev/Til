import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'bootstrap/js/dist/collapse'
import 'bootstrap/js/dist/dropdown'
import 'bootstrap/js/dist/modal'
import 'bootstrap/js/dist/offcanvas'
import '@fontsource-variable/host-grotesk'
import './styles/main.scss'
import App from './App'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
