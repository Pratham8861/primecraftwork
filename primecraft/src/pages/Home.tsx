import { Link } from 'react-router-dom';
import { ArrowRight, Star, Zap, Globe, Palette } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) setInView(true);
    }, { threshold });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);
  return { ref, inView };
}

const services = [
  { icon: Globe, title: 'Portfolio Websites', desc: 'Bespoke digital portfolios that tell your story with elegance and precision.' },
  { icon: Palette, title: 'Brand Identity', desc: 'Visual systems built to leave a lasting impression across every touchpoint.' },
  { icon: Zap, title: 'Digital Marketing', desc: 'Strategy-driven campaigns that convert attention into meaningful growth.' },
];

const stats = [
  { value: '120+', label: 'Projects Delivered' },
  { value: '98%', label: 'Client Satisfaction' },
  { value: '5 yrs', label: 'In the Industry' },
  { value: '40+', label: 'Happy Clients' },
];

export default function Home() {
  const servicesSection = useInView();
  const statsSection = useInView();
  const ctaSection = useInView();

  return (
    <div>
      {/* Hero */}
      <section className="min-h-screen flex items-center relative overflow-hidden pt-20">
        {/* Background decoration */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-[#C9A84C]/5 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 left-0 w-[400px] h-[400px] bg-[#C9A84C]/5 rounded-full blur-3xl" />
          {/* Gold rule lines */}
          <div className="absolute top-0 left-1/2 w-px h-40 bg-gradient-to-b from-transparent to-[#C9A84C]/30" />
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-24 w-full">
          <div className="max-w-4xl">
            {/* Tag line */}
            <div
              className="inline-flex items-center gap-2 border border-[#C9A84C]/40 px-4 py-1.5 mb-10"
              style={{ animation: 'fadeIn 0.6s ease forwards' }}
            >
              <Star size={12} className="text-[#C9A84C] fill-[#C9A84C]" />
              <span className="font-mono text-xs text-[#C9A84C] tracking-[0.2em] uppercase">Premium Creative Agency</span>
            </div>

            {/* Headline */}
            <h1
              className="font-display text-6xl md:text-8xl lg:text-9xl font-semibold text-[#1A1A1A] leading-[0.9] mb-8"
              style={{ animation: 'fadeUp 0.8s ease 0.1s forwards', opacity: 0 }}
            >
              Craft that
              <br />
              <em className="text-[#C9A84C] not-italic">Commands</em>
              <br />
              Attention.
            </h1>

            {/* Subtext */}
            <p
              className="text-[#6B6B6B] text-lg md:text-xl font-light leading-relaxed max-w-xl mb-12"
              style={{ animation: 'fadeUp 0.8s ease 0.2s forwards', opacity: 0 }}
            >
              We build portfolio websites, brand identities, and digital marketing campaigns for clients who refuse to be ordinary.
            </p>

            {/* CTAs */}
            <div
              className="flex flex-col sm:flex-row items-start sm:items-center gap-4"
              style={{ animation: 'fadeUp 0.8s ease 0.3s forwards', opacity: 0 }}
            >
              <Link
                to="/contact"
                className="group inline-flex items-center gap-3 bg-[#1A1A1A] text-[#F5F0E8] px-8 py-4 text-sm font-medium tracking-wide hover:bg-[#C9A84C] hover:text-[#1A1A1A] transition-all duration-300"
              >
                Start a Project
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/portfolio"
                className="inline-flex items-center gap-2 text-[#1A1A1A] text-sm font-medium tracking-wide border-b border-[#1A1A1A]/30 hover:border-[#C9A84C] hover:text-[#C9A84C] transition-all duration-300 pb-0.5"
              >
                View Our Work
              </Link>
            </div>
          </div>

          {/* Floating label */}
          <div
            className="absolute bottom-12 right-10 hidden lg:block text-right"
            style={{ animation: 'fadeIn 1s ease 0.5s forwards', opacity: 0 }}
          >
            <p className="font-mono text-xs text-[#6B6B6B] tracking-[0.15em] uppercase">Est. 2019</p>
            <div className="w-16 h-px bg-[#C9A84C]/40 ml-auto mt-2" />
          </div>
        </div>
      </section>

      {/* Stats */}
      <div ref={statsSection.ref}>
        <section className={`bg-[#1A1A1A] py-16 transition-all duration-700 ${statsSection.inView ? 'opacity-100' : 'opacity-0 translate-y-8'}`}>
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, i) => (
                <div key={i} className="text-center">
                  <p className="font-display text-4xl md:text-5xl font-semibold text-[#C9A84C]">{stat.value}</p>
                  <p className="font-mono text-xs text-[#6B6B6B] tracking-[0.15em] uppercase mt-2">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* Services */}
      <div ref={servicesSection.ref}>
        <section className="py-28 max-w-7xl mx-auto px-6 lg:px-10">
          <div className={`transition-all duration-700 ${servicesSection.inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-px bg-[#C9A84C]" />
              <span className="font-mono text-xs text-[#C9A84C] tracking-[0.2em] uppercase">What We Do</span>
            </div>
            <h2 className="font-display text-4xl md:text-6xl font-semibold text-[#1A1A1A] mb-16 max-w-xl leading-tight">
              Services built for distinction.
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-[#1A1A1A]/10">
              {services.map((svc, i) => (
                <div
                  key={i}
                  className="p-10 border-r border-b border-[#1A1A1A]/10 last:border-r-0 hover:bg-[#1A1A1A] group transition-all duration-500 cursor-default"
                  style={{ transitionDelay: `${i * 80}ms` }}
                >
                  <div className="w-10 h-10 bg-[#C9A84C]/10 group-hover:bg-[#C9A84C]/20 flex items-center justify-center mb-6 transition-colors">
                    <svc.icon size={18} className="text-[#C9A84C]" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-[#1A1A1A] group-hover:text-[#F5F0E8] mb-3 transition-colors">
                    {svc.title}
                  </h3>
                  <p className="text-[#6B6B6B] group-hover:text-[#6B6B6B] text-sm leading-relaxed font-light">
                    {svc.desc}
                  </p>
                  <div className="mt-8 flex items-center gap-2 text-[#C9A84C] text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span>Learn more</span>
                    <ArrowRight size={14} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* CTA Banner */}
      <div ref={ctaSection.ref}>
        <section
          className={`bg-[#C9A84C] py-20 transition-all duration-700 ${ctaSection.inView ? 'opacity-100' : 'opacity-0 translate-y-8'}`}
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <h2 className="font-display text-4xl md:text-5xl font-semibold text-[#1A1A1A] leading-tight max-w-lg">
              Ready to build something remarkable?
            </h2>
            <Link
              to="/contact"
              className="shrink-0 inline-flex items-center gap-3 bg-[#1A1A1A] text-[#F5F0E8] px-8 py-4 text-sm font-medium tracking-wide hover:bg-[#F5F0E8] hover:text-[#1A1A1A] transition-all duration-300 group"
            >
              Let's Talk
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
