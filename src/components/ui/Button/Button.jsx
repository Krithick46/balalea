import styles from './Button.module.scss';

export default function Button({ children, variant = 'dark', onClick, className = '' }) {
  return (
    <button
      className={`${styles.btn} ${styles[variant]} ${className}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
