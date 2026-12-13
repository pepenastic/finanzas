# Guía rápida · Finanzas personales

Todo se hace desde la app. Ella guarda cada movimiento en un Excel de tu OneDrive (`Finanzas/Finanzas.xlsx`). Ese Excel es tu base de datos: ábrelo solo para mirar.

| Archivo | Para qué sirve |
|---|---|
| `index.html` | La app. Va a GitHub Pages, que es público, por eso no lleva ningún dato tuyo: tus datos viven en tu OneDrive. |

Haces la configuración una sola vez (unos 20 minutos):
1. Publicar la app en GitHub Pages: te da su dirección web.
2. Registrar la app en Microsoft (Azure): te da un Id.
3. Conectar en Ajustes.

---

## 1. Publicar la app en GitHub Pages
1. Crea una cuenta en <https://github.com> si no tienes.
2. Crea un repositorio **público** llamado `finanzas` con **+ → New repository**.
3. Toca **uploading an existing file** y sube `index.html`. El nombre debe ser exactamente ese.
4. Ve a **Settings → Pages**. En **Source** elige *Deploy from a branch*; en **Branch**, **main** y **/ (root)**. Toca **Save**.
5. En 1–2 minutos la app estará en `https://TU-USUARIO.github.io/finanzas/`. Anota esa dirección **con la barra `/` final**.

## 2. Registrar la app en Microsoft (Azure)
Este paso le da permiso a la app para escribir en tu OneDrive. Es gratis.

1. Entra a <https://entra.microsoft.com> con la **misma cuenta Microsoft de tu OneDrive** (Outlook/Hotmail).
2. Ve a **Aplicaciones → Registros de aplicaciones → + Nuevo registro**.
   - **Nombre:** `Finanzas` (es lo que verás al iniciar sesión).
   - **Tipos de cuenta compatibles:** **Solo cuentas personales de Microsoft**.
   - **URI de redirección:** elige **Aplicación de una sola página (SPA)** y pega tu dirección de GitHub, por ejemplo `https://TU-USUARIO.github.io/finanzas/`.
   - Toca **Registrar**.
3. En la página que aparece, copia el **Id. de aplicación (cliente)**. Tiene este formato: `1a2b3c4d-....-....-....-............`.
4. Opcional: en **Permisos de API → + Agregar un permiso → Microsoft Graph → Permisos delegados**, marca **Files.ReadWrite** y agrégalo. Si no lo haces, Microsoft te lo pedirá igual la primera vez que entres.

