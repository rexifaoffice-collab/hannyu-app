'use client';
import { useEffect, useState } from 'react';
import { Download } from 'lucide-react';

type InstallPrompt = Event & { prompt(): Promise<unknown> };

export function Pwa() {
  const [install, setInstall] = useState<InstallPrompt | null>(null);
  useEffect(() => {
    function capture(event: Event) {
      event.preventDefault();
      setInstall(event as InstallPrompt);
    }
    window.addEventListener('beforeinstallprompt', capture);
    if (process.env.NODE_ENV === 'production' && 'serviceWorker' in navigator) {
      void navigator.serviceWorker.register('/sw.js').catch(console.error);
    }
    return () => window.removeEventListener('beforeinstallprompt', capture);
  }, []);
  return install && <button className="button header-install" type="button" aria-label="アプリをインストール" title="アプリをインストール" onClick={() => {
    setInstall(null);
    void install.prompt().catch(console.error);
  }}><Download size={18}/><span>インストール</span></button>;
}