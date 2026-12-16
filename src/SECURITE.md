# Sécurité d'Adoptini : analyse MobSF et améliorations

Analyse statique de l'APK (MobSF) : score 44/100, risque moyen. Une grande partie des alertes vient de bibliothèques tierces (React Native, Expo, AsyncStorage), pas du code d'Adoptini.

## Lecture des alertes

| N° | Alerte MobSF | Origine probable | Action |
|---|---|---|---|
| 1 | Journalisation d'informations (CWE-532) | `console.warn` dans `useReports.js` et journaux des bibliothèques | Supprimé dans notre code |
| 2 | Fichier temporaire | Cache de `expo-image-picker`, `expo-image-manipulator`, `expo-camera` | Bibliothèques : pas de donnée sensible dans nos fichiers temporaires |
| 3 | Informations codées en dur | `firebaseConfig` : clé Web Firebase publique par conception | Restreindre la clé aux API nécessaires (voir ci-dessous) |
| 4 | Générateur aléatoire non sûr | Bibliothèques (Firebase, React Native) ; notre code n'utilise pas `Math.random` | Aucune action |
| 5 | Requête SQL brute (SQLite) | Module AsyncStorage | Session Firebase déplacée dans `expo-secure-store` ; AsyncStorage peut être désinstallé |
| 6 | Lecture/écriture stockage externe | Bibliothèques (`defpackage/...`, Expo FileSystem) | Permissions de stockage bloquées dans `app.json` |
| 7 | `@ReactMethod` et chemins (Path Traversal) | Module natif AsyncStorage | Disparaît si AsyncStorage est désinstallé |
| 8 | Épinglage SSL détecté | Bibliothèques réseau (point positif) | Aucune action |
| 9 | MD5 faible | Bibliothèques (Expo FileSystem) | Aucune action : pas utilisé pour la sécurité |
| 10 | Adresse IP | Constante d'une bibliothèque | Aucune action |

## Modifications faites dans le code
- **Firestore (`firestore.rules`)** : champs et tailles validés à la création, `authorId` verrouillé, `handlerContact` obligatoirement égal au téléphone du compte, « j'aime » limités à son propre identifiant, vidéos acceptées seulement depuis Cloudinary en https.
- **Session chiffrée** : `src/secureStorage.js` (Android Keystore) remplace AsyncStorage pour Firebase Auth.
- **Saisies** : e-mail valide, mot de passe de 8 caractères minimum à l'inscription, longueurs maximales sur les champs.
- **Liens et vidéos** : seuls les liens https et les vidéos Cloudinary sont ouverts.
- **Carte (WebView)** : navigation limitée à https, pas d'accès aux fichiers, pas de contenu mixte.
- **`app.json`** : sauvegarde Android désactivée (`allowBackup: false`), trafic non chiffré interdit, permissions de stockage et de superposition bloquées.
- **`.gitignore`** : clés, `.env` et keystores exclus.

## À faire dans les consoles (sans code)
1. **Clé API Firebase** : console Google Cloud > API et services > Identifiants > clé de navigateur Firebase > « Restrictions relatives aux API » : cocher seulement Identity Toolkit, Token Service et Cloud Firestore. La restriction par application Android ne marche pas avec le SDK JavaScript.
2. **Firebase Authentication** > Paramètres : activer la protection contre l'énumération d'e-mails et une politique de mot de passe.
3. **Cloudinary** : dans le preset non signé, limiter les formats autorisés et le dossier ; surveiller le quota.
4. **Alertes de budget** Google Cloud pour éviter toute dérive de coût.

## Limites restantes
- La clé Firebase et le nom du preset Cloudinary restent visibles dans l'APK : c'est normal pour une application cliente, la protection repose sur les règles Firestore.
- Pas de limitation du nombre de signalements par utilisateur (il faudrait Cloud Functions ou App Check avec un build natif).
- Pas de modération avancée.

## Refaire l'analyse
`eas build -p android --profile preview`, puis relancer MobSF sur le nouvel APK et comparer le score et les alertes.
