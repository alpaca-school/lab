import React from 'react';
import { createRoot } from 'react-dom/client';
import '../../../starter-kit/lab-core.js'; // window.LabCore
import App from './App.jsx';
import './style.css';

window.LabCore.init();
createRoot(document.getElementById('root')).render(<App />);
