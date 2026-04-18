import { motion } from 'motion/react';
import { useEffect, useState } from 'react';

export function ElegantDivider() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.5 }
    );

    const element = document.getElementById('elegant-divider');
    if (element) observer.observe(element);

    return () => {
      if (element) observer.unobserve(element);
    };
  }, []);

  return (
    <section id="elegant-divider" className="relative py-32 bg-gradient-to-b from-black via-neutral-950 to-black">
      <div className="max-w-4xl mx-auto px-4">
        <div className="flex items-center justify-center gap-8">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isVisible ? { scaleX: 1 } : {}}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            className="h-px flex-1 bg-gradient-to-r from-transparent via-amber-600/40 to-amber-600/40"
          />
          
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={isVisible ? { scale: 1, opacity: 1 } : {}}
            transition={{ duration: 1, delay: 0.5 }}
          >
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
              <motion.path
                initial={{ pathLength: 0 }}
                animate={isVisible ? { pathLength: 1 } : {}}
                transition={{ duration: 2, delay: 0.8 }}
                d="M20 5 L20 35 M5 20 L35 20"
                stroke="#d97706"
                strokeWidth="1"
                strokeLinecap="round"
                opacity="0.4"
              />
              <motion.circle
                initial={{ scale: 0 }}
                animate={isVisible ? { scale: 1 } : {}}
                transition={{ duration: 0.6, delay: 1.5 }}
                cx="20"
                cy="20"
                r="3"
                fill="#d97706"
                opacity="0.6"
              />
            </svg>
          </motion.div>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={isVisible ? { scaleX: 1 } : {}}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            className="h-px flex-1 bg-gradient-to-l from-transparent via-amber-600/40 to-amber-600/40"
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 1.2 }}
          className="text-center mt-16"
        >
          <p className="text-neutral-500 text-sm tracking-[0.3em] uppercase font-light">
            A Love Beyond Words
          </p>
        </motion.div>
      </div>
    </section>
  );
}
