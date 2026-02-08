import { motion } from 'framer-motion';

function ChocolateDrip() {
  return (
    <div className="relative w-full h-1 overflow-hidden">
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-chocolate-dark via-gold to-chocolate-dark"
        initial={{ x: '-100%' }}
        animate={{ x: '100%' }}
        transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
      ></motion.div>

      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 bg-chocolate-dark rounded-full"
          style={{
            left: `${i * 20}%`,
            top: '4px',
          }}
          animate={{
            height: [4, 12, 4],
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            delay: i * 0.2,
          }}
        ></motion.div>
      ))}
    </div>
  );
}

export default ChocolateDrip;
