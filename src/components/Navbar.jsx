import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { to: '/', label: 'HOME' },
    { to: '/services', label: 'SERVICES' },
    { to: '/booking', label: 'BOOK NOW' },
    { to: '/contact', label: 'CONTACT' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-obsidian/95 backdrop-blur-md border-b border-cobalt/20' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex flex-col leading-none">
            <span className="font-bebas text-2xl text-white tracking-widest">DESMOND'S</span>
            <span className="font-bebas text-sm text-cobalt tracking-[0.3em]">MOBILE DETAILING</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10">
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`nav-link font-inter text-xs font-semibold tracking-[0.2em] transition-colors duration-200 ${
                  isActive(link.to) ? 'text-cobalt active' : 'text-white/70 hover:text-white'
                } ${link.label === 'BOOK NOW' ? 'btn-cobalt px-5 py-2.5 text-xs font-bold tracking-widest' : ''}`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Phone + Mobile Toggle */}
          <div className="flex items-center gap-4">
            <a
              href="tel:8323361826"
              className="hidden lg:flex items-center gap-2 text-cobalt text-sm font-semibold tracking-wider hover:text-white transition-colors"
            >
              <Phone className="w-4 h-4" />
              832-336-1826
            </a>
            <button
              className="md:hidden text-white p-2"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-obsidian border-t border-cobalt/20">
          <div className="px-6 py-6 flex flex-col gap-5">
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setIsOpen(false)}
                className={`font-inter text-sm font-semibold tracking-[0.2em] ${
                  isActive(link.to) ? 'text-cobalt' : 'text-white/70'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <a href="tel:8323361826" className="text-cobalt text-sm font-semibold tracking-wider flex items-center gap-2">
              <Phone className="w-4 h-4" /> 832-336-1826
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}