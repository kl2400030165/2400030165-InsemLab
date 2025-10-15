import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import File from './File';

// Only use the component name (File), NOT File.jsx
createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* This is correct */}
    <File />
  </StrictMode>
);
