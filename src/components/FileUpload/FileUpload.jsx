import React, { useState, useRef, useCallback } from 'react';
import { logger } from '../../utils/logger';
import './FileUpload.css';

const FileUpload = ({ onUpload, loading, disabled }) => {
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [year, setYear] = useState(new Date().getFullYear());
  const inputRef = useRef(null);

  const handleDrag = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  }, []);

  const validateFile = useCallback((file) => {
    const validTypes = [
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'application/vnd.ms-excel',
      'text/csv',
      'application/csv',
    ];
    const validExtensions = ['.xlsx', '.xls', '.csv'];
    const extension = file.name.toLowerCase().slice(file.name.lastIndexOf('.'));

    if (!validTypes.includes(file.type) && !validExtensions.includes(extension)) {
      logger.warn('Invalid file type selected', { type: file.type, name: file.name });
      return false;
    }
    return true;
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (validateFile(file)) {
        logger.info('File dropped', { name: file.name });
        setSelectedFile(file);
      } else {
        alert('Please upload an Excel or CSV file (.xlsx, .xls, .csv)');
      }
    }
  }, [validateFile]);

  const handleChange = useCallback((e) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (validateFile(file)) {
        logger.info('File selected', { name: file.name });
        setSelectedFile(file);
      } else {
        alert('Please upload an Excel or CSV file (.xlsx, .xls, .csv)');
        e.target.value = '';
      }
    }
  }, [validateFile]);

  const handleButtonClick = useCallback(() => {
    inputRef.current?.click();
  }, []);

  const handleSubmit = useCallback(async () => {
    if (!selectedFile) {
      alert('Please select a file first');
      return;
    }

    logger.info('Submitting file for assignment', { fileName: selectedFile.name, year });
    
    try {
      await onUpload(selectedFile, year);
      setSelectedFile(null);
      if (inputRef.current) {
        inputRef.current.value = '';
      }
    } catch (err) {
      logger.error('Upload failed', err);
    }
  }, [selectedFile, year, onUpload]);

  const handleClear = useCallback(() => {
    setSelectedFile(null);
    if (inputRef.current) {
      inputRef.current.value = '';
    }
  }, []);

  return (
    <div className="file-upload">
      <div className="year-selector">
        <label htmlFor="year">Assignment Year:</label>
        <input
          type="number"
          id="year"
          value={year}
          onChange={(e) => setYear(parseInt(e.target.value, 10))}
          min="2000"
          max="2100"
          disabled={disabled || loading}
        />
      </div>

      <div
        className={`drop-zone ${dragActive ? 'active' : ''} ${selectedFile ? 'has-file' : ''}`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <input
          ref={inputRef}
          type="file"
          accept=".xlsx,.xls,.csv"
          onChange={handleChange}
          disabled={disabled || loading}
          className="file-input"
        />

        {selectedFile ? (
          <div className="file-info">
            <span className="file-icon">📄</span>
            <span className="file-name">{selectedFile.name}</span>
            <button 
              type="button" 
              className="clear-btn"
              onClick={handleClear}
              disabled={loading}
            >
              ✕
            </button>
          </div>
        ) : (
          <div className="drop-message">
            <span className="upload-icon">📁</span>
            <p>Drag & drop your Excel file here</p>
            <p className="or-text">or</p>
            <button 
              type="button" 
              className="browse-btn"
              onClick={handleButtonClick}
              disabled={disabled || loading}
            >
              Browse Files
            </button>
            <p className="hint">Supported: .xlsx, .xls, .csv</p>
          </div>
        )}
      </div>

      <button
        type="button"
        className="submit-btn"
        onClick={handleSubmit}
        disabled={!selectedFile || loading || disabled}
      >
        {loading ? 'Processing...' : 'Generate Secret Santa Assignments'}
      </button>
    </div>
  );
};

export default FileUpload;
