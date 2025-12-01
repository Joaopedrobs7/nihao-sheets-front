// src/api.js
const BASE_URL = 'http://localhost:8080'; // Ajuste a porta do seu Spring Boot

export const api = {
  login: async (credentials) => {
    const response = await fetch(`${BASE_URL}/user/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials)
    });
    // O backend retorna true/false ou status code conforme ajustamos
    if (!response.ok) {
       const err = await response.json();
       throw new Error(err.error || 'Erro no login');
    }
    return response.json(); 
  },

  register: async (userData) => {
    const response = await fetch(`${BASE_URL}/user`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData)
    });
    if (!response.ok) {
        const err = await response.json();
        throw new Error(err.error || 'Erro ao cadastrar');
    }
    return response.json();
  },

  changePassword: async (data) => {
    const response = await fetch(`${BASE_URL}/user/changepassword`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!response.ok) {
        const err = await response.json();
        throw new Error(err.error || 'Erro ao trocar senha');
    }
    return response.json(); // Espera { message: "..." }
  },

  getServices: async () => {
    const response = await fetch(`${BASE_URL}/servico`);
    return response.json();
  },

  createService: async (descricao) => {
    // Backend espera { descricao: "..." } no corpo ou string direta? 
    // Baseado no seu controller: @RequestBody Servico servico -> record Servico(descricao)
    const response = await fetch(`${BASE_URL}/servico`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ descricao }) 
    });
    if (!response.ok) throw new Error('Erro ao criar serviço');
    return response.json();
  },

  getUserRequests: async (email) => {
    const response = await fetch(`${BASE_URL}/solicitacao/${email}`);
    if (!response.ok) throw new Error('Erro ao buscar solicitações');
    return response.json();
  },

  updateUserRequests: async (email, servicosIds) => {
    const response = await fetch(`${BASE_URL}/solicitacao/atualizar`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, servicosIds })
    });
    if (!response.ok) throw new Error('Erro ao atualizar solicitações');
    return response.json();
  }
};