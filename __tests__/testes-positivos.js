const { baseConfig, setupTests } = require('../config/testConfig');
const axios = require('axios');

describe('Posts - Testes Positivos', () => {
  const { baseURL } = baseConfig;
  setupTests();

  test('GET /posts → Buscar posts com sucesso', async () => {
    const response = await axios.get(`${baseURL}/posts`);
    expect(response.status).toBe(200);
    expect(Array.isArray(response.data)).toBe(true);
    expect(response.data.length).toBeGreaterThan(0);
  });

  test('GET /posts/1 → Buscar um post específico', async () => {
    const response = await axios.get(`${baseURL}/posts/1`);
    expect(response.status).toBe(200);
    expect(response.data).toHaveProperty('id', 1);
    expect(response.data).toHaveProperty('title');
    expect(response.data).toHaveProperty('body');
  });

  test('POST /posts → Deve Criar um Post', async () => {
    const r = await axios.post(`${baseURL}/posts`, {
      title: 'QA Test',
      body: 'Test body',
      userId: 1
    });
    expect(r.status).toBe(201);
    expect(r.data).toHaveProperty('id');
  });

  test('PUT /posts/1 → Deve Atualizar um Post', async () => {
    const r = await axios.put(`${baseURL}/posts/1`, { title: 'Updated' });
    expect(r.status).toBe(200);
    expect(r.data.title).toBe('Updated');
  });

  test('DELETE /posts/1 → Deve Deletar um Post', async () => {
    const r = await axios.delete(`${baseURL}/posts/1`);
    expect(r.status).toBe(200);
  });
});