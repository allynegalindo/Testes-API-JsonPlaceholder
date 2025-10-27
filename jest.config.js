module.exports = {
  testEnvironment: 'node',
  testMatch: [
    '**/__tests__/**/*.js'
  ],
  testPathIgnorePatterns: [
    '/node_modules/',
    '/config/'
  ],
  verbose: true,
  collectCoverage: true,
  coverageReporters: ['json', 'lcov', 'text', 'clover', 'json-summary'],
  coverageDirectory: 'coverage',
  reporters: [
    'default',
    ['jest-junit', {
      outputDirectory: 'reports',
      outputName: 'junit.xml',
      classNameTemplate: '{classname}',
      titleTemplate: '{title}',
      ancestorSeparator: ' › ',
      uniqueOutputName: 'false',
      suiteNameTemplate: '{filepath}',
      reportTestSuiteErrors: true
    }],
    ['jest-html-reporters', {
      publicPath: './reports/html',
      filename: 'report.html',
      pageTitle: 'Test Report',
      expand: true,
      openReport: true
    }]
  ]
};