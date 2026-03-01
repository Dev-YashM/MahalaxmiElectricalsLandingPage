import { motion } from 'framer-motion';
import { PhoneIcon, ChatIcon, AppIcon, LocationIcon } from '../ui/Icons';

const MAPS_URL = 'https://maps.app.goo.gl/s1vD2jEtimbbThFN7';

export default function Contact() {
  return (
    <section id="contact" className="section-padding bg-palette-cream">
      <div className="container-narrow">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-palette-navy">
            Get in <span className="text-palette-dusty">Touch</span>
          </h2>
          <p className="mt-4 text-palette-navy/80">
            Call us, WhatsApp, or visit – we’re here to help with coolers and electricals.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-6"
        >
          <a
            href="tel:+919657678961"
            className="flex items-center gap-3 px-8 py-4 rounded-xl bg-palette-navy text-palette-cream font-semibold hover:bg-palette-navy-dark transition-colors shadow-lg"
          >
            <PhoneIcon className="w-6 h-6 flex-shrink-0" />
            Call Now
          </a>
          <a
            href="https://wa.me/919657678961"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-8 py-4 rounded-xl bg-green-500 text-white font-semibold hover:bg-green-600 transition-colors shadow-lg"
          >
            <ChatIcon className="w-6 h-6 flex-shrink-0" />
            WhatsApp
          </a>
          <a
            href="#app"
            className="flex items-center gap-3 px-8 py-4 rounded-xl bg-palette-dusty text-palette-cream font-semibold hover:bg-palette-navy transition-colors shadow-lg"
          >
            <AppIcon className="w-6 h-6 flex-shrink-0" />
            Download App
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 text-center text-palette-navy/80"
        >
          <p><strong>Mahalaxmi Electricals</strong></p>
          <p className="mt-1">
            <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-palette-dusty hover:underline">
              <LocationIcon className="w-5 h-5 flex-shrink-0" /> Yavatmal, Maharashtra- 445001
            </a>
          </p>
          <p className="mt-2">
            <a href="mailto:mahalaxmielectricals.ytl@gmail.com" className="text-palette-dusty hover:underline">
              mahalaxmielectricals.ytl@gmail.com
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
