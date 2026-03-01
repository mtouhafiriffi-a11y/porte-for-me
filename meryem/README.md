# Portfolio - Meryem Touhafi Riffi

Un site portfolio professionnel et moderne pour une étudiante en première année à l'ESISA.

## 📋 Structure du Projet

```
meryem/
├── index.html          # Page principale (HTML)
├── styles.css          # Feuilles de styles (CSS)
├── script.js           # Interactivité (JavaScript)
└── README.md           # Ce fichier
```

## 🎨 Caractéristiques

- **Design Responsive**: Adapté à tous les appareils (mobile, tablette, ordinateur)
- **Navigation Fluide**: Scroll doux entre les sections
- **Design Moderne**: Gradient, ombres, animations
- **Sections Complètes**:
  - Héros avec présentation personnelle
  - À Propos avec formation
  - Compétences avec 6 catégories
  - Projets en cours d'études
  - Contact avec lien LinkedIn

## 🚀 Comment Utiliser

### 1. Ouvrir le Site
- Double-cliquez sur `index.html` pour l'ouvrir dans votre navigateur
- Ou cliquez droit > "Ouvrir avec" > Navigateur web

### 2. Personnaliser le Contenu

#### Modifier les Informations Personnelles
- Ouvrez `index.html` dans un éditeur de texte
- Modifiez les sections selon vos besoins

#### Mettre à Jour le LinkedIn
Recherchez cette ligne dans `index.html`:
```html
href="https://www.linkedin.com/in/meryem-touhafi-riffi"
```
Remplacez par votre profil LinkedIn

#### Ajouter votre Email
Recherchez:
```html
<a href="mailto:meryem.touhafi@example.com"
```
Remplacez par votre vrai email

### 3. Customiser les Couleurs (Optionnel)

Dans `styles.css`, cherchez `:root` et modifiez les couleurs:
```css
:root {
    --primary-color: #2563eb;        /* Bleu principal */
    --secondary-color: #1e40af;      /* Bleu foncé */
    --accent-color: #0ea5e9;         /* Cyan */
}
```

## 📝 Sections Détaillées

### 🎯 Héros
- Titre accrocheur
- Sous-titre avec poste
- Description courte
- Boutons d'action (voir projets, LinkedIn)

### 👤 À Propos
- Présentation personnelle
- Informations de formation
- Passions et objectifs

### 🛠️ Compétences (6 catégories)
- Programmation
- Bases de Données
- Outils & Logiciels
- Soft Skills
- Langues
- Résolution de Problèmes

### 💼 Projets
- Cartes de projets avec tags
- Description et technologies utilisées
- Fléxible pour ajouter/modifier des projets

### 📧 Contact
- Lien LinkedIn
- Adresse Email
- Styles attrayants avec animations

## 🎯 Comment Ajouter des Projets

Trouvez cette section dans `index.html`:
```html
<div class="project-card">
    <div class="project-header">
        <h3>Projet 1</h3>
        <span class="project-tag">Python</span>
    </div>
    <p>Description de votre projet...</p>
    <div class="project-footer">
        <small>1ère année - ESISA</small>
    </div>
</div>
```

Dupliquez et modifiez cette structure pour ajouter vos projets.

## 🎨 Thèmes de Couleurs Prédéfinis

Vous pouvez changer complètement le look en modifiant `:root` dans `styles.css`:

### Option 1: Verde (Actuel - Bleu)
```css
--primary-color: #2563eb;
--secondary-color: #1e40af;
--accent-color: #0ea5e9;
```

### Option 2: Pourpre
```css
--primary-color: #7c3aed;
--secondary-color: #6d28d9;
--accent-color: #a78bfa;
```

### Option 3: Vert
```css
--primary-color: #059669;
--secondary-color: #047857;
--accent-color: #10b981;
```

## 📱 Responsive Design

Le site s'adapte automatiquement à:
- **Desktop** (1200px+)
- **Tablette** (768px - 1199px)
- **Mobile** (< 768px)

## ⚙️ Technologies Utilisées

- **HTML5**: Structure sémantique
- **CSS3**: Flexbox, Grid, Animations
- **JavaScript**: Smooth scroll, animations au scroll
- **Font Awesome**: Icônes vectorielles
- **Google Fonts**: (optionnel) Typographies professionnelles

## 🔧 Bonus: Ajouter des Icônes

Le site utilise Font Awesome. Pour ajouter d'autres icônes:
1. Visitez [fontawesome.com](https://fontawesome.com)
2. Trouvez l'icône que vous aimez
3. Utilisez: `<i class="fas fa-nomicone"></i>`

Exemples:
- `fa-linkedin` : LinkedIn
- `fa-github` : GitHub
- `fa-twitter` : Twitter
- `fa-instagram` : Instagram

## 📞 Support & Améliorations

Pour améliorer votre portfolio:
1. **Ajouter des images**: Créez un dossier `assets/images`
2. **Blog**: Ajoutez une section blog
3. **Télécharger CV**: Lien vers votre CV
4. **Footer amélioré**: Ajouter plus d'informations
5. **Formulaire de contact**: Intégrer un service comme Formspree

## ✅ Checklist Avant Publication

- [x] Mettre à jour nom et prénom
- [ ] Ajouter photo professionnelle
- [ ] Mettre à jour lien LinkedIn
- [ ] Ajouter email correct
- [ ] Vérifier les dates
- [ ] Ajouter vos vrais projets
- [ ] Tester sur mobile
- [ ] Relire pour les fautes

## 🚀 Déploiement (Gratuit)

### Option 1: GitHub Pages
1. Créez un repo GitHub
2. Pushez le code
3. Activez GitHub Pages dans les paramètres
4. Votre site est en ligne!

### Option 2: Netlify
1. Allez sur [netlify.com](https://netlify.com)
2. Connectez votre repo GitHub
3. Déployez en 1 clic

### Option 3: Vercel
1. Allez sur [vercel.com](https://vercel.com)
2. Importez votre repo
3. Déployez automatiquement

---

**Créé pour Meryem Touhafi Riffi - ESISA 2026** 🎓
