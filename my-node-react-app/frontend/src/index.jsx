import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import App from './App';
import Holidays from './Holidays';
import Users from './Users';
import DirectorsRotationPage from './DirectorsRotationPage';
import DirectorsRotationPageW from './DirectorsRotationPageW';
import Directors from './directors';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/holidays" element={<Holidays />} />
      <Route path="/users" element={<Users />} />
      <Route path="/doc" element={<DirectorsRotationPage />} />
      <Route path="/docw" element={<DirectorsRotationPageW />} />
      <Route path="/directors" element={<Directors />} />
    </Routes>
  </BrowserRouter>
);