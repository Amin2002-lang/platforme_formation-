# 🚀 Guide de Déploiement sur Vercel (GRATUIT)

Félicitations ! Votre plateforme est prête pour le monde réel. Suivez ce guide pour mettre votre site en ligne gratuitement.

## 📦 Étape 1 : Préparer GitHub
1. Créez un compte sur [GitHub](https://github.com) si vous n'en avez pas.
2. Créez un nouveau dépôt (repository) nommé `plat-info`.
3. Poussez votre code sur GitHub :
   ```bash
   git init
   git add .
   git commit -m "Initial production commit"
   git branch -M main
   git remote add origin https://github.com/VOTRE_NOM/plat-info.git
   git push -u origin main
   ```

## 🌐 Étape 2 : Déployer sur Vercel (Hébergement)
1. Allez sur [Vercel](https://vercel.com) et connectez-vous avec votre compte GitHub.
2. Cliquez sur **"Add New"** > **"Project"**.
3. Importez votre dépôt `plat-info`.
4. **Très Important : Configurer les Variables d'Environnement**
   Dans la section "Environment Variables", ajoutez les clés suivantes de votre fichier `.env` :
   - `DATABASE_URL` (Utilisez une base de données Cloud comme TiDB ou Railway - voir Étape 3)
   - `NEXTAUTH_SECRET`
   - `NEXTAUTH_URL` (Votre URL Vercel, ex: `https://plat-info.vercel.app`)
   - `RESEND_API_KEY`
   - `GOOGLE_CLIENT_ID` (Si vous utilisez Google Login)
   - `GOOGLE_CLIENT_SECRET` (Si vous utilisez Google Login)

## 🗄️ Étape 3 : Base de Données Cloud (GRATUIT)
Comme votre base MySQL actuelle est locale, vous avez besoin d'une base accessible par Vercel :

### Option A : TiDB Cloud (Recommandé - Très Rapide)
1. Allez sur [TiDB Cloud](https://pingcap.com/tidb-cloud).
2. Créez un cluster "Serverless" (Gratuit).
3. Copiez la chaîne de connexion (Connection String).
4. Mettez à jour `DATABASE_URL` dans Vercel.

### Option B : Railway.app
1. Créez un projet MySQL sur Railway.
2. Copiez l'URL de connexion.

## 🛠️ Étape 4 : Finalisation
1. Une fois déployé, Vercel vous donnera une URL publique.
2. N'oubliez pas de mettre à jour `NEXTAUTH_URL` avec cette nouvelle adresse.
3. Si vous utilisez Google Login, ajoutez cette URL dans la console Google Cloud.

## ✅ Check-list de Production
- [ ] Base de données Cloud configurée
- [ ] Variables d'environnement ajoutées sur Vercel
- [ ] Clé Resend fonctionnelle
- [ ] Test d'inscription en ligne réussi

**Besoin d'aide pour une étape spécifique ? Demandez-moi !** 😊
