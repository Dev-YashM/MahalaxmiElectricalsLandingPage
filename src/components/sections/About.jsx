import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id="about" className="section-padding bg-palette-cream">
      <div className="container-narrow">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <img
            src="/logos/fullNameLogo.png"
            alt="Mahalaxmi Electricals"
            className="h-20 sm:h-24 w-auto object-contain mx-auto mb-8"
          />
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-palette-navy">
            About <span className="text-palette-dusty">Mahalaxmi</span>{' '}
            <span className="text-palette-navy">Electricals</span>
          </h2>
          <p className="mt-4 text-palette-navy/80 text-lg">
            We are your trusted local partner for staying cool and keeping your electricals in top shape.
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-12 items-center"
        >
          <div>
            <p className="text-palette-navy/80 leading-relaxed">
              <strong className="text-palette-navy">Mahalaxmi Electricals</strong> focuses on{' '}
              <strong className="text-palette-dusty">renting and selling air coolers</strong> at very affordable prices, so you can enjoy a comfortable summer without high costs.
            </p>
            <p className="mt-4 text-palette-navy/80 leading-relaxed">
              We also offer <strong className="text-palette-navy">electrical repair services</strong> and sell household electrical components. Quality service and customer satisfaction are at the heart of what we do.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {['Cooler Rentals', 'Cooler Sales', 'Electrical Repair', 'Components'].map((item, i) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-4 rounded-xl bg-palette-beige-light border border-palette-dusty/20 text-center font-medium text-palette-navy"
              >
                {item}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
