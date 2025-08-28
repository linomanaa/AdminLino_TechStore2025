// Dataset para productos electrónicos y ventas durante un año

export const categories = [
  'Smartphones', 
  'Laptops', 
  'Tablets', 
  'Smart TVs', 
  'Audio', 
  'Cámaras', 
  'Accesorios',
  'Gaming',
  'Smartwatches',
  'Electrodomésticos'
];

export const products = [
  // Smartphones
  { id: 1, name: 'iPhone 15 Pro', category: 'Smartphones', price: 1299, stock: 45, rating: 4.8 },
  { id: 2, name: 'Samsung Galaxy S23', category: 'Smartphones', price: 999, stock: 60, rating: 4.7 },
  { id: 3, name: 'Google Pixel 8', category: 'Smartphones', price: 899, stock: 30, rating: 4.6 },
  { id: 4, name: 'Xiaomi 14', category: 'Smartphones', price: 799, stock: 55, rating: 4.5 },
  
  // Laptops
  { id: 5, name: 'MacBook Pro M3', category: 'Laptops', price: 1999, stock: 25, rating: 4.9 },
  { id: 6, name: 'Dell XPS 15', category: 'Laptops', price: 1799, stock: 20, rating: 4.7 },
  { id: 7, name: 'Lenovo ThinkPad X1', category: 'Laptops', price: 1599, stock: 15, rating: 4.6 },
  { id: 8, name: 'HP Spectre x360', category: 'Laptops', price: 1499, stock: 18, rating: 4.5 },
  
  // Tablets
  { id: 9, name: 'iPad Pro 12.9', category: 'Tablets', price: 1099, stock: 35, rating: 4.8 },
  { id: 10, name: 'Samsung Galaxy Tab S9', category: 'Tablets', price: 899, stock: 28, rating: 4.6 },
  
  // Smart TVs
  { id: 11, name: 'LG OLED C3 65"', category: 'Smart TVs', price: 1899, stock: 12, rating: 4.9 },
  { id: 12, name: 'Samsung Neo QLED 55"', category: 'Smart TVs', price: 1499, stock: 15, rating: 4.7 },
  { id: 13, name: 'Sony Bravia XR 65"', category: 'Smart TVs', price: 1799, stock: 10, rating: 4.8 },
  
  // Audio
  { id: 14, name: 'Sony WH-1000XM5', category: 'Audio', price: 399, stock: 40, rating: 4.9 },
  { id: 15, name: 'Apple AirPods Pro 2', category: 'Audio', price: 249, stock: 65, rating: 4.7 },
  { id: 16, name: 'Bose QuietComfort Ultra', category: 'Audio', price: 429, stock: 30, rating: 4.8 },
  
  // Más productos...
];

