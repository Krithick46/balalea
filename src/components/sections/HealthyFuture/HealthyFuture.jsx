import { futurePoints } from '../../../data/siteData';
import styles from './HealthyFuture.module.scss';

export default function HealthyFuture() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <p className={styles.script}>Eco Friendly</p>
        <h2 className={styles.heading}>Создаём здоровое будущее</h2>
        <div className={styles.points}>
          {futurePoints.map((f) => (
            <div key={f.title} className={styles.point}>
              <h4 className={styles.ptTitle}>{f.title}</h4>
              <p className={styles.ptText}>{f.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
