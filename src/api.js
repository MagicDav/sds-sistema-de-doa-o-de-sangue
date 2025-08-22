import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3001/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// 👉 Intercepta respostas com erro para renovar o token
api.interceptors.response.use(
  response => response,
  async error => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      const refreshToken = localStorage.getItem('refreshToken');

      if (!refreshToken) {
        // 🔴 Sem refresh token, forçar logout
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');

        window.location.reload() // Redireciona para tela de login
        return Promise.reject(error);
      }

      try {
        const res = await axios.post('http://localhost:3001/api/auth/refresh', { token: refreshToken });
        const novoAccessToken = res.data.accessToken;

        localStorage.setItem('accessToken', novoAccessToken);

        originalRequest.headers.Authorization = `Bearer ${novoAccessToken}`;
        return api(originalRequest);

      } catch (refreshErr) {
        console.error('Erro ao renovar token:', refreshErr);

        // 🔴 Refresh token inválido → forçar logout
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');

        window.location.reload() // Redireciona para tela de login
        return Promise.reject(refreshErr);
      }
    }

    return Promise.reject(error);
  }
);

export default api;
