# 💰 Finance Dashboard

Una aplicación web full-stack para gestionar finanzas personales. Permite registrar ingresos y gastos, visualizar estadísticas mediante gráficos interactivos y mantener un control detallado de las transacciones por categoría.

## 📸 Características

- ✅ **Autenticación de usuarios** - Registro e inicio de sesión con JWT
- ✅ **CRUD de transacciones** - Crear, leer y eliminar transacciones
- ✅ **Categorización** - Organiza transacciones por categorías (Trabajo, Alimentación, Diversión, Vestimenta, Viajes)
- ✅ **Dashboard financiero** - Visualización de ingresos, gastos y balance
- ✅ **Gráficos interactivos** - Gráfico de torta para gastos por categoría y gráfico de barras para comparar ingresos vs gastos
- ✅ **Interfaz moderna** - Diseño responsivo con paleta de colores personalizada
- ✅ **Validación de formularios** - Validación en tiempo real con mensajes de error inline
- ✅ **Modales personalizados** - Confirmación de acciones destructivas
- ✅ **Estado de conexión** - Indicador visual del estado del servidor

## 🛠️ Tecnologías

### Frontend

| Tecnología       | Versión | Descripción                    |
| ---------------- | ------- | ------------------------------ |
| React            | 19.2.0  | Biblioteca UI                  |
| Vite             | 7.2.4   | Build tool y dev server        |
| Axios            | 1.13.4  | Cliente HTTP                   |
| Chart.js         | 4.5.1   | Librería de gráficos           |
| react-chartjs-2  | 5.3.1   | Wrapper de Chart.js para React |
| react-router-dom | 7.13.0  | Enrutamiento                   |

### Backend

| Tecnología   | Versión | Descripción                 |
| ------------ | ------- | --------------------------- |
| Express      | 5.2.1   | Framework web               |
| Mongoose     | 9.1.6   | ODM para MongoDB            |
| jsonwebtoken | 9.0.3   | Autenticación JWT           |
| bcryptjs     | 3.0.3   | Encriptación de contraseñas |
| cors         | 2.8.6   | Middleware CORS             |
| dotenv       | 17.2.4  | Variables de entorno        |

### Base de Datos

- **MongoDB** - Base de datos NoSQL

## 📁 Estructura del Proyecto

```
finance-dashboard/
├── client/                     # Frontend React
│   ├── public/
│   ├── src/
│   │   ├── components/         # Componentes reutilizables
│   │   │   ├── ConfirmModal.jsx
│   │   │   ├── ConfirmModal.css
│   │   │   ├── Summary.jsx
│   │   │   └── Summary.css
│   │   ├── context/            # Contextos de React
│   │   │   └── AuthContext.jsx
│   │   ├── hooks/              # Hooks personalizados
│   │   │   └── useTransactions.js
│   │   ├── pages/              # Páginas de la aplicación
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   └── Auth.css
│   │   ├── services/           # Servicios de API
│   │   │   ├── api.js
│   │   │   └── transactionService.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   └── vite.config.js
│
├── server/                     # Backend Express
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js           # Configuración de MongoDB
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   └── transactionController.js
│   │   ├── middleware/
│   │   │   └── auth.js         # Middleware de autenticación JWT
│   │   ├── models/
│   │   │   ├── User.js
│   │   │   └── Transaction.js
│   │   ├── routes/
│   │   │   ├── auth.js
│   │   │   └── transactions.js
│   │   └── index.js            # Entry point del servidor
│   ├── .env
│   └── package.json
│
└── README.md
```

## 🚀 Instalación

### Prerrequisitos

- Node.js (v18 o superior)
- MongoDB (local o Atlas)
- npm o yarn

### 1. Clonar el repositorio

```bash
git clone https://github.com/tu-usuario/finance-dashboard.git
cd finance-dashboard
```

### 2. Configurar el Backend

```bash
cd server
npm install
```

Crear archivo `.env` en la carpeta `server/`:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/finance-dashboard
JWT_SECRET=tu_secreto_jwt_aqui
NODE_ENV=development
```

### 3. Configurar el Frontend

```bash
cd ../client
npm install
```

### 4. Iniciar la aplicación

**Terminal 1 - Backend:**

```bash
cd server
npm run dev
```

**Terminal 2 - Frontend:**

```bash
cd client
npm run dev
```

La aplicación estará disponible en:

- Frontend: http://localhost:5173
- Backend API: http://localhost:5000

## 📡 API Endpoints

### Autenticación

| Método | Endpoint             | Descripción            | Autenticación |
| ------ | -------------------- | ---------------------- | ------------- |
| POST   | `/api/auth/register` | Registrar usuario      | No            |
| POST   | `/api/auth/login`    | Iniciar sesión         | No            |
| GET    | `/api/auth/me`       | Obtener usuario actual | Sí            |

### Transacciones

| Método | Endpoint                | Descripción                     | Autenticación |
| ------ | ----------------------- | ------------------------------- | ------------- |
| GET    | `/api/transactions`     | Obtener todas las transacciones | Sí            |
| POST   | `/api/transactions`     | Crear nueva transacción         | Sí            |
| DELETE | `/api/transactions/:id` | Eliminar transacción            | Sí            |

### Health Check

| Método | Endpoint      | Descripción                   |
| ------ | ------------- | ----------------------------- |
| GET    | `/api/health` | Verificar estado del servidor |

## 🎨 Paleta de Colores

La aplicación usa variables CSS para una fácil personalización:

```css
--color-primary: #6366f1; /* Indigo */
--color-success: #10b981; /* Verde */
--color-danger: #f43f5e; /* Rojo/Rosa */
--color-warning: #f59e0b; /* Naranja */
--bg-primary: #f8fafc; /* Fondo claro */
--text-primary: #1e293b; /* Texto oscuro */
```

## 📊 Modelos de Datos

### User

```javascript
{
  name: String,          // Nombre del usuario
  email: String,         // Email único
  password: String,      // Contraseña encriptada
  createdAt: Date,
  updatedAt: Date
}
```

### Transaction

```javascript
{
  user: ObjectId,        // Referencia al usuario
  description: String,   // Descripción de la transacción
  amount: Number,        // Monto
  type: String,          // 'income' | 'expense'
  category: String,      // Categoría
  createdAt: Date,
  updatedAt: Date
}
```

## 🔐 Seguridad

- Contraseñas encriptadas con **bcrypt** (10 salt rounds)
- Autenticación basada en **JWT** (tokens válidos por 30 días)
- Rutas protegidas con middleware de autenticación
- Cada usuario solo puede ver y modificar sus propias transacciones
- Validación de datos en frontend y backend

## 📝 Scripts Disponibles

### Frontend (client/)

```bash
npm run dev      # Iniciar servidor de desarrollo
npm run build    # Compilar para producción
npm run preview  # Previsualizar build de producción
npm run lint     # Ejecutar ESLint
```

### Backend (server/)

```bash
npm run dev      # Iniciar con nodemon (desarrollo)
npm start        # Iniciar en producción
```

## 🤝 Contribuir

1. Fork el proyecto
2. Crea tu rama de feature (`git checkout -b feature/nueva-funcionalidad`)
3. Commit tus cambios (`git commit -m 'Agregar nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia ISC.

---

Desarrollado con ❤️ por Tomás Lardizábal usando React y Express.
