import { motion } from 'framer-motion';
import styles from './Sobre.module.css';

const skills = [
  'Identidade Visual',
  'UI/UX Design',
  'Motion Design',
  'Branding',
  'Typography',
  'Web Design',
];

export default function Sobre() {
  return (
    <section className={`${styles.sobre} grid-bg`} id="sobre">
      <div className={styles.inner}>
        <motion.div
          className={styles.left}
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className={styles.heading}>
            <span className={styles.script}>S</span>
            <span className={styles.sans}>OBRE</span>
          </h2>

          <p className={styles.bio}>
            Há <strong>9 anos</strong> transformando ideias em realidade como{' '}
            <strong>Designer Gráfico</strong>. Atualmente, curso{' '}
            <strong>Engenharia de Computação</strong> e sigo me especializando em{' '}
            <strong>Identidade Visual</strong> e <strong>UI/UX Design</strong>. Conecto o
            mundo do design visual à lógica da tecnologia para construir experiências
            digitais incríveis.
          </p>

          <div className={styles.skills}>
            {skills.map((s, i) => (
              <motion.span
                key={s}
                className={styles.pill}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * i, duration: 0.4 }}
              >
                {s}
              </motion.span>
            ))}
          </div>
        </motion.div>

        <motion.div
          className={styles.right}
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <div className={styles.avatarWrap}>
            <div className={styles.avatarRing} />
            <div className={styles.avatar}>
                <img src="/foto.png" alt="Kauan Farias" className={styles.avatarImg} />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
