# Testes Automatizados API

Este projeto contém testes automatizados para a API JSONPlaceholder, incluindo testes de endpoints REST e geração de relatórios detalhados.

## 🩷 Para você iniciar amigo QA vai precisar de:

1. Clone o repositório:
```bash
git clone <seu-repositorio>
cd testes-automatizados-api
```

2. Instale as dependências:
```bash
npm install
```

3. Configure as variáveis de ambiente:
```bash
copy .env.example .env
```

4. Execute os testes com relatório completo:
```bash
npm run test:full
```

## 📊 Relatórios Disponíveis

Após executar `npm run test:full`, os seguintes relatórios são gerados:

1. **Relatório HTML Interativo**
   - Local: `reports/html/report.html`
   - Acessar: Abra o arquivo no navegador após executar os testes
   - Conteúdo: Visualização detalhada dos testes, gráficos e métricas

2. **Relatório JUnit XML**
   - Local: `reports/junit.xml`
   - Uso: Integração com ferramentas de CI/CD

3. **Relatório de Cobertura**
   - HTML: `coverage/lcov-report/index.html`
   - JSON: `coverage/coverage-summary.json`
   - Acessar: Abra o arquivo HTML no navegador após executar os testes

4. **Relatório Técnico Markdown**
   - Local: `reports/REPORT.md`
   - Conteúdo: Sumário executivo, métricas e recomendações

## 📝 Scripts Disponíveis

- `npm test` - Executa os testes básicos
- `npm run test:coverage` - Executa testes com cobertura
- `npm run test:full` - Executa testes e gera todos os relatórios
- `npm run report:generate` - Gera relatório técnico em Markdown

## 🔍 Estrutura do Projeto

```
testes-automatizados-api/
├── __tests__/           # Arquivos de teste
│   ├── comments-tests.js
│   ├── testes-positivos.js
│   ├── testes-negativos.js
│   └── users-tests.js
├── config/             # Configurações
│   └── testConfig.js   # Configuração centralizada dos testes
├── coverage/          # Relatórios de cobertura (gerado)
├── reports/          # Relatórios de teste (gerado)
├── scripts/          # Scripts utilitários
├── .env.example      # Template de variáveis de ambiente
├── jest.config.js    # Configuração do Jest
└── package.json      # Dependências e scripts
```

## 🌐 Variáveis de Ambiente

| Variável | Descrição | Exemplo |
|----------|-----------|---------|
| BASE_URL | URL base da API | https://jsonplaceholder.typicode.com |

## 🩷 Contribuindo

1. Configure o ambiente conforme instruções acima
2. Execute os testes para garantir que tudo está funcionando
3. Crie uma nova branch para suas alterações
4. Adicione ou modifique os testes
5. Execute `npm run test:full` para validar
6. Verifique os relatórios gerados
7. Faça commit e push das alterações

## 📋 Notas Importantes

- Os relatórios são gerados automaticamente na execução dos testes
- Arquivos em `coverage/` e `reports/` são ignorados no git
- Para visualizar os relatórios, execute primeiro `npm run test:full`
- O arquivo .env não deve ser commitado (use .env.example como template)

## 🔗 Links Úteis

- [Documentação da API JSONPlaceholder](https://jsonplaceholder.typicode.com/)
- [Documentação do Jest](https://jestjs.io/)
- [Axios Documentation](https://axios-http.com/)
