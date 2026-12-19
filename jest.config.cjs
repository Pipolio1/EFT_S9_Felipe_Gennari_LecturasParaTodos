module.exports = {
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  transform: {
    '^.+\\.[tj]sx?$': 'babel-jest',
    '^.+\\.mjs$': 'babel-jest',
  },
  transformIgnorePatterns: [
    '/node_modules/(?!(msw|@mswjs|@msw|@open-draft|until-async|strict-event-emitter|headers-polyfill|outvariant|rettime|is-node-process|cookie|set-cookie-parser|tough-cookie|tagged-tag|type-fest)/)',
  ],
  collectCoverageFrom: [
    'src/**/*.{js,jsx}',
    '!src/mocks/browser.js',
    '!src/test-utils.jsx',
  ],
  coverageThreshold: {
    global: {
      statements: 90,
      branches: 90,
      functions: 90,
      lines: 90,
    },
  },
};
