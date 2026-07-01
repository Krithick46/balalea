import { useNavigate } from 'react-router-dom';
import { farmerPoints } from '../../../data/siteData';
import Button from '../../ui/Button/Button';
import styles from './FarmersSection.module.scss';

export default function FarmersSection() {
  const navigate = useNavigate();
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <p className={styles.script}>О нас</p>
        <h2 className={styles.heading}>
          Мы работаем только с качественным сырьём от местных фермеров
        </h2>
        <div className={styles.points}>
          {farmerPoints.map((pt) => (
            <div key={pt.title} className={styles.point}>
              <span className={styles.icon}>
                <i className="fa-solid fa-leaf" />
              </span>
              <div>
                <p className={styles.ptTitle}>{pt.title}</p>
                <p className={styles.ptText}>{pt.text}</p>
              </div>
            </div>
          ))}
        </div>
        <Button variant="dark" onClick={() => navigate('/about')}>
          Подробнее <i className="fa-solid fa-arrow-right-long" />
        </Button>
      </div>
    </section>
  );
}
