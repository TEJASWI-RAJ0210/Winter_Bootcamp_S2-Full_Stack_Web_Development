import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './index.css';

// React ko bol rahe hain: App component ko 'root' div ke andar dikhao
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
