import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import { BrowserRouter } from 'react-router-dom'
import { ConfigProvider } from 'antd'
import { AuthProvider } from './context/auth-context.tsx'
import { EventProvider } from './context/event-context.tsx'
import 'antd/dist/reset.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ConfigProvider>
      <AuthProvider>
        <EventProvider>
          <BrowserRouter>
            <App />
          </BrowserRouter>
        </EventProvider>
      </AuthProvider>
    </ConfigProvider>
  </React.StrictMode>,
)