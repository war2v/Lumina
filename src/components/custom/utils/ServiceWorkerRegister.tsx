'use client';

import { useEffect } from "react";

export default function ServiceWorkerRegister() {
  useEffect(() => {
    // Check if Service Worker API is available and we are on the client
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        // The URL is relative to the /public directory
        navigator.serviceWorker.register('/sw.js')
          .then(registration => {
            console.log('Service Worker registered:', registration.scope);
          })
          .catch(error => {
            console.error('Service Worker registration failed:', error);
          });
      });
    }
  }, []);

  // This component doesn't render any visible UI
  return null;
}