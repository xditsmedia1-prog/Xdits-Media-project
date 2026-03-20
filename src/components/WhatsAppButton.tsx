import { motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';
import { CONFIG } from '../config';

export default function WhatsAppButton() {
  const whatsappUrl = `https://wa.me/${CONFIG.contact.whatsapp.replace(/[^0-9]/g, '')}`;

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-8 right-8 z-50 p-4 bg-[#25D366] text-white rounded-full shadow-2xl flex items-center justify-center group overflow-hidden"
      title="Chat on WhatsApp"
    >
      <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
      <MessageCircle size={32} className="relative z-10" />
      
      {/* Tooltip */}
      <span className="absolute right-full mr-4 px-4 py-2 bg-secondary-bg border border-white/10 rounded-xl text-sm font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
        Chat with us
      </span>
    </motion.a>
  );
}
