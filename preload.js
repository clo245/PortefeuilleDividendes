const { contextBridge, ipcRenderer } = require('electron');

// Expose une API sécurisée vers le renderer (la page HTML)
contextBridge.exposeInMainWorld('electronAPI', {
  // Sauvegarde fichier via dialog natif
  saveFile: (options) => ipcRenderer.invoke('save-file', options),
  // Ouverture fichier via dialog natif
  openFile: (options) => ipcRenderer.invoke('open-file', options),
  // Indique qu'on est dans Electron (pour adapter le comportement si besoin)
  isElectron: true,
  platform: process.platform,
});
