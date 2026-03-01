import { motion } from 'framer-motion';

const testimonials = [
  {
    name: 'Ramesh K.',
    text: 'Rented a cooler for the whole summer. Very affordable and delivery was on time. Highly recommend Mahalaxmi Electricals!',
    rating: 5,
  },
  {
    name: 'Priya S.',
    text: 'Bought a cooler from them last year. Best price in town and the product is still running great. Will come back for sure.',
    rating: 5,
  },
  {
    name: 'Vikram M.',
    text: 'Got electrical repair done and also rented a cooler. Professional and pocket-friendly. Great service.',
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="section-padding bg-palette-beige-light">
      <div className="container-narrow">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-palette-navy">
            What Our <span className="text-palette-dusty">Customers</span> Say
          </h2>
          <p className="mt-4 text-palette-navy/80 text-lg">
            Real feedback from people who chose us for their cooler and electrical needs.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-palette-cream rounded-2xl p-6 shadow-card border border-palette-beige"
            >
              <div className="flex gap-1 text-palette-dusty mb-4">
                {Array.from({ length: item.rating }).map((_, j) => (
                  <span key={j}>★</span>
                ))}
              </div>
              <p className="text-palette-navy/90">"{item.text}"</p>
              <p className="mt-4 font-semibold text-palette-navy">{item.name}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
