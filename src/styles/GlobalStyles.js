import { createGlobalStyle } from 'styled-components';

const GlobalStyles = createGlobalStyle`
  :root {
    /* Colores principales según requerimientos */
    --color-emerald-red: #B22222; /* Rojo esmeralda para secciones */
    --color-lucuma: #F3A505; /* Color lúcuma para botones principales */
    --color-dark: #1E1E1E; /* Color oscuro para navbar */
    --color-white: #FFFFFF; /* Color blanco para sidebar */
    --color-green: #2E8B57; /* Color verde para algunos botones */
    
    /* Colores secundarios */
    --color-background: #F5F5F5;
    --color-text: #333333;
    --color-border: #E0E0E0;
    --color-hover: #F9F9F9;
  }
  
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }
  
  body {
    font-family: 'Roboto', 'Segoe UI', sans-serif;
    background-color: var(--color-background);
    color: var(--color-text);
  }
  
  a {
    text-decoration: none;
    color: inherit;
  }
  
  button {
    cursor: pointer;
    border: none;
    outline: none;
  }
`;

export default GlobalStyles;