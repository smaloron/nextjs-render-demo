# Guide de démarrage rapide

## Installation en 3 étapes

### 1. Installer les dépendances

Ouvrez un terminal dans le dossier du projet et exécutez :

```bash
npm install
```

Cette commande va télécharger toutes les dépendances nécessaires (React, Next.js, etc.)


### 2. Lancer le serveur de développement

```bash
npm run dev
```

**Vous devriez voir :**
```
- ready started server on 0.0.0.0:3000, url: http://localhost:3000
- event compiled client and server successfully
```

### 3. Ouvrir l'application

Dans votre navigateur, allez sur :
```
http://localhost:3000
```

**C'est tout ! Vous êtes prêt à explorer l'application.**

---

## Comment utiliser l'application

### Explorer les différentes pages

1. **Page d'accueil** : Présentation générale des 4 méthodes de rendu
2. Cliquez sur chaque carte pour voir une démo interactive :
   - **SSR** : Regardez le timestamp changer à chaque rafraîchissement
   - **SSG** : Le timestamp reste figé (généré au build)
   - **CSR** : Observez le spinner de chargement
   - **ISR** : Attendez 10 secondes puis rafraîchissez pour voir la mise à jour

### Expériences recommandées

#### Test 1 : Comparer SSR vs SSG
1. Allez sur `/ssr` et notez le timestamp
2. Rafraîchissez (F5) → Le timestamp change
3. Allez sur `/ssg` et notez le timestamp
4. Rafraîchissez (F5) → Le timestamp reste identique

#### Test 2 : Vérifier le SEO
1. Allez sur `/ssr`
2. Faites clic droit → "Afficher le code source de la page"
3. Cherchez (Ctrl+F) le texte des articles → **Présent dans le HTML**
4. Répétez pour `/csr` → **Absent du HTML source**

#### Test 3 : Observer l'ISR
1. Allez sur `/isr`
2. Notez le timestamp actuel
3. Rafraîchissez immédiatement → Même timestamp (version en cache)
4. Attendez 15 secondes
5. Rafraîchissez → Nouveau timestamp ! (page régénérée)

---

## Commandes utiles

### Développement
```bash
npm run dev       # Lance le serveur de développement
```

### Production
```bash
npm run build     # Construit l'application pour la production
npm start         # Lance l'application en mode production
```

### Code
```bash
npm run lint      # Vérifie la qualité du code
```

---

## Problèmes courants

### Le port 3000 est déjà utilisé
```bash
# Utilisez un autre port
PORT=3001 npm run dev
```

### Erreur lors de l'installation
```bash
# Supprimez node_modules et réessayez
rm -rf node_modules
npm install
```

### La page ne se charge pas
1. Vérifiez que le serveur est bien lancé (`npm run dev`)
2. Essayez de rafraîchir le navigateur (Ctrl+Shift+R)
3. Vérifiez la console du navigateur (F12) pour les erreurs

---

## Points clés à retenir

### SSR (Server-Side Rendering)
- **Quand** : Données personnalisées, authentification
- **Code** : `getServerSideProps`
- Rendu à chaque requête

### SSG (Static Site Generation)
- **Quand** : Blog, marketing, documentation
- **Code** : `getStaticProps`
- Rendu au build

### CSR (Client-Side Rendering)
- **Quand** : Dashboards privés, apps interactives
- **Code** : `useEffect + fetch`
- Rendu côté client

### ISR (Incremental Static Regeneration)
- **Quand** : E-commerce, actualités
- **Code** : `getStaticProps + revalidate`
- Rendu statique + régénération périodique

---


**Besoin d'aide ? Consultez le README.md pour plus de détails !**
