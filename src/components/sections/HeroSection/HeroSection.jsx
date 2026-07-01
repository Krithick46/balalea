import { useNavigate } from 'react-router-dom';
import Button from '../../ui/Button/Button';
import styles from './HeroSection.module.scss';
import bowl from '../../../../public/assets/images/bowl.svg'

export default function HeroSection() {
  const navigate = useNavigate();
  return (
    <section className={styles.hero}>
      <div className={styles.inner}>
        <div className={styles.content}>
          <p className={styles.tagline}>100% натуральные</p>
          <h1 className={styles.heading}>
            Масла и мука<br />из фермерского<br />сырья
          </h1>
          <Button variant="green" onClick={() => navigate('/catalog')}>
            Каталог <i className="fa-solid fa-arrow-right-long" />
          </Button>
        </div>
        <div className={styles.imgWrap}>
          <img src={bowl} alt="Масло и семена" className={styles.img} />
        </div>
      </div>
    </section>
  );
}
