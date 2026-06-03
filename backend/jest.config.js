module.exports = {
  testEnvironment: 'node',
  globalSetup: './src/tests/globalSetup.js',
  globalTeardown: './src/tests/globalTeardown.js',
  setupFiles: ['./src/tests/setup.js'],
  testMatch: ['**/src/tests/**/*.test.js'],
  coveragePathIgnorePatterns: [
    '/node_modules/',
    '/src/config/',
    '/src/docs/',
  ],
  testTimeout: 30000,
  maxWorkers: 1,
  verbose: true,
  forceExit: true,
  detectOpenHandles: true,
};
