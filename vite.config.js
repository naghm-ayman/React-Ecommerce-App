import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { ViteImageOptimizer } from 'vite-plugin-image-optimizer'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(), 
    tailwindcss(),
    ViteImageOptimizer({
      // Test all image formats
      test: /\.(jpe?g|png|gif|tiff|webp|svg|avif)$/i,
      
      // Exclude node_modules
      exclude: /node_modules/,
      
      // Include images in public directory
      includePublic: true,
      
      // Log optimization stats
      logStats: true,
      
      // Cache optimized images
      cache: true,
      
      // Quality settings for different formats
      png: {
        quality: 80,
        compressionLevel: 9,
        palette: true, // Reduce colors to 256 when possible
      },
      jpeg: {
        quality: 75,
        progressive: true,
        mozjpeg: true, // Use mozjpeg for better compression
      },
      jpg: {
        quality: 75,
        progressive: true,
        mozjpeg: true,
      },
      webp: {
        quality: 70,
        method: 6, // Slowest but best compression
        alphaQuality: 80,
      },
      avif: {
        quality: 60,
        effort: 9, // Slowest but best compression
      },
      gif: {
        optimizationLevel: 3, // Max optimization
      },
      svg: {
        multipass: true,
        plugins: [
          'removeViewBox',
          'removeEmptyAttrs',
          'sortAttrs',
          'removeUselessStrokeAndFill',
          'removeComments',
          'removeEditorsNSData',
          'removeEmptyText',
          'removeHiddenElems',
          'removeEmptyContainers',
        ],
      },
    }),
  ],
  
  // Optional: Build optimizations
  build: {
    // Rollup options for better chunking
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router'],
          swiper: ['swiper'],
        },
      },
    },
    // Minify options
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true, // Remove console.log in production
        drop_debugger: true,
      },
    },
    // Asset size limit for inline assets
    assetsInlineLimit: 4096, // 4kb
  },
})