(()=>{
 const roots=document.querySelectorAll('[data-occasion-carousel]');
 roots.forEach(root=>{
 const track=root.querySelector('.occasion-track');if(!track)return;
 const cards=[...track.children],dots=[...root.querySelectorAll('.occasion-dot')],pause=root.querySelector('[data-occasion-pause]'),count=root.querySelector('[data-occasion-count]');
 if(cards.length<2)return;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');let index=0,paused=false,until=0,visible=false,last=0,ready=false;
 const clones=()=>cards.map(card=>{const c=card.cloneNode(true);c.setAttribute('aria-hidden','true');c.removeAttribute('id');c.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));c.querySelectorAll('a,button,[tabindex]').forEach(e=>e.setAttribute('tabindex','-1'));return c;});
 clones().forEach(c=>track.insertBefore(c,cards[0]));clones().forEach(c=>track.appendChild(c));
 track.classList.add('marquee');
 const start=()=>cards[0].offsetLeft-track.firstElementChild.offsetLeft;
 const width=()=>track.children[cards.length*2].offsetLeft-cards[0].offsetLeft;
 function update(){if(!ready)return;const w=width();if(w<=0)return;const s=start();if(track.scrollLeft<s-1)track.scrollLeft+=w;else if(track.scrollLeft>=s+w)track.scrollLeft-=w;
 let closest=Infinity;cards.forEach((c,i)=>{const d=Math.abs(c.offsetLeft-cards[0].offsetLeft-(track.scrollLeft-s));if(d<closest){closest=d;index=i;}});dots.forEach((d,i)=>d.setAttribute('aria-current',String(i===index)));if(count)count.textContent=`${index+1} / ${cards.length}`;}
 function hold(){until=performance.now()+6000;}
 function go(direction){hold();track.scrollLeft+=direction*(cards[1].offsetLeft-cards[0].offsetLeft);update();}
 root.querySelector('[data-occasion-prev]')?.addEventListener('click',()=>go(-1));root.querySelector('[data-occasion-next]')?.addEventListener('click',()=>go(1));
 dots.forEach((d,i)=>d.addEventListener('click',()=>{hold();track.scrollLeft=start()+cards[i].offsetLeft-cards[0].offsetLeft;update();}));
 pause?.addEventListener('click',()=>{paused=!paused;pause.setAttribute('aria-pressed',String(paused));pause.textContent=paused?'Play slideshow':'Pause slideshow';});
 if(reduced.matches&&pause)pause.hidden=true;
 track.addEventListener('pointerdown',hold,{passive:true});track.addEventListener('pointermove',e=>{if(e.buttons)hold();},{passive:true});track.addEventListener('touchmove',hold,{passive:true});track.addEventListener('wheel',hold,{passive:true});
 root.addEventListener('focusin',()=>{until=Infinity;});root.addEventListener('focusout',hold);
 root.addEventListener('mouseenter',()=>{until=Infinity;});root.addEventListener('mouseleave',hold);
 track.addEventListener('keydown',e=>{if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();go(e.key==='ArrowRight'?1:-1);}});
 track.addEventListener('scroll',update,{passive:true});
 function layout(){ready=false;track.scrollLeft=start();ready=true;update();}layout();new ResizeObserver(layout).observe(track);
 new IntersectionObserver(es=>{visible=es[0].isIntersecting;},{threshold:.15}).observe(root);
 let position=track.scrollLeft;
 function frame(now){const dt=last?Math.min(now-last,60):0;last=now;if(visible&&!paused&&!reduced.matches&&now>until&&!document.hidden){position=track.scrollLeft+dt*.075;track.scrollLeft=position;update();}requestAnimationFrame(frame);}requestAnimationFrame(frame);
 });
})();
