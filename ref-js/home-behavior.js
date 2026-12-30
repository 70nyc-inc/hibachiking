
document.querySelectorAll('[data-year]').forEach(e=>e.textContent=new Date().getFullYear());
const calc=document.querySelector('[data-calculator]');
if(calc){const q=s=>calc.querySelector(s),money=n=>'$'+Math.ceil(n).toLocaleString();
const nonnegative=value=>{const number=Number(value);return Number.isFinite(number)?Math.max(0,number):0;};
const count=selector=>{const input=q(selector),value=Math.floor(nonnegative(input.value));if(input.value!==''&&Number(input.value)!==value)input.value=String(value);return value;};
function update(){const a=count('#adults'),k=count('#kids'),n=count('#noodles'),t=count('#third'),tr=nonnegative(q('#travel').value),tier=window.HIBACHIKING_PRICING.forState(q('#market').value);const food=Math.max(tier.minimum,a*tier.adult+k*tier.child+n*window.HIBACHIKING_PRICING.data.extras.noodles+t*window.HIBACHIKING_PRICING.data.extras.third);q('#food').textContent=money(food);q('#estimate').textContent=money(food+tr);q('#rateNote').textContent=money(tier.adult)+' adult / '+money(tier.child)+' kid / '+money(tier.minimum)+' minimum';
const message="";
document.querySelectorAll('[data-estimate-text]').forEach(link=>{const base=link.getAttribute('href').split('?')[0];link.href=base;});
}calc.addEventListener('input',update);update();}


/* Leave guard, placed at the booking page itself: on pages with an embedded scheduler, tapping a bottom-bar link that leaves the page first asks for confirmation, so a half-filled form is not lost silently (2026-10-19). */
(function(){if(!document.querySelector('iframe[data-acuity-scheduler]'))return;document.querySelectorAll('.mobilebar a').forEach(function(a){var h=a.getAttribute('href')||'';if(/^Book(?: Now| Online)?$/i.test(a.textContent.trim())||h.charAt(0)!=='/')return;a.addEventListener('click',function(e){if(!window.confirm(document.documentElement.lang==='es'?'Tu reserva aún no está terminada. Si sales, se borrarán tus datos. ¿Quieres salir?':'Your booking is not finished yet. If you leave this page, what you entered will be cleared. Leave anyway?')){e.preventDefault();}});});})();

(function(){
const message="";
function prepare(a){if(a.getAttribute('href').split('?')[0].replace(/\D/g,'').slice(-10)==='9299929932')a.setAttribute('href','sms:+19299929932');}
function init(){document.querySelectorAll('a[href^="sms:"]').forEach(prepare);}
init();document.addEventListener('DOMContentLoaded',init,{once:true});
var calculator=document.querySelector('[data-calculator]');if(calculator)calculator.addEventListener('input',init);
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href^="sms:"]');if(a)prepare(a);},true);
})();

(function(){
 if(window.__hibachikingNavigationFixed)return;window.__hibachikingNavigationFixed=true;
 function closeMenu(menu){if(menu){menu.open=false;menu.removeAttribute('open');}}
 document.addEventListener('click',function(e){
  var link=e.target.closest&&e.target.closest('.mobile-menu a');
  if(link){closeMenu(link.closest('.mobile-menu'));return;}
  document.querySelectorAll('.mobile-menu[open]').forEach(function(menu){if(!menu.contains(e.target))closeMenu(menu);});
 },true);
 document.addEventListener('keydown',function(e){if(e.key==='Escape')document.querySelectorAll('.mobile-menu[open]').forEach(function(menu){closeMenu(menu);menu.querySelector('summary')?.focus();});});
 window.addEventListener('pageshow',function(){document.querySelectorAll('.mobile-menu[open]').forEach(closeMenu);});
 var css=document.createElement('style');css.textContent='.mobile-menu>div{box-sizing:border-box;max-width:calc(100vw - 24px);max-height:calc(100dvh - 130px);overflow-y:auto}.mobile-menu>div>a,.mobile-menu .menu-social-links>a{display:block!important;box-sizing:border-box;padding:12px 14px!important;line-height:1.5!important;margin:0!important}.mobile-menu .menu-social-links{display:block!important}';document.head.appendChild(css);
})();

