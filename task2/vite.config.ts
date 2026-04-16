import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    // Принудительно включаем библиотеку в предварительную сборку
    include: ['react-window'],
  },
  build: {
    commonjsOptions: {
      // Позволяет Vite лучше работать со старыми библиотеками
      transformMixedEsModules: true,
    },
  },
})