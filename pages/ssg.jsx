import Link from 'next/link';
import styles from '../styles/Demo.module.css';

export default function SSGPage({ buildTimestamp, posts }) {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <Link href="/" className={styles.backLink}>
          ← Retour
        </Link>
        <h1>Static Site Generation (SSG)</h1>
      </header>

      <main className={styles.main}>
        <div className={styles.infoBox}>
          <h2>⚡ Comment ça fonctionne ?</h2>
          <p>
            Avec <code>getStaticProps</code>, Next.js génère le HTML
            <strong> une seule fois au moment du build</strong>. Cette page
            statique est ensuite servie à tous les utilisateurs.
          </p>
        </div>

        <div className={styles.dataSection}>
          <h2>Données générées au build :</h2>
          
          <div className={styles.dataCard}>
            <h3>🏗️ Timestamp du build</h3>
            <p className={styles.value}>{buildTimestamp}</p>
            <small>
              Cette valeur ne change pas entre les requêtes (générée au build)
            </small>
          </div>

          <div className={styles.warningBox}>
            <strong>⚠️ Remarquez :</strong> Contrairement au SSR, le timestamp
            reste le même même si vous rafraîchissez la page. C'est parce que
            la page a été pré-générée au moment du build !
          </div>
        </div>

        <div className={styles.postsSection}>
          <h2>📝 Articles pré-récupérés</h2>
          <p className={styles.apiInfo}>
            Ces données ont été récupérées depuis l'API au moment du build
          </p>
          <div className={styles.postsGrid}>
            {posts.slice(0, 6).map((post) => (
              <div key={post.id} className={styles.postCard}>
                <h3>{post.title}</h3>
                <p>{post.body.substring(0, 100)}...</p>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.codeSection}>
          <h2>💻 Code source</h2>
          <pre className={styles.code}>
{`export async function getStaticProps() {
  // Exécuté UNE SEULE FOIS au moment du build
  const buildTimestamp = new Date().toISOString();

  // Récupération de données depuis une API
  const res = await fetch('https://jsonplaceholder.typicode.com/posts');
  const posts = await res.json();

  return {
    props: {
      buildTimestamp,
      posts,
    },
  };
}`}
          </pre>
        </div>

        <div className={styles.advantages}>
          <h2>✅ Avantages du SSG</h2>
          <ul>
            <li>Performance maximale (pages statiques servies depuis CDN)</li>
            <li>Pas de calcul serveur à chaque requête</li>
            <li>Parfait pour le contenu qui change rarement</li>
            <li>Excellent pour le SEO</li>
            <li>Coûts d'hébergement réduits</li>
          </ul>
          
          <h2>⚠️ Limites du SSG</h2>
          <ul>
            <li>Les données sont figées au moment du build</li>
            <li>Nécessite un rebuild pour mettre à jour le contenu</li>
            <li>Pas adapté pour du contenu très dynamique</li>
          </ul>
        </div>
      </main>
    </div>
  );
}

// Cette fonction s'exécute UNE SEULE FOIS au moment du build
export async function getStaticProps() {
  const buildTimestamp = new Date().toISOString();

  try {
    const res = await fetch('https://jsonplaceholder.typicode.com/posts');
    const posts = await res.json();

    return {
      props: {
        buildTimestamp,
        posts: posts.slice(0, 20),
      },
    };
  } catch (error) {
    return {
      props: {
        buildTimestamp,
        posts: [],
      },
    };
  }
}
