# 📧 Configuration des Emails Automatiques (GRATUIT)

Votre plateforme peut maintenant envoyer des emails de confirmation automatiques après chaque inscription !

## 🎯 Comment Obtenir Votre Clé API Gratuite (2 minutes)

### Étape 1 : Créer un Compte Resend (Gratuit)
1. Allez sur **https://resend.com**
2. Cliquez sur **"Sign Up"** (Inscription)
3. Utilisez votre email Gmail ou GitHub pour vous inscrire
4. **Pas besoin de carte bancaire !**

### Étape 2 : Obtenir Votre Clé API
1. Une fois connecté, allez dans **"API Keys"** dans le menu
2. Cliquez sur **"Create API Key"**
3. Donnez-lui un nom (ex: "PFB Production")
4. Sélectionnez **"Full Access"**
5. Cliquez sur **"Create"**
6. **Copiez la clé** (elle commence par `re_...`)

### Étape 3 : Configurer Votre Projet
1. Ouvrez le fichier `.env` dans votre projet
2. Remplacez `re_VOTRE_CLE_ICI` par votre vraie clé
3. Sauvegardez le fichier
4. **Redémarrez votre serveur** (`npm run dev`)

Exemple :
```bash
RESEND_API_KEY="re_AbCdEf123456_VotreCleSecrete"
```

## ✅ Limites Gratuites (Largement Suffisant)
- ✅ **3 000 emails par mois** GRATUITS
- ✅ Pas de limite de temps
- ✅ Pas de carte bancaire requise
- ✅ Support technique inclus

## 📬 Ce Qui Se Passe Maintenant

Dès qu'un utilisateur s'inscrit à une formation :
1. ✅ L'inscription est enregistrée dans MySQL
2. ✅ Un email professionnel est envoyé automatiquement
3. ✅ L'email contient :
   - Confirmation de paiement
   - Détails de la formation
   - Montant payé
   - Date d'inscription
   - Lien vers le profil

## 🎨 Design de l'Email

L'email est magnifique et professionnel :
- ✅ Couleurs PFB (Marine #1a2b4b + Or #f59e0b)
- ✅ Logo et branding
- ✅ Responsive (mobile + desktop)
- ✅ Tableau récapitulatif
- ✅ Bouton d'action

## 🧪 Tester l'Email

1. Configurez votre clé API (voir ci-dessus)
2. Redémarrez le serveur
3. Inscrivez-vous à une formation
4. Vérifiez votre boîte email !

## ⚠️ Note Importante

Pour l'instant, l'email sera envoyé depuis `onboarding@resend.dev` (domaine de test).

**Pour utiliser votre propre domaine** (ex: `noreply@pfb.bf`) :
1. Ajoutez votre domaine dans Resend
2. Configurez les DNS (ils vous guident)
3. Changez le `from:` dans `lib/email.ts`

Mais pour tester, le domaine par défaut fonctionne parfaitement !

## 🚀 Prêt ?

Une fois votre clé configurée, testez en vous inscrivant à une formation.
Vous recevrez un magnifique email de confirmation ! 📧✨
