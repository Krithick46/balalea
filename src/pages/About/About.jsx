import { useNavigate } from 'react-router-dom';
import { aboutFeatures } from '../../data/siteData';
import BestOffers from '../../components/sections/BestOffers/BestOffers';
import NewsletterBanner from '../../components/sections/NewsletterBanner/NewsletterBanner';
import styles from './About.module.scss';
import hero from "../../../public/assets/images/hero.svg"
import veg from "../../../public/assets/images/veg.svg"
import green from "../../../public/assets/images/green.svg"

export default function About() {
  const navigate = useNavigate();
  return (
    <main>
      {/* Hero */}
      <section className={styles.heroSection}>
        <img src={hero} alt="О нас" className={styles.heroImg} />
      </section>

      {/* Mission */}
      <section className={styles.missionSection}>
        <div className={styles.missionInner}>
          <div className={styles.bowlWrap}>
            <img src={veg} alt="Овощи" className={styles.bowl} />
          </div>
          <div className={styles.missionContent}>
            <p className={styles.script}>О нас</p>
            <h2 className={styles.heading}>
              Натуральные продукты — здоровое население
            </h2>
            <p className={styles.para}>
              Belaléa объединяет фермеров и покупателей, которым важны честный
              состав и забота о здоровье. Мы отбираем сырьё вручную и
              контролируем каждый этап производства.
            </p>
            <p className={styles.para}>
              Никаких консервантов, ГМО и искусственных добавок — только то,
              что создано природой и проверено временем.
            </p>
            <div className={styles.iconRow}>
              <div className={styles.iconItem}>
                <span className={styles.iconBox}>
                  <i className="fa-solid fa-tractor" />
                </span>
                <p className={styles.iconLabel}>
                  Современная<br />сельхоз. техника
                </p>
              </div>
              <div className={styles.iconItem}>
                <span className={styles.iconBox}>
                  <i className="fa-solid fa-seedling" />
                </span>
                <p className={styles.iconLabel}>
                  Выращивание<br />без гормонов
                </p>
              </div>
            </div>
            <button className={styles.ctaBtn} onClick={() => navigate('/catalog')}>
              Контакты <i className="fa-solid fa-arrow-right-long" />
            </button>
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section className={styles.whySection}>
        <div className={styles.whyGrid}>
          <div>
            <p className={styles.script}>Почему мы?</p>
            <h2 className={styles.whyHeading}>
              Мы закупаем семена и орехи у лучших фермеров.
            </h2>
            <p className={styles.para}>
              Прямые поставки от проверенных хозяйств позволяют гарантировать
              свежесть и качество каждой партии продукции.
            </p>
            <div className={styles.certCard}>
              <p className={styles.certTitle}>
                <i className="fa-solid fa-circle-check" style={{ color: '#7bbf5b', marginRight: 8 }} />
                100% Натуральные продукты
              </p>
              <p className={styles.certText}>
                Только сырьё, выращенное без химии и синтетических удобрений.
              </p>
            </div>
            <div className={styles.certCard}>
              <p className={styles.certTitle}>
                <i className="fa-solid fa-circle-check" style={{ color: '#7bbf5b', marginRight: 8 }} />
                Сертификаты качества и соответствия
              </p>
              <p className={styles.certText}>
                Каждый продукт проходит лабораторную проверку и сертификацию.
              </p>
            </div>
          </div>
          <div className={styles.whyImgWrap}>
            <img src={green} alt="Зелень" className={styles.whyImg} />
          </div>
        </div>

        <div className={styles.featuresGrid}>
          {aboutFeatures.map((f) => (
            <div key={f.title} className={styles.featureCard}>
              <span className={styles.featureIcon}>
                <i className={f.icon} />
              </span>
              <h4 className={styles.featureTitle}>{f.title}</h4>
              <p className={styles.featureText}>{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      <BestOffers />
      <NewsletterBanner />
    </main>
  );
}
