// vitest.config.js
export default {
  test: {
    setupFiles: ['./tests/setup.js'],
    env: {
      NODE_ENV: 'test',
    },
    fileParallelism: false, // ✅ Vitest 4
  },
};