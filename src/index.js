import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { ExamProvider } from './context/ExamContext'; 

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <ExamProvider>
      <App />
    </ExamProvider>
  </React.StrictMode>
);