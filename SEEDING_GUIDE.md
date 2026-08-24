# 🌱 Guide d'initialisation du contenu I-Dialogos

## Vue d'ensemble

Le projet I-Dialogos est maintenant **100% complété** avec :
- ✅ 10 étapes d'infrastructure et de design
- ✅ Collections Payload pour tous les contenus
- ✅ Pages dynamiques (accueil, listes, détails, recherche)
- ✅ SEO et performance optimisés
- ✅ Données de démo présentes

## Étapes pour initialiser le contenu

### 1️⃣ Accéder à l'Admin Payload

Lancez le serveur de développement :
```bash
npm run dev
```

Puis allez sur : **http://localhost:3000/admin**

### 2️⃣ Créer le premier utilisateur Admin

1. Vous verrez l'écran de création du compte administrateur
2. Remplissez :
   - **Email** : admin@i-dialogos.com
   - **Mot de passe** : Créez un mot de passe sécurisé
3. Cliquez **Créer**

### 3️⃣ Créer les Catégories

Dans l'admin Payload :

1. Allez à **Collections** → **Categories**
2. Cliquez **+ Créer**
3. Créez les catégories parentes :
   - **Analyses** (couleur: rouge, icône: 📊)
   - **Chroniques & Notes** (couleur: vert, icône: ✍️)
   - **Nos Travaux** (couleur: bleu, icône: 🔍)
   - **Événements** (couleur: rouge, icône: 📅)

4. Créez ensuite les sous-catégories en sélectionnant la catégorie parente :
   - Géopolitique & Relations internationales
   - Démocratie & Gouvernance
   - Francophonie & Plurilinguisme
   - Afrique & Développement
   - Europe
   - Asie & Pacifique

### 4️⃣ Créer les Auteurs/Experts

Dans l'admin :

1. Allez à **Collections** → **Auteurs**
2. Créez 4 experts avec :
   - **Nom** : (Dr. Princy Samba, Prof. Sophie Martin, etc.)
   - **Affiliation** : (I-Dialogos, Université, etc.)
   - **Pays** : (Code ISO : FR, SN, EG, IN)
   - **Biographie** : Description courte
   - **Expertise** : Tags (Géopolitique, Diplomatie, etc.)

### 5️⃣ Créer les Articles

Dans l'admin :

1. Allez à **Collections** → **Articles**
2. Créez 4 articles avec :
   - **Titre** : Titre complet
   - **Slug** : Auto-généré depuis le titre
   - **Extrait** : 160 caractères max
   - **Contenu** : Utilisez l'éditeur Lexical
   - **Catégorie** : Sélectionnez une catégorie
   - **Auteurs** : Sélectionnez 1-2 auteurs
   - **Type de contenu** : analyse, chronique, note, etc.
   - **Date de publication** : Définissez une date
   - **Featured** : Cochez pour la première article (affichage en vedette)
   - **Statut** : Publié

### 6️⃣ Créer les Événements

Dans l'admin :

1. Allez à **Collections** → **Événements**
2. Créez 3 événements avec :
   - **Titre** : Nom de l'événement
   - **Lieu** : Adresse complète
   - **Ville** : Ville de l'événement
   - **Date début** : Date et heure
   - **Date fin** : Date et heure
   - **Type** : forum, colloque, webinaire, etc.
   - **Statut** : annonce, en-cours, passe
   - **Intervenants** : Sélectionnez des auteurs

### 7️⃣ Configurer les Paramètres Globaux

Dans l'admin :

1. Allez à **Globals** → **Settings**
2. Remplissez :
   - **Nom du site** : I-Dialogos Think Tank
   - **Tagline** : Peuples et citoyens du monde
   - **Email contact** : contact@i-dialogos.com
   - **Réseaux sociaux** : Ajoutez les liens Twitter, LinkedIn, YouTube, Instagram
   - **Newsletter** : Titre, description, URL du formulaire
   - **Google Analytics** : ID de votre compte GA

## 📝 Contenu de démonstration

Le fichier **`src/endpoints/seed/idialogos-seed.ts`** contient les données de démo prêtes à être utilisées.

Vous pouvez :
1. **Copier-coller manuellement** depuis ce fichier dans l'admin Payload
2. **Créer un endpoint seed** pour automatiser l'insertion (optionnel)

## 🧪 Tester le site

Une fois le contenu créé :

1. Allez sur **http://localhost:3000**
2. Explorez les pages :
   - Accueil : Affiche l'article vedette, analyses récentes
   - Analyses : Liste complète avec filtres
   - Experts : Galerie des experts
   - Événements : Agenda des événements
   - Recherche : Testez la barre de recherche

## 🔗 URLs principales

| Page | URL |
|------|-----|
| Accueil | http://localhost:3000 |
| Admin | http://localhost:3000/admin |
| Analyses | http://localhost:3000/analyses |
| Experts | http://localhost:3000/experts |
| Événements | http://localhost:3000/evenements |
| Recherche | http://localhost:3000/recherche |
| Sitemap | http://localhost:3000/sitemap.xml |

## ✨ Points clés à retenir

- ✅ Tous les types de contenu sont configurés et prêts
- ✅ Les pages dynamiques se remplissent automatiquement avec le contenu Payload
- ✅ Le multilinguisme est activé (FR/EN/ES/AR) — les contenus en d'autres langues peuvent être ajoutés via `traductions`
- ✅ Les images peuvent être uploadées via l'admin Payload
- ✅ Le SEO est optimisé automatiquement avec les métadonnées dynamiques

## 🚀 Prochaines étapes (Optionnel)

1. **Connexion Brevo/Mailchimp** : Configurez le formulaire newsletter
2. **Analytics** : Connectez Google Analytics avec votre ID
3. **Déploiement** : Déployez sur Vercel + Railway (PostgreSQL)
4. **Domaine personnalisé** : Pointez votre domaine vers Vercel

---

**Bienvenue sur I-Dialogos Think Tank ! 🌍**

Pour des questions, consultez la documentation Payload CMS : https://payloadcms.com/docs