> **Si Microsoft no te deja registrar la app** (por ejemplo, porque pide crear un directorio o una suscripción de Azure): crea la cuenta gratuita de Azure con tu misma cuenta Microsoft (<https://azure.microsoft.com/free>) y repite el paso 2. Registrar apps no tiene costo.

## 3. Conectar la app
1. Abre la app desde la dirección de GitHub. No la abras como archivo, porque así Microsoft no puede devolverte a la app.
2. Toca **⚙ Ajustes → Excel en OneDrive**.
3. Pega el **Id. de la aplicación**. El archivo puede quedarse como `Finanzas/Finanzas.xlsx`.
4. Toca **Conectar con Microsoft**, inicia sesión y acepta los permisos. Microsoft avisará que la app no está verificada: es normal, porque la creaste tú.
5. Vuelves a la app y el indicador de arriba dice **Guardado en Excel**. Si el Excel no existía, la app lo crea.
6. **Solo la primera vez:** en **Ajustes → Tú**, escribe tu nombre y tu salario (1.100) y toca **Guardar**. Esto queda en el Excel y los demás dispositivos lo reciben solos.
7. Repite los pasos 1 a 4 en el teléfono. Ahí ya no hace falta poner nombre ni salario.

**Sobre la sesión:** Microsoft pide volver a entrar cada 24 horas en las apps web. Cuando abres la app y la sesión venció, la app pasa sola por la página de Microsoft y regresa. Si en ese navegador ya habías entrado, no tienes que escribir nada. Mientras tanto, lo que registres se guarda en el dispositivo y sube después.

### Si el indicador muestra un problema (tócalo para ver el detalle)
| Mensaje | Qué hacer |
|---|---|
| Toca para entrar | La sesión venció. Toca **Entrar con Microsoft**. |
| Excel abierto | El Excel está abierto en modo edición. Ciérralo y la app guarda sola. |
| Sin conexión | No hay internet. Los cambios quedan en el dispositivo y suben al volver la conexión. |
| «La dirección de retorno no coincide» | En Azure → **Autenticación**, la dirección SPA debe ser exactamente la que muestra Ajustes, con la `/` final. |
| «No acepta cuentas personales» | En Azure → **Autenticación**, cambia los tipos de cuenta para que incluyan cuentas personales de Microsoft. |

## 4. El Excel (solo para mirar)
Está en tu OneDrive, en la carpeta **Finanzas**. Tiene estas pestañas:

| Pestaña | Qué muestra |
|---|---|
| **Resumen mensual** | Cada mes: salario, extras, presupuesto, gastado, % usado, ahorro, lo que te quedó. |
| **Presupuesto del mes** | Mes actual: presupuesto, pagado y restante de cada subcategoría. |
| **Por categoría** | Cuánto gastaste en cada categoría, mes por mes (últimos 24 meses). |
| **Movimientos** | Todos los movimientos, del más nuevo al más viejo, con filtros. |
| `_app` (oculta) | Los ajustes de la app. No la toques. |

- La app reescribe el archivo cada vez que registras algo: **no lo edites a mano**, porque tus cambios se pierden en el siguiente guardado.
- Lo más cómodo es mirarlo en **OneDrive web** o en la app de **Excel del teléfono**, en modo lectura. Si lo dejas abierto para editar en el Excel de la PC, la app espera hasta que lo cierres.

## 5. Agregar la app a la pantalla de inicio
- **Android (Chrome):** abre la dirección, toca **⋮** y luego **Agregar a pantalla de inicio** (o **Instalar app**).
- **iPhone (Safari):** abre la dirección, toca **Compartir ⬆** y luego **Agregar a pantalla de inicio**.
- **Laptop (Edge o Chrome):** abre la dirección y, en la barra de direcciones, toca el icono **Instalar**.

## 6. Cómo actualizar la app
1. Entra a `https://github.com/TU-USUARIO/finanzas/upload/main`.
2. Arrastra el `index.html` nuevo y toca **Commit changes**.
3. Espera 1–2 minutos. Al final de **Ajustes** revisa el **número de versión**.
4. Si el iPhone sigue mostrando la versión vieja, cierra la app desde el selector de apps y ábrela de nuevo. Tus datos no corren riesgo: están en el Excel.

---

## Cómo registrar cada situación

| Situación | Tipo | ¿Quién paga? | Efecto |
|---|---|---|---|
| Pagas algo con tu dinero (mercado, un Yummy, una arepa) | **Gasto** | Tú | Cuenta en el presupuesto y baja "Te queda hoy". |
| Pagas en **Bs** | El tipo que corresponda + **Pagué en Bs** | Tú o Casa | Escribe los Bs y la tasa. El monto en $ se calcula solo. |
| Cambiaste $ por Bs y pagaste varias cosas con esos Bs | **Calculadora** → "Registrar todos" | Elige "Pagado por" | Usa la tasa real (Bs recibidos ÷ $ cambiados) para cada pago. |
| Se paga un gasto de la casa con el dinero de la cuenta Casa | **Gasto de Casa** | Casa | Cuenta en el presupuesto y baja el saldo de Casa, no tu bolsillo. |
| Le pasas dinero tuyo a la cuenta Casa | **Transferencia a Casa** | Tú → Casa | No es gasto: baja "Te queda hoy" y sube el saldo de Casa. |
| Un familiar pone dinero en Casa para gastos compartidos | **Aporte familiar a Casa** | Familiar → Casa | No toca tu dinero, solo sube el saldo de Casa. Escribe quién aportó. |
| Un familiar te devuelve directamente su parte de algo que pagaste tú | **Ingreso extra** | — | Compensa tu gasto. |
| Un familiar paga algo con su dinero sin pasar por Casa ni por ti | No se registra | — | No toca tu dinero. |
| Cobras algo aparte del salario (freelance, venta, bono) | **Ingreso extra** | Tú | Sube los ingresos del mes. |
| Apartas dinero para ahorrar | **Ahorro** | Tú | Cuenta en la tasa de ahorro y baja lo que te queda para gastar. |
| Cambia tu salario o tu meta de ahorro | Ajustes, o toca el monto en Presupuesto | — | Aplica desde el mes que estás viendo en adelante. |
| Quieres otra categoría | **Editar categorías** | — | Agrega, renombra, cambia el color u ordena. |

## Qué significa cada cifra

- **Libre (sin asignar)** = salario − presupuesto del mes − meta de ahorro.
- **Te queda hoy** = salario + ingresos extra − gastos pagados por ti − transferencias a Casa − ahorro.
- **Proyección al cierre** = lo que te quedaría si gastas lo que falta del presupuesto y cumples la meta de ahorro (suma los aportes de la familia).
- **Cuenta Casa** = transferencias tuyas + aportes de la familia − gastos pagados por Casa.
- **Restante** de cada subcategoría: verde cuando llega justo a 0, rojo cuando te pasaste.
