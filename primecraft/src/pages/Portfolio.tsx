import { useState, useEffect, useRef } from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

function useInView() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) setInView(true);
    }, { threshold: 0.1 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return { ref, inView };
}

const categories = ['All', 'Websites', 'Branding', 'Marketing'];

const projects = [
  { id: 1, title: 'Kiran & Co. Law', category: 'Websites', tag: 'Website', bg: '#2C2C2C', accent: '#C9A84C', desc: 'Boutique law firm portfolio with document-first design language.' },
  { id: 2, title: 'Velour Studio', category: 'Branding', tag: 'Brand Identity', bg: '#1A2A1A', accent: '#7BB86F', desc: 'Premium fashion brand identity with editorial feel.' },
  { id: 3, title: 'MoodBoard Café', category: 'Websites', tag: 'Website + Marketing', bg: '#2A1A1A', accent: '#E88B6B', desc: 'Café website paired with social media growth campaign.' },
  { id: 4, title: 'Aether Analytics', category: 'Marketing', tag: 'Digital Marketing', bg: '#1A1A2A', accent: '#7B8BE8', desc: 'SaaS startup launch campaign across LinkedIn and Google.' },
  { id: 5, title: 'Riya Kapoor Photo', category: 'Websites', tag: 'Portfolio Website', bg: '#2A2A1A', accent: '#C9A84C', desc: 'Wedding photographer portfolio with gallery-first layout.' },
  { id: 6, title: 'Verdant Organics', category: 'Branding', tag: 'Brand Identity', bg: '#1A2A24', accent: '#6BB89C', desc: 'Organic wellness brand with earthy, minimal visual identity.' },
];

export default function Portfolio() {
  const [active, setActive] = useState('All');
  const grid = useInView();
  const cta = useInView();

  const filtered = active === 'All' ? projects : projects.filter((p) => p.category === active);

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="py-28 max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-12 h-px bg-[#C9A84C]" />
          <span className="font-mono text-xs text-[#C9A84C] tracking-[0.2em] uppercase">Our Work</span>
        </div>
        <h1
          className="font-display text-5xl md:text-7xl font-semibold text-[#1A1A1A] leading-tight mb-8"
          style={{ animation: 'fadeUp 0.8s ease forwards' }}
        >
          Work we're
          <br />
          <em className="text-[#C9A84C]">proud of.</em>
        </h1>
        <p className="text-[#6B6B6B] text-lg font-light leading-relaxed max-w-xl" style={{ animation: 'fadeUp 0.8s ease 0.1s forwards', opacity: 0 }}>
          A curated selection of projects that represent our commitment to craft, strategy, and outcomes.
        </p>
      </section>

      {/* Filter */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 mb-12">
        <div className="flex items-center gap-2 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-5 py-2 text-sm font-medium font-mono tracking-wide transition-all duration-200 border ${
                active === cat
                  ? 'bg-[#1A1A1A] text-[#F5F0E8] border-[#1A1A1A]'
                  : 'bg-transparent text-[#6B6B6B] border-[#1A1A1A]/20 hover:border-[#C9A84C] hover:text-[#C9A84C]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div ref={grid.ref}>
        <section className={`pb-28 max-w-7xl mx-auto px-6 lg:px-10 transition-all duration-700 ${grid.inView ? 'opacity-100' : 'opacity-0 translate-y-8'}`}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((project, i) => (
              <div
                key={project.id}
                className="group cursor-default"
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                {/* Visual card */}
                <div
                  className="aspect-[4/3] flex items-end p-6 relative overflow-hidden mb-4"
                  style={{ background: project.bg }}
                >
                  {/* Decorative */}
                  <div
                    className="absolute top-6 right-6 w-20 h-20 rounded-full opacity-20 group-hover:opacity-40 transition-opacity duration-500"
                    style={{ background: project.accent }}
                  />
                  <div
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-px opacity-20"
                    style={{ background: project.accent }}
                  />

                  {/* Title overlay */}
                  <div className="relative z-10">
                    <span
                      className="font-mono text-xs tracking-[0.15em] uppercase mb-2 block"
                      style={{ color: project.accent }}
                    >
                      {project.tag}
                    </span>
                    <h3 className="font-display text-2xl font-semibold text-white">{project.title}</h3>
                  </div>

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex items-center justify-center">
                    <ExternalLink size={24} className="text-white" />
                  </div>
                </div>

                {/* Meta */}
                <p className="text-[#6B6B6B] text-sm font-light leading-relaxed">{project.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* CTA */}
      <div ref={cta.ref}>
        <section className={`bg-[#1A1A1A] py-20 transition-all duration-700 ${cta.inView ? 'opacity-100' : 'opacity-0 translate-y-8'}`}>
          <div className="max-w-7xl mx-auto px-6 lg:px-10 text-center">
            <p className="font-mono text-xs text-[#C9A84C] tracking-[0.2em] uppercase mb-4">Next Up</p>
            <h2 className="font-display text-4xl md:text-5xl font-semibold text-[#F5F0E8] mb-8 max-w-xl mx-auto leading-tight">
              Your project could be here.
            </h2>
            <Link
              to="/contact"
              className="inline-flex items-center gap-3 bg-[#C9A84C] text-[#1A1A1A] px-8 py-4 text-sm font-medium tracking-wide hover:bg-[#E8D5A3] transition-all duration-300 group"
            >
              Start a Project
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
