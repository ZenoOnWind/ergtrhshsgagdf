import { motion } from 'motion/react';
import { useEffect, useState } from 'react';

export function CelestialQuote() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    const element = document.getElementById('celestial-quote');
    if (element) observer.observe(element);

    return () => {
      if (element) observer.unobserve(element);
    };
  }, []);

  return (
    <section
      id="celestial-quote"
      className="relative min-h-screen flex items-center justify-center bg-gradient-to-b from-black via-neutral-950 to-black py-32 overflow-hidden"
    >
      {/* Starfield background */}
      <div className="absolute inset-0">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-amber-400/40 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              boxShadow: '0 0 4px rgba(251, 191, 36, 0.4)',
            }}
            animate={{
              opacity: [0.2, 1, 0.2],
              scale: [0.8, 1.2, 0.8],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Main content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-12"
        >
          {/* Quote marks */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={isVisible ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <svg
              width="60"
              height="60"
              viewBox="0 0 60 60"
              className="mx-auto opacity-30"
              fill="none"
            >
              <path
                d="M15 35C15 28 18 23 25 20V25C22 26 20 28 20 31C20 34 22 36 25 36C28 36 30 34 30 31C30 26 27 23 22 23C15 23 10 28 10 35C10 42 15 47 23 47V42C18 42 15 39 15 35Z"
                fill="#fbbf24"
              />
              <path
                d="M40 35C40 28 43 23 50 20V25C47 26 45 28 45 31C45 34 47 36 50 36C53 36 55 34 55 31C55 26 52 23 47 23C40 23 35 28 35 35C35 42 40 47 48 47V42C43 42 40 39 40 35Z"
                fill="#fbbf24"
              />
            </svg>
          </motion.div>

          {/* Quote text */}
          <motion.blockquote
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.8 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-light text-amber-100 leading-relaxed tracking-tight"
          >
            In all the universe, across infinite stars,{' '}
            <span className="text-amber-300">you are my constant</span>
          </motion.blockquote>

          {/* Decorative line */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isVisible ? { scaleX: 1 } : {}}
            transition={{ duration: 1.5, delay: 1.2 }}
            className="h-px w-64 mx-auto bg-gradient-to-r from-transparent via-amber-600/50 to-transparent"
          />

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 1.5 }}
            className="text-neutral-500 text-sm tracking-[0.3em] uppercase font-light"
          >
            My guiding light
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
