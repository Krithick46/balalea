import styles from './SectionLabel.module.scss';

export default function SectionLabel({ script, heading, center = false }) {
  return (
    <div className={`${styles.wrap} ${center ? styles.center : ''}`}>
      {script && <p className={styles.script}>{script}</p>}
      {heading && <h2 className={styles.heading}>{heading}</h2>}
    </div>
  );
}
