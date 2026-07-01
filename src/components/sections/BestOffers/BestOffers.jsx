import { useNavigate } from 'react-router-dom';
import { offers } from '../../../data/siteData';
import Button from '../../ui/Button/Button';
import styles from './BestOffers.module.scss';

export default function BestOffers() {
  const navigate = useNavigate();
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.header}>
          <h2 className={styles.heading}>Лучшие предложения месяца</h2>
          <Button variant="yellow" onClick={() => navigate('/catalog')}>
            Смотреть все <i className="fa-solid fa-arrow-right-long" />
          </Button>
        </div>
        <div className={styles.grid}>
          {offers.map((p, i) => (
            <div key={i} className={styles.card} onClick={() => navigate('/product')}>
              <div className={styles.imgWrap}>
                <img src={p.img} alt={p.name} className={styles.img} />
              </div>
              <p className={styles.name}>{p.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
