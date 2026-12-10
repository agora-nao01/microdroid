const host=document.querySelector("#windows");
export const Windows = {
  open(id,title,render) {
    host.replaceChildren();
    const win=document.createElement("article");win.className="window";
    const head=document.createElement("header");head.className="window-head";
    const name=document.createElement("div");name.className="window-title";name.textContent=title;
    const home=document.createElement("button");home.textContent="⌂";home.title="Voltar ao início";home.onclick=()=>{host.replaceChildren();document.querySelector("#home").hidden=false};
    const close=document.createElement("button");close.textContent="×";close.title="Fechar";close.onclick=()=>{host.replaceChildren();document.querySelector("#home").hidden=false};
    head.append(name,home,close);
    const body=document.createElement("div");body.className="window-body";
    win.append(head,body);host.append(win);
    document.querySelector("#home").hidden=true;
    render(body);
  },
  close(){host.replaceChildren();document.querySelector("#home").hidden=false}
};