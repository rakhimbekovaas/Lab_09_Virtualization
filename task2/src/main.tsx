import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx' // Убедитесь, что расширение .tsx указано или путь верный
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)