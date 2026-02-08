import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { X } from 'lucide-react';

const chocolates = [
  {
    id: 1,
    message: "Surprise! You are my favorite flavor of happiness.",
    position: "top-0 left-0 md:top-8 md:left-8",
  },
  {
    id: 2,
    message: "If I had to choose between KitKat and you… I'd still choose you.",
    position: "top-0 left-1/2 -translate-x-1/2 md:top-8 md:left-1/2 md:-translate-x-1/2",
  },
  {
    id: 3,
    message: "You + Me + Big KitKat = Perfect Date.",
    position: "top-0 right-0 md:top-8 md:right-8",
  },
  {
    id: 4,
    message: "I don't need a chocolate factory… I just need Kusuma.",
    position: "bottom-0 left-0 md:bottom-8 md:left-8",
  },
  {
    id: 5,
    message: "Every moment with you tastes sweeter than any chocolate.",
    position: "bottom-0 left-1/2 -translate-x-1/2 md:bottom-8 md:left-1/2 md:-translate-x-1/2",
  },
];

interface Chocolate {
  id: number;
  message: string;
  position: string;
}

function ChocolateBox() {
  const [selected, setSelected] = useState<Chocolate | null>(null);
  const [opened, setOpened] = useState<Set<number>>(new Set());

  const handleClick = (chocolate: Chocolate) => {
    setSelected(chocolate);
    setOpened(new Set(opened).add(chocolate.id));
  };

  const handleClose = () => {
    setSelected(null);
  };

  return (
    <section className="relative py-20 md:py-32 px-4 bg-gradient-to-b from-white via-cream to-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 md:mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-bold text-chocolate-dark mb-4">
            Pick Your Chocolate, Kusuma 🍫
          </h2>
          <p className="text-chocolate-light text-lg mb-2">Click on each chocolate to unwrap a sweet message</p>
          <div className="w-24 h-1 bg-gradient-to-r from-gold via-soft-pink to-gold mx-auto rounded-full"></div>
        </motion.div>

        <div className="relative h-96 md:h-[500px] bg-gradient-to-br from-soft-pink via-cream to-white rounded-3xl shadow-romantic border-2 border-gold border-opacity-30 p-6 md:p-12 flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-10 left-10 w-32 h-32 bg-gold rounded-full mix-blend-multiply filter blur-2xl opacity-10 animate-floatChocolate"></div>
            <div className="absolute bottom-10 right-10 w-40 h-40 bg-soft-pink rounded-full mix-blend-multiply filter blur-2xl opacity-10 animate-floatChocolate" style={{ animationDelay: '1s' }}></div>
          </div>

          <div className="relative w-full h-full flex items-center justify-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="grid grid-cols-3 gap-4 md:gap-8 w-full max-w-md h-80"
            >
              {chocolates.map((chocolate, index) => (
                <motion.div
                  key={chocolate.id}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ scale: 1.1 }}
                  onClick={() => handleClick(chocolate)}
                  className="flex items-center justify-center cursor-pointer"
                >
                  <motion.div
                    animate={{
                      y: [0, -8, 0],
                      scale: opened.has(chocolate.id) ? 0.8 : 1,
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className={`w-16 h-16 md:w-20 md:h-20 rounded-lg flex items-center justify-center text-3xl md:text-4xl cursor-pointer transition-all duration-300 ${
                      opened.has(chocolate.id)
                        ? 'bg-gold bg-opacity-30'
                        : 'bg-gradient-to-br from-chocolate-dark to-chocolate-light shadow-lg hover:shadow-golden'
                    }`}
                  >
                    {opened.has(chocolate.id) ? '✓' : '🍫'}
                  </motion.div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
          >
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 200, damping: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative bg-gradient-to-br from-cream to-white rounded-2xl p-8 md:p-12 max-w-md w-full shadow-2xl border-2 border-gold"
            >
              <button
                onClick={handleClose}
                className="absolute top-4 right-4 p-2 hover:bg-soft-pink rounded-full transition-colors"
              >
                <X className="w-6 h-6 text-chocolate-dark" />
              </button>

              <motion.div
                initial={{ rotateX: 180, opacity: 0 }}
                animate={{ rotateX: 0, opacity: 1 }}
                transition={{ duration: 0.6 }}
                className="text-center"
              >
                <div className="text-6xl mb-4 animate-pulse">🍫</div>
                <p className="text-chocolate-dark text-lg md:text-xl leading-relaxed font-serif">
                  {selected.message}
                </p>
                <div className="mt-6 flex gap-2 justify-center">
                  <span className="text-2xl">💕</span>
                  <span className="text-2xl">✨</span>
                  <span className="text-2xl">💕</span>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default ChocolateBox;
