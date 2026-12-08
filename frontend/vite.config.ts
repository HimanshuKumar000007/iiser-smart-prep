import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'html-rewrite',
        configureServer(server) {
          server.middlewares.use((req, res, next) => {
            const url = new URL(req.url || '', `http://${req.headers.host || 'localhost'}`);
            if (url.pathname === '/chapter1' || url.pathname === '/chapter1/' || url.pathname === '/chapter1.html') {
              req.url = '/chapter1.html' + url.search;
            }
            if (url.pathname === '/chapter2' || url.pathname === '/chapter2/' || url.pathname === '/chapter2.html') {
              req.url = '/chapter2.html' + url.search;
            }
            if (url.pathname === '/chapter3' || url.pathname === '/chapter3/' || url.pathname === '/chapter3.html') {
              req.url = '/chapter3.html' + url.search;
            }
            if (url.pathname === '/chapter4' || url.pathname === '/chapter4/' || url.pathname === '/chapter4.html') {
              req.url = '/chapter4.html' + url.search;
            }
            if (url.pathname === '/chapter5' || url.pathname === '/chapter5/' || url.pathname === '/chapter5.html') {
              req.url = '/chapter5.html' + url.search;
            }
            if (url.pathname === '/chapter6' || url.pathname === '/chapter6/' || url.pathname === '/chapter6.html') {
              req.url = '/chapter6.html' + url.search;
            }
            if (url.pathname === '/chapter7' || url.pathname === '/chapter7/' || url.pathname === '/chapter7.html') {
              req.url = '/chapter7.html' + url.search;
            }
            if (url.pathname === '/chapter8' || url.pathname === '/chapter8/' || url.pathname === '/chapter8.html') {
              req.url = '/chapter8.html' + url.search;
            }
            if (url.pathname === '/chapter9' || url.pathname === '/chapter9/' || url.pathname === '/chapter9.html') {
              req.url = '/chapter9.html' + url.search;
            }
            if (url.pathname === '/chapter10' || url.pathname === '/chapter10/' || url.pathname === '/chapter10.html') {
              req.url = '/chapter10.html' + url.search;
            }
            if (url.pathname === '/chapter11' || url.pathname === '/chapter11/' || url.pathname === '/chapter11.html') {
              req.url = '/chapter11.html' + url.search;
            }
            if (url.pathname === '/chapter12' || url.pathname === '/chapter12/' || url.pathname === '/chapter12.html') {
              req.url = '/chapter12.html' + url.search;
            }
            if (url.pathname === '/chapter13' || url.pathname === '/chapter13/' || url.pathname === '/chapter13.html') {
              req.url = '/chapter13.html' + url.search;
            }
            if (url.pathname === '/chapter14' || url.pathname === '/chapter14/' || url.pathname === '/chapter14.html') {
              req.url = '/chapter14.html' + url.search;
            }
            if (url.pathname === '/chapter15' || url.pathname === '/chapter15/' || url.pathname === '/chapter15.html') {
              req.url = '/chapter15.html' + url.search;
            }
            if (url.pathname === '/chapter16' || url.pathname === '/chapter16/' || url.pathname === '/chapter16.html' || url.pathname === '/electrostatic-potential' || url.pathname === '/electrostatic-potential/' || url.pathname === '/electrostatic-potential.html' || url.pathname === '/capacitance' || url.pathname === '/capacitance/') {
              req.url = '/chapter16.html' + url.search;
            }
            if (url.pathname === '/chapter17' || url.pathname === '/chapter17/' || url.pathname === '/chapter17.html' || url.pathname === '/current-electricity' || url.pathname === '/current-electricity/' || url.pathname === '/current-electricity.html') {
              req.url = '/chapter17.html' + url.search;
            }
            if (url.pathname === '/chapter18' || url.pathname === '/chapter18/' || url.pathname === '/chapter18.html' || url.pathname === '/moving-charges' || url.pathname === '/moving-charges/' || url.pathname === '/moving-charges.html' || url.pathname === '/moving-charges-and-magnetism') {
              req.url = '/chapter18.html' + url.search;
            }
            if (url.pathname === '/chapter28' || url.pathname === '/chapter28/' || url.pathname === '/chapter28.html' || url.pathname === '/semiconductor' || url.pathname === '/semiconductor/' || url.pathname === '/semiconductor.html' || url.pathname === '/semiconductors' || url.pathname === '/semiconductors/') {
              req.url = '/chapter28.html' + url.search;
            }
            if (url.pathname === '/chapter27' || url.pathname === '/chapter27/' || url.pathname === '/chapter27.html' || url.pathname === '/nuclei' || url.pathname === '/nuclei/' || url.pathname === '/nuclei.html') {
              req.url = '/chapter27.html' + url.search;
            }
            if (url.pathname === '/chapter26' || url.pathname === '/chapter26/' || url.pathname === '/chapter26.html' || url.pathname === '/atoms' || url.pathname === '/atoms/' || url.pathname === '/atoms.html') {
              req.url = '/chapter26.html' + url.search;
            }
            if (url.pathname === '/chapter25' || url.pathname === '/chapter25/' || url.pathname === '/chapter25.html' || url.pathname === '/dual-nature' || url.pathname === '/dual-nature/' || url.pathname === '/dual-nature.html') {
              req.url = '/chapter25.html' + url.search;
            }
            if (url.pathname === '/chapter24' || url.pathname === '/chapter24/' || url.pathname === '/chapter24.html' || url.pathname === '/wave-optics' || url.pathname === '/wave-optics/' || url.pathname === '/wave-optics.html') {
              req.url = '/chapter24.html' + url.search;
            }
            if (url.pathname === '/chapter23' || url.pathname === '/chapter23/' || url.pathname === '/chapter23.html' || url.pathname === '/ray-optics' || url.pathname === '/ray-optics/' || url.pathname === '/ray-optics.html' || url.pathname === '/optics') {
              req.url = '/chapter23.html' + url.search;
            }
            if (url.pathname === '/chapter22' || url.pathname === '/chapter22/' || url.pathname === '/chapter22.html' || url.pathname === '/electromagnetic-waves' || url.pathname === '/electromagnetic-waves/' || url.pathname === '/electromagnetic-waves.html' || url.pathname === '/em-waves') {
              req.url = '/chapter22.html' + url.search;
            }
            if (url.pathname === '/chapter21' || url.pathname === '/chapter21/' || url.pathname === '/chapter21.html' || url.pathname === '/alternating-current' || url.pathname === '/alternating-current/' || url.pathname === '/alternating-current.html' || url.pathname === '/ac') {
              req.url = '/chapter21.html' + url.search;
            }
            if (url.pathname === '/chapter20' || url.pathname === '/chapter20/' || url.pathname === '/chapter20.html' || url.pathname === '/electromagnetic-induction' || url.pathname === '/electromagnetic-induction/' || url.pathname === '/electromagnetic-induction.html' || url.pathname === '/em-induction') {
              req.url = '/chapter20.html' + url.search;
            }
            if (url.pathname === '/chapter19' || url.pathname === '/chapter19/' || url.pathname === '/chapter19.html' || url.pathname === '/magnetism-and-matter' || url.pathname === '/magnetism-and-matter/' || url.pathname === '/magnetism-and-matter.html' || url.pathname === '/magnetism-matter') {
              req.url = '/chapter19.html' + url.search;
            }
            if (url.pathname === '/dashboard-react/index.html') {
              req.url = '/dashboard-react.html' + url.search;
            }
            if (url.pathname === '/admin' || url.pathname === '/admin/' || url.pathname === '/admin/index.html') {
              req.url = '/admin.html' + url.search;
            }
            next();
          });
        }
      }
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      host: true,
      proxy: {
        '/api': { target: 'http://127.0.0.1:5000', changeOrigin: true },
        '/ai': { target: 'http://127.0.0.1:5000', changeOrigin: true },
        '/ai-health': { target: 'http://127.0.0.1:5000', changeOrigin: true },
        '/health': { target: 'http://127.0.0.1:5000', changeOrigin: true },
      },
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâ€”file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
