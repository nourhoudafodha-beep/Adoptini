# Adoptini : installation complète (Windows)

## 0. Une fois : autoriser npx dans PowerShell
`Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned` (répondre O), puis rouvrir le terminal.

## 1. Créer le projet (Node 22.13+ ou 24.3+ requis pour SDK 58)
    cd C:\Users\Lenovo\Documents
    npx create-expo-app@latest adoptini --template blank@sdk-58
    cd adoptini

## 2. Installer toutes les bibliothèques
    npm install @react-navigation/native @react-navigation/native-stack
    npx expo install react-native-screens react-native-safe-area-context expo-image-picker expo-image-manipulator expo-location react-native-webview firebase @react-native-async-storage/async-storage

## Si le projet existe déjà (SDK 58)
Sautez l'étape 1. Vérifiez dans `package.json` que `"main"` vaut `"index.js"` (pas `expo-router/entry`) et qu'il n'y a pas de dossier `app/` : sinon recréez le projet avec le template blank. Gardez votre `app.json` et ajoutez seulement `android.package`, `android.permissions` et `plugins` du `app.json` fourni.

## 3. Copier depuis ce zip dans le projet (remplacer si demandé)
`App.js`, `app.json`, `eas.json`, `src/`, `assets/`

## 4. Firebase (console.firebase.google.com)
1. Créer le projet, ajouter une application Web, copier `firebaseConfig` dans `src/firebase.js`.
2. Authentication : activer E-mail / mot de passe.
3. Firestore Database : créer la base, onglet Règles : coller `firestore.rules`, Publier.

## 5. Lancer
    npx expo start
Scanner le QR code avec Expo Go (même Wi-Fi). Si ça échoue : `npx expo start --tunnel`.

## 6. Générer l'APK
    npm install -g eas-cli
    eas login
    eas build -p android --profile preview

## Structure
    App.js                 navigation (connecté / non connecté)
    src/firebase.js        Auth + Firestore
    src/theme.js, ui.js    palette du logo, boutons, badges
    src/useReports.js      signalements en temps réel
    src/components/        carte Leaflet (WebView)
    src/screens/           Auth, Home, Report, Detail, Adopt, Vets, Tips
    src/data/              vétérinaires (à compléter), conseils

## Nouveautés (version 2)
Installer en plus : `npx expo install expo-video`  (puis `npx expo start -c`)
Republier `firestore.rules` dans la console Firebase (nouvelles collections `reels` et `products`).

- **Vétérinaires et boutiques proches** : générés selon le GPS (Ariana, Tunis, etc.) via OpenStreetMap. Ajoutez vos contacts vérifiés dans `src/data/vets.js`.
- **Boutiques en ligne et produits** : liens dans `src/data/stores.js`. Une première liste de produits (Spacenet, Mytek) est déjà dans `src/data/products.js`. D'autres produits se saisissent dans la console Firebase : Firestore > collection `products` > champs `name` (texte), `price` (nombre), `category` ("chien", "chat" ou "autre"), `store` (texte), `url` (lien du produit).
- **Reels** : pour envoyer des vidéos, créez un compte gratuit Cloudinary et remplissez `src/config.js` (cloud name + upload preset non signé). Sans cela, les utilisateurs partagent un lien TikTok, Instagram ou YouTube.
- Si vous gardez votre `app.json`, ajoutez la permission `RECORD_AUDIO` et `microphonePermission` du plugin `expo-image-picker`.
