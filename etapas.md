🚀 Sprint 1: El Esqueleto (Setup & "Hello World")
El objetivo aquí es que el Frontend y el Backend se hablen, aunque sea para decir "Hola".

Backend:

Configurar servidor Express básico (app.listen).

Conectar a MongoDB (usando Mongoose).

Crear una ruta de prueba GET /api/health que devuelva { status: "OK" }.

Frontend:

Limpiar el boilerplate de Vite.

Hacer un fetch o axios.get a tu ruta de prueba.

Mostrar el mensaje "OK" en la pantalla.

Lo que aprendes: Configuración de entorno, CORS, variables de entorno (.env) y consumo básico de API.

💰 Sprint 2: El Core (CRUD de Transacciones)
Aquí es donde la aplicación empieza a funcionar de verdad.

Backend:

Crear el Modelo Transaction (campos: description, amount, date, category, type [income/expense]).

Crear endpoints:

POST /api/transactions (Guardar).

GET /api/transactions (Leer todas).

Frontend:

Crear un Formulario simple para agregar gastos.

Crear una Lista (componente) que muestre los datos que vienen del backend.

Conectar el formulario al endpoint POST.

Lo que aprendes: Modelado de datos (Schemas), manejo de formularios en React (useState), manejo de asincronía (async/await).

📊 Sprint 3: Lógica y UI (Calculadora y Estilos)
Ahora hacemos que los datos tengan sentido y se vean bien.

Lógica (Frontend/Backend):

Calcular el Balance Total (Ingresos - Gastos). Tip: Puedes hacerlo en el front con reduce() o crear un endpoint específico en el back.

Implementar la función de Eliminar (Botón de borrar -> DELETE /api/transactions/:id).

UI:

Darle estilo con CSS (o Tailwind/Bootstrap si prefieres, pero CSS puro enseña más).

Diferenciar visualmente Ingresos (Verde) de Gastos (Rojo).

Lo que aprendes: Métodos de arrays (map, filter, reduce), pasar props entre componentes, diseño responsive básico.

🔒 Sprint 4: Nivel Pro (Gráficos o Autenticación)
Elige una de las dos para cerrar la versión 1.0. Yo recomiendo Gráficos primero porque Auth es complejo.

Opción A (Visual): Agregar una librería de gráficos (como Chart.js o Recharts) para mostrar gastos por categoría en un gráfico de torta.

Opción B (Seguridad): Agregar Login y Registro con JWT para que cada usuario tenga sus propios datos.
