import { defineConfig } from 'vite';

export default defineConfig({
  root: '.',
  publicDir: 'public',
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: 'index.html',
        orcamento: 'orcamento.html',
        orcamentoDir: 'orcamento/index.html',
        escola: 'escola.html',
        escolaDir: 'escola/index.html',
      },
    },
  },
});
