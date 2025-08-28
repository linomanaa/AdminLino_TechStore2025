import React from 'react';
import styled from 'styled-components';

// Iconos
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import PeopleIcon from '@mui/icons-material/People';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';

const CardsContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
`;

const Card = styled.div`
  background-color: white;
  border-radius: 8px;
  padding: 1.5rem;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  display: flex;
  align-items: center;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  }
`;

const IconContainer = styled.div`
  width: 60px;
  height: 60px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 1rem;
  background-color: ${props => props.bgColor || 'var(--color-emerald-red)'};
  color: white;
  font-size: 1.8rem;
`;

const CardContent = styled.div`
  flex: 1;
`;

const CardTitle = styled.h3`
  margin: 0;
  font-size: 0.9rem;
  color: #666;
  margin-bottom: 0.5rem;
`;

const CardValue = styled.h2`
  margin: 0;
  font-size: 1.8rem;
  font-weight: bold;
`;

const CardFooter = styled.div`
  display: flex;
  align-items: center;
  margin-top: 0.5rem;
  font-size: 0.8rem;
  color: ${props => props.positive ? 'green' : 'var(--color-emerald-red)'};
`;

const DashboardCards = ({ performanceData }) => {
  return (
    <CardsContainer>
      <Card>
        <IconContainer bgColor="var(--color-emerald-red)">
          <ShoppingCartIcon fontSize="inherit" />
        </IconContainer>
        <CardContent>
          <CardTitle>Total Órdenes</CardTitle>
          <CardValue>{performanceData.totalOrders.toLocaleString()}</CardValue>
          <CardFooter positive>
            <TrendingUpIcon fontSize="small" style={{ marginRight: '4px' }} />
            +12.5% desde el mes pasado
          </CardFooter>
        </CardContent>
      </Card>
      
      <Card>
        <IconContainer bgColor="var(--color-lucuma)">
          <PeopleIcon fontSize="inherit" />
        </IconContainer>
        <CardContent>
          <CardTitle>Total Clientes</CardTitle>
          <CardValue>{performanceData.totalCustomers.toLocaleString()}</CardValue>
          <CardFooter positive>
            <TrendingUpIcon fontSize="small" style={{ marginRight: '4px' }} />
            +8.2% desde el mes pasado
          </CardFooter>
        </CardContent>
      </Card>
      
      <Card>
        <IconContainer bgColor="var(--color-green)">
          <AttachMoneyIcon fontSize="inherit" />
        </IconContainer>
        <CardContent>
          <CardTitle>Ingresos Totales</CardTitle>
          <CardValue>S/ {performanceData.revenue.reduce((sum, month) => sum + month.amount, 0).toLocaleString()}</CardValue>
          <CardFooter positive>
            <TrendingUpIcon fontSize="small" style={{ marginRight: '4px' }} />
            +{performanceData.yearlyGrowth}% este año
          </CardFooter>
        </CardContent>
      </Card>
      
      <Card>
        <IconContainer bgColor="#6c5ce7">
          <TrendingUpIcon fontSize="inherit" />
        </IconContainer>
        <CardContent>
          <CardTitle>Satisfacción Cliente</CardTitle>
          <CardValue>{performanceData.customerSatisfaction} / 5</CardValue>
          <CardFooter positive>
            <TrendingUpIcon fontSize="small" style={{ marginRight: '4px' }} />
            +0.3 desde el mes pasado
          </CardFooter>
        </CardContent>
      </Card>
    </CardsContainer>
  );
};

export default DashboardCards;