(function(){
 if(window.__hibachikingLanguageSwitch)return;window.__hibachikingLanguageSwitch=true;
 var isSpanish=new URL(location.href).searchParams.get('lang')==='es'||/^\/es(?:\/|$)/.test(location.pathname);
 function englishPath(path){return path.replace(/^\/es(?=\/|$)/,'')||'/';}
 function setLanguage(url,spanish){url.pathname=englishPath(url.pathname);if(spanish)url.searchParams.set('lang','es');else url.searchParams.delete('lang');return url;}
 function init(){
  document.documentElement.lang=isSpanish?'es':'en';
  document.querySelectorAll('.header-v119-languages a, .header-language a').forEach(function(a){var es=a.getAttribute('lang')==='es'||a.textContent.trim()==='ES';a.href=setLanguage(new URL(location.href),es).href;if(es===isSpanish)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
  var css=document.createElement('style');css.textContent='.header-v119-languages a:not([aria-current="page"]){background:transparent!important;color:#777!important}.header-v119-languages a[aria-current="page"]{background:#C8102E!important;color:white!important}';document.head.appendChild(css);
  if(isSpanish){var script=document.createElement('script');script.src='/spanish-ui.js?v=135-complete';document.head.appendChild(script);}
 }
 document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a||a.closest('.header-v119-languages, .header-language')||!isSpanish||a.hasAttribute('download'))return;var u=new URL(a.href,location.href);if(u.origin!==location.origin||!/https?:/.test(u.protocol)||/\.(pdf|jpg|png|webp)$/.test(u.pathname))return;if(a.getAttribute('href').startsWith('#'))return;a.href=setLanguage(u,true).href;},true);
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();


(function(){if(new URL(location.href).searchParams.get('lang')!=='es'&&!/^\/es(?:\/|$)/.test(location.pathname))return;function prep(a){if(a.getAttribute('href').split('?')[0].replace(/\D/g,'').slice(-10)==='9299929932')a.setAttribute('href','sms:+19299929932');}function init(){document.querySelectorAll('a[href^="sms:"]').forEach(prep);}document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href^="sms:"]');if(a)prep(a);},true);if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();})();

/* Booking UI only. Never creates appointments or sends tracking/receipt events. */
(function(){
 function init(){
  var css=document.createElement('style');css.id='booking-ui-guard-style';css.textContent='@media(max-width:640px){html body .mobilebar[data-reserve-visible="true"]{display:none!important}}.booking-exit-dialog{box-sizing:border-box;width:min(440px,calc(100% - 32px));max-height:calc(100dvh - 40px);overflow:auto;border:1px solid #e5ddd1;border-radius:18px;padding:26px;background:#fffaf2;color:#29251f;font:inherit;box-shadow:0 18px 70px #0003}.booking-exit-dialog::backdrop{background:rgba(25,25,25,.38)}.booking-exit-dialog p{color:#29251f;line-height:1.6;margin:0 0 16px}.booking-exit-dialog .booking-exit-actions{display:flex;flex-wrap:wrap;gap:10px}.booking-exit-dialog button{font:inherit;cursor:pointer}.booking-exit-dialog .btn.outline{color:#29251f;background:transparent;border:1px solid #c9bfb1}#booking-url-details{display:grid;grid-template-columns:max-content 1fr;gap:8px 18px;padding:20px;border:1px solid #ded5c8;border-radius:14px;margin:20px 0;background:#fffaf2;color:#29251f;overflow-wrap:anywhere}#booking-url-details dt{font-weight:700}#booking-url-details dd{margin:0}';document.head.appendChild(css);
  if(location.pathname.replace(/\/$/,'')==='/book/thanks'){
   var params=new URLSearchParams(location.search),id=params.get('appointmentId');
   if(id&&/^\d{1,20}$/.test(id)){
    var dl=document.createElement('dl');dl.id='booking-url-details';dl.setAttribute('aria-label','Appointment details');
    function row(label,value){if(!value)return;var dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=label;dd.textContent=String(value).replace(/[\u0000-\u001f\u007f]/g,'').slice(0,200);dl.append(dt,dd)}
    function first(keys){for(var key of keys){var value=params.get(key);if(value&&value.trim())return value.trim()}return '';}
    row('Appointment number',id);row('Date',first(['date','appointmentDate','clientDate']));row('Time',first(['time','appointmentTime','clientTime']));row('Date and time',first(['datetime','appointmentDateTime']));row('Time zone',first(['timezone','timeZone']));row('Type',first(['appointmentTypeName','appointmentType','type']));
    var status=document.querySelector('[data-booking-status]');if(status)status.after(dl);
   }
  }
  var reserve=document.getElementById('reserve'),frames=Array.from(document.querySelectorAll('iframe[data-acuity-scheduler]'));if(!reserve||!frames.length)return;
  var bars=document.querySelectorAll('.mobilebar'),mobile=matchMedia('(max-width:640px)'),started=false,completed=false,lastFrame=null,lastFormY=null,dialog=null,returnLink=null;
  function updateBar(){var r=reserve.getBoundingClientRect(),visible=mobile.matches&&r.bottom>0&&r.top<innerHeight;bars.forEach(function(bar){if(visible)bar.setAttribute('data-reserve-visible','true');else bar.removeAttribute('data-reserve-visible')});}
  if('IntersectionObserver' in window)new IntersectionObserver(updateBar,{threshold:0}).observe(reserve);
  window.addEventListener('resize',updateBar,{passive:true});window.addEventListener('scroll',updateBar,{passive:true});updateBar();
  // The cross-origin scheduler cannot expose individual input values. Focus records
  // a real visit inside it, never a mere scroll, iframe load or sizing message.
  function rememberFocus(){var frame=frames.find(function(f){return document.activeElement===f});if(frame){started=true;lastFrame=frame;lastFormY=scrollY;}}
  window.addEventListener('blur',function(){setTimeout(rememberFocus,0)});
  frames.forEach(function(frame){frame.addEventListener('focus',rememberFocus)});
  window.addEventListener('focus',rememberFocus);
  var origins=new Set(['https://app.acuityscheduling.com','https://secure.acuityscheduling.com','https://conversion-tracking-sandbox.acuityinnovation.com','https://sandbox.acuityinnovation.com']);
  window.addEventListener('message',function(e){if(!origins.has(e.origin)||!e.data||e.data.type!=='hibachi_acuity_confirmed'||!/^\d{1,20}$/.test(String(e.data.appointmentId)))return;completed=true;});
  function goBackToForm(){reserve.scrollIntoView({behavior:'smooth',block:'start'});if(lastFrame)lastFrame.focus({preventScroll:true});}
  function makeDialog(){
   dialog=document.createElement('dialog');dialog.className='booking-exit-dialog';dialog.setAttribute('aria-labelledby','booking-exit-message');
   var message=document.createElement('p');message.id='booking-exit-message';message.textContent='Your booking is not finished yet. To complete it, go back to the booking form and tap CONFIRM APPOINTMENT at the bottom of the form. You will get your confirmation after you confirm this appointment.';
   
   var actions=document.createElement('div');actions.className='booking-exit-actions';var keep=document.createElement('button');keep.type='button';keep.className='btn red';keep.textContent='Keep booking';var leave=document.createElement('button');leave.type='button';leave.className='btn outline';leave.textContent='Leave anyway';
   keep.addEventListener('click',function(){dialog.close();goBackToForm()});leave.addEventListener('click',function(){dialog.close();reserve.scrollIntoView({behavior:'smooth',block:'start'});returnLink=null;});dialog.addEventListener('cancel',function(){requestAnimationFrame(goBackToForm)});actions.append(keep,leave);dialog.append(message,actions);document.body.appendChild(dialog);
  }
  document.addEventListener('click',function(e){
   var a=e.target.closest&&e.target.closest('a[href]');if(!a||e.defaultPrevented||e.button>0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
   var u=new URL(a.href,location.href);if(u.origin!==location.origin||!/^Book(?: Now| Online)?$/i.test(a.textContent.trim())||!(u.hash==='#reserve'||u.pathname==='/book/'))return;
   if(!started||completed)return;e.preventDefault();e.stopImmediatePropagation();returnLink=a;if(!dialog)makeDialog();if(!dialog.open)dialog.showModal();
  },true);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();

/* Preserve the approved daytime bottom CTA on legacy city templates too. */
(function(){
 function init(){if(!/^\/(?:es\/)?locations\/[^/]+-hibachi-at-home\/?$/.test(location.pathname))return;document.querySelectorAll('.cta.cta-fire img.cta-bg').forEach(function(img){if(new URL(img.src,location.href).pathname.endsWith('/assets/occasions/chef-fire-show.webp'))img.src='/assets/heroes/hero-day-landscape.jpg';});}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();

/* Approved queue navigation only; partner pages excluded. */
(()=>{if(/^\/(?:kasu-resorts|fivestarvhr)(?:\/|$)/.test(location.pathname))return;if(document.documentElement.lang.toLowerCase().startsWith('es'))return;function add(){const make=(href,text)=>{const a=document.createElement('a');a.href=href;a.textContent=text;return a;};document.querySelectorAll('.navlinks,.mobile-menu>div').forEach(n=>{if(!n.querySelector('a[href="/blog/"]'))n.append(make('/blog/','Blog'));});document.querySelectorAll('footer').forEach(f=>{const privacy=f.querySelector('.privacy-link');if(privacy&&!privacy.querySelector('a[href="/booking-policy/"]'))privacy.prepend(make('/booking-policy/','Booking Policy'),document.createTextNode(' · '));if(f.querySelector('.queue-footer-links'))return;const n=document.createElement('nav');n.className='queue-footer-links';n.setAttribute('aria-label','Party ideas and blog');n.style.cssText='font-size:14px;line-height:2;padding:14px 0';[["/blog/outdoor-hibachi-holiday/","New Year's Eve Hibachi Party at Home"],["/blog/outdoor-hibachi-holiday/","Christmas Hibachi Party at Home"],["/blog/outdoor-hibachi-birthday/","Hibachi Birthday Party at Home"],["/blog/outdoor-hibachi-bachelorette/","Bachelorette Hibachi Party at Home"],["/blog/","Blog"]].forEach(([href,text],i)=>{if(i)n.append(document.createTextNode(' · '));n.append(make(href,text));});(privacy||f.querySelector('.copyright')||f).before(n);});}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',add,{once:true});else add();})();

/* Homepage hero video: lighter file on small screens. */
(()=>{
 const mobile='/assets/parties/hibachiking-hero-mobile-20261221.mp4?v=2p1';
 const desktop='/assets/parties/hibachiking-hero-20261221.mp4?v=2p1';
 const mq=window.matchMedia('(max-width: 768px)');
 function currentPath(v){
  const source=v.querySelector('source');
  const raw=(source&&source.getAttribute('src'))||v.getAttribute('src')||'';
  try{return new URL(raw, location.href).pathname;}catch(e){return raw;}
 }
 function apply(){
  const src=mq.matches?mobile:desktop;
  document.querySelectorAll('video.hero-fire-video').forEach(v=>{
   if(currentPath(v)===src)return;
   const source=v.querySelector('source');
   if(source)source.setAttribute('src', src);
   else v.setAttribute('src', src);
   const wasPaused=v.paused;
   v.load();
   v.muted=true;
   if(!wasPaused)v.play().catch(()=>{});
  });
 }
 function start(){apply();mq.addEventListener('change', apply);}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded', start, {once:true});
 else start();
})();
