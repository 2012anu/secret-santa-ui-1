import React, { useEffect } from 'react';
import { logger } from '../../utils/logger';
import './History.css';

const History = ({ 
  history, 
  loading, 
  onFetch, 
  onViewYear, 
  onDeleteYear, 
  onDownloadYear 
}) => {
  useEffect(() => {
    logger.info('History component mounted, fetching data');
    onFetch();
  }, [onFetch]);

  const handleDelete = (year) => {
    if (window.confirm(`Are you sure you want to delete assignments for ${year}?`)) {
      logger.info('User confirmed deletion', { year });
      onDeleteYear(year);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (loading && history.length === 0) {
    return (
      <div className="history loading">
        <p>Loading history...</p>
      </div>
    );
  }

  if (history.length === 0) {
    return (
      <div className="history empty">
        <div className="empty-state">
          <span className="empty-icon">📭</span>
          <h3>No History Yet</h3>
          <p>Upload an employee list to generate your first Secret Santa assignments!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="history">
      <h2>📅 Assignment History</h2>
      <div className="history-list">
        {history.map((item) => (
          <div key={item.year} className="history-item">
            <div className="history-item-info">
              <span className="history-year">🎄 {item.year}</span>
              <span className="history-count">{item.assignmentCount} assignments</span>
              <span className="history-date">Created: {formatDate(item.createdAt)}</span>
            </div>
            <div className="history-item-actions">
              <button 
                className="view-btn" 
                onClick={() => onViewYear(item.year)}
                disabled={loading}
              >
                👁️ View
              </button>
              <button 
                className="download-btn" 
                onClick={() => onDownloadYear(item.year)}
                disabled={loading}
              >
                📥 Download
              </button>
              <button 
                className="delete-btn" 
                onClick={() => handleDelete(item.year)}
                disabled={loading}
              >
                🗑️ Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default History;
