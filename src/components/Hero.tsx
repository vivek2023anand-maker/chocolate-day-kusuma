import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useEffect, useState } from "react";

function Hero() {
  const [hideArrow, setHideArrow] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setHideArrow(window.scrollY > 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToNext = () => {
    const section = document.getElementById("reasons");
    section?.scrollIntoView({ behavior: "smooth" });
  };

  const romanticMessage = `Kusuma,
You don't just like chocolates…
You are the sweetest part of my life.
Every time I see a big KitKat, I smile —
because it reminds me of you…
sweet, special, and impossible to share with anyone else.

Happy Chocolate Day to the girl who makes my heart melt faster than chocolate in summer.`;

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-4 py-24 overflow-hidden">

      {/* Background Blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-10 w-64 h-64 bg-soft-pink rounded-full mix-blend-multiply blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-40 right-10 w-64 h-64 bg-gold rounded-full mix-blend-multiply blur-3xl opacity-10 animate-blob animation-delay-2000"></div>
      </div>

      {/* Main Content */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 text-center max-w-4xl"
      >
        <h1 className="text-4xl md:text-7xl font-bold text-chocolate-dark mb-4">
          Happy Chocolate Day
        </h1>

        <h2 className="text-3xl md:text-5xl font-light text-soft-pink mb-8">
          My Sweetest Kusuma 🍫❤️
        </h2>

        <p className="text-lg md:text-xl text-chocolate-light mb-12 font-serif italic">
          Just like KitKat, you make every break in my life sweeter.
        </p>

        {/* Romantic Card */}
        <div className="bg-gradient-to-br from-cream to-white rounded-2xl p-8 md:p-12 shadow-romantic border border-soft-pink/30">
          <div className="text-base md:text-lg text-chocolate-dark leading-8 whitespace-pre-line font-serif">
            {romanticMessage}
          </div>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
  onClick={scrollToNext}
  animate={{ opacity: hideArrow ? 0 : 1 }}
  transition={{ duration: 0.4 }}
  className="fixed bottom-16 left-1/2 -translate-x-1/2 flex flex-col items-center cursor-pointer z-50"
>
  <motion.span
    className="text-base font-medium text-chocolate-dark mb-2 tracking-wide"
    animate={{ opacity: [0.6, 1, 0.6] }}
    transition={{ duration: 1.8, repeat: Infinity }}
  >
    More Sweetness Below 🍫
  </motion.span>

  <motion.div
    animate={{ y: [0, 12, 0] }}
    transition={{ duration: 1.2, repeat: Infinity }}
    className="w-12 h-12 rounded-full border-2 border-gold flex items-center justify-center bg-white shadow-lg"
  >
    <ChevronDown className="w-6 h-6 text-chocolate-dark" />
  </motion.div>
</motion.div>

    </section>
  );
}

export default Hero;
