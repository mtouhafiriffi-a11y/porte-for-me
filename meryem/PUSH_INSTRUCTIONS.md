# 🚀 Instructions Pour Pousser Le Code Sur GitHub

## ✅ Étape 1: Vérifier que tout est prêt

```powershell
cd "c:\Users\elaid\OneDrive\Desktop\meryem"
git log --oneline
git status
```

**Résultat attendu:**
```
39bbb2a (HEAD -> master) feat: Portfolio HTML/CSS/JS professionnel avec design premium 2026
On branch master
nothing to commit, working tree clean
```

---

## 📝 Étape 2: Créer un Repository GitHub

1. Allez sur: **https://github.com/new**
2. Remplissez:
   - **Repository name**: `portfolio-meryem` (ou autre nom)
   - **Description**: `Portfolio professionnel étudiant ESISA - Meryem Touhafi Riffi`
   - **Visibilité**: Public
3. Cliquez: **Create Repository**

**Note:** GitHub vous donnera une URL comme:
```
https://github.com/mtouhafiriffi-a11y/portfolio-meryem.git
```

---

## 🔗 Étape 3: Ajouter le Remote et Pusher

Exécutez ces commandes dans **PowerShell**:

```powershell
cd "c:\Users\elaid\OneDrive\Desktop\meryem"

# Ajouter le remote (remplacez l'URL par votre repo GitHub)
git remote add origin https://github.com/mtouhafiriffi-a11y/portfolio-meryem.git

# Renommer la branche
git branch -M main

# Pusher le code
git push -u origin main
```

### ⚠️ Important:
Remplacez `https://github.com/mtouhafiriffi-a11y/portfolio-meryem.git` par **votre vraie URL GitHub**!

---

## 📤 Étape 4: Vérifier que c'est bien Poussé

Allez sur: `https://github.com/YOUR_USERNAME/portfolio-meryem`

Vous devez voir:
- ✅ index.html
- ✅ styles.css
- ✅ script.js
- ✅ README.md
- ✅ temp-repo/ (dossier Next.js)

---

## 🚀 Pour les Futures Mises à Jour

Après chaque modification:

```powershell
cd "c:\Users\elaid\OneDrive\Desktop\meryem"

# Voir les changements
git status

# Ajouter les fichiers modifiés
git add .

# Créer un commit
git commit -m "update: Description du changement"

# Pousser vers GitHub
git push origin main
```

---

## 💡 Exemples de Messages de Commit

```bash
git commit -m "feat: Nouveau design CSS premium"
git commit -m "fix: Corriger le lien LinkedIn"
git commit -m "docs: Mettre à jour README"
git commit -m "style: Améliorer la navbar"
```

---

## 🔐 Si vous avez une erreur d'authentification

GitHub a retiré l'authentification par mot de passe. 
Utilisez plutôt un **Personal Access Token (PAT)**:

1. Allez sur: https://github.com/settings/tokens
2. Cliquez: **Generate new token**
3. Sélectionnez: `repo` (full control)
4. Générez et copiez le token
5. Lors du push, utilisez ce token comme mot de passe

---

## 📊 Résumé du Projet

**Fichiers Principaux:**
- `index.html` - Page principale (HTML)
- `styles.css` - Styles premium 2026 (CSS)
- `script.js` - Interactivité (JavaScript)
- `README.md` - Documentation
- `temp-repo/` - Projet Next.js alternatif

**Statut:** ✅ Prêt à être Poussé

---

**Lancez les commandes et votre portfolio sera en ligne sur GitHub!** 🎉
