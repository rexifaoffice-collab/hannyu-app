import type { Metadata, Viewport } from 'next';
import { Plus, Truck } from 'lucide-react';
import { Pwa } from '@/components/pwa';
import './globals.css';

export const metadata: Metadata = {
  title: '搬入ナビ | イベント会場の搬入ガイド',
  description: 'イベント会場の搬入口、車両制限、現場ルールをまとめて確認。',
  appleWebApp: { capable: true, title: '搬入ナビ' },
  icons: { apple: '/icons/icon-192.png', icon: '/icons/icon-192.png' },
};
export const viewport: Viewport = { themeColor: '#171a1f' };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ja"><body>
    <header className="site-header"><div className="wrap header-inner">
      <a href="/" className="brand"><span className="brand-icon"><Truck size={22} strokeWidth={2.4}/></span><span>搬入ナビ<small>EVENT LOAD-IN GUIDE</small></span></a>
      <div className="header-actions"><Pwa/><a href="/venues/new" className="button primary"><Plus size={18}/>会場を登録</a></div>
    </div></header>
    {children}
    <footer className="site-footer"><div className="wrap footer-inner"><span><Truck size={17}/> 搬入ナビ</span><a href="/credits">写真クレジット</a></div></footer>
  </body></html>;
}