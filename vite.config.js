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
        natureza: 'natureza.html',
        naturezaDir: 'natureza/index.html',
        matematica: 'matematica.html',
        matematicaDir: 'matematica/index.html',
        linguagens: 'linguagens.html',
        linguagensDir: 'linguagens/index.html',
        humanas: 'humanas.html',
        humanasDir: 'humanas/index.html',
      },
    },
  },
});
