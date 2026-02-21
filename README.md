# Portfolio OT/IIoT Engineer

Portfolio professionnel moderne pour ingénieur OT/IIoT, mettant en valeur l'expertise en convergence IT/OT, protocoles industriels et IIoT.

## 🚀 Démarrage rapide

### Installation

```bash
npm install
```

### Développement

```bash
npm run dev
```

L'application sera accessible sur `http://localhost:5173`

### Build de production

```bash
npm run build
```

Les fichiers optimisés seront générés dans le dossier `dist/`

## 📦 Déploiement

### Vercel

1. Installer Vercel CLI :
```bash
npm i -g vercel
```

2. Déployer :
```bash
vercel
```

Ou connectez votre repository GitHub à Vercel pour un déploiement automatique.

### Netlify

1. Installer Netlify CLI :
```bash
npm i -g netlify-cli
```

2. Déployer :
```bash
netlify deploy --prod
```

Ou glissez-déposez le dossier `dist/` sur [Netlify Drop](https://app.netlify.com/drop).

### Configuration Netlify (netlify.toml)

Un fichier `netlify.toml` est inclus pour la configuration automatique.

## 🎨 Personnalisation

### Modifier les informations personnelles

- **Hero** : `src/components/Hero.jsx`
- **Expertise** : `src/components/Expertise.jsx`
- **Projets** : `src/components/Projects.jsx`
- **Compétences** : `src/components/Skills.jsx`
- **Contact** : `src/components/Contact.jsx`

### Modifier les couleurs

Éditez les variables CSS dans `src/index.css` :

```css
:root {
  --primary: #0066cc;
  --secondary: #00a3e0;
  --dark: #0a1929;
  --accent: #ff6b35;
}
```

## 🛠️ Technologies

- **React 18** - Framework UI
- **Vite** - Build tool ultra-rapide
- **Lucide React** - Icônes modernes
- **CSS3** - Animations et design responsive

## 📱 Responsive

Le portfolio est entièrement responsive et optimisé pour :
- Desktop (1920px+)
- Laptop (1024px - 1919px)
- Tablet (768px - 1023px)
- Mobile (< 768px)

## ⚡ Performance

- Lazy loading des composants
- Optimisation des images
- CSS minifié
- Bundle JavaScript optimisé

## 📄 License

MIT
