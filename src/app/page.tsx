import { ArrowDown, ArrowUpRight, MapPin, Route, Search, Truck } from 'lucide-react';
import { VenueList } from '@/components/venue-list';

export default function Home() {
  return <main className="wrap home">
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-map" aria-hidden="true">
        <svg viewBox="0 0 620 310" preserveAspectRatio="xMidYMid slice"><defs><pattern id="grid" width="29" height="29" patternUnits="userSpaceOnUse"><path d="M29 0H0V29" fill="none" stroke="#ffffff" strokeOpacity=".11"/></pattern></defs>
          <path fill="url(#grid)" d="M0 0h620v310H0z"/>
          <g fill="none" stroke="#68727b" strokeWidth="9" opacity=".32"><path d="M-15 246 138 114 305 115 494 -34M68 330l155-165L555 165l100-78M312 335l123-91 185 5M168-15l70 136v204M364-26l-6 85 179 124 17 141M550-15l-17 87 108 79"/></g>
          <g fill="none" stroke="#939ca4" strokeWidth="2" strokeDasharray="5 7" opacity=".35"><path d="M-15 246 138 114 305 115 494 -34M68 330l155-165L555 165l100-78M312 335l123-91 185 5M168-15l70 136v204M364-26l-6 85 179 124 17 141"/></g>
          <path d="M55 288l103-85h125l80-94h101l40-42" fill="none" stroke="#ffd43b" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="8 8"/>
          <circle cx="158" cy="203" r="7" fill="#ffd43b" stroke="#20262e" strokeWidth="3"/><circle cx="363" cy="109" r="7" fill="#ffd43b" stroke="#20262e" strokeWidth="3"/>
        </svg>
        <div className="hero-pin"><MapPin size={29} strokeWidth={2.6}/></div><div className="hero-truck"><Truck size={24}/></div>
      </div>
      <div className="hero-content"><p className="hero-kicker"><Route size={16}/> EVENT LOAD-IN GUIDE</p>
        <h1 id="hero-title">搬入前の確認を、<br/>ひとつの<span>ガイド</span>で。</h1>
        <p>会場の搬入口、車両制限、受付ルールを<br className="mobile-break"/>まとめてチェック。</p>
        <a href="#venue-search" className="button hero-button"><Search size={18}/> 会場を探す <ArrowDown size={16}/></a>
      </div>
      <div className="hero-coordinate" aria-hidden="true"><ArrowUpRight size={14}/> 搬入口</div>
    </section>
    <VenueList/>
  </main>;
}