import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { X } from "lucide-react";
import confetti from "canvas-confetti";

function FinalSurprise() {
  const [showSurprise, setShowSurprise] = useState(false);

  useEffect(() => {
    if (showSurprise) {
      const duration = 3000;
      const animationEnd = Date.now() + duration;

      const randomInRange = (min: number, max: number) => {
        return Math.random() * (max - min) + min;
      };

      const interval = setInterval(() => {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
          clearInterval(interval);
          return;
        }

        confetti({
          particleCount: 40,
          spread: 360,
          origin: {
            x: randomInRange(0.1, 0.9),
            y: Math.random() - 0.2,
          },
          colors: ["#4E342E", "#F8BBD0", "#D4AF37", "#FFF3E0"],
        });
      }, 120);

      return () => clearInterval(interval);
    }
  }, [showSurprise]);

  const surpriseMessage = `Kusuma…

I promise to bring you the biggest chocolates,
tease you by stealing your 🍫,
and love you in ways that grow sweeter every single day.

Chocolate melts…
but my love for you only becomes deeper and stronger.

Today may be Chocolate Day,
but every day with you tastes like happiness.

Forever yours,
in every memory, every festival, every heartbeat. ❤️`;

  return (
    <section className="relative py-20 md:py-32 px-4 bg-gradient-to-b from-white via-cream to-white">
      <div className="max-w-4xl mx-auto text-center">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowSurprise(true)}
          className="relative px-8 md:px-12 py-4 md:py-6 bg-gradient-to-r from-chocolate-dark to-chocolate-light text-cream text-xl md:text-2xl font-bold rounded-full shadow-romantic hover:shadow-golden transition-all duration-300 overflow-hidden group"
        >
          <span className="relative z-10">Click for a Sweet Surprise 🍬</span>
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-gold via-soft-pink to-gold opacity-0 group-hover:opacity-20"
            animate={{ x: ["-100%", "100%"] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.button>
      </div>

      <AnimatePresence>
        {showSurprise && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowSurprise(false)}
            className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          >
            <motion.div
              initial={{ scale: 0.3, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.3, opacity: 0 }}
              transition={{ type: "spring", stiffness: 100, damping: 15 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full"
            >
              <div className="relative bg-gradient-to-br from-cream via-white to-soft-pink rounded-3xl p-8 md:p-12 shadow-2xl border-2 border-gold overflow-hidden">

                {/* Close Button */}
                <button
                  onClick={() => setShowSurprise(false)}
                  className="absolute top-4 right-4 p-2 hover:bg-soft-pink rounded-full transition-colors"
                >
                  <X className="w-6 h-6 text-chocolate-dark" />
                </button>

                <div className="text-center">

                  {/* Floating KitKat Image */}
                  <motion.img
                    src="/kitkat.png"
                    alt="KitKat"
                    className="w-24 md:w-32 mx-auto mb-6 drop-shadow-xl"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1, y: [0, -10, 0] }}
                    transition={{
                      scale: { type: "spring", stiffness: 120 },
                      y: { duration: 2, repeat: Infinity }
                    }}
                  />

                  <h3 className="text-3xl md:text-4xl font-bold text-chocolate-dark mb-6">
                    My Sweetest Promise
                  </h3>

                  <div className="text-chocolate-dark text-base md:text-lg leading-8 font-serif whitespace-pre-line mb-8">
                    {surpriseMessage}
                  </div>

                  <div className="flex justify-center gap-6 text-4xl">
                    <motion.span
                      animate={{ y: [0, -10, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      🍫
                    </motion.span>

                    <motion.span
                      animate={{ y: [0, -10, 0] }}
                      transition={{ duration: 2, repeat: Infinity, delay: 0.2 }}
                    >
                      💕
                    </motion.span>

                    <motion.span
                      animate={{ y: [0, -10, 0] }}
                      transition={{ duration: 2, repeat: Infinity, delay: 0.4 }}
                    >
                      ✨
                    </motion.span>
                  </div>

                  <div className="mt-8 text-sm text-chocolate-light">
                    <p>With all my love,</p>
                    <p className="text-gold font-bold mt-2">Forever Yours ❤️</p>
                  </div>

                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default FinalSurprise;
