// public/sw.js (This is the Service Worker file)

// Define the cache name used by the AssetPreloader component
const CACHE_NAME = 'resource-cache-v1';

// This Service Worker is primarily for the dynamic assets pre-cached by the component.

self.addEventListener('install', (event) => {
    console.log('Service Worker: Install complete.');
    self.skipWaiting(); // Activates the new service worker immediately
});

self.addEventListener('activate', (event) => {
    console.log('Service Worker: Activated.');
    // Optional: Clean up old caches here if you change the CACHE_NAME
    event.waitUntil(clients.claim());
});

self.addEventListener('fetch', (event) => {
    const url = new URL(event.request.url);

    // 1. Check if the request is for a Supabase Storage asset.
    const isSupabaseAsset = url.hostname === process.env.NEXT_PUBLIC_SUPABASE_URL && 
                            url.pathname.startsWith(process.env.NEXT_PUBLIC_SUPABASE_PRESENTATION_RESOURCES_URL);

    if (isSupabaseAsset) {
        event.respondWith(
            caches.match(event.request).then((response) => {
                // Cache-First Strategy:
                // 2. If the asset is found in the cache (because the Preloader put it there), 
                //    return it instantly for maximum speed and offline support.
                if (response) {
                    return response;
                }

                // 3. If not in cache, try the network (and optionally cache it for future use)
                return fetch(event.request).then((networkResponse) => {
                    // Only cache successful responses (status 200)
                    if (networkResponse.status === 200) {
                        const responseClone = networkResponse.clone();
                        caches.open(CACHE_NAME).then((cache) => {
                            // Cache the network response for future quick access
                            cache.put(event.request, responseClone);
                        });
                    }
                    return networkResponse;
                }).catch(() => {
                    // Return a fallback/error image if network fails and it wasn't in cache
                    // This is key for a robust offline experience.
                    console.warn('Network fetch failed for asset:', event.request.url);
                    // Optional: Return a Blob or Response for a standard placeholder image
                });
            })
        );
    }
    // For all other requests (Next.js pages, JS bundles), let the browser handle them.
});