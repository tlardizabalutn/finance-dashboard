import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title } from 'chart.js';
import { Pie, Bar } from 'react-chartjs-2';
import './Summary.css';

// Registrar componentes de Chart.js
ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title);

const CATEGORY_COLORS = {
  'Trabajo': { bg: 'rgba(99, 102, 241, 0.8)', border: 'rgb(99, 102, 241)' },
  'Alimentación': { bg: 'rgba(249, 115, 22, 0.8)', border: 'rgb(249, 115, 22)' },
  'Diversión': { bg: 'rgba(236, 72, 153, 0.8)', border: 'rgb(236, 72, 153)' },
  'Vestimenta': { bg: 'rgba(34, 197, 94, 0.8)', border: 'rgb(34, 197, 94)' },
  'Viajes': { bg: 'rgba(14, 165, 233, 0.8)', border: 'rgb(14, 165, 233)' },
};

function Summary({ transactions, summary }) {
  // Calcular gastos por categoría
  const expensesByCategory = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {});

  // Calcular ingresos por categoría
  const incomesByCategory = transactions
    .filter(t => t.type === 'income')
    .reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {});

  const categories = Object.keys(expensesByCategory);
  const hasExpenses = categories.length > 0;

  // Datos para el gráfico de pastel (gastos)
  const pieData = {
    labels: categories.map(cat => `${cat}`),
    datasets: [
      {
        data: categories.map(cat => expensesByCategory[cat]),
        backgroundColor: categories.map(cat => CATEGORY_COLORS[cat]?.bg || 'rgba(156, 163, 175, 0.8)'),
        borderColor: categories.map(cat => CATEGORY_COLORS[cat]?.border || 'rgb(156, 163, 175)'),
        borderWidth: 2,
      },
    ],
  };

  const pieOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          padding: 20,
          usePointStyle: true,
          font: {
            size: 13,
            family: "'Inter', sans-serif",
          },
        },
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            const value = context.raw;
            const total = context.dataset.data.reduce((a, b) => a + b, 0);
            const percentage = ((value / total) * 100).toFixed(1);
            return `$${value.toFixed(2)} (${percentage}%)`;
          }
        }
      }
    },
  };

  // Datos para el gráfico de barras (comparación)
  const allCategories = [...new Set([...Object.keys(expensesByCategory), ...Object.keys(incomesByCategory)])];
  
  const barData = {
    labels: allCategories,
    datasets: [
      {
        label: 'Ingresos',
        data: allCategories.map(cat => incomesByCategory[cat] || 0),
        backgroundColor: 'rgba(16, 185, 129, 0.8)',
        borderColor: 'rgb(16, 185, 129)',
        borderWidth: 1,
        borderRadius: 6,
      },
      {
        label: 'Gastos',
        data: allCategories.map(cat => expensesByCategory[cat] || 0),
        backgroundColor: 'rgba(244, 63, 94, 0.8)',
        borderColor: 'rgb(244, 63, 94)',
        borderWidth: 1,
        borderRadius: 6,
      },
    ],
  };

  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          padding: 20,
          usePointStyle: true,
          font: {
            size: 13,
            family: "'Inter', sans-serif",
          },
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: function(value) {
            return '$' + value;
          }
        }
      }
    }
  };

  return (
    <div className="summary-page">
      {/* Tarjetas de resumen */}
      <div className="summary-cards">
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

      {/* Gráficos */}
      <div className="charts-container">
        <div className="chart-card">
          <h3>📊 Gastos por Categoría</h3>
          {hasExpenses ? (
            <div className="chart-wrapper pie-chart">
              <Pie data={pieData} options={pieOptions} />
            </div>
          ) : (
            <p className="no-data">No hay gastos registrados</p>
          )}
        </div>

        <div className="chart-card">
          <h3>📈 Ingresos vs Gastos</h3>
          {allCategories.length > 0 ? (
            <div className="chart-wrapper bar-chart">
              <Bar data={barData} options={barOptions} />
            </div>
          ) : (
            <p className="no-data">No hay transacciones registradas</p>
          )}
        </div>
      </div>

      {/* Desglose de gastos */}
      {hasExpenses && (
        <div className="breakdown-card">
          <h3>💰 Desglose de Gastos</h3>
          <div className="breakdown-list">
            {categories.map(category => {
              const amount = expensesByCategory[category];
              const total = Object.values(expensesByCategory).reduce((a, b) => a + b, 0);
              const percentage = ((amount / total) * 100).toFixed(1);
              return (
                <div key={category} className="breakdown-item">
                  <div className="breakdown-info">
                    <span 
                      className="breakdown-color" 
                      style={{ backgroundColor: CATEGORY_COLORS[category]?.bg }}
                    />
                    <span className="breakdown-category">{category}</span>
                  </div>
                  <div className="breakdown-values">
                    <span className="breakdown-amount">${amount.toFixed(2)}</span>
                    <span className="breakdown-percentage">{percentage}%</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export default Summary;
