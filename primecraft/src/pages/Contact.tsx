import { useState, FormEvent } from 'react';
import { Send, CheckCircle, AlertCircle, Mail, Clock } from 'lucide-react';

type Status = 'idle' | 'loading' | 'success' | 'error';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setError('');

    // Validate
    if (!form.name || !form.email || !form.subject || !form.message) {
      setStatus('error');
      setError('Please fill in all required fields.');
      return;
    }

    try {
      // Using Formspree — replace YOUR_FORM_ID with your Formspree form ID
      // Sign up free at https://formspree.io to get a form ID
      const FORMSPREE_ENDPOINT = 'https://formspree.io/f/YOUR_FORM_ID';

      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone: form.phone,
          subject: form.subject,
          message: form.message,
        }),
      });

      if (response.ok) {
        setStatus('success');
        setForm({ name: '', email: '', phone: '', subject: '', message: '' });
      } else {
        throw new Error('Formspree error');
      }
    } catch {
      // Fallback: open mailto link if Formspree not configured
      const mailto = `mailto:primecraftwork@gmail.com?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone || 'N/A'}\n\nMessage:\n${form.message}`)}`;
      window.open(mailto, '_blank');
      setStatus('success');
    }
  };

  const subjects = [
    'Portfolio Website',
    'Brand Identity',
    'Digital Marketing',
    'Web Development',
    'SEO & Analytics',
    'Content Creation',
    'General Inquiry',
  ];

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="py-20 max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-12 h-px bg-[#C9A84C]" />
          <span className="font-mono text-xs text-[#C9A84C] tracking-[0.2em] uppercase">Get In Touch</span>
        </div>
        <h1
          className="font-display text-5xl md:text-7xl font-semibold text-[#1A1A1A] leading-tight mb-8"
          style={{ animation: 'fadeUp 0.8s ease forwards' }}
        >
          Let's build
          <br />
          <em className="text-[#C9A84C]">something great.</em>
        </h1>
      </section>

      {/* Content */}
      <section className="pb-28 max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
          {/* Info */}
          <div className="lg:col-span-2">
            <p className="text-[#6B6B6B] text-base font-light leading-relaxed mb-10">
              Whether you have a clear brief or just an idea, we'd love to hear from you. Fill in the form and we'll get back to you within 24 hours.
            </p>

            <div className="flex flex-col gap-6">
              <div className="flex items-start gap-4">
                <div className="w-9 h-9 bg-[#C9A84C]/10 flex items-center justify-center shrink-0">
                  <Mail size={16} className="text-[#C9A84C]" />
                </div>
                <div>
                  <p className="font-mono text-xs text-[#C9A84C] tracking-[0.15em] uppercase mb-1">Email</p>
                  <a href="mailto:primecraftwork@gmail.com" className="text-[#1A1A1A] text-sm hover:text-[#C9A84C] transition-colors">
                    primecraftwork@gmail.com
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-9 h-9 bg-[#C9A84C]/10 flex items-center justify-center shrink-0">
                  <Clock size={16} className="text-[#C9A84C]" />
                </div>
                <div>
                  <p className="font-mono text-xs text-[#C9A84C] tracking-[0.15em] uppercase mb-1">Response Time</p>
                  <p className="text-[#1A1A1A] text-sm">Within 24 hours, Mon–Fri</p>
                </div>
              </div>
            </div>

            {/* Decorative */}
            <div className="mt-16 border border-[#C9A84C]/20 p-6">
              <p className="font-mono text-xs text-[#C9A84C] tracking-[0.15em] uppercase mb-3">Response Guarantee</p>
              <p className="text-[#6B6B6B] text-sm font-light leading-relaxed">
                We respond to every enquiry within 24 business hours. If we don't, we'll give you 10% off your first project.
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            {status === 'success' ? (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <CheckCircle size={48} className="text-[#C9A84C] mb-4" />
                <h3 className="font-display text-2xl font-semibold text-[#1A1A1A] mb-2">Message Sent!</h3>
                <p className="text-[#6B6B6B] font-light">Thank you for reaching out. We'll be in touch within 24 hours.</p>
                <button
                  onClick={() => setStatus('idle')}
                  className="mt-8 text-sm text-[#C9A84C] border-b border-[#C9A84C]/30 hover:border-[#C9A84C] pb-0.5 transition-colors font-medium"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="font-mono text-xs text-[#6B6B6B] tracking-[0.15em] uppercase block mb-2">
                      Full Name <span className="text-[#C9A84C]">*</span>
                    </label>
                    <input
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Jane Smith"
                      required
                      className="w-full bg-white/50 border border-[#1A1A1A]/15 px-4 py-3 text-sm text-[#1A1A1A] placeholder-[#6B6B6B]/50 focus:outline-none focus:border-[#C9A84C] transition-colors font-light"
                    />
                  </div>
                  <div>
                    <label className="font-mono text-xs text-[#6B6B6B] tracking-[0.15em] uppercase block mb-2">
                      Email <span className="text-[#C9A84C]">*</span>
                    </label>
                    <input
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="jane@example.com"
                      required
                      className="w-full bg-white/50 border border-[#1A1A1A]/15 px-4 py-3 text-sm text-[#1A1A1A] placeholder-[#6B6B6B]/50 focus:outline-none focus:border-[#C9A84C] transition-colors font-light"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="font-mono text-xs text-[#6B6B6B] tracking-[0.15em] uppercase block mb-2">
                      Phone <span className="text-[#6B6B6B]/50">(optional)</span>
                    </label>
                    <input
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+91 9876543210"
                      className="w-full bg-white/50 border border-[#1A1A1A]/15 px-4 py-3 text-sm text-[#1A1A1A] placeholder-[#6B6B6B]/50 focus:outline-none focus:border-[#C9A84C] transition-colors font-light"
                    />
                  </div>
                  <div>
                    <label className="font-mono text-xs text-[#6B6B6B] tracking-[0.15em] uppercase block mb-2">
                      Service <span className="text-[#C9A84C]">*</span>
                    </label>
                    <select
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      required
                      className="w-full bg-white/50 border border-[#1A1A1A]/15 px-4 py-3 text-sm text-[#1A1A1A] focus:outline-none focus:border-[#C9A84C] transition-colors font-light appearance-none cursor-pointer"
                    >
                      <option value="">Select a service…</option>
                      {subjects.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="font-mono text-xs text-[#6B6B6B] tracking-[0.15em] uppercase block mb-2">
                    Message <span className="text-[#C9A84C]">*</span>
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us about your project, goals, and timeline…"
                    required
                    rows={6}
                    className="w-full bg-white/50 border border-[#1A1A1A]/15 px-4 py-3 text-sm text-[#1A1A1A] placeholder-[#6B6B6B]/50 focus:outline-none focus:border-[#C9A84C] transition-colors font-light resize-none"
                  />
                </div>

                {status === 'error' && (
                  <div className="flex items-center gap-2 text-red-500 text-sm">
                    <AlertCircle size={16} />
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="self-start inline-flex items-center gap-3 bg-[#1A1A1A] text-[#F5F0E8] px-8 py-4 text-sm font-medium tracking-wide hover:bg-[#C9A84C] hover:text-[#1A1A1A] transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed group"
                >
                  {status === 'loading' ? 'Sending…' : 'Send Message'}
                  <Send size={14} className="group-hover:translate-x-0.5 transition-transform" />
                </button>

                <p className="text-[#6B6B6B]/60 text-xs font-light font-mono">
                  * Required fields. Your information is never shared with third parties.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
