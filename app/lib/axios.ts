import axios from 'axios';
import { API_CONFIG } from '../config/api';

/**
 * Creates an axios instance for Task Service API with authentication token
 * @param token - Authentication token
 * @returns Configured axios instance for Task Service
 */
export const createTaskApiClient = (token: string | null) => {
  return axios.create({
    baseURL: API_CONFIG.TASK_SERVICE,
    headers: token ? { 'Auth-Token': token } : {},
  });
};

export const createXpApiClient = (token: string | null) => {
  return axios.create({
    baseURL: API_CONFIG.XP_SERVICE,
    headers: token ? { 'Auth-Token': token } : {},
  });
};