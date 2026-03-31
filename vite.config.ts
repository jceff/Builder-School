import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // base: '/Builder-School/',
  server: {
    host: '0.0.0.0',
    allowedHosts: true,
  },
  base: './', // 或者使用 ''
  build: {
    // 指定输出目录（默认为 dist）
    outDir: 'builder-school',
  }
})
