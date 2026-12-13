const s=[...document.querySelectorAll("[data-tab]")];
if(s.length>1){const n=document.createElement("div");n.className="tabs";n.setAttribute("role","tablist");
const show=()=>{const c=s.find(x=>"#"+x.id===location.hash)||s[0];s.forEach((x,i)=>{x.hidden=x!==c;n.children[i].setAttribute("aria-selected",x===c)})};
s.forEach(x=>{const b=document.createElement("button");b.type="button";b.role="tab";b.textContent=x.dataset.tab;b.onclick=()=>{history.replaceState(null,"","#"+x.id);show()};n.append(b)});
s[0].before(n);addEventListener("hashchange",show);show()}
