import { useState, useEffect } from 'react'
import { useTransactions } from './hooks/useTransactions'
import { useAuth } from './hooks/useAuth'
import ConfirmModal from './components/ConfirmModal'
import Summary from './components/Summary'
import Login from './pages/Login'
import Register from './pages/Register'
import './App.css'

function App() {
  const { user, loading: authLoading, logout } = useAuth();
  const [authMode, setAuthMode] = useState('login');

  // Si está cargando la autenticación, mostrar loading
  if (authLoading) {
    return (
      <div className="loading-screen">
        <div className="loading-spinner"></div>
        <p>Cargando...</p>
      </div>
    );
  }

  // Si no hay usuario, mostrar login/register
  if (!user) {
    if (authMode === 'login') {
      return <Login onSwitchToRegister={() => setAuthMode('register')} />;
    }
    return <Register onSwitchToLogin={() => setAuthMode('login')} />;
  }

  // Si hay usuario, mostrar el dashboard
  return <Dashboard user={user} logout={logout} />;
}

function Dashboard({ user, logout }) {
  const { transactions, summary, loading, error, addTransaction, deleteTransaction } = useTransactions();
  const [formData, setFormData] = useState({
    description: '',
    amount: '',
    type: '',
    category: ''
  });
  const [serverStatus, setServerStatus] = useState('checking');
  const [deleteModal, setDeleteModal] = useState({ isOpen: false, transactionId: null });
  const [formErrors, setFormErrors] = useState({});
  const [activeTab, setActiveTab] = useState('transactions');

  // Verificar conexión con el servidor
  useEffect(() => {
    const checkServer = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/health');
        if (response.ok) {
          setServerStatus('connected');
        } else {
          setServerStatus('error');
        }
      } catch {
        setServerStatus('disconnected');
      }
    };
    checkServer();
  }, []);

  const validateForm = () => {
    const errors = {};
    
    if (!formData.description.trim()) {
      errors.description = 'La descripción es obligatoria';
    }
    if (!formData.amount || parseFloat(formData.amount) <= 0) {
      errors.amount = 'El monto debe ser mayor a 0';
    }
    if (!formData.type) {
      errors.type = 'Selecciona un tipo de transacción';
    }
    if (!formData.category) {
      errors.category = 'Selecciona una categoría';
    }
    
    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }
    
    setFormErrors({});
    try {
      await addTransaction({
        ...formData,
        amount: parseFloat(formData.amount)
      });
      setFormData({ description: '', amount: '', type: '', category: '' });
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDeleteClick = (id) => {
    setDeleteModal({ isOpen: true, transactionId: id });
  };

  const handleConfirmDelete = async () => {
    try {
      await deleteTransaction(deleteModal.transactionId);
      setDeleteModal({ isOpen: false, transactionId: null });
    } catch (err) {
      alert(err.message);
    }
  };

  const handleCancelDelete = () => {
    setDeleteModal({ isOpen: false, transactionId: null });
  };

  return (
    <div className="app">
      {/* Header con usuario */}
      <header className="app-header">
        <h1>Finance Dashboard</h1>
        <div className="user-info">
          <span className="user-name">👤 {user.name}</span>
          <button onClick={logout} className="logout-btn">
            Cerrar sesión
          </button>
        </div>
      </header>

      <ConfirmModal
        isOpen={deleteModal.isOpen}
        title="Eliminar transacción"
        message="¿Estás seguro de que deseas eliminar esta transacción? Esta acción no se puede deshacer."
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
      />
      
      {/* Estado de conexión */}
      <div className={`server-status ${serverStatus}`}>
        {serverStatus === 'checking' && '🔄 Verificando conexión...'}
        {serverStatus === 'connected' && '✅ Conectado al servidor'}
        {serverStatus === 'disconnected' && '❌ Servidor desconectado - Inicia el backend'}
        {serverStatus === 'error' && '⚠️ Error de conexión'}
      </div>

      {/* Navegación por pestañas */}
      <div className="tabs">
        <button 
          className={`tab ${activeTab === 'transactions' ? 'active' : ''}`}
          onClick={() => setActiveTab('transactions')}
        >
          📋 Transacciones
        </button>
        <button 
          className={`tab ${activeTab === 'summary' ? 'active' : ''}`}
          onClick={() => setActiveTab('summary')}
        >
          📊 Resumen
        </button>
      </div>

      {/* Contenido de Transacciones */}
      {activeTab === 'transactions' && (
        <>
          {/* Resumen rápido */}
          <div className="summary">
            <div className="summary-card income">
              <h3>Ingresos</h3>
              <p>${summary.totalIncome.toFixed(2)}</p>
            </div>
            <div className="summary-card expense">
              <h3>Gastos</h3>
              <p>${summary.totalExpense.toFixed(2)}</p>
            </div>
            <div className="summary-card balance">
              <h3>Balance</h3>
              <p>${summary.balance.toFixed(2)}</p>
            </div>
          </div>

          {/* Formulario */}
          <form onSubmit={handleSubmit} className="transaction-form" noValidate>
        <h2>Nueva Transacción</h2>
        <div className="form-field">
          <div className="input-wrapper">
            <input
              type="text"
              placeholder="Descripción"
              value={formData.description}
              onChange={(e) => {
                setFormData({ ...formData, description: e.target.value });
                if (formErrors.description) setFormErrors({ ...formErrors, description: '' });
              }}
              className={formErrors.description ? 'input-error' : ''}
            />
            {formErrors.description && <span className="error-icon">❌</span>}
          </div>
          {formErrors.description && (
            <span className="error-message">{formErrors.description}</span>
          )}
        </div>
        <div className="form-field">
          <div className="input-wrapper">
            <input
              type="number"
              placeholder="Monto"
              value={formData.amount}
              onChange={(e) => {
                setFormData({ ...formData, amount: e.target.value });
                if (formErrors.amount) setFormErrors({ ...formErrors, amount: '' });
              }}
              step="0.01"
              className={formErrors.amount ? 'input-error' : ''}
            />
            {formErrors.amount && <span className="error-icon">❌</span>}
          </div>
          {formErrors.amount && (
            <span className="error-message">{formErrors.amount}</span>
          )}
        </div>
        <div className="form-field">
          <div className="input-wrapper">
            <select
              value={formData.type}
              onChange={(e) => {
                setFormData({ ...formData, type: e.target.value });
                if (formErrors.type) setFormErrors({ ...formErrors, type: '' });
              }}
              className={formErrors.type ? 'input-error' : ''}
            >
              <option value="" disabled>Seleccionar una opción</option>
              <option value="expense">Gasto</option>
              <option value="income">Ingreso</option>
            </select>
            {formErrors.type && <span className="error-icon">❌</span>}
          </div>
          {formErrors.type && (
            <span className="error-message">{formErrors.type}</span>
          )}
        </div>
        <div className="form-field">
          <div className="input-wrapper">
            <select
              value={formData.category}
              onChange={(e) => {
                setFormData({ ...formData, category: e.target.value });
                if (formErrors.category) setFormErrors({ ...formErrors, category: '' });
              }}
              className={formErrors.category ? 'input-error' : ''}
            >
              <option value="" disabled>Seleccionar categoría</option>
              <option value="Trabajo">💼 Trabajo</option>
              <option value="Alimentación">🍔 Alimentación</option>
              <option value="Diversión">🎮 Diversión</option>
              <option value="Vestimenta">👕 Vestimenta</option>
              <option value="Viajes">✈️ Viajes</option>
            </select>
            {formErrors.category && <span className="error-icon">❌</span>}
          </div>
          {formErrors.category && (
            <span className="error-message">{formErrors.category}</span>
          )}
        </div>
        <button type="submit">Agregar</button>
      </form>

      {/* Lista de transacciones */}
      <div className="transactions">
        <h2>Transacciones</h2>
        {loading && <p>Cargando...</p>}
        {error && <p className="error">{error}</p>}
        {!loading && transactions.length === 0 && <p>No hay transacciones</p>}
        <ul>
          {transactions.map((transaction) => (
            <li key={transaction._id} className={transaction.type}>
              <div className="transaction-info">
                <span className="description">{transaction.description}</span>
                <span className="category">{transaction.category}</span>
              </div>
              <div className="transaction-amount">
                <span className={transaction.type === 'income' ? 'positive' : 'negative'}>
                  {transaction.type === 'income' ? '+' : '-'}${transaction.amount.toFixed(2)}
                </span>
                <button onClick={() => handleDeleteClick(transaction._id)} className="delete-btn">
                  🗑️
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
        </>
      )}

      {/* Contenido de Resumen */}
      {activeTab === 'summary' && (
        <Summary transactions={transactions} summary={summary} />
      )}
    </div>
  )
}

export default App
