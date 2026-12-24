import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
const go = () => { window.LabCore.init(); createRoot(document.getElementById('game-root')).render(<App />) }
document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', go) : go()
