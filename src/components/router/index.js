import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Sidebar from '../Sidbar/index';
import Dashboard from '../../pages/Main/index';
import About from '../../pages/About/index';
import PaginaNaoEncontrada from '../../pages/NotFound';
import Footer from '../Footer';
import ContactoPage from '../../pages/ContactoPage';
import PainelPage from '../../pages/ObeterPanelPage';

function NavigationApp() {
  const location = useLocation();
  // Rotas que NÃO devem mostrar a Sidebar
  const rotasSemSidebar = [
    '/login',
    '/cadastro-usuario',
  ];

  const mostrarSidebar = !rotasSemSidebar.includes(location.pathname);

  return (
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      {mostrarSidebar && <Sidebar />}
      <div style={{ flex: 1, padding: mostrarSidebar ? '20px' : '0' }}>
        <Routes>
          {/* Rotas privadas */}
          <Route path="/" element={<Dashboard />} />
          <Route path="/sobre" element={<About />} />
          <Route path="/obter-panel" element={<PainelPage />} />
          <Route path="/contactos" element={<ContactoPage />} />
          {/* Rotas públicas */}
          <Route path="/login" element={<></>} />
          <Route path="/cadastro-usuario" element={<></>} />
          {/* Página não encontrada */}
          <Route path="/*" element={<PaginaNaoEncontrada />} />
        </Routes>
      </div>
      {mostrarSidebar && <Footer />}
    </div>
  );
}

export default NavigationApp;
