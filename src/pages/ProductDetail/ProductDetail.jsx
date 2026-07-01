import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { products } from '../../data/siteData';
import ProductCard from '../../components/ui/ProductCard/ProductCard';
import NewsletterBanner from '../../components/sections/NewsletterBanner/NewsletterBanner';
import styles from './ProductDetail.module.scss';

const thumbnails = [
  '/assets/prod-nuts.png',
  '/assets/prod-broccoli.png',
  '/assets/prod-banana.png',
  '/assets/prod-nuts.png',
];

export default function ProductDetail() {
  const navigate = useNavigate();
  const [activeThumb, setActiveThumb] = useState(0);

  return (
    <main>
      <section className={styles.heroSection}>
        <div className={styles.heroInner}>
          <h1 className={styles.heroTitle}>Мука</h1>
        </div>
      </section>

      <section className={styles.detailSection}>
        <div className={styles.inner}>
          {/* Left: images */}
          <div className={styles.galleryCol}>
            <div className={styles.mainImgWrap}>
              <span className={styles.badge}>Мука</span>
              <img
                src={thumbnails[activeThumb]}
                alt="Мука Рисовая"
                className={styles.mainImg}
              />
            </div>
            <div className={styles.thumbRow}>
              {thumbnails.map((src, i) => (
                <div
                  key={i}
                  className={`${styles.thumb} ${activeThumb === i ? styles.thumbActive : ''}`}
                  onClick={() => setActiveThumb(i)}
                >
                  <img src={src} alt="" className={styles.thumbImg} />
                </div>
              ))}
            </div>
          </div>

          {/* Right: info */}
          <div className={styles.infoCol}>
            <h2 className={styles.productName}>Мука Рисовая</h2>
            <p className={styles.desc}>
              Рисовая мука Belaléa — натуральный продукт для тех, кто следит за
              питанием. Подходит для сырников, блинов, десертов, каш и выпечки.
            </p>
            <p className={styles.desc}>
              Не содержит глютена, изготовлена из отборного зерна без консервантов
              и искусственных добавок. Идеальна для соусов, супов и панировки.
            </p>
            <div className={styles.marketBtns}>
              <button className={styles.wbBtn}>Wildberries</button>
              <button className={styles.ozonBtn}>OZON</button>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.relatedSection}>
        <div className={styles.relatedInner}>
          <h2 className={styles.relatedTitle}>Похожие продукты</h2>
          <div className={styles.relatedGrid}>
            {products.slice(0, 4).map((p, i) => (
              <ProductCard
                key={i}
                product={p}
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
