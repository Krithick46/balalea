import { useNavigate } from 'react-router-dom';
import { products } from '../../../data/siteData';
import ProductCard from '../../ui/ProductCard/ProductCard';
import Button from '../../ui/Button/Button';
import styles from './ProductsGrid.module.scss';

export default function ProductsGrid() {
  const navigate = useNavigate();
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <p className={styles.script}>Продукты</p>
        <h2 className={styles.heading}>Наши продукты</h2>
        <div className={styles.grid}>
          {products.map((p, i) => (
            <ProductCard
              key={i}
              product={p}
              onClick={() => navigate('/product')}
            />
          ))}
        </div>
        <Button variant="dark" onClick={() => navigate('/catalog')}>
          Смотреть все <i className="fa-solid fa-arrow-right-long" />
        </Button>
      </div>
    </section>
  );
}
