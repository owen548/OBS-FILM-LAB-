/**
 * OBS FILM LAB — Service Worker (Phase 6)
 * Cache local hors-ligne exclusivement pour les ressources de l'application.
 */

const CACHE_NAME = 'obs-film-lab-phase8-v2';

const APP_SHELL_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './css/styles.css',
  './assets/icons/icon.svg',
  './assets/icons/icon-180.png',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './src/main.js',
  './src/perf/perfMonitor.js',
  './src/ui/components.js',
  './src/ui/appController.js',
  './src/ui/labController.js',
  './src/ui/exportController.js',
  './src/media/isoBmffParser.js',
  './src/media/capabilityProbe.js',
  './src/media/videoFrameBridge.js',
  './src/gpu/gpuEngine.js',
  './src/gpu/shaders/basicColorShader.js',
  './src/gpu/shaders/colorPipelineShader.js',
  './src/storage/projectStore.js',
  './src/projects/projectModel.js',
  './src/color/colorPipelineSpec.js',
  './src/color/colorScience.js',
  './src/film/filmRegistrySpec.js',
  './src/film/filmEngine.js',
  './src/effects/effectsPipelineSpec.js',
  './src/effects/effectsEngine.js',
  './src/scopes/scopesEngine.js',
  './src/presets/presetLibrary.js',
  './src/audio/audioEngineSpec.js',
  './src/audio/audioEngine.js',
  './src/export/exportEngineSpec.js',
  './src/export/mp4Muxer.js',
  './src/export/exportEngine.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((networkResp) => {
        if (networkResp && networkResp.status === 200 && networkResp.type === 'basic') {
          const clone = networkResp.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, clone));
        }
        return networkResp;
      }).catch(() => {
        if (req.mode === 'navigate') {
          return caches.match('./index.html');
        }
        return new Response('Ressource hors-ligne indisponible', { status: 503 });
      });
    })
  );
});
