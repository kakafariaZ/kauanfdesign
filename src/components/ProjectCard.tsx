import { motion } from 'framer-motion';
import type { Project } from '../data/projects';
import styles from './ProjectCard.module.css';

interface Props {
  project: Project;
  index: number;
}

function LogoMockup({ id }: { id: string }) {
  if (id === 'fernanda-dayrell') {
    return (
      <svg viewBox="0 0 200 200" width="140" fill="none">
        <circle cx="100" cy="100" r="72" stroke="#1e2a4a" strokeWidth="2"/>
        {/* Stylised F monogram */}
        <path d="M78 60 Q78 100 78 140" stroke="#1e2a4a" strokeWidth="3.5" strokeLinecap="round"/>
        <path d="M78 60 Q120 45 122 80 Q120 100 78 100" stroke="#1e2a4a" strokeWidth="3" fill="none" strokeLinecap="round"/>
        {/* Scales */}
        <line x1="100" y1="108" x2="100" y2="130" stroke="#1e2a4a" strokeWidth="2"/>
        <line x1="80" y1="118" x2="120" y2="118" stroke="#1e2a4a" strokeWidth="2"/>
        <path d="M80 118 Q74 128 88 128 Q102 128 80 118" stroke="#1e2a4a" strokeWidth="1.5" fill="none"/>
        <path d="M120 118 Q114 128 128 128 Q142 128 120 118" stroke="#1e2a4a" strokeWidth="1.5" fill="none"/>
        <text x="100" y="172" textAnchor="middle" fontFamily="Cormorant Garamond, serif" fontSize="11" fill="#c9a84c" letterSpacing="2">ADVOGADA</text>
      </svg>
    );
  }
  if (id === 'tauany-pereira') {
    return (
      <svg viewBox="0 0 200 200" width="140" fill="none">
        {/* T+P monogram */}
        <line x1="56" y1="56" x2="110" y2="56" stroke="#8b6914" strokeWidth="6" strokeLinecap="square"/>
        <line x1="83" y1="56" x2="83" y2="144" stroke="#8b6914" strokeWidth="6" strokeLinecap="square"/>
        <path d="M110 56 Q148 56 148 88 Q148 120 110 120 L110 56" stroke="#8b6914" strokeWidth="5" fill="none"/>
        {/* Scales inside P */}
        <line x1="129" y1="88" x2="129" y2="106" stroke="#c49a2a" strokeWidth="2"/>
        <line x1="116" y1="96" x2="142" y2="96" stroke="#c49a2a" strokeWidth="2"/>
        <path d="M116 96 Q112 104 124 104" stroke="#c49a2a" strokeWidth="1.5" fill="none"/>
        <path d="M142 96 Q138 104 130 104" stroke="#c49a2a" strokeWidth="1.5" fill="none"/>
      </svg>
    );
  }
  // clivia amorim
  return (
    <svg viewBox="0 0 200 200" width="140" fill="none">
      <defs>
        <linearGradient id="goldGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e8c97a"/>
          <stop offset="100%" stopColor="#c9a84c"/>
        </linearGradient>
      </defs>
      {/* C shape */}
      <path d="M150 70 Q150 30 100 30 Q50 30 50 100 Q50 170 100 170 Q150 170 150 130"
        stroke="url(#goldGrad)" strokeWidth="6" fill="none" strokeLinecap="round"/>
      {/* Leaf flourish */}
      <path d="M100 30 Q115 18 128 26 Q118 38 100 30Z" fill="#c9a84c" opacity="0.6"/>
      <path d="M106 36 Q122 22 136 32 Q124 44 106 36Z" fill="#c9a84c" opacity="0.4"/>
      {/* Center face suggestion */}
      <circle cx="96" cy="92" r="6" fill="#c9a84c" opacity="0.3"/>
      <path d="M86 108 Q96 116 106 108" stroke="#c9a84c" strokeWidth="2" fill="none"/>
    </svg>
  );
}

export default function ProjectCard({ project, index }: Props) {
  const isEven = index % 2 === 0;

  return (
    <motion.article
      className={styles.card}
      style={{ '--accent': project.accent, '--card-bg': project.bg } as React.CSSProperties}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay: index * 0.08 }}
    >
      {/* Visual panel */}
      <div className={`${styles.visual} ${isEven ? styles.visualLeft : styles.visualRight}`}>
        <div className={styles.logoBox}>
          <LogoMockup id={project.id} />
        </div>

        <div className={styles.palette}>
          {project.palette.map((c) => (
            <div key={c} className={styles.swatch} style={{ background: c }} title={c} />
          ))}
        </div>
      </div>

      {/* Info panel */}
      <div className={styles.info}>
        <span className={styles.category}>{project.category}</span>
        <h3 className={styles.client}>{project.client}</h3>
        <p className={styles.desc}>{project.description}</p>

        <div className={styles.tags}>
          {project.tags.map((t) => (
            <span key={t} className={styles.tag}>{t}</span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}
