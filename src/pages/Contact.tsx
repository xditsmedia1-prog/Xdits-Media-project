import { motion } from 'motion/react';
import { Mail, MessageSquare, Instagram, MapPin, Send, Linkedin } from 'lucide-react';
import { CONFIG } from '../config';

export default function Contact() {
  return (
    <div className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h1 className="text-5xl md:text-6xl font-black mb-6">Get In Touch</h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
          Ready to elevate your content? Let's discuss your next project.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-16">
        {/* Contact Info */}
        <div>
          <h2 className="text-3xl font-bold mb-8">Let's Create Something Amazing</h2>
          <p className="text-gray-400 text-lg mb-12 leading-relaxed">
            Whether you have a specific project in mind or just want to explore how we can help your brand grow, we're here to talk.
          </p>

          <div className="space-y-8">
            {[
              {
                icon: <Mail className="text-accent-purple" size={24} />,
                label: 'EMAIL',
                value: CONFIG.contact.email,
                href: `mailto:${CONFIG.contact.email}`
              },
              {
                icon: <MessageSquare className="text-accent-blue" size={24} />,
                label: 'WHATSAPP',
                value: CONFIG.contact.whatsapp,
                href: `https://wa.me/${CONFIG.contact.whatsapp.replace(/[^0-9]/g, '')}`
              },
              {
                icon: <Instagram className="text-neon-purple" size={24} />,
                label: 'INSTAGRAM',
                value: '@xditsmedia',
                href: CONFIG.contact.instagram
              },
              {
                icon: <Linkedin className="text-blue-500" size={24} />,
                label: 'LINKEDIN',
                value: 'Xdits Media',
                href: CONFIG.contact.linkedin
              },
              {
                icon: <MapPin className="text-gray-400" size={24} />,
                label: 'LOCATION',
                value: CONFIG.contact.location,
              },
            ].map((method, idx) => (
              <a 
                key={idx} 
                href={method.href}
                target={method.href?.startsWith('http') ? "_blank" : undefined}
                rel={method.href?.startsWith('http') ? "noopener noreferrer" : undefined}
                className={`flex items-start space-x-6 group ${method.href ? 'cursor-pointer' : 'cursor-default'}`}
              >
                <div className="p-4 bg-secondary-bg rounded-2xl border border-white/5 group-hover:border-accent-purple/50 transition-colors">
                  {method.icon}
                </div>
                <div>
                  <div className="text-xs font-bold tracking-widest text-gray-500 mb-1 uppercase">
                    {method.label}
                  </div>
                  <div className="text-xl font-medium text-white group-hover:text-accent-purple transition-colors">{method.value}</div>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="p-8 md:p-10 bg-secondary-bg rounded-[40px] border border-white/5 shadow-2xl"
        >
          <form action={`https://formspree.io/f/${CONFIG.contact.formspreeId}`} method="POST" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-gray-400 mb-2 uppercase tracking-wider">Name</label>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="Your Name"
                  className="w-full bg-primary-bg border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-accent-purple transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-400 mb-2 uppercase tracking-wider">Email</label>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="Your Email"
                  className="w-full bg-primary-bg border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-accent-purple transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-400 mb-2 uppercase tracking-wider">Phone (Optional)</label>
              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                className="w-full bg-primary-bg border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-accent-purple transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-400 mb-2 uppercase tracking-wider">Select Service</label>
              <select
                name="service"
                required
                className="w-full bg-primary-bg border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-accent-purple transition-colors appearance-none"
              >
                <option value="">Choose a service...</option>
                <option value="Podcast Management">Podcast Management</option>
                <option value="Short Form Growth">Short Form Growth</option>
                <option value="Brand Identity">Brand Identity</option>
                <option value="Paid Acquisition">Paid Acquisition</option>
                <option value="Long Form Strategy">Long Form Strategy</option>
                <option value="Full-Service Management">Full-Service Management</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-400 mb-2 uppercase tracking-wider">Project Details</label>
              <textarea
                name="message"
                required
                placeholder="Tell us about your project..."
                rows={4}
                className="w-full bg-primary-bg border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-accent-purple transition-colors resize-none"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full py-5 bg-accent-purple rounded-2xl font-bold text-lg flex items-center justify-center space-x-3 hover:scale-[1.02] transition-transform purple-glow"
            >
              <span>Send Message</span>
              <Send size={20} />
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
