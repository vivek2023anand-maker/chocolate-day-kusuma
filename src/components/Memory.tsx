import { motion } from 'framer-motion';

const memories = [
  {
    id: 1,
    image: '/memory1.JPG',
    caption: 'That was just a trip… but for me, it was the beginning of our story.',
  },
  {
    id: 2,
    image: '/memory2.jpeg',
    caption: 'First Diwali at our home… and I knew I wanted every festival with you.',
  },
  {
    id: 3,
    image: '/memory3.JPG',
    caption: 'Every candle reminds me how you light up my life.',
  },
];

function Memory() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section className="relative py-20 md:py-32 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 md:mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-bold text-chocolate-dark mb-4">
            Sweet Moments With You
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-gold via-soft-pink to-gold mx-auto rounded-full"></div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8"
        >
          {memories.map((memory, index) => (
            <motion.div
              key={memory.id}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-2xl shadow-romantic border-2 border-soft-pink border-opacity-20 h-80">
                <motion.img
                  src={memory.image}
                  alt={memory.caption}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                />

                <div className="absolute inset-0 bg-gradient-to-t from-chocolate-dark via-transparent to-transparent opacity-0 group-hover:opacity-90 transition-opacity duration-300 flex flex-col items-center justify-end p-6">
                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    className="text-cream text-center text-lg md:text-base font-serif"
                  >
                    {memory.caption}
                  </motion.p>
                </div>

                <div className="absolute -top-2 -left-2 w-4 h-4 bg-gold rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute -top-2 -right-2 w-4 h-4 bg-gold rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ transitionDelay: '0.1s' }}></div>
                <div className="absolute -bottom-2 -left-2 w-4 h-4 bg-gold rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ transitionDelay: '0.2s' }}></div>
                <div className="absolute -bottom-2 -right-2 w-4 h-4 bg-gold rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ transitionDelay: '0.3s' }}></div>
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                className="mt-4 text-center"
              >
                <div className="text-2xl">
                  <span className="inline-block animate-pulse">💕</span>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default Memory;
