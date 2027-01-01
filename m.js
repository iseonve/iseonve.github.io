/* 폰에서만: 손 스케치를 누르면 크게 보기 */
(()=>{const S='.c8 img,.c8p img,.skc img,.vtw li img,[data-z] img';let box=null;
const close=()=>{if(box){box.remove();box=null;document.documentElement.style.overflow="";}};
document.addEventListener("click",e=>{if(innerWidth>760)return;const im=e.target.closest(S);if(!im||box)return;
box=document.createElement("div");box.className="zb";box.setAttribute("role","dialog");box.setAttribute("aria-label","크게 보기");
const i=new Image();i.src=im.dataset.big||im.currentSrc||im.src;i.alt=im.alt;const w=im.naturalWidth||1100;box.style.setProperty("--zw",Math.max(innerWidth-40,Math.min(1200,w))+"px");
const b=document.createElement("button");b.type="button";b.textContent="닫기";b.onclick=close;const p=document.createElement("p");p.textContent="밀어서 둘러보기";box.append(i,p,b);document.body.append(box);document.documentElement.style.overflow="hidden";b.focus();history.pushState({z:1},"");},false);
addEventListener("keydown",e=>{if(e.key==="Escape")close();});addEventListener("popstate",close);addEventListener("resize",()=>{if(innerWidth>760)close();});})();
