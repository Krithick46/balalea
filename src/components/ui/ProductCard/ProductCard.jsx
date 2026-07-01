import styles from './ProductCard.module.scss';

export default function ProductCard({ product, onClick, tall = false }) {
  return (
    <div className={`${styles.card} ${tall ? styles.tall : ''}`} onClick={onClick}>
      <div className={styles.imgWrap}>
        {product.badge && <span className={styles.badge}>{product.badge}</span>}
        {product.img && (
          <img src={product.img} alt={product.name} className={styles.img} />
        )}
      </div>
      <p className={styles.name}>{product.name}</p>
    </div>
  );
}
