import { useEffect, useRef, useState } from 'react';
import { CheckCircle } from 'lucide-react';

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

const values = [
  { title: 'Intentional Design', desc: 'Every pixel serves a purpose. We obsess over the details so your audience doesn\'t have to think about them.' },
  { title: 'Clear Communication', desc: 'No jargon, no fluff. We speak plainly and deliver what we promise, on time.' },
  { title: 'Long-term Thinking', desc: 'We build for the future, creating scalable systems that grow with your brand.' },
  { title: 'Craft Above All', desc: 'Speed is a feature, but never at the cost of quality. Our standard is excellence.' },
];

const team = [
  { name: 'Arjun Mehta', role: 'Founder & Creative Director', initials: 'AM' },
  { name: 'Priya Nair', role: 'Lead Designer', initials: 'PN' },
  { name: 'Rohan Das', role: 'Development Lead', initials: 'RD' },
];

export default function About() {
  const section1 = useInView();
  const section2 = useInView();
  const section3 = useInView();

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="py-28 max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-12 h-px bg-[#C9A84C]" />
          <span className="font-mono text-xs text-[#C9A84C] tracking-[0.2em] uppercase">Our Story</span>
        </div>
        <h1
          className="font-display text-5xl md:text-7xl font-semibold text-[#1A1A1A] leading-tight mb-8 max-w-3xl"
          style={{ animation: 'fadeUp 0.8s ease forwards' }}
        >
          Built on craft,
          <br />
          driven by <em className="text-[#C9A84C]">purpose.</em>
        </h1>
        <p className="text-[#6B6B6B] text-lg font-light leading-relaxed max-w-2xl" style={{ animation: 'fadeUp 0.8s ease 0.1s forwards', opacity: 0 }}>
          PrimeCraft was founded with a single belief: that design is not decoration — it is communication. We started as a small team of creatives who believed every brand deserves to look as good as the best in the world.
        </p>
      </section>

      {/* Values */}
      <div ref={section1.ref}>
        <section className={`py-20 bg-[#1A1A1A] transition-all duration-700 ${section1.inView ? 'opacity-100' : 'opacity-0 translate-y-8'}`}>
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-px bg-[#C9A84C]" />
              <span className="font-mono text-xs text-[#C9A84C] tracking-[0.2em] uppercase">Our Values</span>
            </div>
            <h2 className="font-display text-4xl font-semibold text-[#F5F0E8] mb-14">What we stand for.</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {values.map((v, i) => (
                <div key={i} className="flex gap-4" style={{ transitionDelay: `${i * 80}ms` }}>
                  <CheckCircle size={20} className="text-[#C9A84C] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-display text-lg font-semibold text-[#F5F0E8] mb-2">{v.title}</h3>
                    <p className="text-[#6B6B6B] text-sm font-light leading-relaxed">{v.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* Team */}
      <div ref={section2.ref}>
        <section className={`py-28 max-w-7xl mx-auto px-6 lg:px-10 transition-all duration-700 ${section2.inView ? 'opacity-100' : 'opacity-0 translate-y-8'}`}>
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-px bg-[#C9A84C]" />
            <span className="font-mono text-xs text-[#C9A84C] tracking-[0.2em] uppercase">The Team</span>
          </div>
          <h2 className="font-display text-4xl font-semibold text-[#1A1A1A] mb-14">People behind the work.</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, i) => (
              <div key={i} className="group">
                <div className="aspect-[4/3] bg-[#1A1A1A] flex items-center justify-center mb-5 relative overflow-hidden">
                  <span className="font-display text-5xl font-semibold text-[#C9A84C] group-hover:scale-110 transition-transform duration-500">
                    {member.initials}
                  </span>
                  <div className="absolute inset-0 bg-[#C9A84C]/5 group-hover:bg-[#C9A84C]/10 transition-colors duration-500" />
                </div>
                <h3 className="font-display text-xl font-semibold text-[#1A1A1A]">{member.name}</h3>
                <p className="font-mono text-xs text-[#C9A84C] tracking-[0.1em] uppercase mt-1">{member.role}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Quote */}
      <div ref={section3.ref}>
        <section className={`bg-[#C9A84C] py-20 transition-all duration-700 ${section3.inView ? 'opacity-100' : 'opacity-0 translate-y-8'}`}>
          <div className="max-w-7xl mx-auto px-6 lg:px-10 text-center">
            <p className="font-display text-3xl md:text-5xl font-semibold text-[#1A1A1A] leading-tight max-w-3xl mx-auto">
              "Design is the silent ambassador of your brand."
            </p>
            <p className="font-mono text-xs text-[#1A1A1A]/60 tracking-[0.2em] uppercase mt-6">— Paul Rand</p>
          </div>
        </section>
      </div>
    </div>
  );
}
