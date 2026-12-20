import React from 'react';
import { createRoot } from 'react-dom/client';
import 'budoux/module/webcomponents/budoux-ja';
import './lab/lab-core.css';
import './lab/lab-core.js';
import App from './App.jsx';
import './style.css';

if (window.LabCore) window.LabCore.init();
createRoot(document.getElementById('root')).render(React.createElement(App));
