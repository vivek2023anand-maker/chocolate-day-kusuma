import { motion } from "framer-motion";
import type { Variants } from "framer-motion";


const reasonsData = [
  {
    id: 1,
    title: "You love big chocolates…",
    subtitle: "but I love you even bigger.",
    emoji: "🍫",
  },
  {
    id: 2,
    title: "KitKat gives me a break…",
    subtitle: "but you give me peace.",
    emoji: "☕",
  },
  {
    id: 3,
    title: "You melt my heart",
    subtitle: "faster than Dairy Milk in sunlight.",
    emoji: "🌞",
  },
  {
    id: 4,
    title: "No chocolate is as addictive",
    subtitle: "as your smile.",
    emoji: "😊",
  },
  {
    id: 5,
    title: "If loving you was chocolate,",
    subtitle: "I'd choose the family pack.",
    emoji: "👨‍👩‍👧‍👦",
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1,
    },
  },
};

const cardVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1], // smooth premium easing
    },
  },
};

function Reasons() {
  return (
    <section className="relative py-20 md:py-32 px-4">
      <div className="max-w-6xl mx-auto">

        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="text-center mb-16 md:mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-bold text-chocolate-dark mb-4">
            Why You're Sweeter Than Chocolate
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-gold via-soft-pink to-gold mx-auto rounded-full"></div>
        </motion.div>

        {/* Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6"
        >
          {reasonsData.map((reason, index) => (
            <motion.div
              key={reason.id}
              variants={cardVariants}
              whileHover={{
                y: -12,
                scale: 1.03,
                transition: { duration: 0.3 },
              }}
              className="group"
            >
              <div className="relative h-full bg-gradient-to-br from-cream via-white to-soft-pink 
                              rounded-2xl p-6 shadow-xl border border-soft-pink/30 
                              overflow-hidden transition-all duration-300 
                              hover:shadow-2xl hover:shadow-gold/30 cursor-pointer">

                {/* Soft Glow Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-gold to-soft-pink 
                                opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>

                <div className="relative z-10 flex flex-col items-center justify-center text-center h-full">

                  {/* Emoji Animation */}
                  <motion.div
                    animate={{ scale: [1, 1.15, 1] }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="text-5xl mb-4"
                  >
                    {reason.emoji}
                  </motion.div>

                  {/* Title */}
                  <h3 className="text-lg font-bold text-chocolate-dark mb-2 leading-tight">
                    {reason.title}
                  </h3>

                  {/* Subtitle */}
                  <p className="text-sm text-chocolate-light leading-snug">
                    {reason.subtitle}
                  </p>

                  {/* Underline Animation */}
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    transition={{
                      duration: 0.6,
                      delay: 0.3 + index * 0.1,
                    }}
                    className="w-12 h-0.5 bg-gradient-to-r from-gold to-soft-pink mt-4 origin-left"
                  ></motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default Reasons;
