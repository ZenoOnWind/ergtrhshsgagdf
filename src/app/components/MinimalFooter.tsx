import { motion } from 'motion/react';

export function MinimalFooter() {
  return (
    <footer className="relative py-24 bg-black border-t border-neutral-900">
      <div className="max-w-6xl mx-auto text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          {/* Decorative element */}
          <div className="flex items-center justify-center gap-6 mb-8">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-amber-600/30" />
            <div className="w-2 h-2 rounded-full bg-amber-600/40" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-amber-600/30" />
          </div>

          <div className="space-y-4">
            <p className="text-4xl sm:text-5xl lg:text-6xl font-extralight text-amber-100 tracking-tight">
              With All My Love
            </p>
            
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              transition={{ duration: 1.5, delay: 0.3 }}
              viewport={{ once: true }}
              className="h-px w-32 mx-auto bg-gradient-to-r from-transparent via-amber-600/40 to-transparent"
            />
          </div>

          <div className="pt-8 space-y-3">
            <p className="text-neutral-600 text-xs tracking-[0.3em] uppercase font-light">
              {new Date().getFullYear()}
            </p>
            <p className="text-neutral-400 text-xs font-light italic">
              I have looked at you in millions of ways and I have loved you in each
            </p>

            <p className="text-neutral-500 text-xs font-light">
              I LOVE YOU
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
