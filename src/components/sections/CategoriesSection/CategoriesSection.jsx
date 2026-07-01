import styles from './CategoriesSection.module.scss';

const categories = [
  { name: 'Натуральные масла', bg: '#d4e8c2' },
  { name: 'Органические каши', bg: '#c8ddb8' },
  { name: 'Полезная мука', bg: '#bcd3aa' },
];

export default function CategoriesSection() {
  return (
    <>
      <section className={styles.highlight}>
        <div className={styles.highlightInner}>
          <span className={styles.pill} style={{ left: 24 }}>Натуральные масла</span>
          <div className={styles.centerImgWrap}>
            <img src="/assets/about-greens.png" alt="" className={styles.centerImg} />
          </div>
          <span className={styles.pillCenter}>НОВИНКИ</span>
          <span className={styles.pill} style={{ right: 24 }}>Полезная мука</span>
        </div>
      </section>

      <section className={styles.cardsSection}>
        <div className={styles.grid}>
          {categories.map((c) => (
            <div
              key={c.name}
              className={styles.catCard}
              style={{ background: c.bg }}
            >
              <div className={`${styles.stripOverlay} bl-strip`} />
              <span className={styles.catLabel}>{c.name}</span>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
