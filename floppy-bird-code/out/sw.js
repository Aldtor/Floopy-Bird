// Floppy Bird PWA Service Worker for 100% Offline Gameplay
const CACHE_NAME = 'floppy-bird-v1.0.1'

if (self.location.hostname === 'localhost' || self.location.protocol !== 'https:') {
  self.addEventListener('install', () => {
    self.skipWaiting()
  })
  self.addEventListener('activate', (event) => {
    event.waitUntil(
      caches.keys().then((keys) => Promise.all(keys.map((k) => caches.delete(k))))
        .then(() => self.registration.unregister())
    )
  })
} else {
const ASSETS_TO_CACHE = [
  '/',
  '/manifest.json',
  '/icon.svg',
  '/icon-192.png',
  '/icon-512.png',
  '/privacy'
]

// Install event - precache core game shell
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS_TO_CACHE)
    }).then(() => self.skipWaiting())
  )
})

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key)
          }
        })
      )
    }).then(() => self.clients.claim())
  )
})

// Fetch event - Stale-while-revalidate for game assets, network-first for document
self.addEventListener('fetch', (event) => {
  const req = event.request

  // Only handle GET requests
  if (req.method !== 'GET') return

  const url = new URL(req.url)

  // Don't intercept API routes or non-HTTP
  if (url.pathname.startsWith('/api') || !url.protocol.startsWith('http')) {
    return
  }

  event.respondWith(
    caches.match(req).then((cachedResponse) => {
      if (cachedResponse) {
        // Fetch fresh in background to update cache (stale-while-revalidate)
        fetch(req)
          .then((networkResponse) => {
            if (networkResponse && networkResponse.status === 200) {
              caches.open(CACHE_NAME).then((cache) => cache.put(req, networkResponse))
            }
          })
          .catch(() => {})
        return cachedResponse
      }

      // Not in cache, try network
      return fetch(req)
        .then((networkResponse) => {
          if (!networkResponse || networkResponse.status !== 200 || networkResponse.type !== 'basic') {
            return networkResponse
          }
          const responseToCache = networkResponse.clone()
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(req, responseToCache)
          })
          return networkResponse
        })
        .catch(() => {
          // If offline and requesting navigation, return root
          if (req.mode === 'navigate') {
            return caches.match('/')
          }
        })
    })
  )
})
}
