import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, ChevronDown, AlertTriangle } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import LightTrailDivider from '../components/LightTrailDivider';

const PACKAGES = [
  {
    label: 'A',
    name: 'Standard Interior',
    price: 110,
    was: 115,
    tag: null,
    features: [
      'Vacuum all interior surfaces',
      'Stain removal treatment',
      'Plastics & vinyls cleaned',
      'All windows cleaned',
    ],
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&q=80',
  },
  {
    label: 'B',
    name: 'Standard Exterior',
    price: 80,
    was: 90,
    tag: null,
    features: [
      'Tire & rim cleaning',
      'Pre-wash treatment',
      'Full shampoo wash',
      'Tire shine applied',
      'Door jambs cleaned',
    ],
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
  },
  {
    label: 'C',
    name: 'Interior & Exterior',
    price: 175,
    was: 195,
    tag: 'MOST POPULAR',
    features: [
      'Standard Interior Package',
      'Standard Exterior Package',
      'Save $20 vs. buying separately',
      'Complete vehicle detailing',
    ],
    image: 'https://images.unsplash.com/photo-1601362840469-51e4d8d58785?w=600&q=80',
  },
  {
    label: 'D',
    name: 'Full Package',
    price: 220,
    was: null,
    tag: 'ULTIMATE',
    features: [
      'Standard Interior Package',
      'Standard Exterior Package',
      'UV protection treatment',
      'Ceramic sealant applied',
      'Total carpet & seat shampoo',
    ],
    image: 'https://images.unsplash.com/photo-1485291571150-772bcfc10da5?w=600&q=80',
  },
];

const ADDONS = [
  'Excessive pet hair removal',
  'Heavy stain / spill extraction',
  'Excessive sand / mud removal',
  'Bug removal (bug guts)',
  'SAP / tar removal',
  'Mold / odor treatment',
  'Oversized vehicles (3rd row SUVs, trucks, vans)',
  'Severely neglected condition',
];

