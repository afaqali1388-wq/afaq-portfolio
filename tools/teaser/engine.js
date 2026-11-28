// Generic timeline engine: [data-s="a,b"] scenes, [data-t="t"] reveal, [data-prog="t0,t1"] width fill,
// [data-type="t0,t1"] typing, [data-stamp="t"] stamp pop, [data-count="t0,t1,end,dec,pre,suf"] counter
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)), ease=x=>1-Math.pow(1-clamp(x),3), win=(t,a,b)=>clamp((t-a)/(b-a));
const env=(t,a,b)=>Math.min(ease(win(t,a,a+.45)),1-ease(win(t,b-.45,b)));
document.querySelectorAll('[data-type]').forEach(e=>e.dataset.full=e.textContent);
window.render=function(t){
  document.querySelectorAll('[data-s]').forEach(e=>{const[a,b]=e.dataset.s.split(',').map(Number);const v=env(t,a,b);e.style.opacity=v;e.style.transform=`translateY(${(1-ease(win(t,a,a+.6)))*40}px) scale(${.98+.02*ease(win(t,a,a+.6))})`;});
  document.querySelectorAll('[data-t]').forEach(e=>{const a=+e.dataset.t,p=ease(win(t,a,a+.45));e.style.opacity=p;e.style.transform=`translateY(${(1-p)*16}px)`;});
  document.querySelectorAll('[data-prog]').forEach(e=>{const[a,b]=e.dataset.prog.split(',').map(Number);e.style.width=(ease(win(t,a,b))*100)+'%';});
  document.querySelectorAll('[data-type]').forEach(e=>{const[a,b]=e.dataset.type.split(',').map(Number);const f=e.dataset.full;e.textContent=f.slice(0,Math.round(f.length*win(t,a,b)));});
  document.querySelectorAll('[data-stamp]').forEach(e=>{const a=+e.dataset.stamp,p=win(t,a,a+.3);e.style.opacity=p>0?1:0;e.style.transform=`rotate(-8deg) scale(${1.6-.6*ease(p)})`;});
  document.querySelectorAll('[data-count]').forEach(e=>{const[a,b,end,dec,pre,suf]=e.dataset.count.split('|');e.textContent=(pre||'')+(+end*ease(win(t,+a,+b))).toFixed(+dec)+(suf||'');});
};
render(0);
