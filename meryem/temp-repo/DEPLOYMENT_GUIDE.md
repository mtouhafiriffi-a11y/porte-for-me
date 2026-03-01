# 📤 Guide du Déploiement Vercel

## 🚀 Étapes Rapides pour Déployer sur Vercel

### ÉTAPE 1️⃣: Configurer Git (si pas déjà fait)

```bash
# Allez dans le dossier du projet
cd c:\Users\elaid\OneDrive\Desktop\meryem\temp-repo

# Initialisez le repo (déjà fait, mais on confirme)
git init

# Configurez votre identité Git
git config --global user.name "Meryem Touhafi Riffi"
git config --global user.email "meryem.touhafi@example.com"
```

### ÉTAPE 2️⃣: Commit Initial

```bash
# Ajouter tous les fichiers
git add .

# Créer le commit initial
git commit -m "chore: Portfolio Next.js initial commit"
```

### ÉTAPE 3️⃣: Créer le Repository GitHub

1. Allez sur [github.com/new](https://github.com/new)
2. Créez un nouveau repository: **porte-for-me**
3. Ne cochez PAS "Initialize with README" (on l'a déjà)
4. Cliquez "Create Repository"

### ÉTAPE 4️⃣: Connecter Votre Repo Local à GitHub

```bash
# Ajouter l'origin
git remote add origin https://github.com/mtouhafiriffi-a11y/porte-for-me.git

# Vérifier la branche
git branch -M main

# Pusher le code
git push -u origin main
```

**💡 NOTE**: Remplacez `mtouhafiriffi-a11y` par votre vrai nom d'utilisateur GitHub

### ÉTAPE 5️⃣: Déployer sur Vercel

#### Option A: Déploiement Via Site Vercel (Plus facile ✅)

1. Allez sur [vercel.com](https://vercel.com)
2. Inscrivez-vous avec GitHub (si pas déjà inscrit)
3. Cliquez "New Project"
4. Sélectionnez le repository **porte-for-me**
5. Cliquez "Import"
6. Vercel va:
   - Auto-détecter Next.js ✓
   - Configurer les variables d'env ✓
   - Créer la build ✓
   - Déployer automatiquement ✓

7. Vous recevrez une URL:
   ```
   https://porte-for-me.vercel.app
   ```

#### Option B: Déploiement Via Vercel CLI

```bash
# Installer Vercel CLI (une seule fois)
npm install -g vercel

# Connectez votre compte
vercel login

# Déployez
vercel

# Déploiement automatique du dossier courant
```

## 📝 Commandes Récapitulatif

### Cloner un Repo Existant (utile pour récupérer les updates)

```bash
git clone https://github.com/mtouhafiriffi-a11y/porte-for-me.git
cd porte-for-me
npm install
npm run dev
```

### Mettre à Jour le Code

```bash
# Modifiez les fichiers...

# Ajoutez les changements
git add .

# Commitez
git commit -m "feat: Description du changement"

# Pushez
git push origin main

# Vercel déploie automatiquement! 🎉
```

### Créer une Branche pour les Features

```bash
# Créer une branche
git checkout -b feature/nouvelle-section

# Faire vos changements...
git add .
git commit -m "feat: Ajout nouvelle section"

# Pushez la branche
git push origin feature/nouvelle-section

# Sur GitHub/Vercel: Créez une Pull Request
```

## 🔑 Variables d'Environnement pour Vercel

Sur Vercel Dashboard:
1. Aller dans **Settings** → **Environment Variables**
2. Ajouter:
   ```
   NEXT_PUBLIC_LINKEDIN_URL=https://www.linkedin.com/in/meryem-touhafi-riffi
   NEXT_PUBLIC_EMAIL=meryem.touhafi@example.com
   ```
3. Redéployer pour appliquer

## ✅ Checklist de Déploiement

- [ ] Repo GitHub créé
- [ ] Code pushé sur GitHub
- [ ] Compte Vercel créé
- [ ] Repository importé dans Vercel
- [ ] Build réussie
- [ ] Site en ligne ✓
- [ ] Variables d'environnement configurées
- [ ] URL personnalisée ajoutée (optionnel)

## 🎯 Domaine Personnalisé (Optionnel)

1. Allez dans Vercel Dashboard → **Settings**
2. Cliquez **Domains**
3. Ajoutez votre domaine
4. Suivez les instructions DNS

**Exemple:**
```
Domain: portfolio-meryem.com
```

## 🔄 Re-déploiement

À chaque `git push`, Vercel redéploie automatiquement!

```bash
# Modifiez et commitez
git add . && git commit -m "update: Change description" && git push

# Vercel détecte et déploie automatiquement ✨
```

## 🆘 Troubleshooting

### Build Error: "npm: command not found"

```bash
# Vérifier Node.js installation
node --version

# Si pas installé: Allez sur nodejs.org et installez
```

### Git Error: "fatal: not a git repository"

```bash
# Naviguer au bon dossier
cd c:\Users\elaid\OneDrive\Desktop\meryem\temp-repo

# Réinitialiser git
git init
```

### Vercel Build Failing

- Vérifiez le fichier `vercel.json`
- Checkerez `next.config.js`
- Consultez les logs Vercel dans le Dashboard

## 📞 Support

- **GitHub Issues**: N'hésitez pas à créer une issue
- **Vercel Support**: [vercel.com/support](https://vercel.com/support)
- **Next.js Docs**: [nextjs.org/docs](https://nextjs.org/docs)

---

**Est-ce que tout est prêt? Lancez `git push` et voyez votre portfolio en ligne! 🚀**
