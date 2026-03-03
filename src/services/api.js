import { config } from '../config';
import { logger } from '../utils/logger';

const BASE_URL = `${config.apiBaseUrl}/api/secret-santa`;

class ApiError extends Error {
  constructor(message, status, code) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

const handleResponse = async (response) => {
  const data = await response.json();
  
  if (!response.ok) {
    logger.error('API Error', { status: response.status, data });
    throw new ApiError(
      data.error || 'An error occurred',
      response.status,
      data.code
    );
  }
  
  return data;
};

export const api = {
  uploadAndAssign: async (file, year) => {
    logger.info('Uploading file for assignment', { fileName: file.name, year });
    
    const formData = new FormData();
    formData.append('file', file);
    if (year) {
      formData.append('year', year.toString());
    }
    
    const response = await fetch(`${BASE_URL}/assign`, {
      method: 'POST',
      body: formData,
    });
    
    return handleResponse(response);
  },

  getHistory: async () => {
    logger.info('Fetching assignment history');
    
    const response = await fetch(`${BASE_URL}/history`);
    return handleResponse(response);
  },

  getYears: async () => {
    logger.info('Fetching available years');
    
    const response = await fetch(`${BASE_URL}/years`);
    return handleResponse(response);
  },

  getYearAssignments: async (year) => {
    logger.info('Fetching assignments for year', { year });
    
    const response = await fetch(`${BASE_URL}/years/${year}`);
    return handleResponse(response);
  },

  deleteYear: async (year) => {
    logger.info('Deleting year assignments', { year });
    
    const response = await fetch(`${BASE_URL}/years/${year}`, {
      method: 'DELETE',
    });
    return handleResponse(response);
  },

  downloadAssignments: (year) => {
    logger.info('Downloading assignments', { year });
    window.open(`${BASE_URL}/download/${year}`, '_blank');
  },
};
