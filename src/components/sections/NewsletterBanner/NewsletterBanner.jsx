import styles from './NewsletterBanner.module.scss';
import banner from '../../../../public/assets/images/banner.svg'

export default function NewsletterBanner() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <img
          src={banner}
          alt="Узнайте первыми о новых акциях!"
          className={styles.banner}
        />
      </div>
    </section>
  );
}
