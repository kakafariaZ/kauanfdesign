import { motion } from 'framer-motion';
import { Globe, BookOpen, Link, ExternalLink, AtSign, Code } from 'lucide-react';
import styles from './Contatos.module.css';

const links = [
  {
    icon: AtSign,
    label: 'Instagram',
    handle: '@kauanfdesign',
    href: 'https://instagram.com/kauanfdesign',
  },
  {
    icon: BookOpen,
    label: 'Behance',
    handle: 'behance.net/kauanfarias1',
    href: 'https://behance.net/kauanfarias1',
  },
  {
    icon: Code,
    label: 'GitHub',
    handle: 'github.com/kakafariaZ',
    href: 'https://github.com/kakafariaZ',
  },
  {
    icon: Link,
    label: 'LinkedIn',
    handle: 'linkedin.com/in/kauanfarias01',
    href: 'https://linkedin.com/in/kauanfarias01',
  },
  {
    icon: Globe,
    label: 'Site Dev',
    handle: 'kakafariaz.github.io/kauanfariasdev',
    href: 'https://kakafariaz.github.io/kauanfariasdev/',
  },
  {
    icon: ExternalLink,
    label: 'Site Designer',
    handle: 'kakafariaz.github.io/kauanfdesign',
    href: 'https://kakafariaz.github.io/kauanfdesign/',
  },
];

export default function Contatos() {
  return (
    <section className={`${styles.section} grid-bg`} id="contatos">
      <div className={styles.inner}>
        <motion.h2
          className={styles.heading}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className={styles.script}>C</span>
          <span className={styles.sans}>ONTATOS</span>
        </motion.h2>

        <div className={styles.grid}>
          {links.map(({ icon: Icon, label, handle, href }, i) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.link}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07, duration: 0.4 }}
              whileHover={{ x: 8 }}
            >
              <span className={styles.iconWrap}><Icon size={20} /></span>
              <div>
                <span className={styles.linkLabel}>{label}</span>
                <span className={styles.linkHandle}>{handle}</span>
              </div>
              <span className={styles.arrow}>→</span>
            </motion.a>
          ))}
        </div>
      </div>

      <footer className={styles.footer}>
        <p>
          Desenvolvido por <strong>Kauan Farias</strong> · Design + Code · 2026
        </p>
      </footer>
    </section>
  );
}
