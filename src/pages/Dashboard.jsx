import React from 'react';
import styled from 'styled-components';

// Componentes
import DashboardCards from '../components/dashboard/DashboardCards';
import SalesChart from '../components/dashboard/SalesChart';
import RecentOrders from '../components/dashboard/RecentOrders';

// Datos
import { performanceData, recentOrders } from '../data/electronicProducts';

const DashboardContainer = styled.div`
  padding: 2rem;
`;

const DashboardHeader = styled.div`
  margin-bottom: 2rem;
`;

const DashboardTitle = styled.h1`
  margin: 0;
  font-size: 1.8rem;
  color: var(--color-text);
`;

const DashboardSubtitle = styled.p`
  margin: 0.5rem 0 0;
  color: #666;
`;

const DashboardGrid = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 1.5rem;
  
  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
  }
`;

const Dashboard = () => {
  return (
    <DashboardContainer>
      <DashboardHeader>
        <DashboardTitle>Dashboard</DashboardTitle>
        <DashboardSubtitle>Bienvenido a tu panel de control de TechStore</DashboardSubtitle>
      </DashboardHeader>
      
      <DashboardCards performanceData={performanceData} />
      
      <DashboardGrid>
        <SalesChart revenueData={performanceData.revenue} />
        <RecentOrders orders={recentOrders} />
      </DashboardGrid>
    </DashboardContainer>
  );
};

export default Dashboard;