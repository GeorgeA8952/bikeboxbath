import {quoteMarkup} from './quote-ui.js';
import {api,backendInfo} from './client.js';
import {mountAdmin} from './admin.js';
import {mountHire} from './hire.js';
import {createHireState,collectionRange,selectionError} from './hire-model.js';
import {todayLondon,addDays} from './domain.js';
import {packedWeight} from './airlines.js';
import { renderPage } from './page-content.js';
import { pages, pathFor, canonicalFor, routeFor } from './routes.js';

const $=selector=>document.querySelector(selector),today=todayLondon(),max=addDays(today,365),hire=createHireState();
let route = routeFor(new URL(location.href));
let noticeTimer, cleanup = () => {}, blocked = [];
const siteRoot = new URL('./', location.href);
function notify(message){clearTimeout(noticeTimer);$('#notice').textContent=message;$('#notice').classList.add('show');noticeTimer=setTimeout(()=>$('#notice').classList.remove('show'),5000);}
function bindHome(){
 const form=$('#quick-dates'),start=form.elements.start,end=form.elements.end;
 start.min=today;start.max=addDays(max,-4);end.max=max;
 start.value=hire.start;end.value=hire.end;
 const update=()=>{end.min=start.value?addDays(start.value,4):addDays(today,4);$('#quick-error').textContent=start.value&&end.value?selectionError(start.value,end.value,today,blocked):'';$('#quick-quote').innerHTML=quoteMarkup(start.value,end.value,today);};
 start.onchange=()=>{const range=collectionRange(start.value,end.value,today,max);end.value=range.end;hire.acceptedTerms=false;Object.assign(hire,range);update();};
 end.onchange=()=>{hire.end=end.value;hire.acceptedTerms=false;update();};
 update();
 form.onsubmit=e=>{e.preventDefault();const error=selectionError(start.value,end.value,today,blocked);if(error){$('#quick-error').textContent=error;return;}Object.assign(hire,{start:start.value,end:end.value,step:2,furthest:Math.max(2,hire.furthest),receipt:null});navigate(new URL(pathFor('enquire'),siteRoot));};
 backendInfo().then(async info=>{if(!info.ready||!form.isConnected)return;try{const result=await api('availability?start='+today+'&end='+max);if(form.isConnected){blocked=result.blocked;update();}}catch{}});
}
function bindPage(){
 if(route==='home')bindHome();
 if(route==='airlines')$('#weight-form').onsubmit=e=>{e.preventDefault();const form=new FormData(e.target),out=$('#weight-result');try{const result=packedWeight(form.get('caseWeight'),form.get('bikeWeight'),form.get('packingWeight'),form.get('limit'));out.innerHTML=`<strong>${result.total} kg total</strong>${Math.abs(result.remaining)} kg ${result.over?'over':'within'} your entered allowance. ${result.over?'Repack or ask the airline about an approved option.':'Weight alone does not confirm airline acceptance.'}`;out.classList.toggle('overweight',result.over);}catch(error){out.textContent=error.message;}};
 if(route==='enquire')cleanup=mountHire($('#hire-root'),hire,{notify});
 if(route==='admin')mountAdmin($('#admin-root'));
}

function followFragment(url) {
  const id = url.hash === '#weight-tool' || url.hash.endsWith('?weight') ? 'weight-tool' :
    url.hash === '#quote' ? 'quote' : null;
  if (id) document.getElementById(id)?.scrollIntoView({block: 'start'});
}

function render(url, { initial = false } = {}) {
  const next = routeFor(url);
  const legacy = url.hash.startsWith('#/');
  if (!initial || legacy || document.body.dataset.route !== next) {
    cleanup();
    cleanup = () => {};
    $('#main').innerHTML = next
      ? renderPage[next]()
      : '<section class="shell section"><h1>Page not found</h1><p><a href="./">Back to Bike Box Bath</a></p></section>';
  }
  route = next;
  document.body.dataset.route = route ?? 'missing';
  const page = pages[route];
  document.title = page?.title ?? 'Page not found | Bike Box Bath';
  $('meta[name="description"]').content = page?.description ?? '';
  $('meta[name="robots"]').content = page?.index ? 'index,follow' : 'noindex,follow';
  if (page) $('link[rel="canonical"]').href = canonicalFor(route);
  document.querySelectorAll('[data-nav]').forEach(link => {
    if (link.dataset.nav === route) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  closeMenu();
  bindPage();
  if (!initial) {
    window.scrollTo(0,0);
    $('#main').focus({preventScroll:true});
  }
  followFragment(url);
}

function navigate(url) {
  history.pushState(null, '', url);
  render(url);
}

const menuToggle = $('#menu-toggle');
const nav = $('#main-nav');
function closeMenu() {
  nav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}
document.documentElement.classList.add('has-js');
menuToggle.hidden = false;
menuToggle.addEventListener('click', () => {
  menuToggle.setAttribute('aria-expanded', String(nav.classList.toggle('open')));
});
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape' || !nav.classList.contains('open')) return;
  closeMenu();
  menuToggle.focus();
});

document.addEventListener('click', event => {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const link = event.target.closest('a[href]');
  if (!link || link.target || link.hasAttribute('download') || link.getAttribute('href').startsWith('#')) return;
  const url = new URL(link.href);
  if (url.origin !== siteRoot.origin || new URL('./', url).href !== siteRoot.href || !routeFor(url)) return;
  if (url.pathname === location.pathname && url.search === location.search && url.hash) return;
  event.preventDefault();
  navigate(url);
});

let initialUrl = new URL(location.href);
if (route === 'enquire' && initialUrl.searchParams.has('start')) {
  const start = initialUrl.searchParams.get('start');
  const end = initialUrl.searchParams.get('end');
  if (!selectionError(start,end,today) && end <= max) {
    Object.assign(hire, {start,end,step:2,furthest:2});
  }
}
if (route && initialUrl.hash.startsWith('#/')) {
  const canonicalRoute = new URL(pathFor(route), siteRoot);
  if (initialUrl.hash.endsWith('?weight')) canonicalRoute.hash = 'weight-tool';
  history.replaceState(null, '', canonicalRoute);
  render(canonicalRoute);
} else {
  render(initialUrl, {initial:true});
}
window.addEventListener('popstate', () => {
  const url = new URL(location.href);
  if (routeFor(url) !== route || url.hash.startsWith('#/')) render(url);
  else followFragment(url);
});
backendInfo().then(info => {
  $('#admin-link').hidden = !info.ready;
});
