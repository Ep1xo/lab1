import { defineConfig } from 'vite';
import handlebars from 'vite-plugin-handlebars';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('.', import.meta.url));
export default defineConfig({
  plugins: [handlebars({ partialDirectory: resolve(root, 'partials') })],
  build: { rollupOptions: { input: {
    main: resolve(root, 'index.html'),
    about: resolve(root, 'about.html'),
    contacts: resolve(root, 'contacts.html')
  } } }
});
