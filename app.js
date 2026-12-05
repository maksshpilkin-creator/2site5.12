const getStore=k=>{try {const v=JSON.parse(localStorage.getItem(k)||'[]');return Array.isArray(v)?[...new Set(v.filter(id=>allProducts.some(p=>p.id===id)))]:[]}catch{return []}};
let favorites=getStore('moto-favorites'), compare=getStore('moto-compare'),cart=getStore('moto-cart');
let drawerTrigger=null;
function closeDrawer(){const overlay=document.querySelector('.overlay');if(!overlay)return;overlay.remove();document.body.classList.remove('drawer-open');drawerTrigger?.focus();drawerTrigger=null}
const save=()=>{try{localStorage.setItem('moto-favorites',JSON.stringify(favorites));localStorage.setItem('moto-compare',JSON.stringify(compare));localStorage.setItem('moto-cart',JSON.stringify(cart))}catch{}};
const money=n=>new Intl.NumberFormat('ru-RU').format(n)+' ₽';
const link=(text,url)=>`<a href="${url}" data-link>${text}</a>`;
const button=(label,action,cls='icon')=>`<button class="${cls}" type="button" data-action="${action}" aria-label="${({search:'Поиск',compare:'Сравнение',favorites:'Избранное',cart:'Корзина',menu:'Меню'})[action]}">${label}</button>`;
function render() {
  closeDrawer();
  const path = location.pathname.replace(/\/+$/, '') || '/';
  const product = allProducts.find(p => productPath(p) === path);
  const isCatalog = path === '/motorcycles';
  const isHome = path === '/';
  let content;
  if (isHome) content = '<main>' + home() + '</main>';
  else if (isCatalog) content = catalog();
  else if (product) content = detail(product);
  else content = generic(path);
  const app = document.getElementById('app');
  app.classList.toggle('reference-home', isHome);
  app.classList.toggle('tri-inner', !isHome);
  app.innerHTML = referenceHeader() + content + referenceFooter();
  if (isHome) bindHome(app);
  document.title = app.querySelector('h1').textContent.trim() + ' — Триамото';
  if (isCatalog) {
    const params = new URLSearchParams(location.search);
    const group = params.get('group');
    if (groups.some(g => g.id === group)) document.getElementById('brand').value = group;
    document.getElementById('filter').value = params.get('q') || '';
    filter();
  }
  window.scrollTo(0, 0);
}

function productPath(p) {
  return '/' + (p.category || 'motorcycles') + '/' + p.id;
}

const collections = { favorites, compare, cart };
const panelNames = {menu:'Меню',search:'Поиск',favorites:'Избранное',compare:'Сравнение',cart:'Корзина'};

function collectionView(type) {
  const items = collections[type].map(id => allProducts.find(p => p.id === id));
  if (!items.length) return '<p>Пока пусто</p>' + link('Перейти в каталог', '/motorcycles');
  const remove = p => `<button class="remove" data-remove="${type}" data-id="${p.id}" aria-label="Удалить ${p.name}">Убрать</button>`;
  const price = p => p.price === null ? 'Цена уточняется' : money(p.price);
  if (type === 'compare') {
    const fields = [
      ['Вариант', p => link(p.name, productPath(p))], ['Направление', p => p.brand],
       ['Цена', price],
      ['Выбор', remove]
    ];
    return `<div class="compare-scroll" tabindex="0" aria-label="Сравнение моделей"><table><caption>Выбранные модели</caption><tbody>${fields.map(([label, cell]) =>
      `<tr><th scope="row">${label}</th>${items.map(p => `<td>${cell(p)}</td>`).join('')}</tr>`
    ).join('')}</tbody></table></div>`;
  }
  const rows = items.map(p => `<div class="drawer-item"><div>${link(p.name, productPath(p))}<small>${price(p)}</small></div>${remove(p)}</div>`).join('');
  if (type !== 'cart') return rows;
  const total = items.every(p => p.price !== null)
    ? money(items.reduce((sum,p) => sum + p.price, 0))
    : 'Уточняется';
  return rows + `<p><strong>Итого · ${total}</strong></p>`;
}

