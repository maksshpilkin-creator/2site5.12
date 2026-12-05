const shop = {phone:'+7 915 940-15-55', tel:'tel:+79159401555', address:'Дзержинск, ул. Маяковского, 35'};
const groups = [
  {id:'enduro',name:'Эндуро',image:'product-enduro',desc:'Для первых выездов, лесных и дальних маршрутов. В салоне можно сравнить высоту седла и вес.',items:['Эндуро для первого опыта','Эндуро для лесных маршрутов','Туристический эндуро']},
  {id:'pitbike',name:'Питбайки',image:'product-pitbike',desc:'При выборе сравните высоту седла, размер колёс и мощность. Начните с посадки и опыта.',items:['Питбайк для обучения','Питбайк для тренировок','Компактный питбайк']},
  {id:'atv',name:'Квадроциклы',image:'product-atv',desc:'Сравните габариты, посадку и назначение. Характеристики и наличие конкретной модели уточните перед визитом.',items:['Квадроцикл для отдыха','Квадроцикл для хозяйства','Компактный квадроцикл']},
  {id:'parts',name:'Запчасти и двигатели',image:'showroom',desc:'Подбираем детали по совместимости. Подготовьте модель техники и артикул нужной запчасти.',items:['Двигатель в сборе','Карбюратор','Цепи и звёзды']},
  {id:'gear',name:'Экипировка',image:'rider',desc:'Экипировку выбирают по размеру и назначению. Наличие нужного размера уточните перед визитом.',items:['Шлем','Мотоботы','Защита']}
];
const allProducts = groups.flatMap(g => g.items.map((name,i) => ({
  id:g.id+'-'+(i+1), name, brand:g.name, group:g.id, category:g.id==='atv'?'atv':'catalog', price:null,
  img:'/media/'+g.image+'.jpg', desc:g.desc
})));
const nav=[['О нас','/about'],['Каталог','/motorcycles'],['Как выбираем','/selection'],['Вопросы','/faq'],['Контакты','/about/contacts']];
const steps = [
  ['Знакомство','Уточняем рост, опыт, маршруты и бюджет.'],
  ['Сравнение','Ставим рядом подходящие варианты и объясняем разницу.'],
  ['Посадка','Сравниваем опору ног, положение рук и ощущение веса.'],
  ['Уточнение','Перед решением проверяем наличие, цену и условия покупки.']
];
const glyph = name => `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${homeAssets.icons[name]}</svg>`;
const logo = '<a class="wordmark" href="/" data-link aria-label="Триамото — главная">ТРИА<span>МОТО</span></a>';
const phoneLink = () => `<a href="${shop.tel}">${shop.phone}</a>`;
const groupUrl = g => '/motorcycles?group='+g.id;
function referenceHeader(){
  const controls=[['search','search','Поиск'],['compare','arrow-right-left','Сравнение'],['favorites','heart','Избранное'],['cart','shopping-bag','Корзина']];
  return `<header class="ref-header">${logo}<nav>${nav.map(n=>link(...n)).join('')}</nav><div class="ref-tools">${controls.map(([action,icon,label])=>`<button data-action="${action}" aria-label="${label}">${glyph(icon)}${action==='search'?label:''}</button>`).join('')}</div><button class="ref-menu" data-action="menu" aria-label="Меню">${glyph('menu')}</button></header>`;
}
function referenceFooter(){
  return `<footer class="ref-footer ref-wrap"><div class="ref-foot-cols"><div>${logo}<p>Мототехника с подбором по росту,<br>опыту и задачам.</p></div><div><b>Каталог</b>${groups.map(g=>link(g.name,groupUrl(g))).join('')}</div><div><b>Мотосалон</b>${nav.filter(n=>n[1]!=='/motorcycles').map(n=>link(...n)).join('')}</div><div><b>Связь</b>${phoneLink()}<p>${shop.address}</p></div></div><div class="ref-baseline">© Триамото<a href="#app" aria-label="Наверх">↑</a></div></footer><nav class="mobilebar" aria-label="Быстрая навигация">${link('Главная','/')}${button('Поиск','search','')}${link('Каталог','/motorcycles')}${button('Избранное','favorites','')}${button('Корзина','cart','')}</nav>`;
}
function rail(id,title,content,url){
  return `<section class="ref-wrap ref-section"><div class="ref-section-head"><h2>${title}</h2><a class="circle" href="${url}" data-link aria-label="${title} — подробнее">${glyph('arrow-right')}</a><div class="ref-arrows">${[-1,1].map(n=>`<button class="circle" aria-controls="${id}" data-step="${n}" aria-label="${n<0?'Назад':'Вперёд'}">${glyph(n<0?'chevron-left':'chevron-right')}</button>`).join('')}</div></div><div class="ref-track" id="${id}" tabindex="0" aria-label="${title}">${content}</div></section>`;
}
function home(){
  const marks=groups.map(g=>`<b>${g.name}</b>`).join('');
  const hero=`<section class="ref-hero"><div class="ref-center"><h1>Твоя техника.<br>Твой маршрут.</h1><p>Мотосалон Триамото в Дзержинске</p><button class="ref-search" data-action="search">Найдите технику или запчасть <kbd>⌘K</kbd><i>${glyph('search')}</i></button></div><div class="ref-caption"><span>Подбор по росту, опыту и задаче.<br>Перед визитом уточните наличие.</span><a href="/motorcycles" data-link>Смотреть каталог <i>${glyph('arrow-up-right')}</i></a></div><div class="ref-marquee"><div><span>${marks}</span><span aria-hidden="true">${marks}</span></div></div></section>`;
  const cards=groups.map(g=>`<a class="ref-story" href="${groupUrl(g)}" data-link><img src="/media/${g.image}.jpg" alt="Иллюстрация направления"><h3>${g.name}</h3><p>${g.desc}</p></a>`).join('');
  const process=steps.map(([title,desc],i)=>`<a class="ref-service" href="/selection" data-link><div><i>${glyph(['bike','arrow-right-left','layout-grid','phone'][i])}</i><i>${glyph('arrow-up-right')}</i></div><h3>${title}</h3><p>${desc}</p></a>`).join('');
  return hero+rail('directions','Направления каталога',cards,'/motorcycles')+rail('selection','Как выбираем технику',process,'/selection')+`<section class="ref-wrap ref-section ref-about"><h2>Выберите технику вживую</h2><div class="tri-visit"><div><h3>Сравните посадку в салоне</h3><p>Можно сесть на несколько моделей и сравнить высоту, вес и расположение органов управления.</p>${link('Как проходит подбор ↗','/selection')}</div><div><h3>${shop.address}</h3><p>Перед поездкой уточните цену и наличие по телефону.</p>${phoneLink()}</div></div></section>`;
}
function bindHome(app){
  for(const track of app.querySelectorAll('.ref-track')){
    const controls=app.querySelectorAll('[aria-controls="'+track.id+'"]');
    const sync=()=>{controls[0].disabled=track.scrollLeft<2;controls[1].disabled=track.scrollLeft+track.clientWidth>=track.scrollWidth-2};
    for(const btn of controls)btn.onclick=()=>track.scrollBy({left:track.children[1].offsetLeft*Number(btn.dataset.step),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
    track.addEventListener('scroll',sync,{passive:true});sync();
  }
}
function card(p){
  return `<article class="card"><a class="card-img" href="${productPath(p)}" data-link><img src="${p.img}" alt="Иллюстрация направления «${p.brand}»" loading="lazy"></a><div class="card-actions"><button class="round" data-toggle="favorites" data-id="${p.id}" aria-pressed="${favorites.includes(p.id)}" aria-label="В избранное">♡</button></div><div class="card-body"><small>${p.brand}</small><h3>${link(p.name,productPath(p))}</h3><span>Цену и наличие уточняйте</span></div></article>`;
}
function catalog(){
  return `<main class="page wrap"><h1 class="page-title">Каталог</h1><p>Примеры направлений. Уточните конкретную модель, цену и наличие перед визитом.</p><div class="filters"><input type="search" id="filter" aria-label="Поиск по каталогу" placeholder="Поиск по названию"><select id="brand" aria-label="Направление"><option value="">Все направления</option>${groups.map(g=>`<option value="${g.id}">${g.name}</option>`).join('')}</select></div><div class="grid" id="results"></div></main>`;
}
function detail(p){
  return `<main class="page wrap"><p>${link('Каталог','/motorcycles')} / ${p.brand}</p><div class="feature"><figure><img style="width:100%" src="${p.img}" alt="${p.brand}"><figcaption>Иллюстративное фото</figcaption></figure><div class="feature-copy"><h1 class="page-title">${p.name}</h1><p>${p.desc}</p><p>Цену и наличие уточните в салоне.</p><div class="detail-actions"><a class="btn" href="${shop.tel}">Уточнить цену</a><button class="outline-button" data-add="${p.id}">В корзину</button><button class="outline-button" data-toggle="compare" data-id="${p.id}" aria-pressed="${compare.includes(p.id)}">Сравнить</button></div></div></div></main>`;
}
const faqs=[
 ['Можно приехать без опыта?','Да. В салоне объяснят базовые отличия и помогут сравнить посадку.'],
 ['Сколько времени занимает подбор?','Уточните длительность и удобное время по телефону перед приездом.'],
 ['Где узнать актуальную цену и наличие?','Позвоните в салон и назовите интересующую модель, размер или артикул.'],
 ['Можно сравнить несколько вариантов?','Да. Перед визитом уточните, какие варианты можно посмотреть рядом.'],
 ['Что взять на первую встречу?','При звонке уточните, что понадобится для вашей задачи.']
];
function generic(path){
  let title,body;
  if(path==='/about/contacts'){
    title='Контакты';body=`<h2>${shop.address}</h2><p>Перед визитом уточните наличие и время работы.</p>${phoneLink()}`;
  }else if(path==='/about'){
    title='О мотосалоне';body='<p>В Триамото технику выбирают вживую. Рядом с двумя моделями проще понять, какая подходит по высоте седла, весу и расположению органов управления.</p><p>В салоне подбирают варианты для первых тренировок, лесных маршрутов, хозяйственных задач и регулярных выездов.</p>'+link('Как выбираем технику ↗','/selection');
  }else if(path==='/selection'){
    title='Подбор по росту и задаче';body=steps.map(([name,desc])=>`<h3>${name}</h3><p>${desc}</p>`).join('')+`<form id="inquiry"><h2>Подготовить сообщение магазину</h2><label>Направление<select name="direction">${groups.map(g=>`<option>${g.name}</option>`).join('')}</select></label><label>Рост, см (по желанию)<input type="number" min="50" max="250" name="height"></label><label>Опыт, маршрут и бюджет<textarea name="comment" maxlength="500"></textarea></label><button class="btn">Открыть в WhatsApp</button><p>Сообщение откроется у вас в WhatsApp. Отправку подтверждаете вы сами.</p></form>`;
  }else if(path==='/faq'){
    title='Частые вопросы';body=faqs.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')+phoneLink();
  }else if(path==='/atv'||path==='/accessories'){
    title=path==='/atv'?'Квадроциклы':'Запчасти и экипировка';body='<div class="grid">'+allProducts.filter(p=>path==='/atv'?p.group==='atv':['parts','gear'].includes(p.group)).map(card).join('')+'</div>';
  }else{title='Страница не найдена';body=link('Перейти в каталог','/motorcycles')}
  return `<main class="page wrap tri-page"><h1 class="page-title">${title}</h1>${body}</main>`;
}
document.addEventListener('submit',e=>{
  if(e.target.id!=='inquiry')return;
  e.preventDefault();
  const data=new FormData(e.target);
  const msg=['Здравствуйте! Интересует направление «'+data.get('direction')+'».',data.get('height')&&'Рост: '+data.get('height')+' см.',data.get('comment'),'Подскажите цену и наличие.'].filter(Boolean).join('\n');
  window.open('https://wa.me/79159401555?text='+encodeURIComponent(msg),'_blank','noopener,noreferrer');
});
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();draw('search')}});
