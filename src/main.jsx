import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import { BrowserRouter } from 'react-router-dom'
import { TaskFormShowProvider } from './context/ToggleFormContext.jsx'
import { AuthContextProvider } from './context/AuthContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AuthContextProvider>
        <TaskFormShowProvider>
          <App />
        </TaskFormShowProvider>
      </AuthContextProvider>
    </BrowserRouter>
  </StrictMode>,
)
