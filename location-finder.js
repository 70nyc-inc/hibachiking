
document.querySelectorAll('[data-finder]').forEach(finder=>{
 const input=finder.querySelector('[name=city]'), select=finder.querySelector('[name=state]');
 const markets=[...finder.querySelectorAll('[data-market]')], compact=finder.hasAttribute('data-compact');
 const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
 function update(){
  const query=norm(input.value), words=query.split(' ').filter(Boolean), state=select.value, active=words.length>0||state!=='';
  let matches=markets.filter(card=>{const text=norm(card.dataset.search).split(' ');return (!state||card.dataset.state===state)&&words.every(w=>text.some(t=>w.length<=2?t===w:t.startsWith(w)));});
  const exact=matches.filter(c=>{const name=norm(c.dataset.name),ab=c.dataset.state.toLowerCase();return query===name||query===name+' '+ab||query===ab+' '+name;});if(exact.length)matches=exact;
  const score=c=>norm(c.dataset.name)===query?100:norm(c.dataset.name).startsWith(query)&&query?50:0;
  const priority=c=>{const states=['TX', 'NY', 'NJ', 'PA', 'MD', 'CT', 'NC', 'SC', 'FL', 'AZ', 'CA'],cities=['Austin','Dallas','Houston'];const si=states.indexOf(c.dataset.state),ci=cities.indexOf(c.dataset.name);return (si<0?100:si)*100+(ci<0?50:ci);};
  matches.sort((a,b)=>score(b)-score(a)||priority(a)-priority(b));
  const shown=compact?[]:matches;
  markets.forEach(c=>{c.hidden=compact||!shown.includes(c);c.style.order=String(matches.indexOf(c));});
  finder.querySelectorAll('[data-state-group]').forEach(g=>{g.hidden=compact||![...g.querySelectorAll('[data-market]')].some(c=>!c.hidden);});
  finder.querySelector('.finder-status').textContent=compact?'':(active?`${matches.length} local ${matches.length===1?'page':'pages'} found`:(compact?'':'Browse cities below, grouped by state.'));
  finder.querySelector('.finder-empty').hidden=compact||!active||matches.length>0;
  const more=finder.querySelector('.finder-more');more.hidden=true;if(!compact){more.hidden=!active||matches.length<=8;more.querySelector('a').href=(document.documentElement.lang==='es'?'/es/?':'/service-area/?')+new URLSearchParams({state,q:input.value}).toString()+(document.documentElement.lang==='es'?'/service-area/':'');}
  finder.querySelectorAll('[data-pick]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.pick===state)));
  const guides=finder.querySelector('.all-state-guides');if(guides)guides.hidden=active;
  return matches;
 }
 const params=new URLSearchParams(location.search);if(params.has('state')&&[...select.options].some(o=>o.value===params.get('state')))select.value=params.get('state');if(params.has('q'))input.value=params.get('q');
 input.addEventListener('input',update);select.addEventListener('change',update);
 finder.querySelector('form').addEventListener('submit',e=>{e.preventDefault();const matches=update()||[];if(!compact)return;const target=matches[0];location.href=target?target.getAttribute('href'):'/service-area/';});
 finder.querySelectorAll('[data-pick]').forEach(b=>b.addEventListener('click',()=>{select.value=b.dataset.pick;input.value='';update();}));update();
});
