import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [react()],
  // GitHub Pages などのサブパス配信でも動くよう相対パスで出力
  base: './',
  build:
    mode === 'mock'
      ? {
          // モック（単体HTML）用: 画像を含む全アセットをJSにインライン化
          outDir: 'dist-mock',
          emptyOutDir: true,
          assetsInlineLimit: 100_000_000,
        }
      : {},
}))
