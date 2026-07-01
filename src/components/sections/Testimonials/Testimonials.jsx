import { stats } from '../../../data/siteData';
import styles from './Testimonials.module.scss';

export default function Testimonials() {
  return (
    <section className={styles.section}>
      <img src="/assets/testi-left.png" alt="" className={styles.sideLeft} />
      <img src="/assets/testi-right.png" alt="" className={styles.sideRight} />

      <div className={styles.quoteBlock}>
        <p className={styles.script}>Отзывы</p>
        <h2 className={styles.heading}>Что говорят наши покупатели?</h2>
        <img
          src="/assets/testi-avatar.png"
          alt="Анна К."
          className={styles.avatar}
        />
        <div className={styles.stars}>
          {[...Array(5)].map((_, i) => (
            <i key={i} className="fa-solid fa-star" />
          ))}
        </div>
        <p className={styles.quote}>
          «Покупаю масла Belaléa уже больше года — натуральный вкус, честный
          состав и быстрая доставка. Чувствуется, что продукт сделан с заботой
          о здоровье.»
        </p>
        <p className={styles.author}>Анна К.</p>
      </div>

      <div className={styles.statsRow}>
        {stats.map((s) => (
          <div key={s.label} className={styles.stat}>
            <div className={styles.statCircle}>{s.num}</div>
            <p className={styles.statLabel}>{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
