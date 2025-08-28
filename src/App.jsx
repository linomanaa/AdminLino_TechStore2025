import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import styled from 'styled-components';

// Componentes
import Navbar from './components/navbar/Navbar';
import Sidebar from './components/sidebar/Sidebar';
import Dashboard from './pages/Dashboard';
import Productos from './pages/Productos';
import Reportes from './pages/Reportes';

// Estilos globales
import GlobalStyles from './styles/GlobalStyles';

const AppContainer = styled.div`
  display: flex;
`;

const MainContent = styled.main`
  flex: 1;
  margin-left: 250px;
  margin-top: 70px;
  transition: margin-left 0.3s ease;
  
  @media (max-width: 768px) {
    margin-left: 0;
  }
`;

const App = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  
  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };
  
  return (
    <Router>
      <GlobalStyles />
      <AppContainer>
        <Navbar toggleSidebar={toggleSidebar} />
        <Sidebar isOpen={sidebarOpen} />
        <MainContent>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/productos" element={<Productos />} />
            <Route path="/reportes" element={<Reportes />} />
            {/* Aquí se pueden agregar más rutas para otras páginas */}
          </Routes>
        </MainContent>
      </AppContainer>
    </Router>
  );
};

export default App;
