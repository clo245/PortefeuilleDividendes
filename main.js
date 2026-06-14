const { app, BrowserWindow, Menu, shell, dialog, ipcMain } = require('electron');
const path = require('path');
const fs = require('fs');

// Empêcher plusieurs instances
const gotTheLock = app.requestSingleInstanceLock();
if (!gotTheLock) {
  app.quit();
  return;
}

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 800,
    minHeight: 600,
    title: 'Portefeuille Dividendes',
    icon: path.join(__dirname, 'assets', process.platform === 'win32' ? 'icon.ico' : 'icon.png'),
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
    },
    show: false, // on attend le 'ready-to-show'
    backgroundColor: '#f0f4ff',
  });

  mainWindow.loadFile(path.join(__dirname, 'src', 'index.html'));

  // Afficher dès que prêt (évite le flash blanc)
  mainWindow.once('ready-to-show', () => {
    mainWindow.show();
    mainWindow.focus();
  });

  // Ouvrir les liens externes dans le navigateur système
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url);
    return { action: 'deny' };
  });

  mainWindow.on('closed', () => { mainWindow = null; });
}

// ── Menu personnalisé ────────────────────────────────────────────
function buildMenu() {
  const isMac = process.platform === 'darwin';
  const template = [
    ...(isMac ? [{
      label: app.name,
      submenu: [
        { role: 'about', label: 'À propos de Portefeuille Dividendes' },
        { type: 'separator' },
        { role: 'services' },
        { type: 'separator' },
        { role: 'hide' }, { role: 'hideOthers' }, { role: 'unhide' },
        { type: 'separator' },
        { role: 'quit', label: 'Quitter' }
      ]
    }] : []),
    {
      label: 'Fichier',
      submenu: [
        {
          label: '💾 Sauvegarder (Ctrl+S)',
          accelerator: 'CmdOrCtrl+S',
          click: () => { mainWindow?.webContents.executeJavaScript('if(typeof saveData!=="undefined")saveData();'); }
        },
        { type: 'separator' },
        {
          label: '📤 Exporter les données (JSON)',
          accelerator: 'CmdOrCtrl+E',
          click: () => { mainWindow?.webContents.executeJavaScript('if(typeof exportAll!=="undefined")exportAll();'); }
        },
        {
          label: '📥 Importer des données (JSON)',
          accelerator: 'CmdOrCtrl+I',
          click: () => { mainWindow?.webContents.executeJavaScript('if(typeof importAll!=="undefined")importAll();'); }
        },
        { type: 'separator' },
        isMac ? { role: 'close', label: 'Fermer' } : { role: 'quit', label: 'Quitter' }
      ]
    },
    {
      label: 'Affichage',
      submenu: [
        { role: 'reload', label: 'Recharger' },
        { role: 'forceReload', label: 'Forcer le rechargement' },
        { type: 'separator' },
        { role: 'resetZoom', label: 'Zoom normal' },
        { role: 'zoomIn', label: 'Zoom +' },
        { role: 'zoomOut', label: 'Zoom −' },
        { type: 'separator' },
        { role: 'togglefullscreen', label: 'Plein écran' },
      ]
    },
    {
      label: 'Navigation',
      submenu: [
        { label: '🏠 Tableau de bord',   click: () => mainWindow?.webContents.executeJavaScript("nav('dashboard')") },
        { label: '🗂 Vue capsules',       click: () => mainWindow?.webContents.executeJavaScript("nav('overview')") },
        { label: '🔮 Synthèse globale',  click: () => mainWindow?.webContents.executeJavaScript("nav('synth')") },
        { type: 'separator' },
        { label: '📆 Calendrier dividendes', click: () => mainWindow?.webContents.executeJavaScript("nav('caldiv')") },
        { label: '💹 Achats / Ventes',   click: () => mainWindow?.webContents.executeJavaScript("nav('trading')") },
        { label: '💱 Prix Achat/Vente',  click: () => mainWindow?.webContents.executeJavaScript("nav('pav')") },
        { label: '₿ Crypto',             click: () => mainWindow?.webContents.executeJavaScript("nav('crypto')") },
        { type: 'separator' },
        { label: '📖 Manuel d\'utilisation', click: () => mainWindow?.webContents.executeJavaScript("nav('manuel')") },
      ]
    },
    {
      label: 'Aide',
      submenu: [
        {
          label: '📖 Manuel d\'utilisation',
          click: () => { mainWindow?.webContents.executeJavaScript("nav('manuel')"); }
        },
        { type: 'separator' },
        {
          label: 'ℹ️ À propos',
          click: () => {
            dialog.showMessageBox(mainWindow, {
              type: 'info',
              title: 'Portefeuille Dividendes',
              message: 'Portefeuille Dividendes v1.0.0',
              detail: 'Application de gestion de portefeuilles et de suivi de dividendes.\n\nFonctionne 100% hors ligne.\nVos données sont stockées localement.\n\nDéveloppé avec Electron.',
              buttons: ['OK'],
              icon: path.join(__dirname, 'assets', 'icon.png'),
            });
          }
        },
      ]
    }
  ];

  Menu.setApplicationMenu(Menu.buildFromTemplate(template));
}

// ── IPC : sauvegarde fichier depuis le renderer ──────────────────
ipcMain.handle('save-file', async (event, { defaultName, content, filters }) => {
  const result = await dialog.showSaveDialog(mainWindow, {
    defaultPath: defaultName,
    filters: filters || [{ name: 'JSON', extensions: ['json'] }]
  });
  if (!result.canceled && result.filePath) {
    fs.writeFileSync(result.filePath, content, 'utf8');
    return { success: true, path: result.filePath };
  }
  return { success: false };
});

ipcMain.handle('open-file', async (event, { filters }) => {
  const result = await dialog.showOpenDialog(mainWindow, {
    filters: filters || [{ name: 'JSON', extensions: ['json'] }],
    properties: ['openFile']
  });
  if (!result.canceled && result.filePaths.length > 0) {
    const content = fs.readFileSync(result.filePaths[0], 'utf8');
    return { success: true, content };
  }
  return { success: false };
});

// ── App lifecycle ────────────────────────────────────────────────
app.whenReady().then(() => {
  buildMenu();
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('second-instance', () => {
  if (mainWindow) {
    if (mainWindow.isMinimized()) mainWindow.restore();
    mainWindow.focus();
  }
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
