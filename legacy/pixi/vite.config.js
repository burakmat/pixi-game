import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
export default defineConfig({
  publicDir: "../../art",
  plugins: [
    tailwindcss(),
  ],
})