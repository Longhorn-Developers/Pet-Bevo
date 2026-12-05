import React from 'react';
import ReactDOM from 'react-dom/client';
import './style.css';
import '@/assets/theme.css';
import { TimerPage } from '@/components/Timer/TimerPage';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <TimerPage />
  </React.StrictMode>,
);
