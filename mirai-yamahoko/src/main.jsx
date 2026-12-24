import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
const start = () => { window.LabCore.init(); createRoot(document.getElementById('game-root')).render(<App />) }
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start()
