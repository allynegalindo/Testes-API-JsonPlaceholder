require('dotenv').config();
const axios = require('axios');
const { beforeAll, afterAll } = require('@jest/globals');

const baseConfig = {
  baseURL: process.env.BASE_URL,
};

const setupTests = () => {
  beforeAll(() => {
    if (!baseConfig.baseURL) {
      throw new Error('BASE_URL não está definida nas variáveis de ambiente');
    }
    console.log(`🚀 Iniciando testes com baseURL: ${baseConfig.baseURL}`);
  });

  afterAll(() => {
    console.log('✅ Finalizando suite de testes');
  });
};

module.exports = {
  baseConfig,
  setupTests
};

module.exports = {
  baseConfig,
  setupTests,
};