import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Siempre el mismo puerto: tu progreso vive en localhost:5180. Si está ocupado, avisa en vez de cambiar.
  server: { port: 5180, strictPort: true },
})