// Datos de ventas mensuales por categoría para un año
export const monthlySales = [
  { month: 'Enero', year: 2023, sales: { Smartphones: 120, Laptops: 45, Tablets: 30, 'Smart TVs': 15, Audio: 60, Cámaras: 25, Accesorios: 80, Gaming: 35, Smartwatches: 40, Electrodomésticos: 20 } },
  { month: 'Febrero', year: 2023, sales: { Smartphones: 110, Laptops: 40, Tablets: 25, 'Smart TVs': 12, Audio: 55, Cámaras: 20, Accesorios: 75, Gaming: 30, Smartwatches: 35, Electrodomésticos: 18 } },
  { month: 'Marzo', year: 2023, sales: { Smartphones: 130, Laptops: 50, Tablets: 35, 'Smart TVs': 18, Audio: 65, Cámaras: 28, Accesorios: 85, Gaming: 40, Smartwatches: 45, Electrodomésticos: 22 } },
  { month: 'Abril', year: 2023, sales: { Smartphones: 125, Laptops: 48, Tablets: 32, 'Smart TVs': 16, Audio: 62, Cámaras: 26, Accesorios: 82, Gaming: 38, Smartwatches: 42, Electrodomésticos: 21 } },
  { month: 'Mayo', year: 2023, sales: { Smartphones: 135, Laptops: 52, Tablets: 38, 'Smart TVs': 20, Audio: 68, Cámaras: 30, Accesorios: 88, Gaming: 42, Smartwatches: 48, Electrodomésticos: 24 } },
  { month: 'Junio', year: 2023, sales: { Smartphones: 140, Laptops: 55, Tablets: 40, 'Smart TVs': 22, Audio: 70, Cámaras: 32, Accesorios: 90, Gaming: 45, Smartwatches: 50, Electrodomésticos: 25 } },
  { month: 'Julio', year: 2023, sales: { Smartphones: 150, Laptops: 60, Tablets: 45, 'Smart TVs': 25, Audio: 75, Cámaras: 35, Accesorios: 95, Gaming: 50, Smartwatches: 55, Electrodomésticos: 28 } },
  { month: 'Agosto', year: 2023, sales: { Smartphones: 160, Laptops: 65, Tablets: 50, 'Smart TVs': 28, Audio: 80, Cámaras: 38, Accesorios: 100, Gaming: 55, Smartwatches: 60, Electrodomésticos: 30 } },
  { month: 'Septiembre', year: 2023, sales: { Smartphones: 155, Laptops: 62, Tablets: 48, 'Smart TVs': 26, Audio: 78, Cámaras: 36, Accesorios: 98, Gaming: 52, Smartwatches: 58, Electrodomésticos: 29 } },
  { month: 'Octubre', year: 2023, sales: { Smartphones: 165, Laptops: 68, Tablets: 52, 'Smart TVs': 30, Audio: 82, Cámaras: 40, Accesorios: 105, Gaming: 58, Smartwatches: 62, Electrodomésticos: 32 } },
  { month: 'Noviembre', year: 2023, sales: { Smartphones: 180, Laptops: 75, Tablets: 60, 'Smart TVs': 35, Audio: 90, Cámaras: 45, Accesorios: 115, Gaming: 65, Smartwatches: 70, Electrodomésticos: 38 } },
  { month: 'Diciembre', year: 2023, sales: { Smartphones: 200, Laptops: 85, Tablets: 70, 'Smart TVs': 40, Audio: 100, Cámaras: 50, Accesorios: 130, Gaming: 75, Smartwatches: 80, Electrodomésticos: 45 } },
];

// Datos de clientes para órdenes recientes
export const customers = [
  { id: 1, name: 'Juan Pérez', email: 'juan.perez@example.com', phone: '987654321', address: 'Av. Principal 123' },
  { id: 2, name: 'María García', email: 'maria.garcia@example.com', phone: '987654322', address: 'Jr. Secundario 456' },
  { id: 3, name: 'Carlos López', email: 'carlos.lopez@example.com', phone: '987654323', address: 'Calle Nueva 789' },
  { id: 4, name: 'Ana Martínez', email: 'ana.martinez@example.com', phone: '987654324', address: 'Av. Central 321' },
  { id: 5, name: 'Luis Rodríguez', email: 'luis.rodriguez@example.com', phone: '987654325', address: 'Jr. Comercial 654' },
];

// Datos de órdenes recientes
export const recentOrders = [
  { id: 1001, customer: customers[0], products: [products[0], products[4]], total: 3298, date: '2023-12-15', status: 'Completado' },
  { id: 1002, customer: customers[1], products: [products[1], products[14]], total: 1248, date: '2023-12-14', status: 'Pendiente' },
  { id: 1003, customer: customers[2], products: [products[10]], total: 1899, date: '2023-12-13', status: 'Enviado' },
  { id: 1004, customer: customers[3], products: [products[2], products[15]], total: 1328, date: '2023-12-12', status: 'Pendiente' },
  { id: 1005, customer: customers[4], products: [products[5], products[8]], total: 2898, date: '2023-12-11', status: 'Completado' },
];

