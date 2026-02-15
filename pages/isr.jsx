import Link from 'next/link';
import styles from '../styles/Demo.module.css';

export default function ISRPage({ timestamp, posts }) {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <Link href="/" className={styles.backLink}>
          ← Retour
        </Link>
        <h1>Incremental Static Regeneration (ISR)</h1>
      </header>

      <main className={styles.main}>
        <div className={styles.infoBox}>
          <h2>🔄 Comment ça fonctionne ?</h2>
          <p>
            L'ISR combine les avantages du SSG et du SSR. La page est pré-générée
            comme avec SSG, mais elle se <strong>régénère automatiquement</strong>
            après un certain délai (ici : 10 secondes).
          </p>
        </div>

        <div className={styles.dataSection}>
          <h2>Données avec régénération incrémentale :</h2>
          
          <div className={styles.dataCard}>
            <h3>🕒 Timestamp de génération</h3>
            <p className={styles.value}>{timestamp}</p>
            <small>
              Cette page se régénère toutes les 10 secondes. Rafraîchissez la
              page plusieurs fois pour voir le timestamp se mettre à jour !
            </small>
          </div>

          <div className={styles.highlightBox}>
            <strong>✨ Essayez ceci :</strong>
            <ol>
              <li>Notez le timestamp actuel</li>
              <li>Rafraîchissez la page immédiatement → Même timestamp (version en cache)</li>
              <li>Attendez 10+ secondes puis rafraîchissez → Nouveau timestamp !</li>
            </ol>
          </div>
        </div>

        <div className={styles.postsSection}>
          <h2>📝 Articles avec régénération</h2>
          <p className={styles.apiInfo}>
            Ces données sont récupérées depuis l'API et mises en cache pendant 10 secondes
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
  const timestamp = new Date().toISOString();

  const res = await fetch('https://jsonplaceholder.typicode.com/posts');
  const posts = await res.json();

  return {
    props: {
      timestamp,
      posts,
    },
    // La clé magique : revalidate
    // La page se régénère toutes les 10 secondes
    revalidate: 10,
  };
}`}
          </pre>
        </div>

        <div className={styles.flowDiagram}>
          <h2>🔄 Flux de régénération ISR</h2>
          <div className={styles.steps}>
            <div className={styles.step}>
              <span className={styles.stepNumber}>1</span>
              <div>
                <strong>Premier visiteur</strong>
                <p>Reçoit la version statique en cache</p>
              </div>
            </div>
            <div className={styles.arrow}>↓</div>
            <div className={styles.step}>
              <span className={styles.stepNumber}>2</span>
              <div>
                <strong>Après 10 secondes</strong>
                <p>Le prochain visiteur déclenche une régénération en arrière-plan</p>
              </div>
            </div>
            <div className={styles.arrow}>↓</div>
            <div className={styles.step}>
              <span className={styles.stepNumber}>3</span>
              <div>
                <strong>Régénération complétée</strong>
                <p>Les visiteurs suivants reçoivent la nouvelle version</p>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.advantages}>
          <h2>✅ Avantages de l'ISR</h2>
          <ul>
            <li>Performance du SSG (pages statiques rapides)</li>
            <li>Données fraîches comme avec SSR (mais avec délai)</li>
            <li>Pas besoin de rebuild complet pour mettre à jour</li>
            <li>Excellent pour le SEO</li>
            <li>Scalabilité maximale (CDN + régénération intelligente)</li>
          </ul>
          
          <h2>🎯 Cas d'usage idéaux</h2>
          <ul>
            <li>Blog avec contenu mis à jour régulièrement</li>
            <li>E-commerce avec catalogue de produits</li>
            <li>Dashboard avec métriques mises à jour périodiquement</li>
            <li>Toute page nécessitant un équilibre entre performance et fraîcheur</li>
          </ul>
        </div>
      </main>
    </div>
  );
}

export async function getStaticProps() {
  const timestamp = new Date().toISOString();

  try {
    const res = await fetch('https://jsonplaceholder.typicode.com/posts');
    const posts = await res.json();

    return {
      props: {
        timestamp,
        posts: posts.slice(0, 20),
      },
      // Régénération toutes les 10 secondes
      revalidate: 10,
    };
  } catch (error) {
    return {
      props: {
        timestamp,
        posts: [],
      },
      revalidate: 10,
    };
  }
}
