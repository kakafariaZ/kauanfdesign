import { motion } from 'framer-motion';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={`${styles.hero} grid-bg`}>
      {/* Floating design objects */}
      <div className={styles.objects}>
        <motion.div
          className={`${styles.obj} ${styles.obj1}`}
          animate={{ y: [0, -14, 0], rotate: [0, 3, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <svg viewBox="0 0 80 80" width="80" fill="none">
            <rect x="8" y="8" width="64" height="48" rx="4" stroke="#1a9fd4" strokeWidth="2.5" fill="none"/>
            <rect x="28" y="56" width="24" height="8" rx="2" stroke="#1a9fd4" strokeWidth="2.5" fill="none"/>
            <line x1="20" y1="64" x2="60" y2="64" stroke="#1a9fd4" strokeWidth="2.5"/>
            <rect x="20" y="20" width="40" height="24" rx="2" fill="#1a9fd4" opacity="0.15"/>
          </svg>
        </motion.div>

        <motion.div
          className={`${styles.obj} ${styles.obj2}`}
          animate={{ y: [0, 12, 0], rotate: [0, -4, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        >
          <svg viewBox="0 0 80 80" width="80" fill="none">
            <circle cx="40" cy="40" r="34" stroke="#1db954" strokeWidth="2.5" fill="none"/>
            <circle cx="40" cy="40" r="18" stroke="#1db954" strokeWidth="2" fill="#1db954" opacity="0.1"/>
            <circle cx="40" cy="40" r="6" fill="#1db954"/>
          </svg>
        </motion.div>

        <motion.div
          className={`${styles.obj} ${styles.obj3}`}
          animate={{ y: [0, -10, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
        >
          <svg viewBox="0 0 80 80" width="80" fill="none">
            <path d="M10 70 L40 10 L70 70 Z" stroke="#1a9fd4" strokeWidth="2.5" fill="none"/>
            <path d="M22 50 L40 22 L58 50 Z" fill="#1a9fd4" opacity="0.15"/>
          </svg>
        </motion.div>

        <motion.div
          className={`${styles.obj} ${styles.obj4}`}
          animate={{ y: [0, 16, 0], rotate: [0, -6, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
        >
          <svg viewBox="0 0 80 80" width="80" fill="none">
            <rect x="10" y="10" width="60" height="60" rx="6" stroke="#1db954" strokeWidth="2.5" fill="none"/>
            <rect x="22" y="22" width="36" height="36" rx="4" fill="#1db954" opacity="0.12"/>
            <rect x="32" y="32" width="16" height="16" rx="2" fill="#1db954" opacity="0.3"/>
          </svg>
        </motion.div>

        <motion.div
          className={`${styles.obj} ${styles.obj5}`}
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        >
          <svg viewBox="0 0 80 80" width="70" fill="none">
            <path d="M40 10 C55 10 70 22 70 40 C70 58 55 70 40 70 C25 70 10 58 10 40" stroke="#1a9fd4" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
            <path d="M40 22 C49 22 58 30 58 40" stroke="#1db954" strokeWidth="2" strokeLinecap="round" fill="none"/>
          </svg>
        </motion.div>
      </div>

      {/* Center content */}
      <div className={styles.content}>
        <motion.p
          className={styles.tag}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          por kauanfarias
        </motion.p>

        <motion.h1
          className={styles.title}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          <span className={styles.script}>P</span>
          <span className={styles.sans}>OTIFOLIO</span>
        </motion.h1>

        <motion.p
          className={styles.subtitle}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
        >
          de designer gráfico
        </motion.p>

        <motion.a
          href="#projetos"
          className={styles.cta}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
        >
          Ver projetos
        </motion.a>
      </div>
    </section>
  );
}
