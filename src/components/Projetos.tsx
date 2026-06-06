import { motion } from 'framer-motion';
import { projects } from '../data/projects';
import ProjectCard from './ProjectCard';
import styles from './Projetos.module.css';

export default function Projetos() {
  return (
    <section className={`${styles.section} grid-bg`} id="projetos">
      <div className={styles.inner}>
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className={styles.heading}>
            <span className={styles.script}>P</span>
            <span className={styles.sans}>ROJETOS</span>
          </h2>
          <p className={styles.sub}>Identidades visuais construídas com propósito e estética</p>
        </motion.div>

        <div className={styles.grid}>
          {projects.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
