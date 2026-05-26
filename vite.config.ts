import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

const docsPath = process.env.DOCS_PATH
  ? path.resolve(process.cwd(), process.env.DOCS_PATH)
  : path.resolve(__dirname, './docs/docs.json');

export default defineConfig({
  plugins: [react()],
  base: process.env.BASE_PATH ? `${process.env.BASE_PATH}/` : '/',
  resolve: {
    alias: {
      '#docs': docsPath,
    },
  },
});
