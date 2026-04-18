import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';

export function InteractiveHearts() {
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

    const element = document.getElementById('hearts-section');
    if (element) observer.observe(element);

    return () => {
      if (element) observer.unobserve(element);
    };
  }, []);

  const sparkles = [
    { size: 100, delay: 0, x: '15%', y: '25%' },
    { size: 70, delay: 0.2, x: '75%', y: '15%' },
    { size: 85, delay: 0.4, x: '50%', y: '55%' },
    { size: 60, delay: 0.6, x: '85%', y: '65%' },
    { size: 75, delay: 0.8, x: '25%', y: '75%' },
    { size: 65, delay: 1, x: '60%', y: '35%' },
  ];

  return (
    <section
      id="hearts-section"
      className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-neutral-950 to-stone-950 py-32 overflow-hidden"
    >
      {/* Elegant background pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at center, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '50px 50px'
        }} />
      </div>

      {/* Background sparkles */}
      <div className="absolute inset-0 overflow-hidden">
        {sparkles.map((sparkle, index) => (
          <motion.div
            key={index}
            initial={{ scale: 0, opacity: 0 }}
            animate={isVisible ? { scale: 1, opacity: 0.08 } : {}}
            transition={{
              duration: 2,
              delay: sparkle.delay,
              ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={{ scale: 1.15, opacity: 0.15 }}
            className="absolute cursor-pointer transition-all duration-500"
            style={{ left: sparkle.x, top: sparkle.y }}
          >
            <Sparkles
              size={sparkle.size}
              className="text-amber-600/50"
              fill="currentColor"
              strokeWidth={0.5}
            />
          </motion.div>
        ))}
      </div>

      {/* Main content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isVisible ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1.2, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Animated constellation */}
          <motion.div
            animate={isVisible ? {
              rotate: [0, 360],
            } : {}}
            transition={{
              duration: 120,
              repeat: Infinity,
              ease: 'linear',
            }}
            className="mb-16 relative"
          >
            <svg
              width="250"
              height="250"
              viewBox="0 0 250 250"
              className="mx-auto"
              fill="none"
            >
              {/* Constellation lines */}
              <motion.path
                initial={{ pathLength: 0, opacity: 0 }}
                animate={isVisible ? { pathLength: 1, opacity: 0.3 } : {}}
                transition={{ duration: 2, delay: 1 }}
                d="M125 50 L175 100 L150 175 L100 175 L75 100 Z"
                stroke="#fbbf24"
                strokeWidth="1"
              />
              
              {/* Constellation stars */}
              {[
                { cx: 125, cy: 50 },
                { cx: 175, cy: 100 },
                { cx: 150, cy: 175 },
                { cx: 100, cy: 175 },
                { cx: 75, cy: 100 },
              ].map((star, i) => (
                <motion.g key={i}>
                  <motion.circle
                    initial={{ scale: 0, opacity: 0 }}
                    animate={isVisible ? { scale: 1, opacity: 1 } : {}}
                    transition={{ duration: 0.6, delay: 1.2 + i * 0.1 }}
                    cx={star.cx}
                    cy={star.cy}
                    r="4"
                    fill="#fbbf24"
                  />
                  <motion.circle
                    initial={{ scale: 0, opacity: 0 }}
                    animate={isVisible ? {
                      scale: [1, 1.5, 1],
                      opacity: [0.5, 0.8, 0.5],
                    } : {}}
                    transition={{
                      duration: 2,
                      delay: 1.5 + i * 0.1,
                      repeat: Infinity,
                    }}
                    cx={star.cx}
                    cy={star.cy}
                    r="8"
                    fill="none"
                    stroke="#fbbf24"
                    strokeWidth="1"
                    opacity="0.3"
                  />
                </motion.g>
              ))}
            </svg>
          </motion.div>

          <div className="space-y-8">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: 1.2 }}
              className="text-7xl sm:text-8xl lg:text-9xl font-extralight text-amber-100 tracking-tight"
            >
              Forever
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, scaleX: 0 }}
              animate={isVisible ? { opacity: 1, scaleX: 1 } : {}}
              transition={{ duration: 1.5, delay: 1.5 }}
              className="h-px w-48 mx-auto bg-gradient-to-r from-transparent via-amber-600/50 to-transparent"
            />

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: 1.8 }}
              className="text-neutral-400 text-base sm:text-lg font-light leading-relaxed max-w-2xl mx-auto px-4"
            >
              With you, my soul feels complete, like I've finally found the piece I didn't even know was missing. You fit so perfectly into my life, bringing a sense of peace and happiness I've never felt before. You're the part of me I've been searching for all along.
            </motion.p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}