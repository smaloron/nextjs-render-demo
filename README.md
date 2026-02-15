# Application Next.js - Démonstration du SSR (JavaScript)

Une application Next.js complète qui illustre les différentes méthodes de rendu : **SSR** (Server-Side Rendering), **SSG
** (Static Site Generation), **CSR** (Client-Side Rendering) et **ISR** (Incremental Static Regeneration).

## Table des matières

- [Aperçu](#aperçu)
- [Technologies utilisées](#technologies-utilisées)
- [Installation](#installation)
- [Utilisation](#utilisation)
- [Structure du projet](#structure-du-projet)
- [Les différentes méthodes de rendu](#les-différentes-méthodes-de-rendu)
- [Concepts clés](#concepts-clés)

## Aperçu

Cette application démontre de manière interactive et visuelle les quatre principales approches de rendu dans Next.js :

1. **SSR (Server-Side Rendering)** - Rendu côté serveur à chaque requête
2. **SSG (Static Site Generation)** - Génération statique au moment du build
3. **CSR (Client-Side Rendering)** - Rendu côté client traditionnel
4. **ISR (Incremental Static Regeneration)** - Régénération statique incrémentale

Chaque page démontre concrètement le fonctionnement de la méthode avec :

- Des exemples de code source
- Des données dynamiques
- Des explications détaillées
- Les avantages et limites de chaque approche

## Technologies utilisées

- **Next.js 14** - Framework React avec rendu hybride
- **React 18** - Bibliothèque UI
- **JavaScript (ES6+)** - Langage de programmation
- **CSS Modules** - Styles scopés par composant

## Installation

### Prérequis

- Node.js 18.x ou supérieur
- npm ou yarn

### Étapes d'installation

1. **Téléchargez et décompressez le projet**

2. **Installez les dépendances**
   ```bash
   npm install
   # ou
   yarn install
   ```

3. **Lancez le serveur de développement**
   ```bash
   npm run dev
   # ou
   yarn dev
   ```

4. **Ouvrez votre navigateur**
   ```
   http://localhost:3000
   ```

## Utilisation

### Mode développement

```bash
npm run dev
```

L'application sera accessible sur `http://localhost:3000`

### Build de production

```bash
npm run build
npm start
```

### Navigation dans l'application

1. **Page d'accueil** (`/`) - Présentation des 4 méthodes de rendu
2. **SSR** (`/ssr`) - Démonstration du Server-Side Rendering
3. **SSG** (`/ssg`) - Démonstration du Static Site Generation
4. **CSR** (`/csr`) - Démonstration du Client-Side Rendering
5. **ISR** (`/isr`) - Démonstration de l'Incremental Static Regeneration

## Structure du projet

```
nextjs-ssr-demo/
├── pages/
│   ├── _app.jsx          # Configuration de l'application
│   ├── index.jsx         # Page d'accueil
│   ├── ssr.jsx           # Page SSR avec getServerSideProps
│   ├── ssg.jsx           # Page SSG avec getStaticProps
│   ├── csr.jsx           # Page CSR avec useEffect
│   └── isr.jsx           # Page ISR avec revalidate
├── styles/
│   ├── globals.css       # Styles globaux
│   ├── Home.module.css   # Styles de la page d'accueil
│   └── Demo.module.css   # Styles des pages de démo
├── package.json
├── next.config.js
└── README.md
```

## Les différentes méthodes de rendu

### 1. Server-Side Rendering (SSR)

**Fichier :** `pages/ssr.jsx`

```javascript
export async function getServerSideProps(context) {
    // Code exécuté côté serveur à CHAQUE requête
    const data = await fetchData();

    return {
        props: {data}
    };
}
```

**Caractéristiques :**

- Exécuté côté serveur à chaque requête
- Données toujours fraîches
- Excellent pour le SEO
- Accès aux headers, cookies, etc.
- Plus lent que SSG (calcul à chaque requête)

**Cas d'usage :**

- Données personnalisées par utilisateur
- Contenu nécessitant une authentification
- Données changeant constamment

### 2. Static Site Generation (SSG)

**Fichier :** `pages/ssg.jsx`

```javascript
export async function getStaticProps() {
    // Code exécuté UNE SEULE FOIS au build
    const data = await fetchData();

    return {
        props: {data}
    };
}
```

**Caractéristiques :**

- Généré au moment du build
- Performance maximale (pages statiques)
- Peut être servi depuis un CDN
- Excellent pour le SEO
- Données figées jusqu'au prochain build

**Cas d'usage :**

- Pages marketing
- Documentation
- Blog avec contenu stable
- Landing pages

### 3. Client-Side Rendering (CSR)

**Fichier :** `pages/csr.jsx`

```javascript
export default function Page() {
    const [data, setData] = useState(null);

    useEffect(() => {
        // Code exécuté côté client après le montage
        fetch('/api/data')
            .then(res => res.json())
            .then(setData);
    }, []);

    return <div>{data && <Content data={data}/>}</div>;
}
```

**Caractéristiques :**

- Chargement initial rapide (HTML vide)
- Pas de charge serveur pour les données
- Parfait pour les apps très interactives
- Mauvais pour le SEO
- "Flash" de chargement visible

**Cas d'usage :**

- Dashboards privés
- Applications SaaS
- Interfaces très interactives

### 4. Incremental Static Regeneration (ISR)

**Fichier :** `pages/isr.jsx`

```javascript
export async function getStaticProps() {
    const data = await fetchData();

    return {
        props: {data},
        revalidate: 10, // Régénération toutes les 10 secondes
    };
}
```

**Caractéristiques :**

- Combine les avantages de SSG et SSR
- Pages statiques rapides
- Régénération automatique périodique
- Pas besoin de rebuild complet
- Excellent pour le SEO

**Cas d'usage :**

- E-commerce (catalogue de produits)
- Blog avec mises à jour régulières
- Portails d'actualités
- Tout contenu nécessitant fraîcheur ET performance

## Concepts clés

### Quand utiliser quelle méthode ?

| Critère                   | SSR   | SSG   | CSR   | ISR   |
|---------------------------|-------|-------|-------|-------|
| **Performance**           | ⭐⭐⭐   | ⭐⭐⭐⭐⭐ | ⭐⭐    | ⭐⭐⭐⭐⭐ |
| **SEO**                   | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐     | ⭐⭐⭐⭐⭐ |
| **Fraîcheur des données** | ⭐⭐⭐⭐⭐ | ⭐     | ⭐⭐⭐⭐  | ⭐⭐⭐⭐  |
| **Coût serveur**          | ⭐⭐    | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐  |
| **Complexité**            | ⭐⭐    | ⭐⭐⭐   | ⭐     | ⭐⭐⭐   |

### Vérifier le type de rendu

Pour vérifier quel type de rendu est utilisé :

1. **Afficher le code source** (Ctrl+U ou Cmd+U)
    - SSR/SSG/ISR : Le contenu est présent dans le HTML
    - CSR : Le contenu n'est PAS dans le HTML source

2. **Regarder le timestamp**
    - SSR : Change à chaque rafraîchissement
    - SSG : Ne change jamais (figé au build)
    - CSR : Se charge après le montage
    - ISR : Change après le délai de revalidation

3. **Désactiver JavaScript**
    - SSR/SSG/ISR : Le contenu reste visible
    - CSR : La page est vide

## Points importants

### Performance

- **SSG et ISR** offrent les meilleures performances (pages statiques)
- **SSR** est plus lent mais garantit des données fraîches
- **CSR** a un chargement initial rapide mais un "flash" de contenu

### SEO

- **SSR, SSG et ISR** sont excellents pour le SEO
- **CSR** est mauvais pour le SEO (contenu chargé dynamiquement)

### Hydration

Next.js utilise l'**hydration** : le HTML est rendu côté serveur, puis React "hydrate" le DOM pour le rendre interactif
côté client.

## Pour aller plus loin

### Documentation officielle

- [Next.js Documentation](https://nextjs.org/docs)
- [Data Fetching](https://nextjs.org/docs/basic-features/data-fetching)
- [Rendering](https://nextjs.org/docs/basic-features/pages)

### Améliorations possibles

- Ajouter des exemples avec API Routes
- Implémenter getStaticPaths pour les routes dynamiques
- Ajouter des tests unitaires
- Intégrer une vraie base de données
- Ajouter l'authentification NextAuth.js

## Licence

Ce projet est à but éducatif et libre d'utilisation.

## Contribution

N'hésitez pas à :

- Signaler des bugs
- Proposer des améliorations
- Ajouter de nouveaux exemples

