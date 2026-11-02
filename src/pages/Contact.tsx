import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Mail, MessageSquare, Instagram, MapPin, Send, Linkedin } from 'lucide-react';
import { CONFIG, CORE_SERVICES } from '../config';

export default function Contact() {
  const [searchParams] = useSearchParams();
  const [messageText, setMessageText] = useState('');

  useEffect(() => {
    const followers = searchParams.get('followers');
    const goal = searchParams.get('goal');
    const views = searchParams.get('views');

    if (followers || goal) {
      const formattedFollowers = followers
        ? Number(followers).toLocaleString()
        : '';
      setMessageText(
        `Hi Xdits Media team — I used the Personal Brand Potential Calculator.\n• Current Audience: ~${formattedFollowers} followers\n• 90-Day Goal: ${goal || 'Inbound Clients & Leads'}\n• Projected 90-Day Views: ${views || '150K+'}+\n\nI'd love to book a free strategy call to discuss my 90-day roadmap.`
      );
    }
  }, [searchParams]);

  return (
    <div className="min-h-screen bg-[#09090b] text-white pt-28 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-3xl mb-14">
          <p className="text-xs font-semibold uppercase tracking-widest text-violet-400 mb-3">
            Book Your Strategy Call
          </p>
          <h1
            className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white mb-4"
            style={{ textWrap: 'balance' }}
          >
            Let&apos;s map out your personal brand strategy.
          </h1>
          <p className="text-base sm:text-lg text-zinc-400 leading-relaxed">
            Fill out the quick form below or message us directly on WhatsApp. We
            will review your current channels and get back to you within 24
            hours to schedule your free strategy call.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-7 rounded-2xl bg-zinc-900/50 border border-zinc-800/90">
              <h2 className="text-xl font-bold text-white mb-2">
                Direct Contact
              </h2>
              <p className="text-sm text-zinc-400 mb-6 leading-relaxed">
                Prefer a quick chat? Reach out directly via WhatsApp or email.
              </p>

              <div className="space-y-4">
                {[
                  {
                    icon: <MessageSquare className="text-violet-400" size={20} />,
                    label: 'WhatsApp',
                    value: CONFIG.contact.whatsapp,
                    href: `https://wa.me/${CONFIG.contact.whatsapp.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
                      "Hi Xdits Media! I'd like to book a free personal branding strategy call."
                    )}`,
                  },
                  {
                    icon: <Mail className="text-amber-300" size={20} />,
                    label: 'Email',
                    value: CONFIG.contact.email,
                    href: `mailto:${CONFIG.contact.email}`,
                  },
                  {
                    icon: <Instagram className="text-violet-400" size={20} />,
                    label: 'Instagram',
                    value: '@xditsmedia',
                    href: CONFIG.contact.instagram,
                  },
                  {
                    icon: <Linkedin className="text-amber-300" size={20} />,
                    label: 'LinkedIn',
                    value: 'Xdits Media',
                    href: CONFIG.contact.linkedin,
                  },
                  {
                    icon: <MapPin className="text-zinc-400" size={20} />,
                    label: 'Location',
                    value: CONFIG.contact.location,
                  },
                ].map((method, idx) => (
                  <a
                    key={idx}
                    href={method.href}
                    target={method.href?.startsWith('http') ? '_blank' : undefined}
                    rel={
                      method.href?.startsWith('http')
                        ? 'noopener noreferrer'
                        : undefined
                    }
                    className={`flex items-center gap-4 p-3.5 rounded-xl bg-zinc-900/80 border border-zinc-800/80 hover:border-zinc-700 transition-colors ${
                      method.href ? 'cursor-pointer' : 'cursor-default'
                    }`}
                  >
                    <div className="w-10 h-10 rounded-lg bg-zinc-800 flex items-center justify-center shrink-0">
                      {method.icon}
                    </div>
                    <div>
                      <div className="text-xs font-medium text-zinc-400">
                        {method.label}
                      </div>
                      <div className="text-sm font-semibold text-white">
                        {method.value}
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Strategy Call Form */}
          <div className="lg:col-span-7 p-7 sm:p-10 rounded-2xl bg-zinc-900/60 border border-zinc-800/90">
            <form
              action={`https://formspree.io/f/${CONFIG.contact.formspreeId}`}
              method="POST"
              className="space-y-5"
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="e.g. Rohan Mehta"
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3.5 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-violet-500 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2">
                    Work Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="you@company.com"
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3.5 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-violet-500 transition-colors"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2">
                    WhatsApp / Phone
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="+1 or +91..."
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3.5 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-violet-500 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2">
                    What do you need help with?
                  </label>
                  <select
                    name="service"
                    required
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3.5 text-sm text-white focus:outline-none focus:border-violet-500 transition-colors"
                  >
                    <option value="Full Done-For-You Personal Branding">
                      Full Done-For-You Personal Branding (All 5 Services)
                    </option>
                    {CORE_SERVICES.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2">
                  Current Social Profile & Goals
                </label>
                <textarea
                  name="message"
                  required
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  placeholder="Share your Instagram, LinkedIn, or YouTube link and what you want to achieve in the next 90 days..."
                  rows={5}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3.5 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-violet-500 transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 px-6 bg-violet-600 hover:bg-violet-500 text-white rounded-xl font-semibold text-base flex items-center justify-center gap-2.5 shadow-[0_0_25px_rgba(139,92,246,0.3)] transition-all cursor-pointer"
              >
                <span>Request Free Strategy Call</span>
                <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
