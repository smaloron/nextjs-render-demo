import Link from 'next/link';
import styles from '../styles/Home.module.css';

export default function Home() {
  return (
    <div className={styles.container}>
      <main className={styles.main}>
        <h1 className={styles.title}>
          Démonstration Next.js - Server-Side Rendering
        </h1>

        <p className={styles.description}>
          Cette application illustre les différentes méthodes de rendu dans Next.js
        </p>

        <div className={styles.grid}>
          <Link href="/ssr" className={styles.card}>
            <h2>Server-Side Rendering (SSR) &rarr;</h2>
            <p>
              Rendu côté serveur à chaque requête. Les données sont fraîches à
              chaque chargement de page.
            </p>
            <code className={styles.code}>getServerSideProps</code>
          </Link>

          <Link href="/ssg" className={styles.card}>
            <h2>Static Site Generation (SSG) &rarr;</h2>
            <p>
              Pré-rendu au moment du build. Pages statiques ultra-rapides.
            </p>
            <code className={styles.code}>getStaticProps</code>
          </Link>

          <Link href="/csr" className={styles.card}>
            <h2>Client-Side Rendering (CSR) &rarr;</h2>
            <p>
              Rendu côté client avec React. Les données sont chargées après le
              montage du composant.
            </p>
            <code className={styles.code}>useEffect + fetch</code>
          </Link>

          <Link href="/isr" className={styles.card}>
            <h2>Incremental Static Regeneration (ISR) &rarr;</h2>
            <p>
              Combine SSG et SSR. Pages statiques qui se régénèrent
              périodiquement.
            </p>
            <code className={styles.code}>revalidate</code>
          </Link>
        </div>

        <div className={styles.explanation}>
          <h2>Pourquoi le SSR ?</h2>
          <ul>
            <li>✅ Meilleur SEO (contenu visible immédiatement)</li>
            <li>✅ Temps de chargement initial plus rapide</li>
            <li>✅ Données toujours à jour</li>
            <li>✅ Fonctionne sans JavaScript côté client</li>
          </ul>
        </div>
      </main>
    </div>
  );
}
