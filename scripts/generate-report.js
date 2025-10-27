const fs = require('fs');
const path = require('path');
const os = require('os');

function generateTestReport() {
    const date = new Date().toLocaleString('pt-BR');
    const coveragePath = path.join(process.cwd(), 'coverage', 'coverage-summary.json');
    const jestResultsPath = path.join(process.cwd(), 'reports', 'jest-results.json');

    // Lê os resultados do teste e cobertura
    const coverage = JSON.parse(fs.readFileSync(coveragePath, 'utf8'));
    const jestResults = JSON.parse(fs.readFileSync(jestResultsPath, 'utf8'));

    // Calcula estatísticas
    const totalTests = jestResults.numTotalTests;
    const passedTests = jestResults.numPassedTests;
    const failedTests = jestResults.numFailedTests;
    const skippedTests = jestResults.numPendingTests;
    const totalTime = (jestResults.testResults[0].endTime - jestResults.testResults[0].startTime) / 1000;

    // Calcula cobertura total
    const totalCoverage = coverage.total;

    // Gera o relatório em Markdown
    let report = `# Relatório de Testes Automatizados - JSONPlaceholder API
    
## 📊 Sumário Executivo
- **Data da Execução**: ${date}
- **Ambiente**: ${process.env.NODE_ENV || 'desenvolvimento'}
- **Sistema Operacional**: ${os.type()} ${os.release()}
- **Node Version**: ${process.version}

## 🎯 Métricas Principais
- **Total de Testes**: ${totalTests}
- **✅ Passed**: ${passedTests}
- **❌ Failed**: ${failedTests}
- **⏭️ Skipped**: ${skippedTests}
- **⏱️ Tempo Total**: ${totalTime.toFixed(2)}s

## 📈 Cobertura de Código
- **Statements**: ${totalCoverage.statements.pct}%
- **Branches**: ${totalCoverage.branches.pct}%
- **Functions**: ${totalCoverage.functions.pct}%
- **Lines**: ${totalCoverage.lines.pct}%

## 🔍 Detalhamento por Suíte

${jestResults.testResults.map(suite => `
### ${suite.testFilePath.split('__tests__/')[1]}
- **Status**: ${suite.status === 'passed' ? '✅ Passou' : '❌ Falhou'}
- **Tempo**: ${(suite.endTime - suite.startTime) / 1000}s
- **Testes**: ${suite.numPassingTests} passaram, ${suite.numFailingTests} falharam
${suite.testResults.map(test => `- ${test.status === 'passed' ? '✅' : '❌'} ${test.title}`).join('\n')}
`).join('\n')}

## 📁 Artefatos Gerados
- **HTML Report**: \`./reports/html/report.html\`
- **JUnit XML**: \`./reports/junit.xml\`
- **Coverage Report**: \`./coverage/lcov-report/index.html\`

## 🔄 Próximos Passos
${failedTests > 0 ? '- ⚠️ Investigar e corrigir testes falhados' : '- ✅ Todos os testes passaram'}
- 📈 Melhorar cobertura de código ${totalCoverage.statements.pct < 80 ? '(atual abaixo de 80%)' : ''}
- 🔍 Adicionar mais cenários de teste negativos
- 📊 Monitorar tempo de resposta da API

## 📝 Observações
- Base URL: ${process.env.BASE_URL}
- Ambiente de Testes: ${process.env.NODE_ENV || 'desenvolvimento'}
- Versão dos Testes: ${require('../package.json').version}
`;

    // Salva o relatório
    fs.writeFileSync(path.join(process.cwd(), 'reports', 'REPORT.md'), report);
    console.log('✅ Relatório técnico gerado com sucesso em reports/REPORT.md');
}

generateTestReport();