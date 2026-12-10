import {all, put, remove, get} from "./db.js";
const clean = path => ("/" + String(path).split("/").filter(Boolean).join("/"));
export const FS = {
  async init() {
    if (!await get("files","/Documents/Welcome.txt")) {
      await put("files",{path:"/Documents/Welcome.txt",type:"text",content:"Bem-vindo ao MicroDroid! Seus arquivos ficam salvos neste navegador.",updated:Date.now()});
      await put("files",{path:"/Pictures",type:"directory",content:"",updated:Date.now()});
      await put("files",{path:"/Downloads",type:"directory",content:"",updated:Date.now()});
    }
  },
  async list(dir="/") {
    const base=clean(dir).replace(/\/$/,"") || "";
    const entries=await all("files");
    return entries.filter(x=>{const p=x.path;const parent=p.slice(0,p.lastIndexOf("/"))||"/";return parent=== (base||"/")});
  },
  async read(path) {const item=await get("files",clean(path));if(!item) throw Error("Arquivo não encontrado");return item},
  async write(path,content,type="text") {
    const p=clean(path);
    if(p==="/") throw Error("Caminho inválido");
    await put("files",{path:p,type,content:String(content),updated:Date.now()});
  },
  async mkdir(path) {await this.write(path,"","directory")},
  async delete(path) {await remove("files",clean(path))},
  async exists(path) {return !!await get("files",clean(path))}
};