import React from 'react';
import styled from 'styled-components';

const OrdersContainer = styled.div`
  background-color: white;
  border-radius: 8px;
  padding: 1.5rem;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  margin-bottom: 2rem;
`;

const OrdersHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
`;

const OrdersTitle = styled.h2`
  margin: 0;
  font-size: 1.2rem;
  color: var(--color-text);
`;

const ViewAllButton = styled.button`
  background-color: transparent;
  color: var(--color-emerald-red);
  border: 1px solid var(--color-emerald-red);
  border-radius: 4px;
  padding: 0.5rem 1rem;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.3s;
  
  &:hover {
    background-color: var(--color-emerald-red);
    color: white;
  }
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
`;

const TableHead = styled.thead`
  border-bottom: 1px solid var(--color-border);
`;

const TableRow = styled.tr`
  &:hover {
    background-color: var(--color-hover);
  }
`;

const TableHeader = styled.th`
  text-align: left;
  padding: 1rem 0.5rem;
  color: #666;
  font-weight: 600;
  font-size: 0.9rem;
`;

const TableCell = styled.td`
  padding: 1rem 0.5rem;
  border-bottom: 1px solid var(--color-border);
  font-size: 0.9rem;
`;

const StatusBadge = styled.span`
  display: inline-block;
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 500;
  background-color: ${props => {
    switch(props.status) {
      case 'Completado':
        return '#e6f7ed';
      case 'Pendiente':
        return '#fff8e6';
      case 'Enviado':
        return '#e6f0ff';
      default:
        return '#f5f5f5';
    }
  }};
  color: ${props => {
    switch(props.status) {
      case 'Completado':
        return '#0a8a40';
      case 'Pendiente':
        return '#cc8800';
      case 'Enviado':
        return '#0055cc';
      default:
        return '#666666';
    }
  }};
`;

const RecentOrders = ({ orders }) => {
  return (
    <OrdersContainer>
      <OrdersHeader>
        <OrdersTitle>Órdenes Recientes</OrdersTitle>
        <ViewAllButton>Ver Todas</ViewAllButton>
      </OrdersHeader>
      
      <Table>
        <TableHead>
          <TableRow>
            <TableHeader>ID Orden</TableHeader>
            <TableHeader>Cliente</TableHeader>
            <TableHeader>Fecha</TableHeader>
            <TableHeader>Total</TableHeader>
            <TableHeader>Estado</TableHeader>
          </TableRow>
        </TableHead>
        <tbody>
          {orders.map(order => (
            <TableRow key={order.id}>
              <TableCell>#{order.id}</TableCell>
              <TableCell>{order.customer.name}</TableCell>
              <TableCell>{new Date(order.date).toLocaleDateString()}</TableCell>
              <TableCell>S/ {order.total.toLocaleString()}</TableCell>
              <TableCell>
                <StatusBadge status={order.status}>{order.status}</StatusBadge>
              </TableCell>
            </TableRow>
          ))}
        </tbody>
      </Table>
    </OrdersContainer>
  );
};

export default RecentOrders;