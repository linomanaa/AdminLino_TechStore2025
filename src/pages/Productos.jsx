import React, { useState } from 'react';
import styled from 'styled-components';

// Datos
import { products, categories, salesReportData } from '../data/electronicProducts';

const ProductosContainer = styled.div`
  padding: 2rem;
`;

const ProductosHeader = styled.div`
  margin-bottom: 2rem;
`;

const ProductosTitle = styled.h1`
  margin: 0;
  font-size: 1.8rem;
  color: var(--color-text);
`;

const ProductosSubtitle = styled.p`
  margin: 0.5rem 0 0;
  color: #666;
`;

const FilterContainer = styled.div`
  display: flex;
  gap: 1rem;
  margin-bottom: 1.5rem;
  flex-wrap: wrap;
`;

const FilterSelect = styled.select`
  padding: 0.5rem 1rem;
  border: 1px solid var(--color-border);
  border-radius: 4px;
  background-color: white;
  font-size: 0.9rem;
`;

const SearchInput = styled.input`
  padding: 0.5rem 1rem;
  border: 1px solid var(--color-border);
  border-radius: 4px;
  background-color: white;
  font-size: 0.9rem;
  flex-grow: 1;
  max-width: 300px;
`;

const ProductsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
`;

const ProductCard = styled.div`
  background-color: white;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  }
`;

const ProductImage = styled.div`
  height: 180px;
  background-color: #f5f5f5;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #aaa;
  font-size: 3rem;
`;

const ProductInfo = styled.div`
  padding: 1.5rem;
`;

const ProductName = styled.h3`
  margin: 0 0 0.5rem;
  font-size: 1.1rem;
  color: var(--color-text);
`;

const ProductCategory = styled.span`
  display: inline-block;
  background-color: var(--color-emerald-red);
  color: white;
  font-size: 0.8rem;
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
  margin-bottom: 0.5rem;
`;

const ProductPrice = styled.div`
  font-size: 1.2rem;
  font-weight: bold;
  margin: 0.5rem 0;
`;

const ProductMeta = styled.div`
  display: flex;
  justify-content: space-between;
  color: #666;
  font-size: 0.9rem;
`;

const ProductRating = styled.div`
  display: flex;
  align-items: center;
  
  svg {
    color: var(--color-lucuma);
    margin-right: 0.25rem;
  }
`;

const ProductStock = styled.div``;

const ActionButton = styled.button`
  width: 100%;
  padding: 0.75rem;
  background-color: var(--color-lucuma);
  color: white;
  border: none;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.3s;
  
  &:hover {
    background-color: #d89000;
  }
`;

const TableContainer = styled.div`
  margin-top: 2rem;
  overflow-x: auto;
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
`;

const TableHead = styled.thead`
  background-color: var(--color-emerald-red);
  color: white;
`;

const TableRow = styled.tr`
  &:nth-child(even) {
    background-color: var(--color-hover);
  }
  
  &:hover {
    background-color: rgba(0, 0, 0, 0.05);
  }
`;

const TableHeader = styled.th`
  padding: 1rem;
  text-align: left;
`;

const TableCell = styled.td`
  padding: 1rem;
  border-bottom: 1px solid var(--color-border);
`;

const TabContainer = styled.div`
  margin-bottom: 2rem;
`;

const TabButtons = styled.div`
  display: flex;
  border-bottom: 1px solid var(--color-border);
  margin-bottom: 1.5rem;
`;

const TabButton = styled.button`
  padding: 0.75rem 1.5rem;
  background-color: ${props => props.active ? 'var(--color-emerald-red)' : 'transparent'};
  color: ${props => props.active ? 'white' : 'var(--color-text)'};
  border: none;
  cursor: pointer;
  font-weight: ${props => props.active ? 'bold' : 'normal'};
  transition: all 0.3s;
  
  &:hover {
    background-color: ${props => props.active ? 'var(--color-emerald-red)' : 'rgba(0, 0, 0, 0.05)'};
  }
`;

const Productos = () => {
  const [activeTab, setActiveTab] = useState('catalogo');
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('todos');
  
  // Filtrar productos
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'todos' || product.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });
  
  return (
    <ProductosContainer>
      <ProductosHeader>
        <ProductosTitle>Productos</ProductosTitle>
        <ProductosSubtitle>Gestiona tu inventario de productos electrónicos</ProductosSubtitle>
      </ProductosHeader>
      
      <TabContainer>
        <TabButtons>
          <TabButton 
            active={activeTab === 'catalogo'} 
            onClick={() => setActiveTab('catalogo')}
          >
            Catálogo
          </TabButton>
          <TabButton 
            active={activeTab === 'ventas'} 
            onClick={() => setActiveTab('ventas')}
          >
            Ventas por Producto
          </TabButton>
        </TabButtons>
      </TabContainer>
      
      {activeTab === 'catalogo' ? (
        <>
          <FilterContainer>
            <SearchInput 
              type="text" 
              placeholder="Buscar productos..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            
            <FilterSelect 
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
            >
              <option value="todos">Todas las categorías</option>
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </FilterSelect>
          </FilterContainer>
          
          <ProductsGrid>
            {filteredProducts.map(product => (
              <ProductCard key={product.id}>
                <ProductImage>
                  <span>{product.name.charAt(0)}</span>
                </ProductImage>
                <ProductInfo>
                  <ProductCategory>{product.category}</ProductCategory>
                  <ProductName>{product.name}</ProductName>
                  <ProductPrice>S/ {product.price.toLocaleString()}</ProductPrice>
                  <ProductMeta>
                    <ProductRating>
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                      </svg>
                      {product.rating}
                    </ProductRating>
                    <ProductStock>Stock: {product.stock}</ProductStock>
                  </ProductMeta>
                </ProductInfo>
                <ActionButton>Ver Detalles</ActionButton>
              </ProductCard>
            ))}
          </ProductsGrid>
        </>
      ) : (
        <>
          <FilterContainer>
            <FilterSelect>
              <option value="todos">Todos los Equipos</option>
              {[...new Set(salesReportData.map(item => item.equipo))].map(equipo => (
                <option key={equipo} value={equipo}>{equipo}</option>
              ))}
            </FilterSelect>
            
            <FilterSelect>
              <option value="todos">Todas las Marcas</option>
              {[...new Set(salesReportData.map(item => item.marca))].map(marca => (
                <option key={marca} value={marca}>{marca}</option>
              ))}
            </FilterSelect>
          </FilterContainer>
          
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableHeader>Fecha</TableHeader>
                  <TableHeader>Equipo</TableHeader>
                  <TableHeader>Marca</TableHeader>
                  <TableHeader>Cantidad Vendida</TableHeader>
                  <TableHeader>Precio Unitario</TableHeader>
                  <TableHeader>Ingresos</TableHeader>
                </TableRow>
              </TableHead>
              <tbody>
                {salesReportData.map(item => (
                  <TableRow key={item.id}>
                    <TableCell>{item.fecha}</TableCell>
                    <TableCell>{item.equipo}</TableCell>
                    <TableCell>{item.marca}</TableCell>
                    <TableCell>{item.cantidadVendida}</TableCell>
                    <TableCell>S/ {item.precioUnitario}</TableCell>
                    <TableCell>S/ {item.ingresos}</TableCell>
                  </TableRow>
                ))}
              </tbody>
            </Table>
          </TableContainer>
        </>
      )}
    </ProductosContainer>
  );
};

export default Productos;