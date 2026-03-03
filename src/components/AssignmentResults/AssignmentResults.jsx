import React from 'react';
import { logger } from '../../utils/logger';
import './AssignmentResults.css';

const AssignmentResults = ({ data, onDownload, onBack }) => {
  if (!data) {
    return null;
  }

  const { year, assignments } = data;

  const handleDownload = () => {
    logger.info('Download button clicked', { year });
    onDownload(year);
  };

  return (
    <div className="assignment-results">
      <div className="results-header">
        <h2>🎄 Secret Santa Assignments - {year}</h2>
        <div className="results-actions">
          <button className="download-btn" onClick={handleDownload}>
            📥 Download Excel
          </button>
          <button className="back-btn" onClick={onBack}>
            ← Back
          </button>
        </div>
      </div>

      <div className="results-summary">
        <span className="summary-item">
          <strong>Total Assignments:</strong> {assignments.length}
        </span>
      </div>

      <div className="results-table-container">
        <table className="results-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Employee Name</th>
              <th>Employee Email</th>
              <th></th>
              <th>Secret Child Name</th>
              <th>Secret Child Email</th>
            </tr>
          </thead>
          <tbody>
            {assignments.map((assignment, index) => (
              <tr key={index}>
                <td className="row-number">{index + 1}</td>
                <td className="name-cell">{assignment.employeeName}</td>
                <td className="email-cell">{assignment.employeeEmail}</td>
                <td className="arrow-cell">🎁→</td>
                <td className="name-cell">{assignment.secretChildName}</td>
                <td className="email-cell">{assignment.secretChildEmail}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AssignmentResults;
