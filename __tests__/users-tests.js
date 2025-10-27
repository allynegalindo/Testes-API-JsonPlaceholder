const { baseConfig, setupTests } = require('../config/testConfig');
const axios = require('axios');

describe('Users - Testes', () => {
  const { baseURL } = baseConfig;
  setupTests();

  test('GET /users → Deve listar todos os usuários', async () => {
    const response = await axios.get(`${baseURL}/users`);
    expect(response.status).toBe(200);
    expect(Array.isArray(response.data)).toBe(true);
  });

  test('GET /users/1 → Deve retornar um usuário específico', async () => {
    const response = await axios.get(`${baseURL}/users/1`);
    expect(response.status).toBe(200);
    expect(response.data).toHaveProperty('id', 1);
    expect(response.data).toHaveProperty('name');
    expect(response.data).toHaveProperty('email');
  });
});