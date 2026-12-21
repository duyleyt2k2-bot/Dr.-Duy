import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Cấu hình Vite: công cụ chạy thử (dev) và đóng gói (build) project React
export default defineConfig({
  plugins: [react()],
})
