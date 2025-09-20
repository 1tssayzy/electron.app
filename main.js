const { app, ipcMain,BrowserWindow,Menu } = require ('electron');
const path = require ('path')
const url = require('url')

let win,subwin,work1,work2;

function createWindow (){
   win = new BrowserWindow(
     {
        width: 700,
        height:500,
        webPreferences: {
            nodeIntegration:false,
            contextIsolation:true,
            preload: path.join(__dirname, 'preload.js')
        }
     }
   );
   
   win.loadURL(url.format({
    pathname: path.join(__dirname, 'index.html'),
    protocol:'file:',
    slashes: true,
}))
  

   win.on('closed',() => {
    win = null;
   })
  

}


function createSubWindow (file,width = 400, height = 300){
   subwin = new BrowserWindow(
     {
        width,
        height,   
        webPreferences: {
            nodeIntegration:true,
            contextIsolation:true,
            preload: path.join(__dirname, 'preload.js')
        }
     }
   );
   
   subwin.loadURL(url.format({
    pathname: path.join(__dirname, file),
    protocol:'file:',
    slashes: true,
}))
  

   subwin.on('closed',() => {
    subwin = null;
   })
  
 return subwin
}

let subwin1, subwin2;

function createSubWindow1() {
  subwin1 = createSubWindow('work1.html', 400, 300);
}

function createSubWindow2() {
  subwin2 = createSubWindow('work2.html', 400, 350);
}

ipcMain.on('set-title', (event,title) => {
    if(win){
       win.webContents.send('update-text', title) 
    }
})
 const menuOptions = [
    {
        label:'Робота',
        submenu: [
            {
                label:'Робота1',
                click:()=>{
                    createSubWindow1();
                }
                
            },
            {
                label:'Робота2',
                click:() => {
                    createSubWindow2();
                }
            }
        ],

    }
 ]
 const menu = Menu.buildFromTemplate(menuOptions);
 Menu.setApplicationMenu(menu);
 app.on('ready', createWindow);

   app.on('window-all-closed', ()=>{
     app.quit();
   })