import express from 'express';
import {
  getTransactions,
  getTransactionById,
  createTransaction,
  updateTransaction,
  deleteTransaction,
  getSummary
} from '../controllers/transactionController.js';
import protect from '../middleware/auth.js';

const router = express.Router();

// Todas las rutas están protegidas
router.use(protect);

// GET /api/transactions/summary - Obtener resumen financiero
router.get('/summary', getSummary);

// GET /api/transactions - Obtener todas las transacciones
router.get('/', getTransactions);

// GET /api/transactions/:id - Obtener una transacción
router.get('/:id', getTransactionById);

// POST /api/transactions - Crear una transacción
router.post('/', createTransaction);

// PUT /api/transactions/:id - Actualizar una transacción
router.put('/:id', updateTransaction);

// DELETE /api/transactions/:id - Eliminar una transacción
router.delete('/:id', deleteTransaction);

export default router;
