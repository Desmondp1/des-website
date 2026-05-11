import { Link } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import { CheckCircle, MapPin, Clock, Star, ChevronRight, Droplets, Shield, Zap, Phone, Instagram, ArrowRight, Quote } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import LightTrailDivider from '../components/LightTrailDivider';

const PACKAGES_PREVIEW = [
  { label: 'A', name: 'Standard Interior', price: 110, color: 'border-white/20' },
  { label: 'B', name: 'Standard Exterior', price: 80, color: 'border-white/20' },
  { label: 'C', name: 'Interior & Exterior', price: 175, color: 'border-cobalt', popular: true },
  { label: 'D', name: 'Full Package', price: 220, color: 'border-cobalt/60' },
];

const FEATURES = [
  { icon: MapPin, title: 'Mobile Service', sub: 'We come to you' },
  { icon: Shield, title: 'Professional Quality', sub: 'Expert technicians' },
  { icon: Droplets, title: 'Premium Products', sub: 'Top-grade supplies' },
  { icon: CheckCircle, title: 'Satisfaction Guaranteed', sub: '100% or we redo it' },
];

const REVIEWS = [
  { name: 'Marcus T.', stars: 5, text: 'Desmond did an incredible job on my truck. Looks better than the day I bought it. Definitely booking again!', vehicle: 'F-150' },
  { name: 'Jasmine R.', stars: 5, text: 'Super professional, showed up on time, and my car smells brand new. The interior detail was worth every penny.', vehicle: 'Honda Accord' },
  { name: 'Carlos M.', stars: 5, text: 'I was skeptical about mobile detailing but WOW. The ceramic sealant on my BMW is unreal. Book him ASAP.', vehicle: 'BMW 3 Series' },
  { name: 'Tiffany W.', stars: 5, text: 'Convenient, affordable, and results speak for themselves. My SUV hasn\'t looked this clean in years!', vehicle: 'Chevy Tahoe' },
];

const BEFORE_AFTER = [
  {
    label: 'Interior Transformation',
    before: 'https://images.unsplash.com/photo-1558618047-f4e70e5ba11f?w=600&q=80',
    after: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&q=80',
  },
  {
    label: 'Exterior Shine',
    before: 'https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=600&q=80',
    after: 'https://images.unsplash.com/photo-1507136566006-cfc505b114fc?w=600&q=80',
  },
];

