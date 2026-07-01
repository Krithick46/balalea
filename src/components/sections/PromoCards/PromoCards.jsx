import styles from './PromoCards.module.scss';

export default function PromoCards() {
  return (
    <section className={styles.section}>
      <div className={styles.grid}>
        <div className={styles.card}>
          <p className={styles.label}>Новинка!</p>
          <h3 className={styles.title}>Свежайшее штирийское масло</h3>
        </div>
        <div className={`${styles.card} ${styles.cardWithImg}`}>
          <div>
            <p className={styles.label}>Скидка!</p>
            <h3 className={styles.title}>Скидка 20% за подписку</h3>
          </div>
          <img src="/assets/promo-apricots.png" alt="Акция" className={styles.promoImg} />
        </div>
      </div>
    </section>
  );
}
