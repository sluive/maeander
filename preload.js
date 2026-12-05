const {contextBridge,ipcRenderer}=require('electron');
// Evaluation licence key. The renderer (index.html) checks this; if the page is
// separated from this shell file, the key is missing and the app locks down.
const LICENSE_KEY='MAEANDER-EVAL-1.0-7F3A9C2E';
contextBridge.exposeInMainWorld('awbHost',{
  licenseKey:LICENSE_KEY,
  send:m=>ipcRenderer.send('awb-send',m),
  on:f=>ipcRenderer.on('awb',(e,m)=>f(m)),
  newWindow:p=>ipcRenderer.send('awb-new',p),
  tile:()=>ipcRenderer.send('awb-tile')
});
