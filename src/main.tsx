import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Aggressive cache clearing and service worker unregistration to prevent white screens
const clearCacheAndUnregisterSW = async () => {
  try {
    // 1. Unregister all service workers
    if ('serviceWorker' in navigator) {
      const registrations = await navigator.serviceWorker.getRegistrations();
      for (const registration of registrations) {
        await registration.unregister();
        console.log('Service Worker unregistered');
      }
    }

    // 2. Clear all browser caches
    if ('caches' in window) {
      const cacheNames = await caches.keys();
      for (const cacheName of cacheNames) {
        await caches.delete(cacheName);
        console.log('Cache cleared:', cacheName);
      }
    }

    // 3. Clear local storage and session storage if needed (be careful with user data)
    // localStorage.clear();
    // sessionStorage.clear();

  } catch (error) {
    console.error('Error clearing cache/SW:', error);
  }
};

// Run cache clearing on load
clearCacheAndUnregisterSW();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
