'use client';
import { useEffect } from 'react';

let started = false;
// Switches the screens on once they are in the browser: account and phone first, then the app itself.
export default function Start() {
  useEffect(() => {
    if (started) return;
    started = true;
    (async () => {
      const [{ connectHost }, { startApp }] = await Promise.all([import('@/lib/host'), import('@/lib/app')]);
      const ready = connectHost();
      startApp();
      ready();
    })();
  }, []);
  return null;
}
