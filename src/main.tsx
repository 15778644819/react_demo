import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import "./styles/reset.scss"
import './assets/icon/icon.css'
import { GlobalConfigProvider } from "./utils/GlobalConfigContext.tsx";

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <GlobalConfigProvider>
      <App />
    </GlobalConfigProvider>
  </StrictMode>,
)
