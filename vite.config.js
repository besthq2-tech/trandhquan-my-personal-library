import { defineConfig } from 'vite';

export default defineConfig({
  build: { rollupOptions: { input: ["index.html", "cognitive/index.html"] } },
  server: {
    port: 3000,
    open: true
  }
});
