@echo off
chcp 65001 >nul
title Installation — Portefeuille Dividendes

echo.
echo  ╔══════════════════════════════════════════════════╗
echo  ║    📈 Portefeuille Dividendes — Installation    ║
echo  ╚══════════════════════════════════════════════════╝
echo.
echo  Ce script va installer l'application sur votre PC.
echo  Durée estimée : 2 à 5 minutes selon votre connexion.
echo.
pause

:: Vérifier Node.js
echo  [1/4] Vérification de Node.js...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo.
    echo  ❌ Node.js n'est pas installé sur votre PC.
    echo.
    echo  👉 Téléchargez-le ici (version LTS) :
    echo     https://nodejs.org/fr/download/
    echo.
    echo  Après l'installation de Node.js, relancez ce script.
    echo.
    pause
    start https://nodejs.org/fr/download/
    exit /b 1
)
echo  ✅ Node.js détecté.

:: Installation des dépendances
echo.
echo  [2/4] Téléchargement des composants (peut prendre 2-3 min)...
npm install --production=false
if %errorlevel% neq 0 (
    echo  ❌ Erreur lors de l'installation. Vérifiez votre connexion internet.
    pause
    exit /b 1
)
echo  ✅ Composants installés.

:: Build Windows
echo.
echo  [3/4] Construction de l'installateur Windows...
npm run build:win
if %errorlevel% neq 0 (
    echo  ❌ Erreur lors de la construction.
    pause
    exit /b 1
)
echo  ✅ Installateur créé.

:: Ouvrir le dossier dist
echo.
echo  [4/4] Terminé !
echo.
echo  ╔══════════════════════════════════════════════════╗
echo  ║  ✅ Installation réussie !                       ║
echo  ║                                                  ║
echo  ║  👉 L'installateur .exe se trouve dans :        ║
echo  ║     le dossier  dist\                           ║
echo  ║                                                  ║
echo  ║  Double-cliquez sur le fichier .exe pour        ║
echo  ║  installer l'application sur votre PC.          ║
echo  ╚══════════════════════════════════════════════════╝
echo.
explorer dist
pause
