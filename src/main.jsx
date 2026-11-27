import React from 'react'
import ReactDOM from 'react-dom/client'
import { defineCustomElements } from '@ionic/pwa-elements/loader'
import App from './App.jsx'
import './index.css'

// Habilita a câmera no navegador (no celular usa a câmera nativa do Capacitor)
defineCustomElements(window)

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
