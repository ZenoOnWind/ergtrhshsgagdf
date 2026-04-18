import { motion } from 'motion/react';

export function AnimatedMoon() {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Glow effect */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2, delay: 0.5 }}
        className="absolute inset-0 flex items-center justify-center"
      >
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="w-64 h-64 rounded-full bg-amber-500/20 blur-3xl"
        />
      </motion.div>

      <svg
        viewBox="0 0 300 300"
        className="w-full h-full relative z-10"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Main Moon Circle */}
        <motion.circle
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
          cx="150"
          cy="150"
          r="100"
          fill="url(#moonGradient)"
        />

        {/* Moon Craters */}
        <motion.circle
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          cx="180"
          cy="120"
          r="18"
          fill="#b8860b"
          opacity="0.15"
        />
        <motion.circle
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          cx="130"
          cy="160"
          r="12"
          fill="#b8860b"
          opacity="0.12"
        />
        <motion.circle
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.6 }}
          cx="170"
          cy="175"
          r="15"
          fill="#b8860b"
          opacity="0.1"
        />
        <motion.circle
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.8 }}
          cx="140"
          cy="130"
          r="10"
          fill="#b8860b"
          opacity="0.13"
        />
        <motion.circle
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 2 }}
          cx="195"
          cy="155"
          r="8"
          fill="#b8860b"
          opacity="0.11"
        />

        {/* Subtle glow ring */}
        <motion.circle
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.5 }}
          cx="150"
          cy="150"
          r="105"
          stroke="url(#glowGradient)"
          strokeWidth="2"
          fill="none"
          opacity="0.4"
        />

        {/* Gradient Definitions */}
        <defs>
          <radialGradient id="moonGradient" cx="40%" cy="40%">
            <stop offset="0%" stopColor="#fef3c7" />
            <stop offset="50%" stopColor="#fde68a" />
            <stop offset="100%" stopColor="#fcd34d" />
          </radialGradient>
          <radialGradient id="glowGradient">
            <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
          </radialGradient>
        </defs>
      </svg>

      {/* Orbiting stars */}
      {[...Array(3)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{
            left: '50%',
            top: '50%',
          }}
          animate={{
            rotate: 360,
          }}
          transition={{
            duration: 20 + i * 5,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          <motion.div
            style={{
              width: 4,
              height: 4,
              background: '#fbbf24',
              borderRadius: '50%',
              position: 'absolute',
              left: 120 + i * 20,
              top: 0,
              boxShadow: '0 0 8px #fbbf24',
            }}
            animate={{
              opacity: [0.3, 1, 0.3],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        </motion.div>
      ))}
    </div>
  );
}
