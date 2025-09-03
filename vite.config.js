import { defineConfig } from 'vite'  // Vite configuration import ki
import react from '@vitejs/plugin-react'  // React plugin import ki

// Vite configuration export ki
export default defineConfig({
  plugins: [react()],  // React plugin use kiya
  server: {
    port: 5173,  // Development server port set ki
    open: true  // Automatically browser open karega
  }
})