import React, { useState } from 'react';
import styled from 'styled-components';
import { Bar, Pie, Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';

// Datos
import { salesReportData, monthlySales } from '../data/electronicProducts';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

const ReportesContainer = styled.div`
  padding: 2rem;
`;

const ReportesHeader = styled.div`
  margin-bottom: 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const ReportesTitle = styled.h1`
  margin: 0;
  font-size: 1.8rem;
  color: var(--color-text);
`;

const DownloadButton = styled.button`
  background-color: var(--color-green);
  color: white;
  border: none;
  border-radius: 4px;
  padding: 0.75rem 1.5rem;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: background-color 0.3s;
  
  &:hover {
    background-color: #236e44;
  }
  
  svg {
    font-size: 1.2rem;
  }
`;

const ReportesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(500px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const ReportCard = styled.div`
  background-color: white;
  border-radius: 8px;
  padding: 1.5rem;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
`;

const ReportCardHeader = styled.div`
  margin-bottom: 1.5rem;
`;

const ReportCardTitle = styled.h2`
  margin: 0;
  font-size: 1.2rem;
  color: var(--color-text);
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

const Reportes = () => {
  const [selectedYear] = useState(2023);
  
  // Preparar datos para gráficos
  const monthlyRevenueData = {
    labels: monthlySales.map(item => item.month),
    datasets: [
      {
        label: 'Ingresos Mensuales',
        data: monthlySales.map((_, index) => {
          return salesReportData
            .filter(item => new Date(item.fecha).getMonth() === index)
            .reduce((sum, item) => sum + item.ingresos, 0);
        }),
        backgroundColor: 'var(--color-emerald-red)',
        borderColor: 'var(--color-emerald-red)',
      },
    ],
  };
  
  // Datos para distribución por tipo de equipo
  const equipmentTypeData = {
    labels: [...new Set(salesReportData.map(item => item.equipo))],
    datasets: [
      {
        data: [...new Set(salesReportData.map(item => item.equipo))].map(equipo => {
          return salesReportData
            .filter(item => item.equipo === equipo)
            .reduce((sum, item) => sum + item.cantidadVendida, 0);
        }),
        backgroundColor: [
          'var(--color-emerald-red)',
          'var(--color-lucuma)',
          'var(--color-green)',
          '#6c5ce7',
          '#00cec9',
          '#fdcb6e',
          '#e17055',
          '#0984e3',
        ],
        borderWidth: 1,
      },
    ],
  };
  
  // Datos para top marcas más vendidas
  const topBrandsData = {
    labels: [...new Set(salesReportData.map(item => item.marca))]
      .map(marca => {
        const totalVentas = salesReportData
          .filter(item => item.marca === marca)
          .reduce((sum, item) => sum + item.cantidadVendida, 0);
        return { marca, totalVentas };
      })
      .sort((a, b) => b.totalVentas - a.totalVentas)
      .slice(0, 5)
      .map(item => item.marca),
    datasets: [
      {
        label: 'Unidades Vendidas',
        data: [...new Set(salesReportData.map(item => item.marca))]
          .map(marca => {
            return salesReportData
              .filter(item => item.marca === marca)
              .reduce((sum, item) => sum + item.cantidadVendida, 0);
          })
          .sort((a, b) => b - a)
          .slice(0, 5),
        backgroundColor: 'var(--color-lucuma)',
      },
    ],
  };

  const handleDownloadPDF = async () => {
    try {
      const doc = new jsPDF({
        orientation: 'landscape',
        unit: 'mm',
        format: 'a4',
        putOnlyUsedFonts: true
      });

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(16);

      const title = 'Reporte Anual de Ventas de Equipos Electrónicos';
      const pageWidth = doc.internal.pageSize.getWidth();
      const titleWidth = doc.getStringUnitWidth(title) * doc.internal.getFontSize() / doc.internal.scaleFactor;
      const titleX = (pageWidth - titleWidth) / 2;

      doc.text(title, titleX, 20);
      doc.setFontSize(12);
      doc.text(`Año: ${selectedYear}`, 14, 30);

      const tableColumn = ['Fecha', 'Equipo', 'Marca', 'Cantidad', 'Precio Unit.', 'Ingresos'];
      const tableRows = salesReportData.map(item => [
        item.fecha ? new Date(item.fecha).toLocaleDateString('es-PE') : '',
        item.equipo || '',
        item.marca || '',
        item.cantidadVendida ? item.cantidadVendida.toString() : '0',
        item.precioUnitario ? `S/ ${item.precioUnitario.toLocaleString('es-PE')}` : 'S/ 0.00',
        item.ingresos ? `S/ ${item.ingresos.toLocaleString('es-PE')}` : 'S/ 0.00'
      ]);

      autoTable(doc, {
        head: [tableColumn],
        body: tableRows,
        startY: 40,
        theme: 'grid',
        styles: {
          font: 'helvetica',
          fontSize: 9,
          cellPadding: 3,
          overflow: 'linebreak',
          halign: 'left'
        },
        headStyles: {
          fillColor: [178, 34, 34],
          textColor: 255,
          fontSize: 10,
          fontStyle: 'bold',
          halign: 'center'
        },
        columnStyles: {
          0: { cellWidth: 30 },
          1: { cellWidth: 50 },
          2: { cellWidth: 40 },
          3: { cellWidth: 25, halign: 'center' },
          4: { cellWidth: 30, halign: 'right' },
          5: { cellWidth: 35, halign: 'right' }
        },
        alternateRowStyles: {
          fillColor: [245, 245, 245]
        },
        margin: { top: 40, left: 14, right: 14 },
      });

      const finalY = doc.lastAutoTable.finalY || 40;
      const totalVentas = salesReportData.reduce((sum, item) => sum + (item.cantidadVendida || 0), 0);
      const totalIngresos = salesReportData.reduce((sum, item) => sum + (item.ingresos || 0), 0);

      doc.setFontSize(11);
      doc.setFont('helvetica', 'bold');
      doc.text(`Total Unidades Vendidas: ${totalVentas.toLocaleString('es-PE')}`, 14, finalY + 10);
      doc.text(`Total Ingresos: S/ ${totalIngresos.toLocaleString('es-PE')}`, 14, finalY + 18);

      await doc.save(`reporte_ventas_${selectedYear}.pdf`);

    } catch (error) {
      console.error('Error detallado al generar el PDF:', error);
      alert('Hubo un error al generar el PDF. Por favor, actualice la página e intente nuevamente.');
    }
  };
  
  return (
    <ReportesContainer>
      <ReportesHeader>
        <ReportesTitle>Reportes de Ventas</ReportesTitle>
        <DownloadButton onClick={handleDownloadPDF}>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
            <polyline points="7 10 12 15 17 10"></polyline>
            <line x1="12" y1="15" x2="12" y2="3"></line>
          </svg>
          Descargar Reporte PDF
        </DownloadButton>
      </ReportesHeader>
      
      <FilterContainer>
        <FilterSelect>
          <option value="2023">Año 2023</option>
        </FilterSelect>
        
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
      
      <ReportesGrid>
        <ReportCard>
          <ReportCardHeader>
            <ReportCardTitle>Ventas Mensuales</ReportCardTitle>
          </ReportCardHeader>
          <Line 
            data={monthlyRevenueData} 
            options={{
              responsive: true,
              plugins: {
                legend: { position: 'top' },
                title: { display: false },
              },
              scales: {
                y: {
                  beginAtZero: false,
                  ticks: {
                    callback: value => `S/ ${value.toLocaleString()}`,
                  },
                },
              },
            }} 
          />
        </ReportCard>
        
        <ReportCard>
          <ReportCardHeader>
            <ReportCardTitle>Distribución por Tipo de Equipo</ReportCardTitle>
          </ReportCardHeader>
          <Pie 
            data={equipmentTypeData} 
            options={{
              responsive: true,
              plugins: {
                legend: { position: 'right' },
              },
            }} 
          />
        </ReportCard>
        
        <ReportCard>
          <ReportCardHeader>
            <ReportCardTitle>Top Marcas Más Vendidas</ReportCardTitle>
          </ReportCardHeader>
          <Bar 
            data={topBrandsData} 
            options={{
              responsive: true,
              plugins: {
                legend: { display: false },
              },
              scales: {
                y: {
                  beginAtZero: true,
                },
              },
            }} 
          />
        </ReportCard>
      </ReportesGrid>
      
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
            {salesReportData.slice(0, 10).map(item => (
              <TableRow key={`${item.fecha}-${item.equipo}-${item.marca}`}>
                <TableCell>{new Date(item.fecha).toLocaleDateString()}</TableCell>
                <TableCell>{item.equipo}</TableCell>
                <TableCell>{item.marca}</TableCell>
                <TableCell>{item.cantidadVendida}</TableCell>
                <TableCell>S/ {item.precioUnitario.toLocaleString()}</TableCell>
                <TableCell>S/ {item.ingresos.toLocaleString()}</TableCell>
              </TableRow>
            ))}
          </tbody>
        </Table>
      </TableContainer>
    </ReportesContainer>
  );
};

export default Reportes;