import { cloudflare } from '@cloudflare/vite-plugin';
import { defineConfig, type Plugin } from 'vite';

// Stands in for a framework that sets its own build inputs.
// ENTRY=file:    the Worker's own file, the same one `main` points to
// ENTRY=virtual: the plugin's undocumented virtual module
// unset:         the plugin's default input
const inputs: Record<string, string> = {
  file: './src/worker.ts',
  virtual: 'virtual:cloudflare/worker-entry',
};
const input = inputs[process.env.ENTRY ?? ''];

const framework: Plugin = {
  name: 'framework',
  configEnvironment(name) {
    if (name === 'client' || !input) return;
    return { build: { rolldownOptions: { input: { index: input } } } };
  },
};

export default defineConfig({
  plugins: [cloudflare(), framework],
});
