import { useNavigate } from 'react-router-dom';
import { catalog } from '../../data/siteData';
import ProductCard from '../../components/ui/ProductCard/ProductCard';
import NewsletterBanner from '../../components/sections/NewsletterBanner/NewsletterBanner';
import styles from './Catalog.module.scss';

export default function Catalog() {
  const navigate = useNavigate();
  return (
    <main>
      <section className={styles.heroSection}>
        <img
          src="/assets/hero-catalog.png"
          alt=""
          className={styles.heroBg}
        />
        <div className={styles.heroOverlay}>
          <h1 className={styles.heroTitle}>Каталог</h1>
        </div>
      </section>

      <section className={styles.gridSection}>
        <div className={styles.inner}>
          <div className={styles.grid}>
            {catalog.map((p, i) => (
              <ProductCard
                key={i}
                product={p}
                tall
                onClick={() => navigate('/product')}
              />
            ))}
          </div>
        </div>
      </section>

      <NewsletterBanner />
    </main>
  );
}
