#!/bin/bash
clear
echo ""
echo "╔══════════════════════════════════════════════════╗"
echo "║   📈 Portefeuille Dividendes — Installation Mac  ║"
echo "╚══════════════════════════════════════════════════╝"
echo ""
echo "Ce script va installer l'application sur votre Mac."
echo "Durée estimée : 2 à 5 minutes selon votre connexion."
echo ""
read -p "Appuyez sur Entrée pour continuer..."

# Vérifier Node.js
echo ""
echo "[1/4] Vérification de Node.js..."
if ! command -v node &> /dev/null; then
    echo ""
    echo "❌ Node.js n'est pas installé sur votre Mac."
    echo ""
    echo "👉 Téléchargez-le ici (version LTS) :"
    echo "   https://nodejs.org/fr/download/"
    echo ""
    echo "Après l'installation de Node.js, relancez ce script."
    echo ""
    open "https://nodejs.org/fr/download/"
    read -p "Appuyez sur Entrée pour quitter."
    exit 1
fi
echo "✅ Node.js $(node --version) détecté."

# Installation des dépendances
echo ""
echo "[2/4] Téléchargement des composants (2-3 min)..."
npm install --production=false
if [ $? -ne 0 ]; then
    echo "❌ Erreur lors de l'installation. Vérifiez votre connexion internet."
    read -p "Appuyez sur Entrée pour quitter."
    exit 1
fi
echo "✅ Composants installés."

# Build Mac
echo ""
echo "[3/4] Construction de l'application Mac (.dmg)..."
npm run build:mac
if [ $? -ne 0 ]; then
    echo "❌ Erreur lors de la construction."
    echo "   Sur Mac, vous devez peut-être accepter les outils Xcode :"
    echo "   Lancez : xcode-select --install"
    read -p "Appuyez sur Entrée pour quitter."
    exit 1
fi
echo "✅ Application créée."

# Ouvrir le dossier dist
echo ""
echo "╔══════════════════════════════════════════════════╗"
echo "║  ✅ Installation réussie !                       ║"
echo "║                                                  ║"
echo "║  👉 Le fichier .dmg se trouve dans :            ║"
echo "║     le dossier  dist/                           ║"
echo "║                                                  ║"
echo "║  Double-cliquez sur le .dmg puis faites glisser ║"
echo "║  l'app dans votre dossier Applications.         ║"
echo "╚══════════════════════════════════════════════════╝"
echo ""
open dist/
read -p "Appuyez sur Entrée pour quitter."
