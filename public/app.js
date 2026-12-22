const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const photos=['p0.jpg','p1.jpg','p2.jpg','p3.jpg','p4.jpg','p5.jpg','hippo.jpg'];
const posts=['DhLaLEANgUn','DgKuoTvso6Q','DfxL_LUMm2S','DfWrNfExj97','DfUvVP4MmC8','DfNEaF8shhB'];
const titles=['Единорог и фея','Супергерои','Научное шоу','День рождения','Аниматоры с детьми','Тесла-шоу'];
$$('[data-img]').forEach(el=>el.src=photos[+el.dataset.img]);
const icons={
 circus:'<path fill="#ff5771" d="M50 27V8l23 6-20 7v6L93 51 88 88H12L7 51Z"/><path fill="#fff4e6" d="m50 26 26 25-3 37H60l2-37L50 26 38 51l2 37H27l-3-37Z"/><path fill="#532865" d="M50 51Q45 80 31 88H69Q55 80 50 51"/><path stroke="#ffc638" stroke-width="5" d="M6 51H94M8 88H92"/>',
 magic:'<path fill="#3e3169" d="M19 45H81L73 89H27Z"/><path fill="#fc508d" d="M20 50h60l-3 13H23Z"/><ellipse cx="50" cy="44" rx="44" ry="10" fill="#6553a1"/><ellipse cx="50" cy="44" rx="32" ry="6" fill="#292040"/><path d="m43 46 37-36" stroke="#272044" stroke-width="7"/><path d="m72 18 8-8" stroke="white" stroke-width="7"/><path fill="#ffb420" d="M28 4l4 13 13 4-13 4-4 13-4-13-13-4 13-4Z"/>',
 package:'<rect x="15" y="36" width="70" height="52" rx="6" fill="#ff759e"/><rect x="9" y="29" width="82" height="19" rx="4" fill="#f83e84"/><path stroke="#ffdd56" stroke-width="8" fill="none" d="M50 88V30C10 29 29-11 50 30 69-11 90 29 50 30"/>'
};
const groups=[
 [
 ['Единорог',0,'205%','0% 1%'],['Стич',4,'188%','54% 17%'],['Бегемотик',6,'115%','50% 22%'],['Бэтмен',1,'208%','1% 2%'],
 ['Радужная фея',0,'211%','99% 0%'],['Халк',1,'174%','45% 87%'],['Человек-паук',1,'231%','99% 3%'],['Лило',4,'155%','0% 22%']
 ],
 [
 ['Тесла-шоу',5,'cover','center 25%','Световые эффекты и электрические разряды.'],
 ['Научное шоу',2,'cover','center 42%','Опыты и превращения с участием детей.'],
 ['Цирковое шоу','circus','','','Цирковые номера для детского праздника.'],
 ['Фокусы','magic','','','Выступление фокусника для гостей.']
 ],
 [
 ['Воздушные шары',3,'120%','10% 2%','Выберите цвета и расскажите о теме праздника.'],
 ['Оформление',3,'cover','50% 48%','Обсудите оформление площадки и праздничного стола.'],
 ['Праздник под ключ','package','','','Герои, программа и декор в одной теме.']
 ]
];
const times=['30 мин','1 ч','1 ч 30 мин','2 ч','2 ч 30 мин','3 ч'];
const icon=name=>'<svg aria-hidden="true"><use href="#'+name+'"/></svg>';
function visual([name,p,size,pos]){
 if(typeof p==='string')return '<span class="visual art"><svg width="50%" viewBox="0 0 100 100">'+icons[p]+'</svg></span>';
 return '<span class="visual" style="background-image:url('+photos[p]+');background-size:'+size+';background-position:'+pos+'"></span>';
}
const mobile=/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
function link(text,greet=false,backup=false){
 const encoded=encodeURIComponent((greet?'Здравствуйте, BabySmile! ':'')+text);
 const endpoint=backup?'https://web.whatsapp.com/send':'whatsapp://send';
 return endpoint+'?phone=79389093343&text='+encoded;
}
const webOption=$('.fallback');
webOption.textContent='Открыть в WhatsApp Web';
webOption.target='_blank';
webOption.rel='noopener noreferrer';
const webContact=webOption.cloneNode(true);
webContact.className='more';
webContact.textContent='WhatsApp Web';
$('.contactLinks').append(webContact);
const items=groups.flat(), basket=$('#basket'),view=$('#view'), date=$('input[type=date]'),note=$('textarea'),search=$('input[type=search]');
let category=1, photoIndex=0,editing;
let nextId=100;
const cart=new Set(), lengths={},custom=new Map(), defaultTime=1;
const rates={}; // Ruble prices keyed by item name, then by the selected duration. Missing values require a quote.
const aliases=['unicorn пони единорожка','stitch стичь','бегемот гиппопотам','batman бетмен бэтмэн','фея радуга','hulk халк','паук спайдермен spider man спайдер мен','lilo','tesla тесла молнии','опыты химия научное','цирк','фокусник магия','шары шарики оформление','декор оформление','под ключ организация'];
const escapeText=str=>str.replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const timeOf=id=>id<8||custom.has(id)?times[lengths[id]??defaultTime]:'';
const title=id=>items[id]?.[0]||custom.get(id);
const rate=id=>{
 const prices=rates[title(id)]??(id<8?rates['Герои']:null);
 return (typeof prices==='number'?prices:prices?.[timeOf(id)])??null;
};
const money=x=>x.toLocaleString('ru-RU')+' ₽';
const label=id=>title(id)+(timeOf(id)?' — '+timeOf(id):'');
const today=new Date();
date.min=new Date(today-today.getTimezoneOffset()*60000).toISOString().slice(0,10);
try{
 const saved=JSON.parse(localStorage.getItem('bs-selection-2'));
 for(const [id,n,name] of saved||[]){
  if(!Number.isInteger(id))continue;
  if(!items[id]){
   if(id<100||id>1000000||typeof name!=='string'||!name.trim()||name.length>55)continue;
   custom.set(id,name);
   nextId=Math.max(nextId,id+1);
  }
  if(Number.isInteger(n)&&times[n])lengths[id]=n;
  cart.add(id);
 }
}catch{}
function timeButton(id){
 return timeOf(id)?'<button class="time" data-time="'+id+'" aria-label="Выбрать время для '+escapeText(title(id))+', '+timeOf(id)+'"> '+timeOf(id).replace(/^(\d) ч 30 мин$/,'$1,5 ч')+'<svg viewBox="0 0 16 16"><path d="m3 6 5 5 5-5"/></svg></button>':'';
}
function norm(s){return s.toLowerCase().replaceAll('ё','е').replace(/[^а-яa-z0-9]+/gi,' ').trim()}
const tabs=$$('.tabs button');
const priceLink=id=>link('Подскажите, пожалуйста, стоимость и что входит в программу. Мой выбор — '+label(id)+'.',true);
const routes=['animators','shows','decor','prices'];
const headings=['Аниматоры','Шоу','Оформление','Цены'];
const catalogUrl=mobile?'https://wa.me/c/79389093343':'https://web.whatsapp.com/catalog/79389093343';
$$('.catalogLink').forEach(a=>a.href=catalogUrl);
function showPrices(){
 $('.listing').innerHTML=groups.map((g,k)=>{
  const rows=g.map(item=>{
   const id=items.indexOf(item),cost=rate(id);
   if(cost===null)return '';
   return '<div class="rateRow"><b>'+title(id)+'</b>'+timeButton(id)+'<strong>'+money(cost)+'</strong></div>'
  }).join('');
  return rows?'<div><h3>'+headings[k]+'</h3>'+rows+'</div>':'';
 }).join('');
}
const filters=$$('.filters button');
const heroTypes=[3,1,3,2,3,2,2,1];
let kind=0;
filters.forEach((button,i)=>button.onclick=()=>{
 kind=i;
 render();
});
$('#respond').href=link('Хочу оставить отзыв о нашем празднике. ',true);
const finder=$('#finder'),find=$('.find'),menu=$('.menu'),nav=$('#links');
function toggleMenu(open){
 menu.setAttribute('aria-expanded',open);
 nav.classList.toggle('open',open);
}
menu.onclick=()=>{
 const open=!nav.classList.contains('open');
 toggleMenu(open);
 if(open)nav.querySelector('a').focus({preventScroll:true});
};
document.addEventListener('focusin',e=>{
 if(!nav.contains(e.target)&&!menu.contains(e.target))toggleMenu(false);
});
document.addEventListener('click',e=>{
 if(!menu.contains(e.target))toggleMenu(false);
});
function setSearch(open,focus=true){
 finder.hidden=!open;
 find.setAttribute('aria-expanded',open);
 if(!open){kind=0;search.value=''}
 render();
 if(focus)(open?search:find).focus({preventScroll:true});
 if(open&&$('#catalog').getBoundingClientRect().top<$('header').offsetHeight)
   $('#catalog').scrollIntoView({behavior:'instant'});
}
find.onclick=()=>setSearch(finder.hidden);
$('.cancelSearch').onclick=()=>setSearch(false);
document.addEventListener('keydown',e=>{
 if(e.key!=='Escape'||$('dialog[open]'))return;
 if(nav.classList.contains('open')){toggleMenu(false);menu.focus()}
 else if(!finder.hidden)setSearch(false);
});
function render(){
 const query=search.value.trim(), keys=norm(query).split(' ');
 const showList=category===4&&!query;
 tabs.forEach((el,i)=>{
  const active=i+1===category;
  el.id='t'+i;el.setAttribute('aria-selected',active);el.setAttribute('aria-controls','panel');
  el.tabIndex=active?0:-1;
 });
 $('#panel').setAttribute('aria-labelledby','t'+(category-1));
 $('#rates').hidden=!showList;
 $('#items').hidden=showList;
 $('.custom').hidden=showList||(!query&&category!==1);
 if(showList)showPrices();
 $('.filters').hidden=category!==1||!!query;

 filters.forEach((el,i)=>el.setAttribute('aria-pressed',i===kind));


 $('.banner h1').innerHTML=query?'Поиск по<br><em>каталогу</em>':['Кого позовём<br>на <em>праздник?</em>','Выберите<br><em>шоу</em>','Украсьте<br><em>праздник</em>','Сколько стоит<br><em>праздник?</em>'][category-1];
 const html=[];
 items.forEach((it,id)=>{
  const group=groups.findIndex(g=>g.includes(it))+1;
  if(!query&&group!==category)return;
  if(!query&&category===1&&kind&&heroTypes[id]!==kind)return;
  const terms=norm([it[0],aliases[id],it[4],['','герой герои аниматоры','шоу','декор оформление'][group]].join(' '));
  if(!keys.every(k=>terms.includes(k)))return;
  const price=rate(id);
  html.push('<article class="card" data-id="'+id+'">'+visual(it)+'<h3>'+it[0]+'</h3>'+(it[4]?'<p>'+it[4]+'</p>':'')+
   '<div class="options"><div>'+timeButton(id)+(price===null?(timeOf(id)?'':'<a class="price" href="'+priceLink(id)+'">Узнать цену'+icon('arrow')+'</a>'):'<strong>'+money(price)+'</strong>')+'</div>'+
   '<button class="add" data-add="'+id+'"></button></div></article>');
 });
 $('#results').textContent=query?(html.length?'Поиск по всем разделам · '+html.length:'Ничего не нашли. Добавьте свой вариант.'):'';
 $('#items').innerHTML=html.join('');
 update();
}
function update(){
 $('footer').hidden=!cart.size;
 $('#count').textContent=cart.size;
 $('.cart').setAttribute('aria-label','Корзина, выбрано услуг — '+cart.size);
 $$('.add').forEach(b=>{
  const id=+b.dataset.add, has=cart.has(id);
  b.innerHTML=has?icon('check')+'<span>Выбрано</span>':icon('plus')+'<span>В корзину</span>';
  b.title=has?'Убрать из корзины':'Добавить в корзину';
  b.setAttribute('aria-pressed',has);
  b.setAttribute('aria-label',(has?'Убрать из корзины — ':'В корзину — ')+title(id));
 });
 $('.order').innerHTML=cart.size?[...cart].map(id=>'<div class="entry">'+(items[id]?visual(items[id]):'')+'<div>'+escapeText(title(id))+'<small>'+(rate(id)===null?'Цена по запросу':money(rate(id)))+'</small></div>'+timeButton(id)+'<button class="remove" data-remove="'+id+'" aria-label="Убрать '+escapeText(title(id))+'">'+icon('plus')+'</button></div>').join(''):'<p>Корзина пока пуста. Выберите героя или попросите нас подобрать программу.</p>';
 $('.clear').hidden=!cart.size;
 try{localStorage.setItem('bs-selection-2',JSON.stringify([...cart].map(i=>[i,lengths[i],custom.get(i)])))}catch{}
 draft()
}
function draft(){
 const list=[...cart],known=list.length&&list.every(id=>rate(id)!==null);
 const total=list.reduce((s,i)=>s+(rate(i)||0),0);
 $('#summary').textContent=known?money(total):'';
 $('.amount').textContent=known?'Итого '+money(total):total?'Учтено '+money(total)+' · остальные цены по запросу':'';
 const msg=['Здравствуйте, BabySmile! Хочу организовать детский праздник.',...list.map(id=>'• '+label(id)+(rate(id)===null?' — уточните цену': ' — '+money(rate(id)))),
 date.value&&date.validity.valid&&'Дата — '+date.value.split('-').reverse().join('.'),note.value.trim(),
 known?'Проверьте, пожалуйста, итоговую сумму '+money(total)+'.':list.length?'Подскажите, пожалуйста, стоимость каждой позиции и общую сумму.':'Помогите подобрать программу и узнать стоимость.',
 date.value&&date.validity.valid&&'Свободна ли эта дата?'].filter(Boolean).join('\n');
 $('#message').textContent=msg;
 $('.extras summary').textContent=[date.value&&date.value.split('-').reverse().join('.'),note.value.trim()&&'Пожелания'].filter(Boolean).join(' · ')||'Дата и пожелания';
 $$('.send').forEach(a=>a.href=link(msg));
 webContact.href=webOption.href=link(msg,false,true);
 $('.copy').textContent='Скопировать';
}
function fly(b){
 if(!b.animate||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const a=b.getBoundingClientRect(), z=$('.cartEmoji').getBoundingClientRect();
 const x=a.left+a.width/2-24, y=a.top+a.height/2-24;
 const dot=document.createElement('span');
 dot.className='fly';dot.textContent='+1';dot.style.left=x+'px';dot.style.top=y+'px';dot.setAttribute('aria-hidden','true');document.body.append(dot);
 const frames=Array.from({length:31},(_,i)=>{
  const t=i/30;
  const dx=(z.left+z.width/2-24-x)*t+Math.sin(Math.PI*t)*(x>innerWidth/2?-48:48);
  const dy=(z.top+z.height/2-24-y)*t-Math.sin(Math.PI*t)*Math.min(148,y*.55);
  return {transform:'translate('+dx+'px,'+dy+'px) scale('+(1+.2*Math.sin(t*Math.PI)-.67*t*t)+')'}
 });
 const anim=dot.animate(frames,{duration:590,easing:'cubic-bezier(.25,.55,.45,1)'});
 anim.oncancel=()=>dot.remove();
 anim.onfinish=()=>{
  dot.remove();
  $('.cartEmoji').animate([{transform:'scale(1)'},{transform:'scale(1.3) rotate(-13deg)'},{transform:'scale(1)'}],320);
  $('#count').animate([{transform:'scale(1)'},{transform:'scale(1.32)'},{transform:'scale(1)'}],300)
 }
}
function remove(id){cart.delete(id);custom.delete(id);update()}
$('#items').onclick=e=>{
 const b=e.target.closest('.add');if(!b)return;
 const id=+b.dataset.add;
 if(cart.has(id)){remove(id);$('.sr').textContent='Убрали из корзины — '+title(id)}
 else{cart.add(id);update();fly(b);$('.sr').textContent='В корзине — '+label(id)}
};
$('.order').onclick=e=>{const el=e.target.closest('[data-remove]');if(el)remove(+el.dataset.remove)};
document.addEventListener('click',e=>{
 const t=e.target.closest('[data-time]');if(!t)return;
 editing=+t.dataset.time;
 $('#duration p').textContent=title(editing);
 $('.times').innerHTML=times.map((s,i)=>'<button aria-pressed="'+(s===timeOf(editing))+'" data-index="'+i+'">'+s+'</button>').join('');
 $('#duration').showModal();
});
$('.times').onclick=e=>{
 const b=e.target.closest('[data-index]');if(!b)return;
 lengths[editing]=+b.dataset.index;
 $('#duration').close();render();
 const target=document.querySelector((basket.open?'.entry ':category===4&&!search.value.trim()?'.rateRow ':'.card ')+'[data-time="'+editing+'"]');
 target?.focus({preventScroll:true})
};
tabs.forEach((b,i)=>{
 b.onclick=()=>{
  const next='#'+routes[i];
  if(location.hash!==next){try{history.pushState(null,'',next)}catch{location.hash=next}}
  category=i+1;
  setSearch(false,false);
  document.title=headings[i]+' · BabySmile — Грозный';
  if($('#catalog').getBoundingClientRect().top<$('header').offsetHeight)$('#catalog').scrollIntoView({behavior:'instant'});
 };
 b.onkeydown=e=>{
  const j={ArrowRight:(i+1)%4,ArrowLeft:(i+3)%4,Home:0,End:3}[e.key];
  if(j!==undefined){e.preventDefault();tabs[j].click();tabs[j].focus()}
 }
});
search.oninput=render;
$('.new').onclick=()=>{$('#variant input').value=search.value.trim();$('#variant').showModal();$('#variant input').focus()};
$('#variant form').onsubmit=e=>{
 e.preventDefault();const name=$('#variant input').value.trim();if(!name)return;
 const id=nextId++;custom.set(id,name);cart.add(id);$('#variant').close();setSearch(false,false);basket.showModal()
};
$('.cart').onclick=()=>{basket.showModal();$('.body').scrollTop=0};
$('.clear').onclick=()=>{cart.clear();custom.clear();update()};
$('.back').onclick=()=>{
 basket.close();
 if($('[data-page="catalog"]').hidden){location.hash='catalog';return}
 if(category===4)tabs[0].click();
 if(!finder.hidden)setSearch(false,false);
 $('#catalog').scrollIntoView({behavior:'instant'})
};
date.oninput=note.oninput=draft;
$$('.bottom a').forEach(a=>a.onclick=e=>{if(!date.validity.valid){e.preventDefault();$('.extras').open=true;date.reportValidity()}});
$('.copy').onclick=async()=>{try{await navigator.clipboard.writeText($('#message').textContent);$('.copy').textContent='Скопировано'}catch{
 const r=document.createRange();r.selectNodeContents($('#message'));getSelection().removeAllRanges();getSelection().addRange(r);$('.copy').textContent='Текст выделен для копирования'
}};
const order=[4,0,3,5,1,2];
$('.gallery').innerHTML=order.map(i=>'<button><img loading="lazy" src="'+photos[i]+'" alt="'+titles[i]+'"></button>').join('');
function display(index){
 photoIndex=(index+6)%6;
 const p=order[photoIndex];
 $('#view img').src=photos[p];$('#view img').alt=titles[p];$('#view a').href='https://www.instagram.com/p/'+posts[p]+'/';
}
$$('.gallery button').forEach((b,i)=>b.onclick=()=>{display(i);view.showModal()});
$('.prev').onclick=()=>display(photoIndex-1);$('.next').onclick=()=>display(photoIndex+1);
view.onkeydown=e=>{if(e.key==='ArrowRight')display(photoIndex+1);if(e.key==='ArrowLeft')display(photoIndex-1)};
$$('dialog').forEach(d=>{
 d.querySelector('.close').onclick=()=>d.close();
 d.onclick=e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}}
});


