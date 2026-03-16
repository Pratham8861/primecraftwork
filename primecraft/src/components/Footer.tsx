import { Link } from 'react-router-dom';
import { Instagram, Twitter, Linkedin, Mail } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#1A1A1A] text-[#F5F0E8]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <span className="text-[#C9A84C] text-2xl font-display">✦</span>
              <span className="font-display text-xl font-semibold">
                Prime<span className="text-[#C9A84C]">Craft</span>
              </span>
            </Link>
            <p className="text-[#6B6B6B] text-sm leading-relaxed font-light max-w-xs">
              A premium creative agency crafting distinctive digital experiences for brands that want to stand apart.
            </p>
            <div className="flex items-center gap-4 mt-6">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-[#6B6B6B] hover:text-[#C9A84C] transition-colors">
                <Instagram size={18} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="text-[#6B6B6B] hover:text-[#C9A84C] transition-colors">
                <Twitter size={18} />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="text-[#6B6B6B] hover:text-[#C9A84C] transition-colors">
                <Linkedin size={18} />
              </a>
              <a href="mailto:primecraftwork@gmail.com" className="text-[#6B6B6B] hover:text-[#C9A84C] transition-colors">
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-mono text-xs text-[#C9A84C] uppercase tracking-[0.2em] mb-5">Navigation</h3>
            <ul className="flex flex-col gap-3">
              {['Home', 'About', 'Services', 'Portfolio', 'Contact'].map((page) => (
                <li key={page}>
                  <Link
                    to={page === 'Home' ? '/' : `/${page.toLowerCase()}`}
                    className="text-[#6B6B6B] hover:text-[#F5F0E8] text-sm transition-colors font-light"
                  >
                    {page}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-mono text-xs text-[#C9A84C] uppercase tracking-[0.2em] mb-5">Contact</h3>
            <ul className="flex flex-col gap-3 text-sm text-[#6B6B6B] font-light">
              <li>primecraftwork@gmail.com</li>
              <li>Available Mon – Fri, 9am – 6pm IST</li>
            </ul>
            <Link
              to="/contact"
              className="inline-block mt-6 border border-[#C9A84C] text-[#C9A84C] px-5 py-2.5 text-sm font-medium tracking-wide hover:bg-[#C9A84C] hover:text-[#1A1A1A] transition-all duration-300"
            >
              Start a Project
            </Link>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[#6B6B6B] text-xs font-mono">
            © {year} PrimeCraft. All rights reserved.
          </p>
          <p className="text-[#6B6B6B] text-xs font-mono">
            Crafted with intention.
          </p>
        </div>
      </div>
    </footer>
  );
}
