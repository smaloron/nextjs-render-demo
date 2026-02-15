import { useState, useEffect } from 'react';
import Link from 'next/link';
import styles from '../styles/Demo.module.css';

export default function CSRPage() {
  const [loading, setLoading] = useState(true);
  const [timestamp, setTimestamp] = useState('');
  const [posts, setPosts] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Cette fonction s'exécute côté client après le montage du composant
    const fetchData = async () => {
      try {
        setLoading(true);
        
        // Générer le timestamp côté client
        setTimestamp(new Date().toISOString());

        // Récupérer les données depuis l'API
        const res = await fetch('https://jsonplaceholder.typicode.com/posts');
        const data = await res.json();
        setPosts(data.slice(0, 6));
      } catch (err) {
        setError('Erreur lors du chargement des données');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <Link href="/" className={styles.backLink}>
          ← Retour
        </Link>
        <h1>Client-Side Rendering (CSR)</h1>
      </header>

      <main className={styles.main}>
        <div className={styles.infoBox}>
          <h2>🖥️ Comment ça fonctionne ?</h2>
          <p>
            Avec le CSR traditionnel, le HTML initial est vide. Les données sont
            chargées côté client avec <code>useEffect</code> et <code>fetch</code>
            après le montage du composant React.
          </p>
        </div>

        {loading ? (
          <div className={styles.loadingSection}>
            <div className={styles.spinner}></div>
            <p>Chargement des données côté client...</p>
            <small>
              Remarquez le temps de chargement et le "flash" avant l'affichage
              des données
            </small>
          </div>
        ) : error ? (
          <div className={styles.errorBox}>
            <p>❌ {error}</p>
          </div>
        ) : (
          <>
            <div className={styles.dataSection}>
              <h2>Données chargées côté client :</h2>
              
              <div className={styles.dataCard}>
                <h3>⏰ Timestamp client</h3>
                <p className={styles.value}>{timestamp}</p>
                <small>Généré dans le navigateur après le chargement de la page</small>
              </div>
            </div>

            <div className={styles.postsSection}>
              <h2>📝 Articles chargés dynamiquement</h2>
              <p className={styles.apiInfo}>
                Ces données ont été récupérées depuis l'API dans le navigateur
              </p>
              <div className={styles.postsGrid}>
                {posts.map((post) => (
                  <div key={post.id} className={styles.postCard}>
                    <h3>{post.title}</h3>
                    <p>{post.body.substring(0, 100)}...</p>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        <div className={styles.codeSection}>
          <h2>💻 Code source</h2>
          <pre className={styles.code}>
{`export default function CSRPage() {
  const [loading, setLoading] = useState(true);
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    // S'exécute côté client après le montage
    const fetchData = async () => {
      setLoading(true);
      const res = await fetch('https://...');
      const data = await res.json();
      setPosts(data);
      setLoading(false);
    };

    fetchData();
  }, []);

  if (loading) return <div>Chargement...</div>;

  return <div>{/* Affichage des données */}</div>;
}`}
          </pre>
        </div>

        <div className={styles.advantages}>
          <h2>✅ Avantages du CSR</h2>
          <ul>
            <li>Interactivité immédiate après le chargement initial</li>
            <li>Pas de charge sur le serveur pour les données</li>
            <li>Parfait pour les applications très interactives</li>
            <li>Transitions fluides entre les vues</li>
          </ul>
          
          <h2>⚠️ Limites du CSR</h2>
          <ul>
            <li>Mauvais pour le SEO (contenu non visible dans le HTML source)</li>
            <li>"Flash" de chargement visible</li>
            <li>Temps de chargement initial plus long</li>
            <li>Dépendance au JavaScript côté client</li>
            <li>Pas optimal pour le First Contentful Paint (FCP)</li>
          </ul>
        </div>

        <div className={styles.warningBox}>
          <strong>🔍 Astuce SEO :</strong> Faites "Afficher le code source" de
          cette page dans votre navigateur. Vous remarquerez que le contenu
          des articles n'est PAS présent dans le HTML source, contrairement aux
          pages SSR et SSG. C'est pourquoi le CSR n'est pas optimal pour le SEO.
        </div>
      </main>
    </div>
  );
}
