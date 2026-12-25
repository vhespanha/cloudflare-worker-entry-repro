import { defineConfig } from 'cf/config';
export default defineConfig({
  worker: {
    name: 'worker-entry-globals',
    entrypoint: './src/worker.ts',
    compatibilityDate: '2026-03-01',
    compatibilityFlags: ['nodejs_compat'],
  },
});
