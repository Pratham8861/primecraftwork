import { useEffect, useRef, useState } from 'react';
import { Globe, Palette, Zap, ArrowRight, Code, BarChart, Camera } from 'lucide-react';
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

const services = [
  {
    icon: Globe,
    title: 'Portfolio Websites',
    price: 'From ₹15,000',
    desc: 'Custom-built websites that showcase your work with elegance. Every portfolio is designed to convert visitors into clients.',
    features: ['Custom design & development', 'Mobile-responsive layout', 'SEO optimization', 'CMS integration', '3 months support'],
  },
  {
    icon: Palette,
    title: 'Brand Identity',
    price: 'From ₹12,000',
    desc: 'A complete visual identity system — logo, typography, color, and usage guidelines — built for consistency and recognition.',
    features: ['Logo design (3 concepts)', 'Color & type system', 'Brand guidelines PDF', 'Business card design', 'Social media kit'],
  },
  {
    icon: Zap,
    title: 'Digital Marketing',
    price: 'From ₹8,000/mo',
    desc: 'Strategy-first campaigns across social, search, and content channels that drive measurable growth.',
    features: ['Social media management', 'Content strategy', 'Paid advertising setup', 'Monthly analytics report', 'Email campaigns'],
  },
  {
    icon: Code,
    title: 'Web Development',
    price: 'From ₹20,000',
    desc: 'Full-stack web applications built with modern technologies. Fast, secure, and built to scale.',
    features: ['React / Next.js development', 'Backend API development', 'Database design', 'Performance optimization', 'Deployment & hosting'],
  },
  {
    icon: BarChart,
    title: 'SEO & Analytics',
    price: 'From ₹6,000/mo',
    desc: 'Data-driven SEO strategies that improve your search rankings and bring in qualified organic traffic.',
    features: ['Keyword research', 'On-page optimization', 'Technical SEO audit', 'Backlink strategy', 'Monthly reporting'],
  },
  {
    icon: Camera,
    title: 'Content Creation',
    price: 'From ₹5,000',
    desc: 'High-quality visual content — graphics, reels, and copy — that makes your brand impossible to ignore.',
    features: ['Graphic design', 'Short-form video editing', 'Copywriting', 'Social media content', 'Photography direction'],
  },
];

export default function Services() {
  const section1 = useInView();
  const section2 = useInView();

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="py-28 max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-12 h-px bg-[#C9A84C]" />
          <span className="font-mono text-xs text-[#C9A84C] tracking-[0.2em] uppercase">What We Offer</span>
        </div>
        <h1
          className="font-display text-5xl md:text-7xl font-semibold text-[#1A1A1A] leading-tight mb-8"
          style={{ animation: 'fadeUp 0.8s ease forwards' }}
        >
          Services that
          <br />
          <em className="text-[#C9A84C]">move the needle.</em>
        </h1>
        <p className="text-[#6B6B6B] text-lg font-light leading-relaxed max-w-xl" style={{ animation: 'fadeUp 0.8s ease 0.1s forwards', opacity: 0 }}>
          Every service we offer is designed to give your brand a competitive edge. We don't do cookie-cutter — we do bespoke.
        </p>
      </section>

      {/* Services Grid */}
      <div ref={section1.ref}>
        <section className={`pb-28 max-w-7xl mx-auto px-6 lg:px-10 transition-all duration-700 ${section1.inView ? 'opacity-100' : 'opacity-0 translate-y-8'}`}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((svc, i) => (
              <div
                key={i}
                className="border border-[#1A1A1A]/10 p-8 hover:border-[#C9A84C]/50 hover:shadow-lg group transition-all duration-400 bg-white/30"
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                <div className="flex items-start justify-between mb-6">
                  <div className="w-10 h-10 bg-[#C9A84C]/10 flex items-center justify-center">
                    <svc.icon size={18} className="text-[#C9A84C]" />
                  </div>
                  <span className="font-mono text-xs text-[#C9A84C] font-medium">{svc.price}</span>
                </div>
                <h3 className="font-display text-xl font-semibold text-[#1A1A1A] mb-3">{svc.title}</h3>
                <p className="text-[#6B6B6B] text-sm font-light leading-relaxed mb-6">{svc.desc}</p>
                <ul className="flex flex-col gap-2 mb-8">
                  {svc.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-2 text-sm text-[#1A1A1A]/70 font-light">
                      <span className="w-1 h-1 bg-[#C9A84C] rounded-full shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 text-sm text-[#C9A84C] font-medium border-b border-[#C9A84C]/30 hover:border-[#C9A84C] pb-0.5 transition-colors group-hover:gap-3"
                >
                  Get a quote
                  <ArrowRight size={14} />
                </Link>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Process */}
      <div ref={section2.ref}>
        <section className={`bg-[#1A1A1A] py-24 transition-all duration-700 ${section2.inView ? 'opacity-100' : 'opacity-0 translate-y-8'}`}>
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-px bg-[#C9A84C]" />
              <span className="font-mono text-xs text-[#C9A84C] tracking-[0.2em] uppercase">Our Process</span>
            </div>
            <h2 className="font-display text-4xl font-semibold text-[#F5F0E8] mb-14">How we work.</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {['Discovery', 'Strategy', 'Creation', 'Launch'].map((step, i) => (
                <div key={i} className="relative">
                  <span className="font-mono text-xs text-[#C9A84C] tracking-[0.2em]">0{i + 1}</span>
                  <h3 className="font-display text-2xl font-semibold text-[#F5F0E8] mt-3 mb-3">{step}</h3>
                  <div className="w-8 h-px bg-[#C9A84C]/40" />
                  <p className="text-[#6B6B6B] text-sm font-light leading-relaxed mt-3">
                    {['We learn everything about your brand, goals, and audience.', 'We map out a clear plan that aligns design with business objectives.', 'Our team brings the strategy to life with precision and creativity.', 'We deploy, test, and hand off — with full support for 3 months.'][i]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