const sections={about:'about',photos:'about',reviews:'reviews',contacts:'contacts',faq:'contacts'};
function route(){
 toggleMenu(false);
 const key=location.hash.slice(1), i=routes.indexOf(key);
 const page=Object.hasOwn(sections,key)?sections[key]:'catalog';
 $$('[data-page]').forEach(el=>el.hidden=el.dataset.page!==page);
 $$('nav a').forEach(el=>{
  if(el.hash==='#'+page)el.setAttribute('aria-current','page');
  else el.removeAttribute('aria-current')
 });
 if(i>=0||!key){
  category=i<0?1:i+1;kind=0;search.value='';finder.hidden=true;find.setAttribute('aria-expanded','false');
 }
 render();
 document.title=({about:'О нас',reviews:'Отзывы',contacts:'Контакты'}[page]||headings[category-1])+' · BabySmile — Грозный';
 if(['photos','faq'].includes(key))document.getElementById(key).scrollIntoView({behavior:'instant'});
 else window.scrollTo({top:0,behavior:'instant'});
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#"]');
 if(!a||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
 e.preventDefault();
 if(location.hash!==a.hash){
  try{history.pushState(null,'',a.hash||'#')}catch{location.hash=a.hash}
 }
 route();
});
window.addEventListener('hashchange',route);
route();
