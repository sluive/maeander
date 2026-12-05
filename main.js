// mæander – desktop shell: up to four windows (α β δ θ), message relay, tiling, file opening
const {app,BrowserWindow,ipcMain,screen,shell,Menu}=require('electron');
const path=require('path'),fs=require('fs');
const NAMES=['α','β','δ','θ'],EXT=/\.(cif|xyz|log|out|gjf|com|txt)$/i;
const LICENSE_KEY='MAEANDER-EVAL-1.0-7F3A9C2E'; // mæander Evaluation License 1.0 — see LICENSE
const wins=new Map();            // webContents id -> {win,name}
const freeName=()=>{const used=new Set([...wins.values()].map(w=>w.name));return NAMES.find(n=>!used.has(n))};
const post=(win,type,data)=>{if(!win.isDestroyed())win.webContents.send('awb',{awb:1,type,from:'host',data})};

function create(payload){
  const name=freeName();if(!name)return null;
  const win=new BrowserWindow({width:1320,height:880,minWidth:760,minHeight:520,backgroundColor:'#07080a',title:'mæander · '+name,autoHideMenuBar:true,
    icon:path.join(__dirname,'build','icon.png'),
    webPreferences:{preload:path.join(__dirname,'preload.js'),contextIsolation:true,nodeIntegration:false,sandbox:true}});
  const id=win.webContents.id;wins.set(id,{win,name});
  win.setMenuBarVisibility(false);
  win.loadFile(path.join(__dirname,'index.html'));
  win.webContents.once('did-finish-load',()=>post(win,'init',{...(payload||{}),name}));
  win.webContents.setWindowOpenHandler(({url})=>{if(/^https?:/.test(url))shell.openExternal(url);return {action:'deny'}});
  win.webContents.on('will-navigate',e=>e.preventDefault());
  win.on('page-title-updated',e=>e.preventDefault());
  win.on('closed',()=>wins.delete(id));
  return win;
}
function tile(){
  const L=[...wins.values()].map(w=>w.win).filter(w=>!w.isDestroyed());if(!L.length)return;
  const a=screen.getDisplayMatching(L[0].getBounds()).workArea,n=L.length,cols=n===4?2:n,rows=n===4?2:1;
  L.forEach((w,i)=>{if(w.isMaximized())w.unmaximize();if(w.isFullScreen())w.setFullScreen(false);
    const c=i%cols,r=Math.floor(i/cols),W=Math.floor(a.width/cols),H=Math.floor(a.height/rows);
    w.setBounds({x:a.x+c*W,y:a.y+r*H,width:W,height:H});w.show()});
}
function openFiles(argv){
  const files=argv.filter(f=>EXT.test(f)&&fs.existsSync(f));if(!files.length)return false;
  let target=BrowserWindow.getFocusedWindow()||[...wins.values()].map(w=>w.win)[0];
  const send=()=>files.forEach((f,i)=>{try{post(target,'file',{name:path.basename(f),text:fs.readFileSync(f,'utf8'),add:i>0})}catch(e){}});
  if(!target){target=create({});target.webContents.once('did-finish-load',()=>setTimeout(send,150))}else send();
  return true;
}
if(!app.requestSingleInstanceLock())app.quit();
else{
  app.on('second-instance',(e,argv)=>{if(!openFiles(argv.slice(1))){const w=[...wins.values()][0];if(w){if(w.win.isMinimized())w.win.restore();w.win.focus()}}});
  app.whenReady().then(()=>{
    Menu.setApplicationMenu(null);   // no menu bar: Alt and single keys belong to the app
    ipcMain.on('awb-send',(e,m)=>{for(const [id,w] of wins)if(id!==e.sender.id&&!w.win.isDestroyed())w.win.webContents.send('awb',m)});
    ipcMain.on('awb-new',(e,p)=>{const w=create(p&&typeof p==='object'?p:{});const src=wins.get(e.sender.id);
      if(!w&&src)post(src.win,'status','Maximum of four windows (α β δ θ)')});
    ipcMain.on('awb-tile',tile);
    const w=create({});const files=process.argv.slice(app.isPackaged?1:2);
    w.webContents.once('did-finish-load',()=>setTimeout(()=>openFiles(files),150));
  });
  app.on('window-all-closed',()=>app.quit());
}
