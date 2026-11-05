import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Mail, MessageSquare, Instagram, MapPin, Linkedin, Sparkles, ShieldCheck } from 'lucide-react';
import { CONFIG } from '../config';
import StrategyBookingScheduler from '../components/StrategyBookingScheduler';

export default function Contact() {
  const [searchParams] = useSearchParams();
  const [initialMessage, setInitialMessage] = useState('');
  const [initialService, setInitialService] = useState('Full Done-For-You Personal Branding');

  useEffect(() => {
    const followers = searchParams.get('followers');
    const goal = searchParams.get('goal');
    const views = searchParams.get('views');

    if (followers || goal) {
      const formattedFollowers = followers ? Number(followers).toLocaleString() : '';
      setInitialMessage(
        `Hi Xdits Media team — I calculated my brand potential:\n• Current Audience: ~${formattedFollowers} followers\n• 90-Day Goal: ${goal || 'Inbound Clients & Leads'}\n• Projected 90-Day Reach: ${views || '150K+'}+ views\n\nI'm ready to map out my 90-day strategy roadmap on this call.`
      );
    }

    const requestedService = searchParams.get('service');
    if (requestedService) {
      setInitialService(requestedService);
    }
  }, [searchParams]);

  return (
    <div className="min-h-screen bg-[#09090b] text-white pt-28 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Page Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-violet-600/10 border border-violet-500/20 text-violet-300 text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles size={13} className="text-amber-400" />
            <span>Interactive Calendar Scheduling</span>
          </div>

          <h1
            className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white mb-4"
            style={{ textWrap: 'balance' }}
          >
            Book your 1-on-1 strategy call.
          </h1>
          <p className="text-base sm:text-lg text-zinc-400 leading-relaxed">
            Select your preferred date, time slot, and local time zone below. Once confirmed, you will receive an instant Google Calendar and Apple / Outlook (.ics) calendar invite with meeting details.
          </p>
        </div>

        {/* ===================================================================
            CORE CALENDAR SCHEDULER COMPONENT (Date, Time, Timezone & Invite)
        =================================================================== */}
        <div className="mb-16">
          <StrategyBookingScheduler
            initialService={initialService}
            initialMessage={initialMessage}
          />
        </div>

        {/* ===================================================================
            DIRECT CONTACT & QUICK REACH-OUT BAR
        =================================================================== */}
        <div className="pt-12 border-t border-zinc-800/80">
          <div className="max-w-2xl mb-8">
            <h2 className="text-2xl font-bold text-white mb-2">
              Prefer a direct conversation?
            </h2>
            <p className="text-sm text-zinc-400 leading-relaxed">
              If you have an urgent inquiry or want to connect immediately, reach out to our senior team directly on WhatsApp or email.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {[
              {
                icon: <MessageSquare className="text-violet-400" size={20} />,
                label: 'WhatsApp Direct',
                value: CONFIG.contact.whatsapp,
                href: `https://wa.me/${CONFIG.contact.whatsapp.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
                  "Hi Xdits Media! I'd like to discuss a personal branding strategy call."
                )}`,
                action: 'Chat now →',
              },
              {
                icon: <Mail className="text-amber-300" size={20} />,
                label: 'Email Inquiries',
                value: CONFIG.contact.email,
                href: `mailto:${CONFIG.contact.email}`,
                action: 'Send email →',
              },
              {
                icon: <Instagram className="text-violet-400" size={20} />,
                label: 'Instagram DM',
                value: '@xditsmedia',
                href: CONFIG.contact.instagram,
                action: 'View profile →',
              },
              {
                icon: <Linkedin className="text-amber-300" size={20} />,
                label: 'LinkedIn Agency',
                value: 'Xdits Media',
                href: CONFIG.contact.linkedin,
                action: 'Connect on LinkedIn →',
              },
            ].map((method, idx) => (
              <a
                key={idx}
                href={method.href}
                target={method.href?.startsWith('http') ? '_blank' : undefined}
                rel={method.href?.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="p-5 rounded-2xl bg-zinc-900/40 border border-zinc-800/80 hover:border-zinc-700 hover:bg-zinc-900/70 transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-zinc-800/80 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                    {method.icon}
                  </div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-1">
                    {method.label}
                  </div>
                  <div className="text-sm font-bold text-white mb-3 truncate">
                    {method.value}
                  </div>
                </div>
                <div className="text-xs font-semibold text-violet-400 group-hover:text-violet-300 transition-colors">
                  {method.action}
                </div>
              </a>
            ))}
          </div>

          {/* Guarantee / Trust markers */}
          <div className="flex flex-wrap items-center gap-6 text-xs text-zinc-500 pt-4">
            <div className="flex items-center gap-2">
              <ShieldCheck size={16} className="text-emerald-400" />
              <span>100% Confidential Discovery Call</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
              <span>Zero-pitch, actionable 90-day content audit</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin size={15} className="text-zinc-400" />
              <span>Headquartered in {CONFIG.contact.location} (Serving global clients)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
