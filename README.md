# Music Player PWA

Application PWA simple pour jouer de la musique stockée localement sur smartphone.

## Fonctionnalités

- ✅ Sélection de fichiers audio depuis le smartphone
- ✅ Liste de lecture avec suppression
- ✅ Contrôles de lecture (play/pause, précédent/suivant)
- ✅ Interface responsive pour mobile
- ✅ Fonctionnement hors ligne (PWA)
- ✅ Installable sur l'écran d'accueil

## Installation et déploiement

### 1. Développement local
```bash
# Compiler TypeScript
npm run build

# Serveur de développement
npm run serve
```

### 2. Déploiement facile

**Option A - GitHub Pages :**
1. Push le code sur GitHub
2. Activer GitHub Pages dans les paramètres du repo
3. Accéder via l'URL GitHub Pages

**Option B - Netlify :**
1. Drag & drop le dossier sur netlify.com
2. URL générée automatiquement

**Option C - Serveur local :**
```bash
python3 -m http.server 8000
```

### 3. Installation sur smartphone

1. Ouvrir l'URL dans le navigateur mobile
2. Cliquer sur "Ajouter à l'écran d'accueil" (Chrome/Safari)
3. L'app apparaît comme une app native

## Utilisation

1. Cliquer sur "Ajouter de la musique"
2. Sélectionner des fichiers audio
3. Cliquer sur une musique pour la jouer
4. Utiliser les contrôles de lecture

## Notes techniques

- Les fichiers sont stockés temporairement dans le navigateur
- Pas de persistance des fichiers (sécurité navigateur)
- Compatible avec tous les formats audio supportés par le navigateur
- Interface optimisée pour mobile