function draw(type) {
  const existing = document.querySelector('.overlay');
  if (existing) existing.remove();
  else drawerTrigger = document.activeElement;
  let body;
  if (type === 'menu') {
    body = nav.map(n=>link(...n)).join('') + button('Сравнение','compare','outline-button');
  } else if (type === 'search') {
    body = '<input id="drawer-search" type="search" placeholder="Название или направление" aria-label="Название или направление"><div id="drawer-results" aria-live="polite"></div>';
  } else {
    body = collectionView(type);
  }
  document.body.classList.add('drawer-open');
  document.body.insertAdjacentHTML('beforeend', `<div class="overlay"><aside class="drawer" role="dialog" aria-modal="true" aria-labelledby="panel-title"><div class="drawer-head"><h2 id="panel-title">${panelNames[type]}</h2><button class="icon" data-close aria-label="Закрыть">×</button></div>${body}</aside></div>`);
  (document.getElementById('drawer-search') || document.querySelector('[data-close]')).focus();
}

function filter(updateUrl = false) {
  const query = document.getElementById('filter').value.trim().toLowerCase();
  const brand = document.getElementById('brand').value;
  
  const list = allProducts.filter(p => (p.name+' '+p.brand).toLowerCase().includes(query) && (!brand || p.group === brand));
  document.getElementById('results').innerHTML = list.map(card).join('') || '<p>Ничего не найдено</p>';
  if (updateUrl) {
    const url = new URL(location.href);
    for (const [key,value] of [['q',query],['group',brand]]) {
      if (value) url.searchParams.set(key,value);
      else url.searchParams.delete(key);
    }
    history.replaceState(null,'',url);
  }
}

function syncSelection(type, id) {
  const selected = collections[type].includes(id);
  for (const button of document.querySelectorAll(`[data-toggle="${type}"][data-id="${id}"]`)) {
    button.classList.toggle('active', selected);
    button.classList.toggle('selected', selected);
    button.setAttribute('aria-pressed', String(selected));
  }
}

document.addEventListener('click', e => {
  const anchor = e.target.closest('a[data-link]');
  if (anchor) {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    history.pushState(null,'',anchor.href);
    render();
    const main = document.querySelector('main');
    main.tabIndex = -1;
    main.focus({preventScroll:true});
    return;
  }
  if (e.target.matches('[data-close],.overlay')) return closeDrawer();
  const control = e.target.closest('button');
  if (!control) return;
  const { action, toggle, add, remove, id } = control.dataset;
  if (action) return draw(action);
  if (add) {
    if (!cart.includes(add)) cart.push(add);
    save();
    return draw('cart');
  }
  const type = toggle || remove;
  if (!type) return;
  const list = collections[type];
  const index = list.indexOf(id);
  if (index >= 0) list.splice(index, 1);
  else if (toggle) list.push(id);
  save();
  syncSelection(type, id);
  if (remove) draw(type);
});

document.addEventListener('input', e => {
  if (['filter','brand','sort'].includes(e.target.id)) filter(true);
  if (e.target.id !== 'drawer-search') return;
  const query = e.target.value.trim().toLowerCase();
  const matches = allProducts.filter(p => (p.name + ' ' + p.brand).toLowerCase().includes(query));
  document.getElementById('drawer-results').innerHTML = query
    ? matches.map(p => link(p.name,productPath(p))).join('') || '<p>Ничего не найдено</p>'
    : '';
});
document.addEventListener('keydown', e => {
  const overlay = document.querySelector('.overlay');
  if (!overlay) return;
  if (e.key === 'Escape') return closeDrawer();
  if (e.key !== 'Tab') return;
  const nodes = overlay.querySelectorAll('a[href],button,input,[tabindex="0"]');
  const end = e.shiftKey ? nodes[0] : nodes[nodes.length - 1];
  if (document.activeElement === end) {
    e.preventDefault();
    (e.shiftKey ? nodes[nodes.length - 1] : nodes[0]).focus();
  }
});
window.addEventListener('popstate', render);
render();
