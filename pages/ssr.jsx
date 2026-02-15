import Link from 'next/link';
import styles from '../styles/Demo.module.css';

export default function SSRPage({ timestamp, randomNumber, userAgent, posts }) {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <Link href="/" className={styles.backLink}>
          ← Retour
        </Link>
        <h1>Server-Side Rendering (SSR)</h1>
      </header>

      <main className={styles.main}>
        <div className={styles.infoBox}>
          <h2>🔄 Comment ça fonctionne ?</h2>
          <p>
            Avec <code>getServerSideProps</code>, Next.js exécute cette fonction
            côté serveur <strong>à chaque requête</strong>. Le HTML est généré
            sur le serveur et envoyé au client.
          </p>
        </div>

        <div className={styles.dataSection}>
          <h2>Données générées côté serveur :</h2>
          
          <div className={styles.dataCard}>
            <h3>⏰ Timestamp du serveur</h3>
            <p className={styles.value}>{timestamp}</p>
            <small>Rafraîchissez la page pour voir un nouveau timestamp</small>
          </div>

          <div className={styles.dataCard}>
            <h3>🎲 Nombre aléatoire</h3>
            <p className={styles.value}>{randomNumber}</p>
            <small>Généré côté serveur à chaque requête</small>
          </div>

          <div className={styles.dataCard}>
            <h3>🌐 User Agent</h3>
            <p className={styles.value}>{userAgent}</p>
            <small>Détecté côté serveur depuis les headers HTTP</small>
          </div>
        </div>

        <div className={styles.postsSection}>
          <h2>📝 Articles récupérés via API</h2>
          <p className={styles.apiInfo}>
            Ces données sont récupérées depuis JSONPlaceholder au moment du rendu serveur
          </p>
          <div className={styles.postsGrid}>
            {posts.slice(0, 3).map((post) => (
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
{`export async function getServerSideProps(context) {
  // Exécuté côté serveur à chaque requête
  const timestamp = new Date().toISOString();
  const randomNumber = Math.floor(Math.random() * 1000);
  const userAgent = context.req.headers['user-agent'] || 'Unknown';

  // Récupération de données depuis une API
  const res = await fetch('https://jsonplaceholder.typicode.com/posts');
  const posts = await res.json();

  return {
    props: {
      timestamp,
      randomNumber,
      userAgent,
      posts,
    },
  };
}`}
          </pre>
        </div>

        <div className={styles.advantages}>
          <h2>✅ Avantages du SSR</h2>
          <ul>
            <li>Les données sont toujours fraîches</li>
            <li>Excellent pour le SEO (contenu visible dans le HTML source)</li>
            <li>Accès aux informations de requête (cookies, headers, etc.)</li>
            <li>Pas de "flash" de chargement côté client</li>
          </ul>
        </div>
      </main>
    </div>
  );
}

// Cette fonction s'exécute côté serveur à chaque requête
export async function getServerSideProps(context) {
  const timestamp = new Date().toISOString();
  const randomNumber = Math.floor(Math.random() * 1000);
  const userAgent = context.req.headers['user-agent'] || 'Unknown';

  try {
    const res = await fetch('https://jsonplaceholder.typicode.com/posts');
    const posts = await res.json();

    return {
      props: {
        timestamp,
        randomNumber,
        userAgent,
        posts: posts.slice(0, 10),
      },
    };
  } catch (error) {
    return {
      props: {
        timestamp,
        randomNumber,
        userAgent,
        posts: [],
      },
    };
  }
}
