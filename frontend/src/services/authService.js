import api from './api';

export const login = (correo, password) =>
  api.post('/auth/login', { correo, password });

export const register = (data) =>
  api.post('/auth/register', data);

export const getProfile = () =>
  api.get('/auth/profile');

export const changePassword = (currentPassword, newPassword) =>
  api.put('/auth/change-password', { currentPassword, newPassword });
