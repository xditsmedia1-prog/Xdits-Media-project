import { Instagram, Youtube, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { CONFIG } from '../config';

export default function Footer() {
  return (
    <footer className="bg-secondary-bg/80 backdrop-blur-md border-t border-white/5 py-20 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-1/2 bg-accent-purple/5 blur-[120px] -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-2">
            <Link to="/" className="flex items-center space-x-2 mb-6">
              {CONFIG.logoImage ? (
                <img src={CONFIG.logoImage} alt={CONFIG.companyName} className="h-10 w-auto" referrerPolicy="no-referrer" />
              ) : (
                <span className="text-3xl font-black text-gradient-purple tracking-tighter">{CONFIG.logoText}</span>
              )}
            </Link>
            <p className="text-gray-400 max-w-md mb-8 text-lg leading-relaxed">
              Elite post production studio for high growth creators and brands. We don't just edit; we engineer viral success.
            </p>
            <div className="flex space-x-6">
              {[
                { icon: <Instagram size={24} />, href: CONFIG.contact.instagram },
                { icon: <Youtube size={24} />, href: '#' },
                { icon: <Linkedin size={24} />, href: CONFIG.contact.linkedin },
                { icon: <Mail size={24} />, href: `mailto:${CONFIG.contact.email}` },
              ].map((social, i) => (
                <motion.a
                  key={i}
                  href={social.href}
                  whileHover={{ y: -5, color: '#A855F7' }}
                  className="text-gray-400 transition-colors"
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-white uppercase tracking-widest">Quick Links</h4>
            <ul className="space-y-4">
              {['Home', 'Portfolio', 'Services', 'About', 'Contact'].map((item) => (
                <li key={item}>
                  <Link 
                    to={item === 'Home' ? '/' : `/${item.toLowerCase()}`} 
                    className="text-gray-400 hover:text-accent-purple transition-colors flex items-center group"
                  >
                    <div className="w-1.5 h-1.5 bg-accent-purple rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-white uppercase tracking-widest">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-center text-gray-400">
                <MapPin size={18} className="mr-3 text-accent-purple" />
                <span>{CONFIG.contact.location}</span>
              </li>
              <li className="flex items-center text-gray-400">
                <Phone size={18} className="mr-3 text-accent-purple" />
                <span>{CONFIG.contact.whatsapp}</span>
              </li>
              <li className="flex items-center text-gray-400">
                <Mail size={18} className="mr-3 text-accent-purple" />
                <span>{CONFIG.contact.email}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col space-y-2">
            <p className="text-sm text-gray-500">
              &copy; {new Date().getFullYear()} Xdits Media. All rights reserved.
            </p>
            <button 
              onClick={() => {
                if ('serviceWorker' in navigator) {
                  navigator.serviceWorker.getRegistrations().then((registrations) => {
                    for (const registration of registrations) {
                      registration.unregister();
                    }
                  });
                }
                window.location.reload();
              }}
              className="text-[10px] uppercase tracking-widest text-gray-600 hover:text-accent-purple transition-colors text-left"
            >
              Refresh App / Clear Cache
            </button>
          </div>
          <div className="flex space-x-8 text-sm text-gray-500">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
