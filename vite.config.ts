import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  build: {
    target: 'ES2020',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        projects: resolve(__dirname, 'projects.html'),
        project: resolve(__dirname, 'project.html'),
        about: resolve(__dirname, 'about.html'),
        tools: resolve(__dirname, 'tools.html'),
        people: resolve(__dirname, 'people.html'),
      }
    }
  },
  server: {
    port: 5173,
    open: true
  }
})
