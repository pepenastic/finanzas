# Finanzas

App web de finanzas personales en un solo archivo (`index.html`). Funciona en el teléfono y en la laptop.

- Montos en dólares. Los pagos en bolívares se convierten solos con la tasa que indiques, y hay una calculadora de **tasa real** (Bs recibidos ÷ $ cambiados).
- Presupuesto mensual por categorías y subcategorías editables, con indicadores, gráficas e historial con filtros.
- Cuenta **Casa** para gastos compartidos con la familia.
- Los datos se guardan en una **hoja de Google Sheets propia**, a través de un pequeño programa de Apps Script (`Code.gs`) protegido con una clave. Sin internet, guarda en el dispositivo y sincroniza al volver la conexión.

Este repositorio **no contiene datos personales**. Cada persona conecta su propia hoja desde **Ajustes**; la URL y la clave se guardan solo en su dispositivo.

La configuración paso a paso está en [GUIA.md](GUIA.md).

## Tecnología
- HTML, CSS y JavaScript sin compilación.
- [Chart.js](https://www.chartjs.org/) y [SheetJS](https://sheetjs.com/) por CDN.
- Google Apps Script como servidor de la hoja (`Code.gs`).
- Tasas BCV y paralelo desde [DolarApi](https://ve.dolarapi.com).