// Datos para gráficos de rendimiento
export const performanceData = {
  revenue: [
    { month: 'Ene', amount: 125000 },
    { month: 'Feb', amount: 118000 },
    { month: 'Mar', amount: 135000 },
    { month: 'Abr', amount: 130000 },
    { month: 'May', amount: 142000 },
    { month: 'Jun', amount: 148000 },
    { month: 'Jul', amount: 160000 },
    { month: 'Ago', amount: 175000 },
    { month: 'Sep', amount: 168000 },
    { month: 'Oct', amount: 182000 },
    { month: 'Nov', amount: 205000 },
    { month: 'Dic', amount: 250000 },
  ],
  topProducts: [
    { name: 'iPhone 15 Pro', sales: 450 },
    { name: 'MacBook Pro M3', sales: 320 },
    { name: 'Samsung Galaxy S23', sales: 380 },
    { name: 'AirPods Pro 2', sales: 520 },
    { name: 'iPad Pro 12.9', sales: 290 },
  ],
  customerSatisfaction: 4.7,
  totalOrders: 3850,
  totalCustomers: 2200,
  yearlyGrowth: 18.5,
};

// Nuevo dataset para reportes detallados de ventas de equipos electrónicos
export const salesReportData = [
  { id: 1, fecha: '2023-01-15', equipo: 'Laptop', marca: 'Apple', cantidadVendida: 5, precioUnitario: 1999, ingresos: 9995 },
  { id: 2, fecha: '2023-01-20', equipo: 'Smartphone', marca: 'Samsung', cantidadVendida: 12, precioUnitario: 999, ingresos: 11988 },
  { id: 3, fecha: '2023-01-25', equipo: 'Tablet', marca: 'Apple', cantidadVendida: 8, precioUnitario: 1099, ingresos: 8792 },
  { id: 4, fecha: '2023-02-05', equipo: 'Router', marca: 'TP-Link', cantidadVendida: 15, precioUnitario: 89, ingresos: 1335 },
  { id: 5, fecha: '2023-02-10', equipo: 'Smartphone', marca: 'Xiaomi', cantidadVendida: 20, precioUnitario: 799, ingresos: 15980 },
  { id: 6, fecha: '2023-02-15', equipo: 'Laptop', marca: 'Dell', cantidadVendida: 6, precioUnitario: 1799, ingresos: 10794 },
  { id: 7, fecha: '2023-03-01', equipo: 'Smart TV', marca: 'LG', cantidadVendida: 10, precioUnitario: 1899, ingresos: 18990 },
  { id: 8, fecha: '2023-03-10', equipo: 'Auriculares', marca: 'Sony', cantidadVendida: 25, precioUnitario: 399, ingresos: 9975 },
  { id: 9, fecha: '2023-03-20', equipo: 'Smartphone', marca: 'Apple', cantidadVendida: 15, precioUnitario: 1299, ingresos: 19485 },
  { id: 10, fecha: '2023-04-05', equipo: 'Tablet', marca: 'Samsung', cantidadVendida: 12, precioUnitario: 899, ingresos: 10788 },
  { id: 11, fecha: '2023-04-15', equipo: 'Laptop', marca: 'HP', cantidadVendida: 8, precioUnitario: 1499, ingresos: 11992 },
  { id: 12, fecha: '2023-04-25', equipo: 'Smartwatch', marca: 'Apple', cantidadVendida: 18, precioUnitario: 499, ingresos: 8982 },
  { id: 13, fecha: '2023-05-05', equipo: 'Router', marca: 'Netgear', cantidadVendida: 20, precioUnitario: 129, ingresos: 2580 },
  { id: 14, fecha: '2023-05-15', equipo: 'Smart TV', marca: 'Samsung', cantidadVendida: 7, precioUnitario: 1499, ingresos: 10493 },
  { id: 15, fecha: '2023-05-25', equipo: 'Smartphone', marca: 'Google', cantidadVendida: 10, precioUnitario: 899, ingresos: 8990 },
  { id: 16, fecha: '2023-06-05', equipo: 'Auriculares', marca: 'Bose', cantidadVendida: 15, precioUnitario: 429, ingresos: 6435 },
  { id: 17, fecha: '2023-06-15', equipo: 'Laptop', marca: 'Lenovo', cantidadVendida: 9, precioUnitario: 1599, ingresos: 14391 },
  { id: 18, fecha: '2023-06-25', equipo: 'Tablet', marca: 'Apple', cantidadVendida: 14, precioUnitario: 1099, ingresos: 15386 },
  { id: 19, fecha: '2023-07-05', equipo: 'Smartphone', marca: 'Samsung', cantidadVendida: 22, precioUnitario: 999, ingresos: 21978 },
  { id: 20, fecha: '2023-07-15', equipo: 'Smart TV', marca: 'Sony', cantidadVendida: 6, precioUnitario: 1799, ingresos: 10794 },
  { id: 21, fecha: '2023-07-25', equipo: 'Smartwatch', marca: 'Samsung', cantidadVendida: 20, precioUnitario: 349, ingresos: 6980 },
  { id: 22, fecha: '2023-08-05', equipo: 'Laptop', marca: 'Apple', cantidadVendida: 12, precioUnitario: 1999, ingresos: 23988 },
  { id: 23, fecha: '2023-08-15', equipo: 'Router', marca: 'Asus', cantidadVendida: 25, precioUnitario: 149, ingresos: 3725 },
  { id: 24, fecha: '2023-08-25', equipo: 'Smartphone', marca: 'Xiaomi', cantidadVendida: 30, precioUnitario: 799, ingresos: 23970 },
  { id: 25, fecha: '2023-09-05', equipo: 'Auriculares', marca: 'Apple', cantidadVendida: 35, precioUnitario: 249, ingresos: 8715 },
  { id: 26, fecha: '2023-09-15', equipo: 'Tablet', marca: 'Samsung', cantidadVendida: 15, precioUnitario: 899, ingresos: 13485 },
  { id: 27, fecha: '2023-09-25', equipo: 'Laptop', marca: 'Dell', cantidadVendida: 10, precioUnitario: 1799, ingresos: 17990 },
  { id: 28, fecha: '2023-10-05', equipo: 'Smart TV', marca: 'LG', cantidadVendida: 12, precioUnitario: 1899, ingresos: 22788 },
  { id: 29, fecha: '2023-10-15', equipo: 'Smartphone', marca: 'Apple', cantidadVendida: 25, precioUnitario: 1299, ingresos: 32475 },
  { id: 30, fecha: '2023-10-25', equipo: 'Smartwatch', marca: 'Apple', cantidadVendida: 22, precioUnitario: 499, ingresos: 10978 },
  { id: 31, fecha: '2023-11-05', equipo: 'Laptop', marca: 'HP', cantidadVendida: 15, precioUnitario: 1499, ingresos: 22485 },
  { id: 32, fecha: '2023-11-15', equipo: 'Router', marca: 'TP-Link', cantidadVendida: 30, precioUnitario: 89, ingresos: 2670 },
  { id: 33, fecha: '2023-11-25', equipo: 'Smartphone', marca: 'Samsung', cantidadVendida: 28, precioUnitario: 999, ingresos: 27972 },
  { id: 34, fecha: '2023-12-05', equipo: 'Auriculares', marca: 'Sony', cantidadVendida: 40, precioUnitario: 399, ingresos: 15960 },
  { id: 35, fecha: '2023-12-15', equipo: 'Tablet', marca: 'Apple', cantidadVendida: 20, precioUnitario: 1099, ingresos: 21980 },
  { id: 36, fecha: '2023-12-25', equipo: 'Smart TV', marca: 'Samsung', cantidadVendida: 15, precioUnitario: 1499, ingresos: 22485 },
];