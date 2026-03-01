# 🚀 GUIDE: Pousser le Code sur GitHub

## ⚠️ Problème Rencontré

```
Error 403 - Permission denied to helaidi-web for porte-for-me.git
```

Cela signifie que l'utilisateur actuellement authentifié n'a pas les droits d'accès au repository.

---

## ✅ SOLUTION RECOMMANDÉE: Personal Access Token (PAT)

### Étape 1️⃣: Créer un Personal Access Token

1. Allez sur: **https://github.com/settings/tokens**
2. Connectez-vous avec votre compte GitHub (mtouhafiriffi-a11y)
3. Cliquez sur **"Generate new token"** → **"Generate new token (classic)"**
4. Remplissez:
   - **Note**: `Portfolio Push`
   - **Expiration**: 90 days (ou votre préférence)
5. Sélectionnez **"repo"** (donne l'accès complet aux repos)
6. Cliquez **"Generate token"**
7. **COPIEZ le token** (vous ne le verrez qu'une fois!)

### Étape 2️⃣: Pousser le Code

Ouvrez **PowerShell** et exécutez:

```powershell
cd "c:\Users\elaid\OneDrive\Desktop\meryem"
git push -u origin main
```

Quand on vous demande:
- **Username**: `mtouhafiriffi-a11y`
- **Password**: `[Coller votre token ici]`

✅ Le code sera poussé!

---

## 🔐 SOLUTION ALTERNATIVE: SSH Keys

### Étape 1️⃣: Vérifier si vous avez une clé SSH

```powershell
ls ~/.ssh/
```

Si vous voyez `id_rsa` ou `id_ed25519`: vous avez déjà une clé. Allez à l'Étape 2.

### Étape 2️⃣: Générer une Clé SSH (si nécessaire)

```powershell
ssh-keygen -t ed25519 -C "m.touhafiriffi@esisa.ac.ma"
```

Acceptez les défauts en appuyant sur **Entrée** 3 fois.

### Étape 3️⃣: Ajouter la Clé SSH à GitHub

1. Allez sur: **https://github.com/settings/keys**
2. Cliquez **"New SSH key"**
3. Copiez votre clé publique:

```powershell
cat ~/.ssh/id_ed25519.pub
```

4. Collez dans GitHub et cliquez **"Add SSH key"**

### Étape 4️⃣: Changer le Remote et Pousser

```powershell
cd "c:\Users\elaid\OneDrive\Desktop\meryem"

git remote set-url origin git@github.com:mtouhafiriffi-a11y/porte-for-me.git

git push -u origin main
```

✅ Le code sera poussé!

---

## 📊 Vérifier que c'est Bien Poussé

Allez sur: **https://github.com/mtouhafiriffi-a11y/porte-for-me**

Vous devez voir:
- ✅ index.html
- ✅ styles.css
- ✅ script.js
- ✅ README.md
- ✅ PUSH_INSTRUCTIONS.md
- ✅ temp-repo/ (Next.js)

---

## 📝 Commandes Récapitulatives

### Avec PAT (Plus facile):
```bash
git push -u origin main
# Username: mtouhafiriffi-a11y
# Password: YOUR_PERSONAL_ACCESS_TOKEN
```

### Avec SSH (Plus sécurisé):
```bash
git remote set-url origin git@github.com:mtouhafiriffi-a11y/porte-for-me.git
git push -u origin main
```

---

## 🆘 Troubleshooting

### "fatal: unable to access ... 403"
→ Les credentials sont incorrects ou vous n'avez pas les droits. Utilisez PAT.

### "Permission denied (publickey)"
→ Votre clé SSH n'a pas été ajoutée à GitHub. Allez sur https://github.com/settings/keys

### "fatal: 'origin' does not appear to be a 'git' repository"
→ Vous n'êtes pas dans le bon répertoire. Faites:
```bash
cd "c:\Users\elaid\OneDrive\Desktop\meryem"
```

---

## ✨ Après le Premier Push

Pour les futures mises à jour:

```powershell
cd "c:\Users\elaid\OneDrive\Desktop\meryem"

# Faire vos modifications...

git add .
git commit -m "feat: Description"
git push origin main
```

Vous n'aurez besoin de taper les credentials qu'une fois! 🎉

---

**Choisissez PAT ou SSH et lancez le push!** 🚀
