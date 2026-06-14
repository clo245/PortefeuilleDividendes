# 📈 Portefeuille Dividendes — Application de bureau

Application de gestion de portefeuilles et de suivi de dividendes.
Fonctionne **100% hors ligne** — vos données restent sur votre ordinateur.

---

## 🚀 Installation en 3 étapes (pour débutants)

### Étape 1 — Installer Node.js (une seule fois)

Téléchargez et installez la version **LTS** de Node.js :
👉 https://nodejs.org/fr/download/

> Si vous avez déjà Node.js installé, passez à l'étape 2.

---

### Étape 2 — Lancer le script d'installation

#### Sur Windows :
Double-cliquez sur le fichier :
```
INSTALLER_WINDOWS.bat
```
*(Si Windows demande une confirmation de sécurité, cliquez sur "Exécuter quand même")*

#### Sur Mac :
Ouvrez le Terminal, allez dans ce dossier et tapez :
```bash
chmod +x INSTALLER_MAC.sh
./INSTALLER_MAC.sh
```

---

### Étape 3 — Installer l'application

- **Windows** : le script ouvre le dossier `dist/` — double-cliquez sur le fichier `.exe`
- **Mac** : le script ouvre le dossier `dist/` — double-cliquez sur le `.dmg`, puis faites glisser l'icône dans **Applications**

---

## ✅ Ce que l'application installe

- Une icône sur votre **bureau** et dans le **menu Démarrer** (Windows) ou **Launchpad** (Mac)
- Un accès hors-ligne complet à tous les modules
- La sauvegarde automatique dans votre navigateur local (localStorage)

---

## 💾 Sauvegarde de vos données

Vos données sont sauvegardées automatiquement dans l'application.
**Exportez régulièrement** vos données en JSON via : `Fichier → Exporter les données`

---

## 🔧 Pour les utilisateurs avancés

```bash
# Lancer en mode développement
npm install
npm start

# Compiler pour Windows
npm run build:win

# Compiler pour Mac
npm run build:mac

# Compiler pour les deux
npm run build:all
```

---

## ℹ️ Informations techniques

- Construit avec **Electron 29**
- Fonctionne sur **Windows 10/11** et **macOS 11+**
- Architecture supportée : **x64** (Intel/AMD) et **arm64** (Apple Silicon M1/M2/M3)
- Taille installée : ~180 Mo

---

*Version 1.0.0 — 2026*
