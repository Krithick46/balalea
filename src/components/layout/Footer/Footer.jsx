import styles from './Footer.module.scss';

function LogoSvg() {
  return (
    <svg width="30" height="30" viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="72" cy="50" r="15" fill="#9ccb6b" />
      <circle cx="65.6" cy="65.6" r="15" fill="#7bbf5b" />
      <circle cx="50" cy="72" r="15" fill="#9ccb6b" />
      <circle cx="34.4" cy="65.6" r="15" fill="#7bbf5b" />
      <circle cx="28" cy="50" r="15" fill="#9ccb6b" />
      <circle cx="34.4" cy="34.4" r="15" fill="#7bbf5b" />
      <circle cx="50" cy="28" r="15" fill="#9ccb6b" />
      <circle cx="65.6" cy="34.4" r="15" fill="#7bbf5b" />
      <circle cx="50" cy="50" r="14" fill="#5aa53f" />
    </svg>
  );
}

const social = [
  { icon: 'fa-brands fa-instagram', href: '#' },
  { icon: 'fa-brands fa-facebook-f', href: '#' },
  { icon: 'fa-brands fa-twitter', href: '#' },
  { icon: 'fa-brands fa-pinterest-p', href: '#' },
];

const utilityLinks = ['Style Guide', '404 Not Found', 'Password Protected', 'Licences', 'Changelog'];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.contact}>
          <h4 className={styles.colTitle}>Contact Us</h4>
          <p className={styles.label}>Email</p>
          <p className={styles.value}>needhelp@Organia.com</p>
          <p className={styles.label}>Phone</p>
          <p className={styles.value}>666 888 888</p>
          <p className={styles.label}>Address</p>
          <p className={styles.value}>88 road, borklyn street, USA</p>
        </div>

        <div className={styles.brand}>
          <div className={styles.logoRow}>
            <LogoSvg />
            <span className={styles.logoText}>Belaléa</span>
          </div>
          <p className={styles.tagline}>
            Следите за новостями и акциями<br />в наших социальных сетях, подпишитесь!
          </p>
          <div className={styles.socials}>
            {social.map((s) => (
              <a key={s.icon} href={s.href} className={styles.socialLink}>
                <i className={s.icon} />
              </a>
            ))}
          </div>
        </div>

        <div className={styles.utility}>
          <h4 className={styles.colTitle}>Utility Pages</h4>
          <ul className={styles.utilList}>
            {utilityLinks.map((l) => (
              <li key={l}>
                <a href="#" className={styles.utilLink}>{l}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
