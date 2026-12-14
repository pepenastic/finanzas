# Guía rápida · Finanzas personales

Todo se hace desde la app: **https://pepenastic.github.io/finanzas/**
La app guarda cada movimiento en una **hoja de Google Sheets** tuya. Esa hoja es tu base de datos: ábrela solo para mirar.

| Archivo | Para qué sirve |
|---|---|
| `index.html` | La app. Está en GitHub Pages, que es público, por eso no lleva ningún dato tuyo. |
| `Code.gs` | El pequeño programa que va dentro de tu hoja de Google y recibe los datos de la app. |

La configuración se hace una sola vez y toma unos 10 minutos. Solo necesitas una cuenta de Google (Gmail); no se paga nada.

---

## 1. Crear la hoja y pegarle el programa
1. Entra a <https://sheets.new> con tu cuenta de Google. Se crea una hoja vacía. Ponle de nombre **Finanzas** (arriba a la izquierda).
2. En el menú, ve a **Extensiones → Apps Script**. Se abre un editor con un archivo `Código.gs`.
3. Borra todo lo que tenga y pega el contenido de `Code.gs`:
   abre <https://github.com/pepenastic/finanzas/blob/main/Code.gs>, toca el botón **Copy raw file** (el icono de copiar, arriba a la derecha del código) y pégalo en el editor.
4. En la línea `const API_KEY = 'CAMBIA-ESTA-CLAVE';` cambia `CAMBIA-ESTA-CLAVE` por una **clave tuya**: larga, sin espacios, por ejemplo `pan-Lago-73-azul-Tren`. Anótala: la vas a escribir en la app.
5. Toca **💾 Guardar** (o Ctrl+S).

## 2. Publicarlo como aplicación web
1. Arriba a la derecha toca **Implementar → Nueva implementación**.
2. En el engranaje ⚙ junto a "Seleccionar tipo" elige **Aplicación web**.
3. Configura:
   - **Ejecutar como:** **Yo** (tu correo).
   - **Quién tiene acceso:** **Cualquier persona**. Sin esto la app no puede conectarse. Nadie más puede leer ni escribir sin tu clave.
4. Toca **Implementar** y luego **Autorizar acceso**. Elige tu cuenta.
5. Google mostrará **"Google no ha verificado esta app"**. Es normal, porque la creaste tú: toca **Configuración avanzada → Ir a Finanzas (no seguro)** y luego **Permitir**.
6. Copia la **URL de la aplicación web**. Termina en **/exec**.

## 3. Conectar la app
1. Abre la app: <https://pepenastic.github.io/finanzas/>.
2. Toca **⚙ Ajustes → Conexión con Google Sheets**.
3. Pega la **URL** (la que termina en /exec) y escribe la **clave** del paso 1.4.
4. Toca **Guardar y probar**. Debe decir **¡Conectado!** y el indicador de arriba, **Sincronizado**.
5. **Solo la primera vez:** en **Ajustes → Tú** escribe tu nombre y tu salario (1.100) y toca **Guardar**. Esto queda en la hoja y los demás dispositivos lo reciben solos.
6. Repite los pasos 1 a 4 en el teléfono. Ahí ya no hace falta poner nombre ni salario.

La URL y la clave se guardan **solo en ese dispositivo**, nunca dentro de la app ni en GitHub. Sin internet, lo que registres se guarda en el dispositivo y se envía solo al volver la conexión.

### Si el indicador muestra un problema (tócalo para ver el detalle)
| Mensaje | Qué hacer |
|---|---|
| Clave incorrecta | La clave de Ajustes no es igual a la de `API_KEY` en Code.gs. Revisa mayúsculas y espacios. |
| Cambia la clave | En Code.gs sigue `CAMBIA-ESTA-CLAVE`. Cámbiala, guarda y crea una versión nueva (ver abajo). |
| Pide iniciar sesión | La aplicación web no está en "Cualquier persona". Ve a **Implementar → Gestionar implementaciones → ✎** y cámbialo. |
| Error de conexión | Revisa que la URL termine en **/exec** y que haya internet. |
| Actualiza Code.gs | La app es más nueva que el programa de la hoja. Pega el Code.gs nuevo y crea una versión nueva. |
| Reintentando | Otro dispositivo estaba guardando al mismo tiempo. Se resuelve solo. |

### Cuando cambies Code.gs (por ejemplo, la clave o una versión nueva)
Guardar no basta: ve a **Implementar → Gestionar implementaciones → ✎ Editar → Versión: Nueva versión → Implementar**. La URL sigue siendo la misma.

## 4. La hoja (solo para mirar)
Tiene estas pestañas, que la app mantiene al día:

| Pestaña | Qué muestra |
|---|---|
| **Resumen mensual** | Cada mes: salario, extras, presupuesto, gastado, % usado, ahorro, lo que te quedó. |
| **Presupuesto del mes** | Mes actual: presupuesto, pagado y restante de cada subcategoría. |
| **Por categoría** | Cuánto gastaste en cada categoría, mes por mes (últimos 24 meses). |
| **Movimientos** | Todos los movimientos, del más nuevo al más viejo, con filtros. |
| `_app` (oculta) | Los ajustes de la app (categorías, presupuestos, salario). No la toques. |

- **No la edites a mano:** la app la reescribe y tus cambios se pueden perder. Si borras una fila de Movimientos, la app la borra también en los dispositivos.
- Para tener una copia en Excel: en Google Sheets, **Archivo → Descargar → Microsoft Excel (.xlsx)**. La app también exporta a Excel desde **Ajustes → Datos**.

## 5. Agregar la app a la pantalla de inicio
- **Android (Chrome):** abre la dirección, toca **⋮** y luego **Agregar a pantalla de inicio** (o **Instalar app**).
- **iPhone (Safari):** abre la dirección, toca **Compartir ⬆** y luego **Agregar a pantalla de inicio**.
- **Laptop (Edge o Chrome):** abre la dirección y, en la barra de direcciones, toca el icono **Instalar**.

## 6. Actualizaciones
Los cambios de la app se publican en GitHub y llegan solos en 1–2 minutos. Al final de **Ajustes** ves el **número de versión**. Si el iPhone sigue mostrando la versión vieja, cierra la app desde el selector de apps y ábrela de nuevo. Tus datos no corren riesgo: están en la hoja.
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
