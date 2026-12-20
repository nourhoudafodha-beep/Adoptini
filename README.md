<p align="center">
  <img src="assets/logo.png" alt="Logo Adoptini" width="140" />
</p>

<h1 align="center">Adoptini</h1>

<p align="center">
  <b>Signaler, soigner et faire adopter les animaux errants, depuis son téléphone.</b>
</p>

<p align="center">
  <img alt="Expo SDK 58" src="https://img.shields.io/badge/Expo-SDK%2058-000020?logo=expo&logoColor=white" />
  <img alt="React Native" src="https://img.shields.io/badge/React%20Native-JavaScript-61DAFB?logo=react&logoColor=black" />
  <img alt="Firebase" src="https://img.shields.io/badge/Firebase-Auth%20%2B%20Firestore-FFCA28?logo=firebase&logoColor=black" />
  <img alt="Android" src="https://img.shields.io/badge/Android-APK-3DDC84?logo=android&logoColor=white" />
  <img alt="Coût" src="https://img.shields.io/badge/Co%C3%BBt-0%20DT-4A7A5C" />
</p>

> Projet mobile réalisé à **Sup'Com**, encadré par **Dr. Nesrine Zaghdoud**.

---

## Sommaire

1. [Le problème](#le-problème)
2. [Fonctionnalités](#fonctionnalités)
3. [Pile technique](#pile-technique)
4. [Backend : installation et exécution](#backend--installation-et-exécution)
5. [Frontend : installation et exécution](#frontend--installation-et-exécution)
6. [Structure du projet](#structure-du-projet)
7. [Modèle de données et sécurité](#modèle-de-données-et-sécurité)
8. [Limites connues et suite](#limites-connues-et-suite)
9. [Équipe](#équipe)
10. [Sources et crédits](#sources-et-crédits)

---

## Le problème

En Tunisie, quand un passant trouve un animal errant blessé ou abandonné, il publie un post Facebook ou un message WhatsApp : sans position précise, sans suivi, sans contact vétérinaire. Le signalement se perd.

**Adoptini** est un outil centralisé et géolocalisé qui relie les quatre acteurs concernés :

| Acteur | Ce qu'il fait dans l'application |
|---|---|
| Le citoyen | Signale un animal en quelques secondes : photo, position, état |
| Le citoyen qui aide | Voit les signalements proches, prend l'animal en charge, met à jour son statut |
| L'adoptant | Parcourt les animaux à adopter et contacte le responsable |
| Le vétérinaire | Figure dans l'annuaire, joignable en un appui |

## Fonctionnalités

Le MVP couvre le fil **signaler → suivre → adopter**.

- **Signaler** : photo (compressée), position GPS automatique, état (blessé, abandonné, à adopter), en trois étapes au plus.
- **Localiser** : carte des signalements autour de soi, filtrée par état, mise à jour en temps réel.
- **Suivre** : statut visible par tous (signalé, pris en charge, soigné, adopté), avec :
  - frise animée et historique daté de chaque changement ;
  - délai de prise en charge affiché (objectif : réduire le temps entre « repéré » et « pris en charge ») ;
  - bouton « Je ne peux plus m'en occuper » pour libérer un animal ;
  - notes de suivi et écran « Mes suivis ».
- **Adopter** : fiches des animaux (photo, santé, caractère) et contact direct du responsable.
- **Appeler** : annuaire de vétérinaires d'Ariana et du Grand Tunis, numéro d'urgence, et vétérinaires proches de la position de l'utilisateur.
- **S'informer** : fiches pratiques (nourriture adaptée, premiers gestes).
- **Boutiques** : animaleries proches (selon le GPS), boutiques en ligne tunisiennes et recherche de produits.
- **Reels** : fil vidéo plein écran façon TikTok, tournage dans l'application (30 s), « j'aime », pour sensibiliser à l'adoption et à la protection des animaux.
- **Comptes et confidentialité** : connexion par e-mail et mot de passe ; le contact de l'auteur d'un signalement n'est jamais public, seul le lieu de l'animal est affiché.

## Pile technique

| Couche | Outil |
|---|---|
| Interface | React Native + Expo (SDK 58), JavaScript, React Navigation |
| Matériel | `expo-image-picker`, `expo-image-manipulator`, `expo-location`, `expo-camera`, `expo-video` |
| Carte | Leaflet + OpenStreetMap (affichés dans une `react-native-webview`), API Overpass pour les adresses proches |
| Backend | Firebase Authentication + Cloud Firestore (temps réel) |
| Vidéos | Cloudinary (offre gratuite, envoi non signé) |
| Interface animée | API `Animated` de React Native, `expo-linear-gradient` |
| Build Android | EAS Build (APK dans le cloud) |

Choix de conception :

- Cloud Storage de Firebase exige une carte bancaire : les photos sont donc **compressées (environ 200 Ko) et stockées dans Firestore**.
- Les vidéos ne tiennent pas dans Firestore : elles sont envoyées sur Cloudinary, seul le lien est enregistré.
- Aucun serveur à écrire ni à héberger.

## Backend : installation et exécution

Le backend d'Adoptini n'est pas un serveur à lancer : c'est un projet **Firebase** (Authentication + Cloud Firestore) qui tourne dans le cloud, plus **Cloudinary** pour les vidéos. On le configure une fois, puis il fonctionne en permanence. Les fichiers à remplir (`src/firebase.js`, `src/config.js`) sont dans le projet cloné : voir [Frontend, étape 2](#2-cloner-et-installer).

Prérequis : un compte Google.

### 1. Firebase (comptes et base de données)

1. Créez un projet sur [console.firebase.google.com](https://console.firebase.google.com).
2. Ajoutez une application **Web** (icône `</>`) et copiez `firebaseConfig` dans `src/firebase.js`.
3. **Authentication** : activez la méthode « E-mail / mot de passe ».
4. **Firestore Database** : créez la base, puis, dans l'onglet **Règles**, collez le contenu de [`firestore.rules`](./firestore.rules) et cliquez sur **Publier**.

> `firebaseConfig` n'est pas un secret : la protection des données repose sur les règles Firestore.

### 2. Reels avec Cloudinary (facultatif)

1. Créez un compte gratuit sur [cloudinary.com](https://cloudinary.com).
2. Dans *Settings > Upload*, ajoutez un **upload preset** en mode **Unsigned**.
3. Renseignez `cloud` et `preset` dans `src/config.js`.

Tant que `cloud` et `preset` sont vides dans `src/config.js`, la publication de reels reste désactivée : les utilisateurs peuvent seulement partager un lien TikTok, Instagram ou YouTube. Le reste de l'application fonctionne normalement.

### 3. Données à compléter

- `src/data/vets.js` : annuaire des vétérinaires (à vérifier par téléphone).
- `src/data/stores.js` et `src/data/products.js` : boutiques et produits en ligne (prix indicatifs).
- Collection Firestore `products` : produits ajoutés depuis la console Firebase, avec les champs `name` (texte), `price` (nombre), `category` (`"chien"`, `"chat"` ou `"autre"`), `store` (texte) et `url` (lien du produit).

### 4. Exécution

Il n'y a rien à démarrer : dès que les règles sont publiées, l'application peut créer des comptes et lire ou écrire des données. Les signalements apparaissent dans la console Firebase, sous *Firestore Database > Données*. Après toute modification de [`firestore.rules`](./firestore.rules), republiez les règles dans l'onglet **Règles**.

## Frontend : installation et exécution

Le frontend est l'application mobile React Native + Expo. Configurez d'abord le backend (section précédente) : sans `firebaseConfig`, la connexion échoue.

### 1. Prérequis

| Outil | Version |
|---|---|
| Node.js + npm | 22.13+ ou 24.3+ |
| Git | dernière version |
| Expo Go (téléphone Android) | compatible SDK 58 |
| Compte Google | pour la console Firebase |

Sous Windows, si PowerShell bloque `npx`, exécutez une fois :

```powershell
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
```

### 2. Cloner et installer

```bash
git clone https://github.com/nourhoudafodha-beep/Adoptini.git
cd Adoptini
npm install
```

Si vous repartez d'un projet vide, installez les bibliothèques avec :

```bash
npm install @react-navigation/native @react-navigation/native-stack
npx expo install react-native-screens react-native-safe-area-context expo-image-picker expo-image-manipulator expo-location expo-camera expo-video expo-linear-gradient react-native-webview firebase @react-native-async-storage/async-storage
```

### 3. Lancer avec Expo Go

```bash
npx expo start
```

Scannez le QR code avec **Expo Go** (le PC et le téléphone sur le même Wi-Fi). Si le réseau bloque la connexion :

```bash
npx expo start --tunnel
```

Après un changement de configuration, videz le cache : `npx expo start -c`.

### 4. Générer l'APK Android

```bash
npm install -g eas-cli
eas login
eas build -p android --profile preview
```

EAS fournit un lien pour télécharger l'APK et l'installer sur un téléphone Android. Le profil `preview` est défini dans [`eas.json`](./eas.json).

## Structure du projet

```text
Adoptini/
├── App.js                  Navigation (connecté / non connecté)
├── app.json, eas.json      Configuration Expo et build Android
├── firestore.rules         Règles de sécurité Firestore (backend)
├── SECURITE.md             Analyse de sécurité de l'APK (MobSF) et corrections
├── assets/                 Logo et icône
└── src/
    ├── firebase.js         Auth + Firestore
    ├── secureStorage.js    Session Firebase chiffrée sur le téléphone
    ├── config.js           Réglages Cloudinary
    ├── theme.js, ui.js     Palette du logo, boutons et badges animés
    ├── useReports.js       Signalements en temps réel
    ├── nearby.js           Adresses proches (OpenStreetMap / Overpass)
    ├── components/         Carte Leaflet, animations, suivi (frise, historique), liste de proximité
    ├── screens/            Auth, Home, Report, Detail, MyReports, Adopt, Vets, Shop, Tips, Reels, ReelCamera, ReelNew
    └── data/               Vétérinaires, boutiques, produits, conseils
```

## Modèle de données et sécurité

| Collection | Contenu | Règles principales |
|---|---|---|
| `reports` | photo, position, état, statut, historique, responsable, santé, caractère | Lecture pour les connectés ; seul l'auteur modifie ou supprime ; un seul responsable à la fois ; seul le responsable fait avancer le statut |
| `users` | téléphone du compte | Lecture et écriture par le propriétaire uniquement |
| `reels` | lien vidéo, texte, « j'aime » | Seul l'auteur supprime ; tout connecté peut aimer |
| `products` | produits des boutiques | Lecture seule dans l'application |
| `abuses` | signalements d'abus | Création seulement |

## Limites connues et suite

- Les photos sont limitées par la taille d'un document Firestore (1 Mio) et par les quotas gratuits.
- La carte dans une WebView est moins fluide qu'une carte native avec beaucoup de marqueurs.
- Les adresses proches viennent d'OpenStreetMap, parfois incomplet en Tunisie.
- L'annuaire des vétérinaires vient d'annuaires publics : il peut contenir des erreurs.
- Pas de modération avancée des reels ni des signalements (seulement un bouton « signaler un abus »).

Pistes pour les versions suivantes : notifications push, mode hors-ligne, version français / arabe, compte vétérinaire vérifié, publication sur le Play Store et iOS, statistiques pour les autorités, modération avancée.

## Équipe

| Nom |
|---|
| Baha Eddine Khantouch |
| Narjess Bouflija |
| Nour Elhouda Fodha |
| Shayma Gasmy |

Encadrante : **Dr. Nesrine Zaghdoud**, Sup'Com.

## Sources et crédits

- Cartes et adresses : © contributeurs [OpenStreetMap](https://www.openstreetmap.org/copyright) (licence ODbL), carte avec [Leaflet](https://leafletjs.com).
- Contexte : La Presse, Business News, Services vétérinaires (DGSV, OMSA).
- Annuaires de vétérinaires : SafePet Tunisie, Animalia.tn, Tunisie Médicale, Animoes.
- Documentation : [Expo](https://docs.expo.dev), [React Navigation](https://reactnavigation.org), [Firebase](https://firebase.google.com/docs).

---

<p align="center">Projet académique, fait avec 🐾 à Sup'Com.</p>
