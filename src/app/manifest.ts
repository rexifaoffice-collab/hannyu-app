import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: '/', name: '搬入ナビ – イベント会場搬入ガイド', short_name: '搬入ナビ',
    description: 'イベント会場の搬入口、車両制限、現場ルールを確認',
    start_url: '/', scope: '/', display: 'standalone', lang: 'ja',
    theme_color: '#171a1f', background_color: '#f6f7f8',
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
      { src: '/icons/maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
}