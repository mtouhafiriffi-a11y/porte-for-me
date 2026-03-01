# 🎓 Porte For Me - Portfolio Meryem Touhafi Riffi

Portfolio professionnel moderne et responsif pour Meryem Touhafi Riffi, étudiante en 1ère année à l'ESISA.

## 🚀 Technologie

- **Framework**: Next.js 14
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **Icons**: React Icons
- **Hosting**: Vercel

## ✨ Caractéristiques

- ✅ Design moderne et responsif
- ✅ Navigation fluide avec smooth scroll
- ✅ Animations et transitions élégantes
- ✅ Optimisé pour SEO
- ✅ Mobile-first approach
- ✅ Performance optimale
- ✅ Intégration LinkedIn

## 📋 Sections

1. **navbar** - Navigation sticky
2. **Héro** - Présentation principale avec CTA
3. **À Propos** - Biographie et formation
4. **Compétences** - 6 catégories de skills
5. **Projets** - Showcase des projets académiques
6. **Contact** - Liens de contact (LinkedIn, Email)
7. **Footer** - Pied de page

## 🛠️ Installation Locale

### Prérequis
- Node.js 18+
- npm ou yarn

### Étapes

1. **Clone le repository**
```bash
git clone https://github.com/mtouhafiriffi-a11y/porte-for-me.git
cd porte-for-me
```

2. **Installe les dépendances**
```bash
npm install
```

3. **Configure les variables d'environnement**
```bash
cp .env.example .env.local
```

Modifiez `.env.local` avec vos informations:
```
NEXT_PUBLIC_LINKEDIN_URL=https://www.linkedin.com/in/meryem-touhafi-riffi
NEXT_PUBLIC_EMAIL=meryem.touhafi@example.com
```

4. **Lance le serveur de développement**
```bash
npm run dev
```

Ouvrez [http://localhost:3000](http://localhost:3000) dans votre navigateur.

## 📦 Scripts Disponibles

```bash
npm run dev      # Lance le serveur de développement
npm run build    # Crée la build production
npm start        # Lance la production
npm run lint     # Execute ESLint
```

## 🚀 Déploiement sur Vercel

### Méthode 1: Avec GitHub (Recommandé)

1. **Push votre code sur GitHub**
```bash
git add .
git commit -m "Initial commit: Portfolio Next.js"
git push origin main
```

2. **Connectez à Vercel**
   - Allez sur [vercel.com](https://vercel.com)
   - Cliquez "New Project"
   - Sélectionnez votre repository GitHub
   - Cliquez "Import"

3. **Vercel déploiera automatiquement** 🎉

### Méthode 2: Avec Vercel CLI

```bash
# Installez Vercel CLI
npm i -g vercel

# Déployez
vercel
```

### Méthode 3: Push et Déploiement Manuel

```bash
# Configurez votre remote vers Vercel
# (Instructions disponibles sur votre dashboard Vercel)

git push vercel main
```

## 📝 Structure du Projet

```
porte-for-me/
├── app/
│   ├── layout.tsx          # Layout principal
│   ├── page.tsx            # Page d'accueil
│   └── globals.css         # Styles globaux
├── components/
│   ├── Navbar.tsx          # Navigation
│   ├── Hero.tsx            # Section hero
│   ├── About.tsx           # À propos
│   ├── Skills.tsx          # Compétences
│   ├── Projects.tsx        # Projets
│   ├── Contact.tsx         # Contact
│   └── Footer.tsx          # Footer
├── public/                 # Fichiers statiques
├── package.json            # Dépendances
├── tsconfig.json           # Config TypeScript
├── tailwind.config.ts      # Config Tailwind
├── postcss.config.js       # Config PostCSS
├── next.config.js          # Config Next.js
├── vercel.json             # Config Vercel
├── .env.example            # Variables d'environnement
├── .gitignore              # Git ignore
└── README.md               # Ce fichier
```

## 🎨 Personnalisation

### Modifier les Couleurs

Éditez `tailwind.config.ts`:
```ts
theme: {
  extend: {
    colors: {
      primary: '#2563eb',
      secondary: '#1e40af',
      accent: '#0ea5e9',
    },
  },
}
```

### Ajouter des Projets

Éditez `components/Projects.tsx` et ajoutez des éléments au tableau `projectsData`.

### Mettre à Jour le Contenu

Modifiez directement les fichiers des composants dans le dossier `components/`.

## 🔧 Commandes Git Essentielles

```bash
# Cloner le repo
git clone <url>

# Créer une branche
git checkout -b feature/nom-feature

# Commit
git add .
git commit -m "Description du changement"

# Push vers GitHub
git push origin main

# Pull des changements
git pull origin main
```

## 📱 Responsive Design

Le site s'adapte parfaitement à:
- 📱 Mobile < 640px
- 🖥️ Tablette 640px - 1024px
- 💻 Desktop > 1024px

## 🔍 Optimisations SEO

- Meta tags complets
- Open Graph configuré
- Métadonnées structurées
- Mobile-friendly
- Performance optimale

## 📧 Contact & Support

- LinkedIn: [Meryem Touhafi Riffi](https://www.linkedin.com/in/meryem-touhafi-riffi)
- Email: meryem.touhafi@example.com

## 📄 License

Ce projet est sous la license MIT. Consultez le fichier LICENSE pour plus de détails.

---

**Créé avec ❤️ par Meryem Touhafi Riffi - ESISA 2026**
