import { news } from '../../../data/siteData';
import styles from './NewsSection.module.scss';

export default function NewsSection() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.topRow}>
          <div>
            <p className={styles.script}>Новости</p>
            <h2 className={styles.heading}>
              Новости об органических продуктах и многом другом
            </h2>
          </div>
          <a className={styles.moreBtn}>
            Больше новостей <i className="fa-solid fa-arrow-right-long" />
          </a>
        </div>

        <div className={styles.grid}>
          {news.map((n, i) => (
            <div key={i} className={styles.newsCard}>
              <div className={styles.imgWrap}>
                <img src={n.img} alt={n.title} className={styles.img} />
              </div>
              <div className={styles.body}>
                <h3 className={styles.title}>{n.title}</h3>
                <p className={styles.text}>{n.text}</p>
                <button className={styles.readBtn}>
                  Подробнее <i className="fa-solid fa-arrow-right-long" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
