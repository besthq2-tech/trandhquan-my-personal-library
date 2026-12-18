import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    rollupOptions: {
      input: [
        'index.html',
        'cognitive/index.html',
        'storytelling/index.html',
        'investing/index.html',
        'accounting/index.html',
        'auditing/index.html',
        'business/index.html',
      ],
    },
  },
  server: {
    port: 3000,
    open: true,
  },
})
