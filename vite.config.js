import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: 'index.html',
        about: 'about.html',
        skills: 'skills.html',
        projects: 'projects.html',
        connect: 'connect.html'
      }
    }
  },
  server: {
    port: 3000,
    open: true
  }
});