function BeforeAfterCard({ item }) {
  const [hover, setHover] = useState(false);
  return (
    <div
      className="relative overflow-hidden cursor-pointer group border border-white/10"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <div className="relative h-60 overflow-hidden">
        <img
          src={hover ? item.after : item.before}
          alt={item.label}
          className="w-full h-full object-cover transition-all duration-700"
          style={{ filter: hover ? 'brightness(0.85) saturate(1.1)' : 'brightness(0.5) saturate(0.4)' }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className={`font-bebas text-2xl tracking-widest px-4 py-2 transition-all duration-300 ${hover ? 'text-cobalt border border-cobalt bg-obsidian/60' : 'text-white/50 border border-white/20 bg-obsidian/40'}`}>
            {hover ? 'AFTER' : 'BEFORE'}
          </span>
        </div>
        {!hover && <div className="absolute bottom-3 right-3 text-white/40 text-xs font-inter tracking-widest">HOVER TO REVEAL</div>}
        {hover && <div className="absolute top-0 left-0 right-0 light-trail opacity-60" />}
      </div>
      <div className="p-4 bg-gunmetal">
        <p className="text-white/60 text-xs font-bold tracking-[0.2em] uppercase font-inter">{item.label}</p>
      </div>
    </div>
  );
}

export default function Home() {
  const heroRef = useRef(null);
  const [stickyVisible, setStickyVisible] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!heroRef.current) return;
      const { clientX, clientY } = e;
      const { width, height } = heroRef.current.getBoundingClientRect();
      const x = (clientX / width - 0.5) * 20;
      const y = (clientY / height - 0.5) * 10;
      const img = heroRef.current.querySelector('.hero-bg');
      if (img) img.style.transform = `translate(${x}px, ${y}px) scale(1.05)`;
    };
    const handleScroll = () => setStickyVisible(window.scrollY > 600);
    document.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div className="min-h-screen bg-obsidian font-inter">
      <Navbar />

      {/* STICKY MOBILE CTA */}
      <div className={`fixed bottom-0 left-0 right-0 z-50 md:hidden transition-all duration-500 ${stickyVisible ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'}`}>
        <div className="bg-gunmetal border-t border-cobalt/30 p-3 flex gap-2">
          <Link to="/booking" className="btn-cobalt flex-1 py-3.5 font-inter font-bold text-xs tracking-[0.2em] uppercase text-center flex items-center justify-center gap-2">
            <Zap className="w-4 h-4" /> Book Now
          </Link>
          <a href="tel:8323361826" className="btn-outline-cobalt flex-1 py-3.5 font-inter font-bold text-xs tracking-[0.2em] uppercase text-center flex items-center justify-center gap-2">
            <Phone className="w-4 h-4" /> Call/Text
          </a>
        </div>
      </div>

      {/* HERO */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            className="hero-bg w-full h-full object-cover transition-transform duration-100 ease-out"
            src="https://images.unsplash.com/photo-1507136566006-cfc505b114fc?w=1800&q=80"
            alt="Luxury car detail"
            style={{ filter: 'brightness(0.25) saturate(0.8)' }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-obsidian/60 via-transparent to-obsidian" />
          <div className="absolute inset-0 bg-gradient-to-r from-obsidian/80 via-transparent to-obsidian/80" />
        </div>
        <div className="absolute top-1/3 left-0 right-0 light-trail opacity-30" />
        <div className="absolute top-2/3 left-0 right-0 light-trail opacity-20" />

        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          {/* Urgency + Social Proof Badge */}
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 border border-cobalt/30 bg-cobalt/10">
            <Star className="w-3 h-3 text-cobalt fill-cobalt" />
            <span className="text-cobalt text-xs font-semibold tracking-[0.2em]">5-STAR RATED · 100+ SATISFIED CUSTOMERS</span>
          </div>

          <h1 className="font-bebas text-[clamp(4rem,12vw,9rem)] leading-none tracking-wider text-white mb-2">
            DESMOND'S
          </h1>
          <h2 className="font-bebas text-[clamp(2rem,6vw,5rem)] leading-none tracking-[0.15em] text-cobalt text-glow mb-6">
            MOBILE DETAILING
          </h2>
          <div className="inline-block border border-white/30 px-8 py-3 mb-6">
            <p className="font-bebas text-xl tracking-[0.5em] text-white">WE COME TO YOU!</p>
          </div>

          <div className="flex items-center justify-center gap-4 mb-3">
            {['INTERIOR', '◆', 'EXTERIOR', '◆', 'CERAMIC'].map((t, i) => (
              <span key={i} className={`font-inter text-xs font-semibold tracking-[0.3em] ${t === '◆' ? 'text-cobalt' : 'text-white/70'}`}>{t}</span>
            ))}
          </div>
          <p className="text-white/40 text-sm tracking-widest mb-4 font-inter">STARTING AT <span className="text-cobalt font-bold text-lg">$80</span></p>

          {/* Urgency line */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-cobalt/10 border border-cobalt/20 mb-10">
            <span className="w-2 h-2 bg-cobalt rounded-full animate-pulse" />
            <span className="text-cobalt text-xs font-semibold tracking-widest">LIMITED SPOTS THIS WEEKEND — BOOK NOW</span>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/booking" className="btn-cobalt px-10 py-4 font-inter font-bold text-sm tracking-[0.2em] uppercase flex items-center gap-2">
              Book My Detail <ArrowRight className="w-4 h-4" />
            </Link>
            <a href="tel:8323361826" className="btn-outline-cobalt px-10 py-4 font-inter font-bold text-sm tracking-[0.2em] uppercase flex items-center gap-2">
              <Phone className="w-4 h-4" /> Text 832-336-1826
            </a>
          </div>

          {/* Quick trust line */}
          <div className="flex items-center justify-center gap-6 mt-8">
            {['No Shop Needed', 'Same-Day Available', 'Houston\'s Best'].map((t, i) => (
              <div key={i} className="flex items-center gap-1.5">
                <CheckCircle className="w-3 h-3 text-cobalt" />
                <span className="text-white/40 text-xs font-inter">{t}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
          <div className="w-px h-12 bg-gradient-to-b from-transparent to-cobalt" />
          <span className="text-white/50 text-xs tracking-widest font-inter">SCROLL</span>
        </div>
      </section>

      {/* FEATURE STRIP */}
      <section className="bg-gunmetal border-y border-cobalt/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-0">
            {FEATURES.map((f, i) => (
              <div key={i} className={`flex items-center gap-4 px-6 py-4 ${i < 3 ? 'blade-border-right' : ''}`}>
                <div className="w-10 h-10 border border-cobalt/40 flex items-center justify-center flex-shrink-0">
                  <f.icon className="w-5 h-5 text-cobalt" />
                </div>
                <div>
                  <p className="font-inter text-xs font-bold tracking-wider text-white uppercase">{f.title}</p>
                  <p className="font-inter text-xs text-white/40 tracking-wide mt-0.5">{f.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PACKAGES TEASER */}
      <section className="py-28 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-cobalt text-xs font-semibold tracking-[0.4em] mb-3 font-inter">OUR PACKAGES</p>
          <h2 className="font-bebas text-[clamp(2.5rem,5vw,5rem)] text-white tracking-wider">PRECISION DETAILING SERVICES</h2>
          <p className="text-white/40 text-sm font-inter mt-3 max-w-md mx-auto">Transparent pricing. No hidden fees. Choose your package below.</p>
          <LightTrailDivider className="mt-6 max-w-xs mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-0 border border-white/10">
          {PACKAGES_PREVIEW.map((pkg, i) => (
            <div key={i} className={`relative p-8 bg-gunmetal border-b md:border-b-0 md:blade-border-right border-white/10 group hover:bg-obsidian transition-all duration-300 ${pkg.popular ? 'border-t-2 border-t-cobalt' : ''}`}>
              {pkg.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-cobalt px-3 py-1">
                  <span className="text-white text-xs font-bold tracking-widest">MOST POPULAR</span>
                </div>
              )}
              <div className={`w-10 h-10 border flex items-center justify-center mb-6 font-bebas text-xl ${pkg.popular ? 'border-cobalt text-cobalt glow-cobalt-sm' : 'border-white/20 text-white/60'}`}>
                {pkg.label}
              </div>
              <p className="font-inter text-xs font-bold tracking-[0.2em] text-white/50 uppercase mb-2">{pkg.name}</p>
              <p className="font-bebas text-5xl text-white mt-1">${pkg.price}</p>
              <div className="mt-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Link to="/booking" className="text-cobalt text-xs font-semibold tracking-wider flex items-center gap-1 hover:gap-2 transition-all">
                  BOOK THIS <ChevronRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 border border-cobalt/10 bg-gunmetal p-5 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 bg-cobalt rounded-full animate-pulse" />
            <p className="text-white/60 text-sm font-inter"><span className="text-white font-semibold">SUVs, trucks & 3-row vehicles:</span> Add $20–$50. Final price confirmed after inspection.</p>
          </div>
          <Link to="/services" className="btn-outline-cobalt px-6 py-3 font-inter font-bold text-xs tracking-[0.2em] uppercase whitespace-nowrap flex items-center gap-2">
            Full Details <ChevronRight className="w-3 h-3" />
          </Link>
        </div>
      </section>

      {/* BEFORE / AFTER */}
      <section className="py-16 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-cobalt text-xs font-semibold tracking-[0.4em] mb-3 font-inter">RESULTS SPEAK</p>
          <h2 className="font-bebas text-[clamp(2rem,4vw,4rem)] text-white tracking-wider">SEE THE DIFFERENCE</h2>
          <p className="text-white/40 text-sm font-inter mt-2">Hover to reveal the transformation</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {BEFORE_AFTER.map((item, i) => <BeforeAfterCard key={i} item={item} />)}
        </div>
      </section>

      {/* SOCIAL PROOF — REVIEWS */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-cobalt text-xs font-semibold tracking-[0.4em] mb-3 font-inter">WHAT CUSTOMERS SAY</p>
          <h2 className="font-bebas text-[clamp(2rem,4vw,4rem)] text-white tracking-wider">100+ HAPPY CUSTOMERS</h2>
          <div className="flex items-center justify-center gap-1 mt-3">
            {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 text-cobalt fill-cobalt" />)}
            <span className="text-white/50 text-sm font-inter ml-2">5.0 Average Rating</span>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {REVIEWS.map((r, i) => (
            <div key={i} className="bg-gunmetal border border-white/10 p-6 hover:border-cobalt/30 transition-all duration-300">
              <Quote className="w-5 h-5 text-cobalt/40 mb-4" />
              <p className="text-white/70 text-sm font-inter leading-relaxed mb-5">"{r.text}"</p>
              <div className="flex items-center justify-between mt-auto">
                <div>
                  <p className="text-white text-xs font-bold tracking-wider">{r.name}</p>
                  <p className="text-white/30 text-xs font-inter mt-0.5">{r.vehicle}</p>
                </div>
                <div className="flex gap-0.5">
                  {[...Array(r.stars)].map((_, j) => <Star key={j} className="w-3 h-3 text-cobalt fill-cobalt" />)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="relative py-28 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1800&q=80"
          alt="Car detail close up"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ filter: 'brightness(0.12) saturate(0.5)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/50 to-obsidian/20" />
        <div className="absolute top-0 left-0 right-0 light-trail" />
        <div className="absolute bottom-0 left-0 right-0 light-trail" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-lg">
            <p className="text-cobalt text-xs font-semibold tracking-[0.4em] mb-4 font-inter">WHY CHOOSE DESMOND'S</p>
            <h2 className="font-bebas text-[clamp(2.5rem,5vw,4.5rem)] text-white leading-none mb-8">
              HOUSTON'S MOST TRUSTED MOBILE DETAILER
            </h2>
            <div className="space-y-5">
              {[
                { title: 'We Come to You', desc: 'No driving to a shop. We detail at your home, office, or anywhere in Houston.' },
                { title: 'Show-Room Results', desc: 'Professional-grade products and techniques used on every single vehicle.' },
                { title: 'Transparent Pricing', desc: 'Know exactly what you\'re paying upfront. No surprise fees.' },
                { title: '100% Satisfaction', desc: 'If you\'re not happy, we make it right. Every time, guaranteed.' },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="w-5 h-5 border border-cobalt flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckCircle className="w-3 h-3 text-cobalt" />
                  </div>
                  <div>
                    <p className="text-white text-sm font-bold font-inter">{item.title}</p>
                    <p className="text-white/50 text-sm leading-relaxed font-inter">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link to="/booking" className="btn-cobalt px-10 py-4 font-inter font-bold text-sm tracking-[0.2em] uppercase inline-flex items-center gap-2 mt-10">
              Schedule Your Detail <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* HOURS / AREA STRIP */}
      <section className="bg-gunmetal border-y border-cobalt/20 py-12">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-center gap-5 blade-border-right pr-8">
              <Clock className="w-8 h-8 text-cobalt flex-shrink-0" />
              <div>
                <p className="font-inter text-xs font-bold tracking-[0.2em] text-cobalt uppercase mb-1">Hours</p>
                <p className="text-white font-semibold text-sm">Friday – Sunday</p>
                <p className="text-white/50 text-xs">7:00 AM – 6:00 PM · Limited Slots</p>
              </div>
            </div>
            <div className="flex items-center gap-5 blade-border-right pr-8">
              <MapPin className="w-8 h-8 text-cobalt flex-shrink-0" />
              <div>
                <p className="font-inter text-xs font-bold tracking-[0.2em] text-cobalt uppercase mb-1">Service Area</p>
                <p className="text-white font-semibold text-sm">Houston & Surrounding Areas</p>
                <p className="text-white/50 text-xs">We come to your location</p>
              </div>
            </div>
            <div className="flex items-center gap-5">
              <Zap className="w-8 h-8 text-cobalt flex-shrink-0" />
              <div>
                <p className="font-inter text-xs font-bold tracking-[0.2em] text-cobalt uppercase mb-1">Book Fast</p>
                <p className="text-white font-semibold text-sm">Text for Fastest Response</p>
                <a href="tel:8323361826" className="text-cobalt text-xs font-bold hover:text-white transition-colors">832-336-1826</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SOCIAL MEDIA FOLLOW */}
      <section className="py-16 px-6 max-w-4xl mx-auto text-center">
        <p className="text-cobalt text-xs font-semibold tracking-[0.4em] mb-3 font-inter">FOLLOW THE WORK</p>
        <h2 className="font-bebas text-[clamp(1.8rem,4vw,3.5rem)] text-white tracking-wider mb-4">SEE REAL RESULTS ON SOCIAL</h2>
        <p className="text-white/40 text-sm font-inter mb-8">Follow along for before/afters, tips, and behind-the-scenes detailing content.</p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="https://instagram.com/desmondsmobiledetailing1"
            target="_blank" rel="noopener noreferrer"
            className="btn-outline-cobalt px-8 py-4 font-inter font-bold text-sm tracking-[0.2em] uppercase flex items-center gap-3"
          >
            <Instagram className="w-5 h-5" /> @desmondsmobiledetailing1
          </a>
          <a
            href="https://tiktok.com/@desmondsmobiledetailing1"
            target="_blank" rel="noopener noreferrer"
            className="btn-outline-cobalt px-8 py-4 font-inter font-bold text-sm tracking-[0.2em] uppercase flex items-center gap-3"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.17 8.17 0 004.78 1.52V6.76a4.85 4.85 0 01-1.01-.07z"/>
            </svg>
            @desmondsmobiledetailing1
          </a>
        </div>
      </section>

      {/* FINAL CTA — HIGH URGENCY */}
      <section className="relative py-28 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-cobalt/5 via-obsidian to-cobalt/5" />
        <div className="absolute top-0 left-0 right-0 light-trail" />
        <div className="absolute bottom-0 left-0 right-0 light-trail" />
        <div className="relative z-10 text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-cobalt/10 border border-cobalt/30 mb-8">
            <span className="w-2 h-2 bg-cobalt rounded-full animate-pulse" />
            <span className="text-cobalt text-xs font-bold tracking-widest">SPOTS FILLING UP FAST THIS WEEKEND</span>
          </div>
          <h2 className="font-bebas text-[clamp(2.5rem,6vw,6rem)] text-white tracking-wider mb-4">
            DON'T DRIVE A DIRTY CAR
          </h2>
          <p className="text-white/50 text-sm font-inter mb-10 leading-relaxed">
            Your car deserves better — and so do you. Book in under 2 minutes. We handle the rest.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/booking" className="btn-cobalt px-12 py-5 font-inter font-bold text-sm tracking-[0.25em] uppercase flex items-center gap-2">
              Book Now — It's Easy <ArrowRight className="w-4 h-4" />
            </Link>
            <a href="tel:8323361826" className="btn-outline-cobalt px-12 py-5 font-inter font-bold text-sm tracking-[0.25em] uppercase flex items-center gap-2">
              <Phone className="w-4 h-4" /> Text 832-336-1826
            </a>
          </div>
          <p className="text-white/20 text-xs font-inter mt-6 tracking-widest">FREE QUOTE · NO COMMITMENT · WE COME TO YOU</p>
        </div>
      </section>

      <Footer />
    </div>
  );
}