import React from 'react';
import styled from 'styled-components';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const ChartContainer = styled.div`
  background-color: white;
  border-radius: 8px;
  padding: 1.5rem;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  margin-bottom: 2rem;
`;

const ChartHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
`;

const ChartTitle = styled.h2`
  margin: 0;
  font-size: 1.2rem;
  color: var(--color-text);
`;

const ChartControls = styled.div`
  display: flex;
  gap: 1rem;
`;

const ChartButton = styled.button`
  background-color: ${props => props.active ? 'var(--color-emerald-red)' : 'transparent'};
  color: ${props => props.active ? 'white' : 'var(--color-text)'};
  border: 1px solid ${props => props.active ? 'var(--color-emerald-red)' : 'var(--color-border)'};
  border-radius: 4px;
  padding: 0.5rem 1rem;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.3s;
  
  &:hover {
    background-color: ${props => props.active ? 'var(--color-emerald-red)' : 'var(--color-hover)'};
  }
`;

const SalesChart = ({ revenueData }) => {
  const chartData = {
    labels: revenueData.map(item => item.month),
    datasets: [
      {
        label: 'Ingresos Mensuales',
        data: revenueData.map(item => item.amount),
        fill: false,
        backgroundColor: 'var(--color-emerald-red)',
        borderColor: 'var(--color-emerald-red)',
        tension: 0.4,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: false,
      },
    },
    scales: {
      y: {
        beginAtZero: false,
        grid: {
          color: 'rgba(0, 0, 0, 0.05)',
        },
        ticks: {
          callback: function(value) {
            return 'S/ ' + value.toLocaleString();
          },
        },
      },
      x: {
        grid: {
          display: false,
        },
      },
    },
  };

  return (
    <ChartContainer>
      <ChartHeader>
        <ChartTitle>Análisis de Ventas</ChartTitle>
        <ChartControls>
          <ChartButton active>Año</ChartButton>
          <ChartButton>Mes</ChartButton>
          <ChartButton>Semana</ChartButton>
        </ChartControls>
      </ChartHeader>
      <Line data={chartData} options={options} />
    </ChartContainer>
  );
};

export default SalesChart;