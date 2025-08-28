import React from 'react';
import styled from 'styled-components';
import { NavLink } from 'react-router-dom';

// Iconos
import DashboardIcon from '@mui/icons-material/Dashboard';
import InventoryIcon from '@mui/icons-material/Inventory';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import PeopleIcon from '@mui/icons-material/People';
import BarChartIcon from '@mui/icons-material/BarChart';
import SettingsIcon from '@mui/icons-material/Settings';
import HelpIcon from '@mui/icons-material/Help';
import LogoutIcon from '@mui/icons-material/Logout';

const SidebarContainer = styled.div`
  background-color: var(--color-white);
  width: 250px;
  height: 100vh;
  position: fixed;
  top: 0;
  left: 0;
  padding-top: 70px;
  box-shadow: 2px 0 5px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
  z-index: 900;
  
  @media (max-width: 768px) {
    transform: ${({ isOpen }) => isOpen ? 'translateX(0)' : 'translateX(-100%)'};
  }
`;

const SidebarHeader = styled.div`
  padding: 1rem;
  text-align: center;
  border-bottom: 1px solid var(--color-border);
  margin-bottom: 1rem;
`;

const UserInfo = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const UserAvatar = styled.div`
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background-color: var(--color-emerald-red);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  margin-bottom: 0.5rem;
`;

const UserName = styled.h3`
  margin: 0;
  font-size: 1rem;
`;

const UserRole = styled.p`
  margin: 0;
  font-size: 0.8rem;
  color: #666;
`;

const SidebarMenu = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`;

const SidebarMenuItem = styled.li`
  margin: 0;
  padding: 0;
`;

const SidebarLink = styled(NavLink)`
  display: flex;
  align-items: center;
  padding: 0.8rem 1.5rem;
  color: var(--color-text);
  transition: all 0.3s;
  
  &:hover {
    background-color: var(--color-hover);
    color: var(--color-emerald-red);
  }
  
  &.active {
    background-color: var(--color-emerald-red);
    color: white;
  }
  
  svg {
    margin-right: 0.8rem;
    font-size: 1.2rem;
  }
`;

const SidebarFooter = styled.div`
  position: absolute;
  bottom: 0;
  width: 100%;
  padding: 1rem;
  border-top: 1px solid var(--color-border);
`;

const LogoutButton = styled.button`
  display: flex;
  align-items: center;
  width: 100%;
  padding: 0.8rem;
  background-color: transparent;
  color: var(--color-text);
  border-radius: 4px;
  transition: all 0.3s;
  
  &:hover {
    background-color: var(--color-emerald-red);
    color: white;
  }
  
  svg {
    margin-right: 0.8rem;
  }
`;

const Sidebar = ({ isOpen }) => {
  return (
    <SidebarContainer isOpen={isOpen}>
      <SidebarHeader>
        <UserInfo>
          <UserAvatar>A</UserAvatar>
          <UserName>Admin Usuario</UserName>
          <UserRole>Administrador</UserRole>
        </UserInfo>
      </SidebarHeader>
      
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarLink to="/" exact>
            <DashboardIcon /> Dashboard
          </SidebarLink>
        </SidebarMenuItem>
        
        <SidebarMenuItem>
          <SidebarLink to="/productos">
            <InventoryIcon /> Productos
          </SidebarLink>
        </SidebarMenuItem>
        
        <SidebarMenuItem>
          <SidebarLink to="/ventas">
            <ShoppingCartIcon /> Ventas
          </SidebarLink>
        </SidebarMenuItem>
        
        <SidebarMenuItem>
          <SidebarLink to="/clientes">
            <PeopleIcon /> Clientes
          </SidebarLink>
        </SidebarMenuItem>
        
        <SidebarMenuItem>
          <SidebarLink to="/reportes">
            <BarChartIcon /> Reportes
          </SidebarLink>
        </SidebarMenuItem>
        
        <SidebarMenuItem>
          <SidebarLink to="/configuracion">
            <SettingsIcon /> Configuración
          </SidebarLink>
        </SidebarMenuItem>
        
        <SidebarMenuItem>
          <SidebarLink to="/ayuda">
            <HelpIcon /> Ayuda
          </SidebarLink>
        </SidebarMenuItem>
      </SidebarMenu>
      
      <SidebarFooter>
        <LogoutButton>
          <LogoutIcon /> Cerrar Sesión
        </LogoutButton>
      </SidebarFooter>
    </SidebarContainer>
  );
};

export default Sidebar;