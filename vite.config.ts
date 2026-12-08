import { defineConfig, type Plugin } from 'vitest/config';
import react from '@vitejs/plugin-react';
import { parse } from 'yaml';

// Turns .yaml files (such as the editable copy in /copy) into plain data modules.
// Vite watches imported files, so saving a .yaml file updates the running app.
const yamlData = (): Plugin => ({
  name: 'cluezeum-yaml-data',
  transform(source, id) {
    if (!/\.ya?ml$/.test(id.split('?')[0])) return;
    try { return { code: `export default ${JSON.stringify(parse(source))};`, map: null }; }
    catch (error) { this.error(`Could not read ${id}: ${(error as Error).message}`); }
  },
});

export default defineConfig({ plugins: [react(), yamlData()], base: '/rpg-game-cluezeum/', test: { include: ['src/**/*.test.ts'] } });
