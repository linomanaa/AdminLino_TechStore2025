import React, { useState } from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';

// Iconos (importaremos desde Material UI)
import SearchIcon from '@mui/icons-material/Search';
import NotificationsIcon from '@mui/icons-material/Notifications';
import SettingsIcon from '@mui/icons-material/Settings';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import MenuIcon from '@mui/icons-material/Menu';

const NavbarContainer = styled.nav`
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: var(--color-dark);
  color: var(--color-white);
  padding: 0.8rem 2rem;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
`;

const Logo = styled(Link)`
  display: flex;
  align-items: center;
  font-size: 1.5rem;
  font-weight: bold;
  color: var(--color-white);
  
  span {
    color: var(--color-lucuma);
  }
`;

const SearchBar = styled.div`
  display: flex;
  align-items: center;
  background-color: rgba(255, 255, 255, 0.1);
  border-radius: 4px;
  padding: 0.5rem 1rem;
  margin: 0 2rem;
  flex: 1;
  max-width: 400px;
  
  @media (max-width: 768px) {
    display: none;
  }
`;

const SearchInput = styled.input`
  background: transparent;
  border: none;
  color: var(--color-white);
  width: 100%;
  margin-left: 0.5rem;
  outline: none;
  
  &::placeholder {
    color: rgba(255, 255, 255, 0.7);
  }
`;

const NavActions = styled.div`
  display: flex;
  align-items: center;
`;

const NavButton = styled.button`
  background: transparent;
  color: var(--color-white);
  margin-left: 1rem;
  font-size: 1.2rem;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  
  &:hover {
    color: var(--color-lucuma);
  }
`;

const NotificationBadge = styled.span`
  position: absolute;
  top: -5px;
  right: -5px;
  background-color: var(--color-emerald-red);
  color: white;
  border-radius: 50%;
  width: 18px;
  height: 18px;
  font-size: 0.7rem;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const MobileMenuButton = styled.button`
  display: none;
  background: transparent;
  color: var(--color-white);
  font-size: 1.5rem;
  
  @media (max-width: 768px) {
    display: block;
  }
`;

const Navbar = ({ toggleSidebar }) => {
  const [notifications, setNotifications] = useState(3);
  
  return (
    <NavbarContainer>
      <MobileMenuButton onClick={toggleSidebar}>
        <MenuIcon />
      </MobileMenuButton>
      
      <Logo to="/">
        Tech<span>Store</span>
      </Logo>
      
      <SearchBar>
        <SearchIcon />
        <SearchInput placeholder="Buscar..." />
      </SearchBar>
      
      <NavActions>
        <NavButton>
          <NotificationsIcon />
          {notifications > 0 && <NotificationBadge>{notifications}</NotificationBadge>}
        </NavButton>
        
        <NavButton>
          <SettingsIcon />
        </NavButton>
        
        <NavButton>
          <AccountCircleIcon />
        </NavButton>
      </NavActions>
    </NavbarContainer>
  );
};

export default Navbar;