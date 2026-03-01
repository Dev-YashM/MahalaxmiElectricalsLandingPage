import { motion } from 'framer-motion';
import { PhoneIcon, EmailIcon, LocationIcon } from '../ui/Icons';

const MAPS_URL = 'https://maps.app.goo.gl/s1vD2jEtimbbThFN7';

const footerLinks = {
  Quick: [
    { name: 'Rent a Cooler', href: '#rentals' },
    { name: 'Buy a Cooler', href: '#sales' },
    { name: 'Download App', href: '#app' },
    { name: 'Contact', href: '#contact' },
  ],
  Services: [
    { name: 'Cooler Rentals', href: '#rentals' },
    { name: 'Cooler Sales', href: '#sales' },
    { name: 'Electrical Repair', href: '#services' },
    { name: 'Components', href: '#services' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-palette-navy text-palette-beige-light">
      <div className="container-narrow section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-1"
          >
            <img
              src="/logos/footerLogo.png"
              alt="Mahalaxmi Electricals"
              className="h-14 w-auto object-contain object-left"
            />
            <p className="mt-4 text-sm text-palette-beige-light/90">
              Your trusted partner for air cooler rentals, sales, and electrical services. Affordable prices, fast delivery.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h4 className="font-semibold text-palette-cream mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {footerLinks.Quick.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="hover:text-palette-beige transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h4 className="font-semibold text-palette-cream mb-4">Services</h4>
            <ul className="space-y-2">
              {footerLinks.Services.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="hover:text-palette-beige transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h4 className="font-semibold text-palette-cream mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="tel:+919657678961" className="flex items-center gap-2 hover:text-palette-beige">
                  <PhoneIcon className="w-5 h-5 text-palette-beige" /> +91 96576 78961
                </a>
              </li>
              <li>
                <a href="mailto:mahalaxmielectricals.ytl@gmail.com" className="flex items-center gap-2 hover:text-palette-beige">
                  <EmailIcon className="w-5 h-5 text-palette-beige" /> mahalaxmielectricals.ytl@gmail.com
                </a>
              </li>
              <li>
                <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-palette-beige text-palette-beige-light/80 transition-colors">
                  <LocationIcon className="w-5 h-5 text-palette-beige" /> Yavatmal, Maharashtra- 445001
                </a>
              </li>
            </ul>
          </motion.div>
        </div>

        <div className="mt-12 pt-8 border-t border-palette-dusty/30 text-center text-sm text-palette-beige-light/70">
          © {new Date().getFullYear()} Mahalaxmi Electricals. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
