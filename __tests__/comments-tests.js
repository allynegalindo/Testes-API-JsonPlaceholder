const { baseConfig, setupTests } = require('../config/testConfig');
const axios = require('axios');

describe('Comments - Testes', () => {
  const { baseURL } = baseConfig;
  setupTests();

  test('GET /comments → Deve listar todos os comentários', async () => {
    const response = await axios.get(`${baseURL}/comments`);
    expect(response.status).toBe(200);
    expect(Array.isArray(response.data)).toBe(true);
  });

  test('GET /posts/1/comments → Deve listar comentários de um post', async () => {
    const response = await axios.get(`${baseURL}/posts/1/comments`);
    expect(response.status).toBe(200);
    expect(Array.isArray(response.data)).toBe(true);
  });
});