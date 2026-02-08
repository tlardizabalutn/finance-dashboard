import { useState, useEffect, useCallback } from 'react';
import transactionService from '../services/transactionService';

export const useTransactions = () => {
  const [transactions, setTransactions] = useState([]);
  const [summary, setSummary] = useState({ totalIncome: 0, totalExpense: 0, balance: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchTransactions = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await transactionService.getAll();
      setTransactions(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Error al cargar las transacciones');
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchSummary = useCallback(async () => {
    try {
      const data = await transactionService.getSummary();
      setSummary(data);
    } catch (err) {
      console.error('Error al cargar el resumen:', err);
    }
  }, []);

  const addTransaction = async (transactionData) => {
    try {
      const newTransaction = await transactionService.create(transactionData);
      setTransactions(prev => [newTransaction, ...prev]);
      await fetchSummary();
      return newTransaction;
    } catch (err) {
      throw new Error(err.response?.data?.message || 'Error al crear la transacción');
    }
  };

  const updateTransaction = async (id, transactionData) => {
    try {
      const updatedTransaction = await transactionService.update(id, transactionData);
      setTransactions(prev => 
        prev.map(t => t._id === id ? updatedTransaction : t)
      );
      await fetchSummary();
      return updatedTransaction;
    } catch (err) {
      throw new Error(err.response?.data?.message || 'Error al actualizar la transacción');
    }
  };

  const deleteTransaction = async (id) => {
    try {
      await transactionService.delete(id);
      setTransactions(prev => prev.filter(t => t._id !== id));
      await fetchSummary();
    } catch (err) {
      throw new Error(err.response?.data?.message || 'Error al eliminar la transacción');
    }
  };

  useEffect(() => {
    fetchTransactions();
    fetchSummary();
  }, [fetchTransactions, fetchSummary]);

  return {
    transactions,
    summary,
    loading,
    error,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    refetch: fetchTransactions
  };
};
