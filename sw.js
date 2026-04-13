const CACHE_NAME = 'workout-v1';
const URLS_TO_CACHE = [
  '/',
  '/index.html',
  '/manifest.json',
  'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;600;700&family=Inter:wght@400;500;600&display=swap',
  'https://fonts.gstatic.com/s/cormorantgaramond/v20/EYQxNjRiPWwpVG-w53LqxC23M8v7sGWm60Ey4W2FWIUd-Gr2qz9QCNkKqv2a.0.woff2',
  'https://fonts.gstatic.com/s/inter/v18/UcC73VsJwtRpRS4PftIavXL-QJg5rErnJiUc2TASST8.woff2'
];

// Install event
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        return cache.addAll(URLS_TO_CACHE).catch(err => {
          console.log('Cache addAll error:', err);
          // Don't fail installation if some URLs can't be cached
          return Promise.resolve();
        });
      })
      .then(() => self.skipWaiting())
  );
});

// Activate event
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(cacheNames => {
        return Promise.all(
          cacheNames
            .filter(cacheName => cacheName !== CACHE_NAME)
            .map(cacheName => caches.delete(cacheName))
        );
      })
      .then(() => self.clients.claim())
  );
});

// Fetch event with Network First strategy
self.addEventListener('fetch', event => {
  // Skip non-GET requests
  if (event.request.method !== 'GET') {
    return;
  }

  event.respondWith(
    // Try network first
    fetch(event.request)
      .then(response => {
        // Don't cache non-successful responses
        if (!response || response.status !== 200 || response.type === 'error') {
          return response;
        }

        // Cache the response
        const responseToCache = response.clone();
        caches.open(CACHE_NAME)
          .then(cache => {
            cache.put(event.request, responseToCache);
          });

        return response;
      })
      .catch(() => {
        // Network failed, try cache
        return caches.match(event.request)
          .then(response => {
            if (response) {
              return response;
            }

            // Return offline fallback for navigation requests
            if (event.request.destination === 'document') {
              return caches.match('/index.html');
            }

            return new Response('Offline', { status: 503 });
          });
      })
  );
});
