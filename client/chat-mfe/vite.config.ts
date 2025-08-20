import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import {federation} from '@module-federation/vite'

export default defineConfig({
  server: { port: 5174 },
  plugins: [
    react(),
    federation({
      name: 'chat_mfe',
      filename: 'remoteEntry.js',
      exposes: {
        './ChatWidget': './src/ChatWidget.tsx',
      },
      shared: {
        react: { singleton: true, requiredVersion: '^18.0.0' },
        'react-dom': { singleton: true, requiredVersion: '^18.0.0' },
        '@mui/material': { singleton: true },
        '@emotion/react': { singleton: true },
        '@emotion/styled': { singleton: true },
        'socket.io-client': { singleton: true },
      },
    }),
  ],
})
