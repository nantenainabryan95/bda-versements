// src/App.jsx
import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/layout/Header';
import LoginPage from './pages/LoginPage';
import ClientsPage from './pages/ClientsPage';
import VersementsPage from './pages/VersementsPage';
import AuditPage from './pages/AuditPage';
import './App.css';

function App() {
  // ✅ État de connexion — null = non connecté
  const [user, setUser] = useState(null);

  const handleLogin  = (userData) => setUser(userData);
  const handleLogout = () => setUser(null);

  // ✅ Si pas connecté → afficher la page de login
  if (!user) {
    return <LoginPage onLogin={handleLogin} />;
  }

  // ✅ Si connecté → afficher l'application complète
  return (
    <BrowserRouter>
      <Header user={user} onLogout={handleLogout} />
      <Routes>
        <Route path="/"           element={<ClientsPage />}    />
        <Route path="/versements" element={<VersementsPage />} />
        <Route path="/audit"      element={<AuditPage />}      />
      </Routes>
    </BrowserRouter>
  );
}

export default App;