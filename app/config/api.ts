export const API_CONFIG = {
  TASK_SERVICE: import.meta.env.VITE_TASK_API_URL || 'http://localhost:8080',
  AUTH_SERVICE: import.meta.env.VITE_AUTH_API_URL || 'http://localhost:8090',
  XP_SERVICE: import.meta.env.VITE_XP_API_URL || 'http://localhost:8091',
};

export const ENDPOINTS = {
  tasks: {
    getAll: `${API_CONFIG.TASK_SERVICE}/task/user/get`,
    create: `${API_CONFIG.TASK_SERVICE}/task/user/create`,
    complete: `${API_CONFIG.TASK_SERVICE}/task/user/complete`,
    enums: `${API_CONFIG.TASK_SERVICE}/task/user/enums`,

  },
  auth: {
    googleLogin: `${API_CONFIG.AUTH_SERVICE}/oauth2/authorization/google`,
  },
  xp: {
    overview: `${API_CONFIG.XP_SERVICE}/xp/user/overview`,
  },
};