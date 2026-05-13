import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Instagram, Clock } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gunmetal border-t border-cobalt/20">
      <div className="light-trail" />
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="mb-4">
              <div className="font-bebas text-3xl text-white tracking-widest">DESMOND'S</div>
              <div className="font-bebas text-lg text-cobalt tracking-[0.3em]">MOBILE DETAILING</div>
            </div>
            <p className="text-white/50 text-sm leading-relaxed max-w-xs">
              Houston's premier mobile detailing service. We come to you — delivering showroom quality at your doorstep.
            </p>
            <div className="flex items-center gap-4 mt-6">
              <a href="https://instagram.com/desmondsmobiledetailing1" target="_blank" rel="noopener noreferrer"
                className="w-10 h-10 bg-obsidian border border-cobalt/30 flex items-center justify-center hover:border-cobalt hover:glow-cobalt-sm transition-all">
                <Instagram className="w-4 h-4 text-cobalt" />
              </a>
              <a href="https://tiktok.com/@desmondsmobiledetailing1" target="_blank" rel="noopener noreferrer"
                className="w-10 h-10 bg-obsidian border border-cobalt/30 flex items-center justify-center hover:border-cobalt transition-all">
                <svg className="w-4 h-4 text-cobalt" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.17 8.17 0 004.78 1.52V6.76a4.85 4.85 0 01-1.01-.07z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-inter text-xs font-bold tracking-[0.2em] text-cobalt mb-6 uppercase">Navigation</h4>
            <div className="flex flex-col gap-3">
              {[['/', 'Home'], ['/services', 'Services'], ['/booking', 'Book Now'], ['/contact', 'Contact']].map(([to, label]) => (
                <Link key={to} to={to} className="text-white/50 text-sm hover:text-white transition-colors font-inter tracking-wide">
                  {label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-inter text-xs font-bold tracking-[0.2em] text-cobalt mb-6 uppercase">Contact</h4>
            <div className="flex flex-col gap-4">
              <a href="tel:8323361826" className="flex items-center gap-3 text-white/50 text-sm hover:text-white transition-colors">
                <Phone className="w-4 h-4 text-cobalt flex-shrink-0" />
                832-336-1826
              </a>
              <a href="mailto:desmondsmobiledetailing1@gmail.com" className="flex items-center gap-3 text-white/50 text-sm hover:text-white transition-colors">
                <Mail className="w-4 h-4 text-cobalt flex-shrink-0" />
                desmondsmobiledetailing1@gmail.com
              </a>
              <div className="flex items-start gap-3 text-white/50 text-sm">
                <MapPin className="w-4 h-4 text-cobalt flex-shrink-0 mt-0.5" />
                Houston & Surrounding Areas
              </div>
              <div className="flex items-start gap-3 text-white/50 text-sm">
                <Clock className="w-4 h-4 text-cobalt flex-shrink-0 mt-0.5" />
                Fri – Sun · 7AM – 6PM
              </div>
            </div>
          </div>
        </div>

        <div className="light-trail mt-12 mb-6" />
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs tracking-widest font-inter">
            © 2026 DESMOND'S MOBILE DETAILING · ALL RIGHTS RESERVED
          </p>
          <p className="text-white/20 text-xs font-inter">@DESMONDSMOBILEDETAILING1</p>
        </div>
      </div>
    </footer>
  );
}