@echo off
chcp 65001 >nul
title Installation Portefeuille Dividendes

:: Aller automatiquement dans le bon dossier
cd /d "%~dp0"

:: Vérifier Node.js
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo Node.js manquant - telechargement automatique...
    powershell -Command "Start-Process 'https://nodejs.org/dist/v20.11.0/node-v20.11.0-x64.msi' -Wait"
    echo Installez Node.js puis relancez ce fichier.
    pause
    exit /b 1
)

echo Installation en cours, veuillez patienter...
call npm install --production=false >nul 2>&1
call npm run build:win >nul 2>&1

:: Lancer directement l'installateur .exe généré
for /f "delims=" %%i in ('dir /b /s "dist\*.exe" 2^>nul') do (
    start "" "%%i"
    exit /b 0
)

echo Terminé ! Regardez dans le dossier dist\
pause
