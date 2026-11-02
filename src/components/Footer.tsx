import { Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CONFIG, CORE_SERVICES } from '../config';

export default function Footer() {
  return (
    <footer className="bg-[#09090b] border-t border-zinc-800/80 py-16 text-zinc-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-zinc-800/80">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <Link to="/" className="inline-flex items-center gap-2 mb-4">
              {CONFIG.logoImage ? (
                <img
                  src={CONFIG.logoImage}
                  alt={CONFIG.companyName}
                  className="h-9 w-auto"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <span className="text-2xl font-extrabold text-white tracking-tight">
                  {CONFIG.logoText}
                </span>
              )}
            </Link>
            <p className="text-sm text-zinc-400 max-w-sm mb-6 leading-relaxed">
              Done-For-You Personal Branding Agency for founders and creators.
              We handle content research, strategy, scripting, graphic design,
              video editing, and daily social media management.
            </p>
            <div className="flex items-center gap-4">
              <a
                href={CONFIG.contact.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="p-2.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700 transition-colors"
              >
                <Instagram size={18} />
              </a>
              <a
                href={CONFIG.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="p-2.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700 transition-colors"
              >
                <Linkedin size={18} />
              </a>
              <a
                href={`mailto:${CONFIG.contact.email}`}
                aria-label="Email"
                className="p-2.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700 transition-colors"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* Services Column */}
          <div className="md:col-span-4">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">
              Done-For-You Services
            </h4>
            <ul className="space-y-2.5 text-sm">
              {CORE_SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    to="/services"
                    className="hover:text-white transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">
              Contact
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2.5">
                <MapPin size={16} className="text-violet-400 shrink-0" />
                <span>{CONFIG.contact.location}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={16} className="text-violet-400 shrink-0" />
                <span>{CONFIG.contact.whatsapp}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail size={16} className="text-violet-400 shrink-0" />
                <span>{CONFIG.contact.email}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>
            &copy; {new Date().getFullYear()} {CONFIG.companyName}. All rights
            reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/portfolio" className="hover:text-zinc-300 transition-colors">
              Portfolio
            </Link>
            <Link to="/services" className="hover:text-zinc-300 transition-colors">
              Services
            </Link>
            <Link to="/calculator" className="hover:text-zinc-300 transition-colors">
              Growth Calculator
            </Link>
            <Link to="/about" className="hover:text-zinc-300 transition-colors">
              About
            </Link>
            <Link to="/contact" className="hover:text-zinc-300 transition-colors">
              Book a Call
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
