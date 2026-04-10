import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ToastProvider } from './components/Toast';
import Navbar from './components/Navbar';
import PlataformasPage from './pages/PlataformasPage';
import JuegosPage from './pages/JuegosPage';
import EquiposPage from './pages/EquiposPage';
import './index.css';

function App() {
  return (
    <ToastProvider>
      <Router>
        <div className="app">
          <Navbar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Navigate to="/plataformas" replace />} />
              <Route path="/plataformas" element={<PlataformasPage />} />
              <Route path="/juegos" element={<JuegosPage />} />
              <Route path="/equipos" element={<EquiposPage />} />
            </Routes>
          </main>
        </div>
      </Router>
    </ToastProvider>
  );
}

export default App;
