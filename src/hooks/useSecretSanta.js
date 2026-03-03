import { useState, useCallback } from 'react';
import { api } from '../services/api';
import { logger } from '../utils/logger';

export const useSecretSanta = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [assignments, setAssignments] = useState(null);
  const [history, setHistory] = useState([]);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  const uploadAndAssign = useCallback(async (file, year) => {
    setLoading(true);
    setError(null);
    setAssignments(null);

    try {
      logger.info('Starting upload and assignment process');
      const result = await api.uploadAndAssign(file, year);
      setAssignments(result.data);
      logger.info('Assignment completed successfully', { 
        totalAssignments: result.data.assignments.length 
      });
      return result.data;
    } catch (err) {
      logger.error('Upload and assign failed', err);
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchHistory = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      logger.info('Fetching assignment history');
      const result = await api.getYears();
      setHistory(result.data || []);
      return result.data;
    } catch (err) {
      logger.error('Failed to fetch history', err);
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchYearAssignments = useCallback(async (year) => {
    setLoading(true);
    setError(null);

    try {
      logger.info('Fetching year assignments', { year });
      const result = await api.getYearAssignments(year);
      setAssignments(result.data);
      return result.data;
    } catch (err) {
      logger.error('Failed to fetch year assignments', err);
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteYearAssignments = useCallback(async (year) => {
    setLoading(true);
    setError(null);

    try {
      logger.info('Deleting year assignments', { year });
      await api.deleteYear(year);
      await fetchHistory();
      return true;
    } catch (err) {
      logger.error('Failed to delete year assignments', err);
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [fetchHistory]);

  const downloadAssignments = useCallback((year) => {
    logger.info('Initiating download', { year });
    api.downloadAssignments(year);
  }, []);

  return {
    loading,
    error,
    assignments,
    history,
    clearError,
    uploadAndAssign,
    fetchHistory,
    fetchYearAssignments,
    deleteYearAssignments,
    downloadAssignments,
  };
};
