import { Link } from "react-router-dom";
import styles from './Header.module.css'; // <-- on importe le module CSS

export default function Header() {
  return (
    <header className={styles.header}>
      <h1 className={styles.title}>Bienvenue sur Memories Travel</h1>
      <p className={styles.subtitle}>Créer des souvenirs inoubliables</p>

      <nav>
        <Link to="/" className={styles.navLink}>Accueil</Link>
        <Link to="/destination" className={styles.navLink}>Destinations</Link>
      </nav>
    </header>
  )
}