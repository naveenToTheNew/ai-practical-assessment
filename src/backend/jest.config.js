'use strict';

const path = require('path');

// Tests live in the repo-root `tests/` folder (per the required structure) but run
// with this backend package's dependencies. We deliberately do NOT override
// `moduleDirectories`: adding an absolute node_modules path breaks nested package
// resolution (superagent needs its nested mime@2, but a top-level mime@1 from
// express/send would win). Instead, the test helper requires supertest by absolute
// path, so superagent resolves its own nested dependencies correctly.
module.exports = {
  testEnvironment: 'node',
  roots: [path.resolve(__dirname, '../../tests')],
  testMatch: ['**/*.test.js'],
};
