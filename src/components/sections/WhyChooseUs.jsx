import { motion } from 'framer-motion';
import { MoneyIcon, TruckIcon, StarIcon } from '../ui/Icons';

const reasons = [
  {
    title: 'Affordable Pricing',
    description: 'We offer cooler rentals and sales at very competitive prices so everyone can stay cool.',
    Icon: MoneyIcon,
  },
  {
    title: 'Fast Delivery',
    description: 'Quick delivery and pickup. Get your cooler when you need it, where you need it.',
    Icon: TruckIcon,
  },
  {
    title: 'Trusted Service',
    description: 'Years of experience and happy customers. Your satisfaction is our priority.',
    Icon: StarIcon,
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="section-padding bg-palette-beige-light">
      <div className="container-narrow">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-palette-navy">
            Why <span className="text-palette-dusty">Choose</span> Us
          </h2>
          <p className="mt-4 text-palette-navy/80 text-lg">
            We make staying cool simple, affordable, and reliable.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {reasons.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="bg-palette-cream rounded-2xl p-8 shadow-card border border-palette-beige hover:border-palette-dusty/30 transition-colors text-center"
            >
              <span className="inline-flex items-center justify-center text-palette-dusty">
                <item.Icon />
              </span>
              <h3 className="font-display font-bold text-xl text-palette-navy mt-4">{item.title}</h3>
              <p className="mt-2 text-palette-navy/80">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
