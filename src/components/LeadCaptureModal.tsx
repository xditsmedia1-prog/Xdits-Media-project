import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { X, ArrowRight, Lock, CheckCircle2, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CONFIG } from '../config';

const SESSION_STORAGE_KEY = 'xdits_scale_modal_seen_v1';
const POPUP_DELAY_MS = 15000; // 15 seconds of browsing

export default function LeadCaptureModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [socialLink, setSocialLink] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    // Do not trigger if already shown in this session or if user is on the Contact page
    const alreadySeen = sessionStorage.getItem(SESSION_STORAGE_KEY);
    if (alreadySeen || location.pathname === '/contact') {
      return;
    }

    const timer = setTimeout(() => {
      const seenNow = sessionStorage.getItem(SESSION_STORAGE_KEY);
      if (!seenNow && window.location.pathname !== '/contact') {
        setIsOpen(true);
        sessionStorage.setItem(SESSION_STORAGE_KEY, 'true');
      }
    }, POPUP_DELAY_MS);

    return () => clearTimeout(timer);
  }, [location.pathname]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const handleClose = () => {
    setIsOpen(false);
    sessionStorage.setItem(SESSION_STORAGE_KEY, 'true');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const formData = new FormData();
      formData.append('name', name);
      formData.append('email', email);
      formData.append('phone', phone);
      formData.append('social_or_website', socialLink || 'Not provided');
      formData.append('source', 'Ready to Scale Popup Modal');
      formData.append('_subject', `Quick Call Request: ${name}`);

      await fetch(`https://formspree.io/f/${CONFIG.contact.formspreeId}`, {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' },
      }).catch(() => {});
    } finally {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }
  };

  const handleGoToCalendar = () => {
    setIsOpen(false);
    navigate('/contact');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={handleClose}
          className="fixed inset-0 z-[120] flex items-center justify-center bg-black/75 backdrop-blur-md p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[400px] rounded-[28px] bg-[#120e1e] border border-violet-500/35 p-7 sm:p-8 shadow-[0_0_70px_rgba(139,92,246,0.3)] text-center overflow-hidden"
          >
            {/* Top-Right Close Button */}
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close popup"
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-zinc-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X size={15} />
            </button>

            {isSubmitted ? (
              <div className="py-4">
                <div className="w-14 h-14 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 size={30} />
                </div>
                <h3 className="text-2xl font-extrabold text-white mb-2">
                  Request Received!
                </h3>
                <p className="text-xs sm:text-sm text-zinc-300 mb-6 leading-relaxed">
                  Thanks, {name.split(' ')[0]}! Our team will reach out shortly.
                  Want to lock in an exact calendar time slot right now?
                </p>
                <button
                  type="button"
                  onClick={handleGoToCalendar}
                  className="w-full py-3.5 px-5 rounded-xl bg-gradient-to-r from-violet-500 to-fuchsia-500 hover:from-violet-400 hover:to-fuchsia-400 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer mb-3"
                >
                  <Calendar size={16} />
                  <span>Pick Date & Get Calendar Invite</span>
                </button>
                <button
                  type="button"
                  onClick={handleClose}
                  className="text-xs text-zinc-400 hover:text-white transition-colors"
                >
                  Continue exploring site
                </button>
              </div>
            ) : (
              <>
                <h3 className="text-2xl sm:text-[26px] font-extrabold text-white tracking-tight mb-1.5">
                  Ready to{' '}
                  <span className="bg-clip-text text-transparent bg-gradient-to-r from-fuchsia-400 to-violet-400">
                    Scale?
                  </span>
                </h3>
                <p className="text-xs sm:text-sm text-zinc-300 mb-6">
                  Request a call and we&apos;ll get back to you.
                </p>

                <form onSubmit={handleSubmit} className="space-y-3.5 text-left">
                  <div>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your Name"
                      aria-label="Your Name"
                      className="w-full bg-white text-zinc-900 placeholder-zinc-400 rounded-xl px-4 py-3.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-fuchsia-400 transition-shadow"
                    />
                  </div>

                  <div>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Email Address"
                      aria-label="Email Address"
                      className="w-full bg-white text-zinc-900 placeholder-zinc-400 rounded-xl px-4 py-3.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-fuchsia-400 transition-shadow"
                    />
                  </div>

                  <div>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Phone / WhatsApp Number"
                      aria-label="Phone or WhatsApp Number"
                      className="w-full bg-white text-zinc-900 placeholder-zinc-400 rounded-xl px-4 py-3.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-fuchsia-400 transition-shadow"
                    />
                  </div>

                  <div>
                    <input
                      type="text"
                      value={socialLink}
                      onChange={(e) => setSocialLink(e.target.value)}
                      placeholder="Website / Social Link (Optional)"
                      aria-label="Website or Social Link"
                      className="w-full bg-white text-zinc-900 placeholder-zinc-400 rounded-xl px-4 py-3.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-fuchsia-400 transition-shadow"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-fuchsia-500 to-violet-500 hover:from-fuchsia-400 hover:to-violet-400 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(217,70,239,0.4)] transition-all cursor-pointer mt-2"
                  >
                    <span>{isSubmitting ? 'Sending...' : 'Request a Call'}</span>
                    <ArrowRight size={16} />
                  </button>
                </form>

                <div className="mt-4 flex items-center justify-center gap-1.5 text-[11px] text-zinc-400">
                  <Lock size={12} className="text-amber-400 shrink-0" />
                  <span>Your information is secure and will never be shared.</span>
                </div>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
