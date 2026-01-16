🩺 Doctolib Clone (Android Kotlin)

Une application mobile Android inspirée de Doctolib, permettant aux utilisateurs de réserver un rendez-vous, consulter leurs rendez-vous, et gérer une expérience simple et moderne pour la prise de RDV.

🎯 Objectif du projet

Le but de ce projet est de proposer une solution digitale simple et efficace pour :

Digitaliser la prise de rendez-vous

Éviter les appels, messages WhatsApp, Excel, carnets papier

Offrir une interface moderne et rapide sur mobile

💡 L’application cible des secteurs comme :
médecins, coiffeurs, vétérinaires, esthéticiennes, coachs, dentistes, etc.

🚀 Fonctionnalités principales

✅ Authentification

Inscription utilisateur

Connexion utilisateur

Session persistante

✅ Prise de rendez-vous

Choix d’un service

Sélection d’une date et d’un horaire

Confirmation du rendez-vous

✅ Gestion des rendez-vous

Voir la liste de mes rendez-vous

Statut (confirmé / en attente / annulé)

Affichage clair et lisible

✅ Interface moderne

Design simple et professionnel

Navigation fluide

🛠️ Technologies utilisées
📱 Mobile

Kotlin

Android Studio

UI en XML (ou Jetpack Compose si tu l’as utilisé)

🔐 Sécurité

Mots de passe sécurisés (si backend)

Gestion session (token / shared preferences selon ton implémentation)

🗃️ Données

Base locale (si Room / SharedPreferences)

ou Base distante (si API)

📂 Structure du projet

Exemple classique Android :

app/
 ├─ src/main/
 │   ├─ java/com/example/doctolibclone/
 │   │   ├─ activities/
 │   │   ├─ adapters/
 │   │   ├─ models/
 │   │   ├─ services/
 │   │   ├─ utils/
 │   │   └─ MainActivity.kt
 │   ├─ res/
 │   │   ├─ layout/
 │   │   ├─ drawable/
 │   │   └─ values/
 │   └─ AndroidManifest.xml
 └─ build.gradle

⚙️ Installation & lancement
1) Cloner le projet
git clone https://github.com/TON-USERNAME/TON-REPO.git
cd TON-REPO

2) Ouvrir sur Android Studio

Ouvrir Android Studio

Open → sélectionner le dossier du projet

Attendre le téléchargement des dépendances (Gradle)

3) Lancer l'application

Brancher un téléphone Android (USB Debug activé)
OU

Lancer un émulateur Android

Puis cliquer sur ▶️ Run

📦 Générer un APK

Dans Android Studio :

Build

Build Bundle(s) / APK(s)

Build APK(s)

Le fichier .apk sera disponible ici :

app/build/outputs/apk/debug/app-debug.apk

🧪 Scénario de démonstration (jury)

🎬 Exemple rapide en démo :

L’utilisateur ouvre l’app

Il crée un compte / se connecte

Il clique sur Prendre RDV

Il choisit une date + heure + service

Il confirme

Il consulte Mes rendez-vous

Il voit le rendez-vous apparaître dans la liste

📌 Améliorations possibles (Roadmap)

Notifications push (rappel RDV)

Calendrier intégré

Ajout de professionnels (multi-pro)

Annulation / modification RDV

Paiement en ligne

Mode admin (professionnel)

Stockage cloud (Firebase / API REST)

👤 Auteur

Projet réalisé par Rayan ABBAS
Master Full-Stack Web Development — EEMI
📍 France