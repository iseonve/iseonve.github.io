/* 폰에서만: 손 스케치를 누르면 크게 보기 */
(()=>{const S='.c8 img,.c8p img,.skc img,.vtw li img,[data-z] img';let box=null;
const close=()=>{if(box){box.remove();box=null;document.documentElement.style.overflow="";}};
document.addEventListener("click",e=>{if(innerWidth>760)return;const im=e.target.closest(S);if(!im||box)return;
box=document.createElement("div");box.className="zb";box.setAttribute("role","dialog");box.setAttribute("aria-label","크게 보기");
const i=new Image();i.src=im.dataset.big||im.currentSrc||im.src;i.alt=im.alt;const w=im.naturalWidth||1100;box.style.setProperty("--zw",Math.max(innerWidth-40,Math.min(1200,w))+"px");
const b=document.createElement("button");b.type="button";b.textContent="닫기";b.onclick=close;const p=document.createElement("p");p.textContent="밀어서 둘러보기";box.append(i,p,b);document.body.append(box);document.documentElement.style.overflow="hidden";b.focus();history.pushState({z:1},"");},false);
addEventListener("keydown",e=>{if(e.key==="Escape")close();});addEventListener("popstate",close);addEventListener("resize",()=>{if(innerWidth>760)close();});})();

/* 폰에서만: 화면설계서에서 고른 번호를 번호 줄 가운데로 (페이지는 안 움직임) */
(()=>{const t=document.getElementById("sbtabs");if(!t)return;
const c=()=>{if(innerWidth>760)return;const b=t.querySelector('[aria-selected="true"]');if(!b)return;const a=t.getBoundingClientRect(),r=b.getBoundingClientRect();t.scrollLeft+=r.left-a.left-(a.width-r.width)/2;};
c();addEventListener("load",c);if(document.fonts)document.fonts.ready.then(c);
new MutationObserver(c).observe(t,{subtree:true,attributes:true,attributeFilter:["aria-selected"]});})();

/* 폰에서만: 하위 그룹은 늘 접힌 채로 시작 (뒤로 가기로 돌아왔을 때도) */
addEventListener("pageshow",e=>{if(e.persisted&&innerWidth<=760)document.querySelectorAll(".rsg details[open]").forEach(d=>d.open=false);});
