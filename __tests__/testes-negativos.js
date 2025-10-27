const { baseConfig, setupTests } = require('../config/testConfig');
const axios = require('axios');

describe('Posts - Testes Negativos', () => {
  const { baseURL } = baseConfig;
  setupTests();

  test('GET /posts/999 → Deve retornar 404 para post inexistente', async () => {
    try {
      await axios.get(`${baseURL}/posts/999`);
    } catch (error) {
      expect(error.response.status).toBe(404);
    }
  });

  test('POST /posts → Deve falhar sem body obrigatório', async () => {
    try {
      await axios.post(`${baseURL}/posts`, {});
    } catch (error) {
      expect(error.response.status).toBe(400);
    }
  });
});