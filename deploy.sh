#!/bin/bash

echo "🎵 Déploiement de Music Player PWA"

# Compiler TypeScript
echo "📦 Compilation TypeScript..."
npm run build

echo "✅ Application prête pour le déploiement !"
echo ""
echo "Options de déploiement :"
echo "1. Netlify : Drag & drop le dossier sur netlify.com"
echo "2. GitHub Pages : Push sur GitHub et activer Pages"
echo "3. Vercel : Importer le projet sur vercel.com"
echo ""
echo "📱 Une fois déployé, ouvrir l'URL sur votre smartphone"
echo "   et ajouter à l'écran d'accueil pour installer la PWA"