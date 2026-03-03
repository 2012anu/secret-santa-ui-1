import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import FileUpload from './components/FileUpload';
import AssignmentResults from './components/AssignmentResults';
import History from './components/History';
import ErrorMessage from './components/ErrorMessage';
import Loading from './components/Loading';
import { useSecretSanta } from './hooks/useSecretSanta';
import { logger } from './utils/logger';
import './App.css';

const VIEW_UPLOAD = 'upload';
const VIEW_RESULTS = 'results';

const App = () => {
  const [currentView, setCurrentView] = useState(VIEW_UPLOAD);
  
  const {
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
  } = useSecretSanta();

  const handleUpload = useCallback(async (file, year) => {
    logger.info('Handling file upload', { fileName: file.name, year });
    try {
      await uploadAndAssign(file, year);
      setCurrentView(VIEW_RESULTS);
    } catch (err) {
      logger.error('Upload handler failed', err);
    }
  }, [uploadAndAssign]);

  const handleViewYear = useCallback(async (year) => {
    logger.info('Viewing year assignments', { year });
    try {
      await fetchYearAssignments(year);
      setCurrentView(VIEW_RESULTS);
    } catch (err) {
      logger.error('View year failed', err);
    }
  }, [fetchYearAssignments]);

  const handleBack = useCallback(() => {
    logger.info('Navigating back to upload view');
    setCurrentView(VIEW_UPLOAD);
    clearError();
  }, [clearError]);

  const handleDeleteYear = useCallback(async (year) => {
    logger.info('Deleting year', { year });
    try {
      await deleteYearAssignments(year);
    } catch (err) {
      logger.error('Delete year failed', err);
    }
  }, [deleteYearAssignments]);

  return (
    <div className="app">
      <Header />
      
      <main className="main-content">
        {loading && <Loading message="Processing your request..." />}
        
        <ErrorMessage message={error} onClose={clearError} />
        
        {currentView === VIEW_UPLOAD && (
          <div className="upload-section">
            <FileUpload 
              onUpload={handleUpload} 
              loading={loading}
              disabled={loading}
            />
            
            <History
              history={history}
              loading={loading}
              onFetch={fetchHistory}
              onViewYear={handleViewYear}
              onDeleteYear={handleDeleteYear}
              onDownloadYear={downloadAssignments}
            />
          </div>
        )}
        
        {currentView === VIEW_RESULTS && assignments && (
          <AssignmentResults
            data={assignments}
            onDownload={downloadAssignments}
            onBack={handleBack}
          />
        )}
      </main>
      
      <footer className="footer">
        <p>Secret Santa Assignment Generator &copy; {new Date().getFullYear()}</p>
      </footer>
    </div>
  );
};

export default App;
