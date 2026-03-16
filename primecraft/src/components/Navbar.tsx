import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [location]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-[#F5F0E8]/95 backdrop-blur-md shadow-sm border-b border-[#C9A84C]/20' : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between h-20">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <span className="text-[#C9A84C] text-2xl font-display leading-none">✦</span>
          <span className="font-display text-xl font-semibold text-[#1A1A1A] tracking-wide">
            Prime<span className="text-[#C9A84C]">Craft</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                to={link.href}
                className={`font-body text-sm font-medium tracking-wide transition-colors relative group ${
                  location.pathname === link.href ? 'text-[#C9A84C]' : 'text-[#1A1A1A] hover:text-[#C9A84C]'
                }`}
              >
                {link.label}
                <span
                  className={`absolute -bottom-1 left-0 h-px bg-[#C9A84C] transition-all duration-300 ${
                    location.pathname === link.href ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}
                />
              </Link>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <Link
          to="/contact"
          className="hidden md:inline-flex items-center gap-2 bg-[#1A1A1A] text-[#F5F0E8] px-5 py-2.5 text-sm font-medium tracking-wide hover:bg-[#C9A84C] hover:text-[#1A1A1A] transition-all duration-300"
        >
          Get Started
        </Link>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-[#1A1A1A] p-1"
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-400 bg-[#F5F0E8]/98 backdrop-blur-md border-t border-[#C9A84C]/20 ${
          open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <ul className="px-6 py-6 flex flex-col gap-5">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                to={link.href}
                className={`font-body text-base font-medium tracking-wide block ${
                  location.pathname === link.href ? 'text-[#C9A84C]' : 'text-[#1A1A1A]'
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              to="/contact"
              className="inline-block mt-2 bg-[#1A1A1A] text-[#F5F0E8] px-5 py-2.5 text-sm font-medium tracking-wide"
            >
              Get Started
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}
