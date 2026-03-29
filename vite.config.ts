import { defineConfig } from 'vite';
import { resolve } from 'path';
import autoprefixer from 'autoprefixer';
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  css: {
    postcss: {
      plugins: [
       autoprefixer({}) // add options if needed
      ],
    },
  },
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        profile: resolve(__dirname, 'profile.html'),
        position: resolve(__dirname, 'position.html'),
        education: resolve(__dirname, 'education.html'),
        leadership: resolve(__dirname, 'leadership.html'),
        research: resolve(__dirname, 'research.html')
      }
    }
  },
  plugins:[ VitePWA({
      registerType:'autoUpdate',
      injectRegister: 'script-defer',
      manifest: {
        name: 'Prof. Shashi Kumar',
        short_name: 'Prof. Kumar',
        description: 'Academic profile of Prof. Shashi Kumar',
        theme_color: '#ffffff',
        background_color: '#ffffff',
        icons: [{
            "src": "/webProfdrshashi/android-chrome-192x192.png",
            "sizes": "192x192",
            "type": "image/png",
            "purpose": "any"
        },
        {
            "src": "/webProfdrshashi/android-chrome-512x512.png",
            "sizes": "512x512",
            "type": "image/png",
            "purpose": "any"
        }
        ],
        display: "standalone",
        orientation:"portrait",
        screenshots: [
          {
           "src": "/webProfdrshashi/ss1.png",
            "sizes": "2048x1536",
            "type": "image/png",
            "form_factor": "wide",
            "label": "Wider view of Portfolio of Prof. of physics based in India"
          },
          {
            "src": "/webProfdrshashi/ssm1.png",
            "type": "image/png",
            "sizes": "720x1600",
            "form_factor": "narrow",
            "label": "Narrower view of Portfolio of Prof. of physics based in India"
          },
      ]
      },
      workbox:{
        globPatterns: ['**/*.{js,css,html,ico,png,svg,webp}'],
        globIgnores: [
          "node_modules/**/*"
        ],
        runtimeCaching: [
        {
          urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
          handler: 'StaleWhileRevalidate',
          options: {
            cacheName: 'google-fonts-cache',
            expiration: {
              maxEntries: 10,
              maxAgeSeconds: 60 * 60 * 24 * 365 
            },
            cacheableResponse: {
              statuses: [0, 200]
            }
          }
        },
    ]
          },
          devOptions:{
            enabled: true
          },

        }
        
        ),
      ],
      
      
  base: '/webProfdrshashi/'
});