export default function Services() {
  const [expanded, setExpanded] = useState(2); // C is expanded by default

  return (
    <div className="min-h-screen bg-obsidian font-inter">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-40 pb-20 px-6 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1607860108855-64acf2078ed9?w=1800&q=80"
            alt="Car detailing"
            className="w-full h-full object-cover"
            style={{ filter: 'brightness(0.12) saturate(0.6)' }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-obsidian/80 to-obsidian" />
        </div>
        <div className="absolute top-1/2 left-0 right-0 light-trail" />
        <div className="relative z-10 text-center max-w-4xl mx-auto">
          <p className="text-cobalt text-xs font-semibold tracking-[0.4em] mb-4">OUR SERVICES</p>
          <h1 className="font-bebas text-[clamp(3rem,7vw,7rem)] text-white tracking-wider">
            DETAILING PACKAGES
          </h1>
          <p className="text-white/50 text-sm font-inter max-w-lg mx-auto mt-4 leading-relaxed">
            Precision-engineered packages for every vehicle and budget. All services performed at your location.
          </p>
        </div>
      </section>

      <LightTrailDivider />

      {/* Package Accordions */}
      <section className="py-20 max-w-5xl mx-auto px-6">
        <div className="space-y-0 border border-white/10">
          {PACKAGES.map((pkg, i) => {
            const isOpen = expanded === i;
            return (
              <div
                key={i}
                className={`border-b border-white/10 transition-all duration-300 ${isOpen ? 'bg-gunmetal' : 'bg-obsidian hover:bg-gunmetal/50'}`}
              >
                {/* Header */}
                <button
                  className="w-full flex items-center gap-6 px-8 py-7 text-left group"
                  onClick={() => setExpanded(isOpen ? -1 : i)}
                >
                  <div className={`w-12 h-12 border flex items-center justify-center font-bebas text-2xl flex-shrink-0 transition-all ${isOpen ? 'border-cobalt text-cobalt glow-cobalt-sm' : 'border-white/20 text-white/40 group-hover:border-white/40'}`}>
                    {pkg.label}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <p className="font-inter text-xs font-bold tracking-[0.2em] text-white/50 uppercase">{pkg.name}</p>
                      {pkg.tag && (
                        <span className={`px-2 py-0.5 text-xs font-bold tracking-wider ${pkg.tag === 'MOST POPULAR' ? 'bg-cobalt text-white' : 'border border-cobalt/50 text-cobalt'}`}>
                          {pkg.tag}
                        </span>
                      )}
                    </div>
                    <div className="flex items-baseline gap-3 mt-1">
                      <span className="font-bebas text-4xl text-white">${pkg.price}</span>
                      {pkg.was && <span className="text-white/30 text-sm line-through font-inter">WAS ${pkg.was}</span>}
                    </div>
                  </div>
                  <ChevronDown className={`w-5 h-5 text-cobalt transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                </button>

                {/* Body */}
                {isOpen && (
                  <div className="px-8 pb-8 grid md:grid-cols-2 gap-8">
                    <div>
                      <p className="text-white/30 text-xs tracking-[0.2em] font-semibold mb-5 uppercase">What's Included</p>
                      <div className="space-y-3">
                        {pkg.features.map((f, j) => (
                          <div key={j} className="flex items-start gap-3">
                            <CheckCircle className="w-4 h-4 text-cobalt flex-shrink-0 mt-0.5" />
                            <span className="text-white/80 text-sm font-inter">{f}</span>
                          </div>
                        ))}
                      </div>
                      <div className="mt-8 flex items-center gap-3">
                        <Link to="/booking" className="btn-cobalt px-8 py-3 font-inter font-bold text-xs tracking-[0.2em] uppercase">
                          Book This Package
                        </Link>
                      </div>
                    </div>
                    <div className="relative overflow-hidden">
                      <img
                        src={pkg.image}
                        alt={pkg.name}
                        className="w-full h-48 object-cover"
                        style={{ filter: 'brightness(0.7) saturate(0.8)' }}
                      />
                      <div className="absolute inset-0 border border-cobalt/20" />
                      <div className="absolute top-0 left-0 right-0 light-trail opacity-50" />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Vehicle Pricing */}
      <section className="py-16 px-6 max-w-5xl mx-auto">
        <div className="border border-cobalt/20 bg-gunmetal p-8 md:p-12">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <p className="text-cobalt text-xs font-bold tracking-[0.3em] mb-4 uppercase">Vehicle Pricing</p>
              <h3 className="font-bebas text-3xl text-white mb-6">PRICING BY VEHICLE SIZE</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between py-4 border-b border-white/10">
                  <div>
                    <p className="font-inter text-sm font-semibold text-white">Cars / Coupes / Sedans</p>
                    <p className="text-white/40 text-xs mt-0.5">Standard pricing applies</p>
                  </div>
                  <span className="text-cobalt font-bebas text-2xl">Base Price</span>
                </div>
                <div className="flex items-center justify-between py-4 border-b border-white/10">
                  <div>
                    <p className="font-inter text-sm font-semibold text-white">SUVs / Trucks / 3-Row Vehicles</p>
                    <p className="text-white/40 text-xs mt-0.5">Additional charge applies</p>
                  </div>
                  <span className="text-cobalt font-bebas text-2xl">+$20–$50</span>
                </div>
              </div>
              <p className="text-white/30 text-xs font-inter mt-4 italic">
                Final price may vary based on vehicle condition, size, and service needs.
              </p>
            </div>
            <div>
              <p className="text-cobalt text-xs font-bold tracking-[0.3em] mb-4 uppercase">Additional Charges May Apply For</p>
              <div className="space-y-2">
                {ADDONS.map((addon, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <AlertTriangle className="w-3.5 h-3.5 text-cobalt flex-shrink-0 mt-0.5" />
                    <span className="text-white/60 text-sm font-inter">{addon}</span>
                  </div>
                ))}
              </div>
              <p className="text-white/30 text-xs font-inter mt-4 italic">Pricing determined after inspection.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 text-center">
        <h2 className="font-bebas text-[clamp(2rem,5vw,4.5rem)] text-white tracking-wider mb-4">READY TO SHINE?</h2>
        <Link to="/booking" className="btn-cobalt px-12 py-5 font-inter font-bold text-sm tracking-[0.25em] uppercase inline-block">
          Book Your Service Now
        </Link>
      </section>

      <Footer />
    </div>
  );
}