const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  setTitle: (title) => ipcRenderer.send('set-title', title),
  onUpdateText: (callback) => ipcRenderer.on('update-text', (_, value) => callback(value))
});
