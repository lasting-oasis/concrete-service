'use strict';

const $ = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const icon = name => `<svg aria-hidden="true"><use href="#i-${name}"/></svg>`;
const localeKey = 'concrete-service.language';
let language = 'en';
try {
  if (localStorage.getItem(localeKey) === 'es') language = 'es';
} catch { /* Storage can be unavailable in private browser contexts. */ }
const query = new URLSearchParams(location.search);
if (['es','en'].includes(query.get('lang'))) language = query.get('lang');
const t = (en, es) => language === 'es' ? es : en;

// Bilingual catalog. The first three projects also appear in the hero.
const services = [
  {
    icon:'drive', name:['Driveways','Entradas'],
    intro:['New pours and replacements with a textured finish for everyday traction.',
      'Entradas nuevas y renovadas con una superficie texturizada para mayor tracción.'],
    items:[
      ['Review vehicle loads, garage height, and street access.','Revisamos el peso de los vehículos, la altura del garaje y el acceso a la calle.'],
      ['Grade the base to direct water away from the garage.','Nivelamos la base para alejar el agua del garaje.'],
      ['Plan joint placement around corners and parking areas.','Planificamos las juntas en esquinas y zonas de estacionamiento.']
    ],
    rates:[9,14]
  },
  {
    icon:'patio', name:['Patios','Patios'],
    intro:['Outdoor spaces with room to dine, gather, and move between the house and yard.',
      'Espacios al aire libre para comer, reunirse y circular entre la casa y el jardín.'],
    items:[
      ['Lay out dining, seating, and grill areas before forming.','Definimos las zonas de comedor, descanso y parrilla.'],
      ['Check door clearances and plan for runoff.','Revisamos la altura de las puertas y el drenaje.'],
      ['Match border details and surface texture to your home.','Combinamos los bordes y la textura con el estilo de tu casa.']
    ],
    rates:[10,15]
  },
  {
    icon:'stairs', name:['Steps & walkways','Escalones y caminos'],
    intro:['Front entries, landings, and garden paths shaped around the slope of your lot.',
      'Accesos, descansos y caminos de jardín adaptados a la pendiente del terreno.'],
    items:[
      ['Measure the full change in elevation and available path width.','Medimos el desnivel y el ancho disponible.'],
      ['Plan risers and landings around the entry.','Diseñamos las contrahuellas y los descansos de la entrada.'],
      ['Select an outdoor texture for wet conditions.','Elegimos una textura para exteriores y condiciones de humedad.']
    ]
  },
  {
    icon:'base', name:['Foundations','Cimientos'],
    intro:['Footings, walls, and slabs for new builds, garages, and home additions.',
      'Zapatas, muros y losas para obras nuevas, garajes y ampliaciones.'],
    items:[
      ['Review engineering plans, soil information, and inspection needs.','Revisamos los planos de ingeniería, el suelo y las inspecciones necesarias.'],
      ['Coordinate excavation, forms, and reinforcement with your builder.','Coordinamos la excavación, la cimbra y el refuerzo con tu constructor.'],
      ['Schedule pours around inspections and site access.','Programamos el colado según las inspecciones y el acceso a la obra.']
    ]
  }
];

const finishes = [
  {
    name:['Broom finish','Escobillado'],
    detail:['Fine, parallel lines catch the light and add grip underfoot. A practical surface for everyday foot and vehicle traffic.',
      'Las líneas finas y paralelas reflejan la luz y aportan tracción. Una superficie práctica para el paso diario de personas y vehículos.'],
    use:['Driveways, sidewalks, and entry steps','Entradas, aceras y escalones'],
    premium:[0,0], service:0
  },
  {
    name:['Stamped concrete','Concreto estampado'],
    detail:['A slate pattern is pressed into fresh concrete for the look of cut stone. The color and sealer can be tailored to your home.',
      'Estampamos un patrón de pizarra en el concreto fresco para imitar la piedra tallada. El color y el sellador se pueden adaptar a tu casa.'],
    use:['Patios and garden paths','Patios y caminos de jardín'],
    premium:[4,8], service:1
  },
  {
    name:['Exposed aggregate','Agregado expuesto'],
    detail:['A thin layer of cement paste is washed away to reveal natural pebbles. The mix of stone colors gives the surface a textured, speckled look.',
      'Retiramos una capa fina de pasta de cemento para revelar las piedras naturales. Los colores de las piedras crean una superficie texturizada y moteada.'],
    use:['Driveways, walkways, and courtyards','Entradas, caminos y patios interiores'],
    premium:[3,6], service:0
  },
  {
    name:['Steel trowel','Acabado con llana'],
    detail:['A steel blade closes the surface for a smooth, even feel. This finish can be slippery when wet, so we reserve it for dry, interior floors.',
      'La llana de acero deja una superficie lisa y uniforme. Como puede ser resbaladiza al mojarse, la recomendamos solo para pisos interiores secos.'],
    use:['Interior slabs and workshop floors','Losas interiores y pisos de talleres'],
    service:3
  }
];

const projects = [
  {
    id:'overlook', before:'before.webp', src:'overlook.webp', title:['Sunset Driveway','Entrada al atardecer'], place:'Charlotte', service:0, finish:0,
    story:['Long joint lines lead from the street to the cedar garage. A light broom texture gives the driveway a quiet, even grain.',
      'Las juntas largas conectan la calle con el garaje de cedro. Un escobillado ligero le da a la entrada una textura uniforme.']
  },
  {
    id:'ridge-house', src:'view-0.webp', title:['Fire Pit Patio','Patio con fogata'], place:'Charlotte', service:1, finish:1,
    story:['Slate-patterned concrete wraps around a low fire pit. Wide clearance behind the seating keeps the path to the garden open.',
      'El concreto con patrón de pizarra rodea la fogata. Un paso amplio detrás de los asientos conecta el patio con el jardín.']
  },
  {
    id:'juniper', src:'view-1.webp', title:['Juniper Steps','Escalones Juniper'], place:'Charlotte', service:2, finish:0,
    story:['Deep landings break up the climb to the front door. The edges pick up the horizontal lines of the entry roof.',
      'Los descansos amplios dividen la subida a la puerta. Los bordes siguen las líneas horizontales del techo.']
  },
  {
    id:'garden', src:'1.webp', title:['Garden Terrace','Terraza del jardín'], place:'Charlotte', service:1, finish:1,
    story:['A curved patio edge follows the planting beds. The stamped pattern carries from the lounge area to the grill.',
      'El borde curvo del patio sigue la forma del jardín. El estampado se extiende desde la sala exterior hasta la parrilla.']
  },
  {
    id:'pine-ridge', src:'3.webp', title:['Home Foundation','Cimientos de vivienda'], place:'Charlotte', service:3, finish:null,
    story:['Concrete foundation walls follow the footprint of a new home in Charlotte. The walls step down with the slope of the lot.',
      'Los muros de cimentación delimitan una nueva vivienda en Charlotte. Su altura cambia con la pendiente del terreno.']
  },
  {
    id:'cedar', src:'0.webp', title:['Cedar Court Driveway','Entrada Cedar Court'], place:'Charlotte', service:0, finish:0,
    story:['A gently curved approach opens to a two-car garage. The joint layout follows the turn and divides the apron into clean panels.',
      'Una curva suave da acceso al garaje doble. Las juntas siguen la curva y dividen el área en secciones uniformes.']
  }
];

let slide = 0;
let finish = 0;
let filter = -1;
let activeProject = null;
const detail = $('#detail');
const estimate = $('#estimate');
const form = $('#planner');
const fields = form.elements;

function animate(element) {
  element.classList.remove('changed');
  requestAnimationFrame(() => requestAnimationFrame(() => element.classList.add('changed')));
}

function setLanguage(lang) {
  language = lang;
  document.documentElement.lang = lang;
  for (const [data, attribute] of [['es',''],['label','aria-label'],['alt','alt'],['placeholder','placeholder']]) {
    all(`[data-${data}]`).forEach(el => {
      const key = 'en' + data;
      el.dataset[key] ??= attribute ? el.getAttribute(attribute) : el.textContent;
      const value = t(el.dataset[key], el.dataset[data]);
      if (attribute) el.setAttribute(attribute, value);
      else el.textContent = value;
    });
  }
  all('#language, #footer-language').forEach(b => {
    b.lang = t('es','en');
    b.querySelector('span').textContent = t('Español','English');
  });
  renderServices();
  updateRotation();
  showSlide(slide);
  renderFinishes();
  renderWork();
  renderPlanner();
}

all('#language, #footer-language').forEach(b => b.onclick = () => {
  setLanguage(b.lang);
  if (/^https?:$/.test(location.protocol)) {
    const url = new URL(location.href);
    url.searchParams.set('lang',language);
    history.replaceState(null,'',url);
  }
  try { localStorage.setItem(localeKey, language); } catch {}
});

// Navigation disclosure and focus handling
const menu = $('#menu');
const serviceToggle = $('#services-toggle');
const header = $('#header');
function closeServices() {
  $('#services-menu').hidden = true;
  serviceToggle.setAttribute('aria-expanded', 'false');
}
function closeNav() {
  closeServices();
  header.classList.remove('open');
  menu.setAttribute('aria-expanded','false');
  menu.querySelector('use').setAttribute('href','#i-menu');
}
menu.onclick = () => {
  if (header.classList.contains('open')) return closeNav();
  header.classList.add('open');
  menu.setAttribute('aria-expanded','true');
  menu.querySelector('use').setAttribute('href','#i-close');
  serviceToggle.focus({preventScroll:true});
};
serviceToggle.onclick = () => {
  const opening = $('#services-menu').hidden;
  $('#services-menu').hidden = !opening;
  serviceToggle.setAttribute('aria-expanded', String(opening));
};
document.addEventListener('click', event => {
  if (!event.target.closest('.services-nav')) closeServices();
  if (!event.target.closest('header') || event.target.closest('header a')) closeNav();
});
document.addEventListener('focusin', event => {
  if (!header.contains(event.target)) closeNav();
  else if (!event.target.closest('.services-nav')) closeServices();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    if (!$('#services-menu').hidden) { closeServices(); serviceToggle.focus(); }
    else if (header.classList.contains('open')) { closeNav(); menu.focus(); }
  }
  if (detail.open && activeProject !== null && !event.target.matches('input')) {
    if (event.key === 'ArrowRight') stepProject(1);
    if (event.key === 'ArrowLeft') stepProject(-1);
  }
});
matchMedia('(max-width:1050px)').addEventListener('change', closeNav);
function scrollHeader() { header.classList.toggle('solid', window.scrollY > 36); }
window.addEventListener('scroll', scrollHeader, {passive:true});
scrollHeader();

const rotation = $('#rotation');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let paused = reducedMotion.matches;
let heroVisible = false;
let slideTimer;

function scheduleSlide() {
  clearTimeout(slideTimer);
  if (paused || document.hidden || !heroVisible || detail.open || estimate.open) return;
  slideTimer = setTimeout(() => {
    if (!detail.open && !estimate.open) showSlide(slide + 1);
  }, 3000);
}

function updateRotation() {
  const label = paused ? t('Play project previews','Reproducir proyectos') : t('Pause project previews','Pausar proyectos');
  rotation.setAttribute('aria-label', label);
  rotation.title = label;
  rotation.querySelector('use').setAttribute('href', paused ? '#i-play' : '#i-pause');
  $('#featured span').setAttribute('aria-live', paused ? 'polite' : 'off');
  scheduleSlide();
}

rotation.onclick = () => {
  paused = !paused;
  updateRotation();
};
reducedMotion.addEventListener('change', () => {
  paused = reducedMotion.matches;
  updateRotation();
});
document.addEventListener('visibilitychange', scheduleSlide);
all('dialog').forEach(dialog => dialog.addEventListener('close', scheduleSlide));
new IntersectionObserver(([entry]) => {
  heroVisible = entry.isIntersecting;
  scheduleSlide();
}).observe($('#home'));

function showSlide(n) {
  const slides = all('.stage img');
  slide = (n + slides.length) % slides.length;
  slides.forEach((image, i) => {
    image.classList.toggle('active', slide === i);
    image.setAttribute('aria-hidden',String(slide !== i));
  });
  scheduleSlide();
  $('#current').textContent = String(slide + 1).padStart(2,'0');
  $('.track div').style.transform = `translateX(${slide * 100}%)`;
  $('#featured b').textContent = t(...projects[slide].title);
  $('#featured small').textContent = projects[slide].place + ', NC';
  $('#featured').setAttribute('aria-label', (projects[slide].before ? t('See before and after','Ver antes y después') : t('Open project','Abrir proyecto')) + ' · ' + t(...projects[slide].title));
}
$('.controls .prev').onclick = () => showSlide(slide-1);
$('.controls .next').onclick = () => showSlide(slide+1);
$('#featured').onclick = () => openProject(slide);

function swipe(el, move) {
  let start;
  el.addEventListener('touchstart', e => {
    start = e.touches.length === 1 && !e.target.closest('.comparison') ? e.touches[0] : null;
  }, {passive:true});
  el.addEventListener('touchend', e => {
    if (!start) return;
    const dx = e.changedTouches[0].clientX - start.clientX;
    const dy = e.changedTouches[0].clientY - start.clientY;
    if (Math.abs(dx) > Math.max(Math.abs(dy)*1.6, 60)) move(dx > 0 ? -1 : 1);
    start = null;
  }, {passive:true});
}
swipe($('#home'), step => showSlide(slide + step));
swipe(detail, step => { if (activeProject !== null) stepProject(step); });

function renderServices() {
  $('#quick-services').innerHTML = services.map((s,i) =>
    `<button data-service="${i}">${icon(s.icon)}${t(...s.name)}</button>`).join('');
  $('#service-grid').innerHTML = services.map((s,i) =>
    `<button class="service" data-service="${i}" aria-haspopup="dialog">
      <figure><img loading="lazy" src="${i}.webp" alt=""><span>${icon(s.icon)}</span></figure>
      <h3>${t(...s.name)}${icon('diagonal')}</h3><p>${t(...s.intro)}</p>
    </button>`).join('');
  all('[data-service]').forEach(b => b.onclick = () => {
    if (b.closest('header')) (header.classList.contains('open') ? menu : serviceToggle).focus();
    closeNav();
    openService(Number(b.dataset.service));
  });
}

function openService(i) {
  activeProject = null;
  detail.classList.remove('gallery');
  const service = services[i];
  $('#detail-content').innerHTML = `
    <div class="detail-image"><img src="${i}.webp" alt=""></div>
    <div class="detail-body">
      <div class="eyebrow">${t('Services','Servicios')}</div>
      <h2 id="detail-title">${t(...service.name)}</h2>
      <p>${t(...service.intro)}</p>
      <ul>${service.items.map(item => `<li>${icon('check')}${t(...item)}</li>`).join('')}</ul>
      <button class="btn">${t('Plan This Project','Planear este proyecto')}${icon('diagonal')}</button>
    </div>`;
  $('#detail .btn').onclick = () => openPlanner(i);
  detail.showModal();
  detail.scrollTop = 0;
}

function renderFinishes() {
  $('#swatches').innerHTML = finishes.map((f,i) =>
    `<button aria-label="${t(...f.name)}" title="${t(...f.name)}"><img loading="lazy" src="finish-${i}.webp" alt="">${icon('check')}</button>`).join('');
  all('#swatches button').forEach((b,i) => b.onclick = () => showFinish(i));
  showFinish(finish);
}
function showFinish(i) {
  finish = i;
  const f = finishes[i];
  all('#swatches button').forEach((b,j) => b.setAttribute('aria-pressed',String(i===j)));
  $('#finish-info').innerHTML = `<h3>${t(...f.name)}</h3><p>${t(...f.detail)}</p>
    <p><b>${t('Best for','Ideal para')}</b> · ${t(...f.use)}</p>`;
  $('#texture').src = `finish-${i}.webp`;
  $('#texture').alt = t('Close-up of ','Detalle del acabado ') + t(...f.name);
  $('.sample figcaption').textContent = `0${i+1} / 04   ·   ${t(...f.name)}`;
  animate($('#texture'));
}
$('#apply-finish').onclick = () => openPlanner(finishes[finish].service, finish);

function renderWork() {
  $('#filters').innerHTML = [[ 'All','Todos'], ...services.map(s => s.name)].map((name,i) =>
    `<button data-filter="${i-1}">${t(...name)}</button>`).join('');
  all('#filters button').forEach(b => b.onclick = () => {
    filter = Number(b.dataset.filter);
    renderProjects();
    animate($('#projects'));
  });
  renderProjects();
}
function renderProjects() {
  all('#filters button').forEach(b => b.setAttribute('aria-pressed',String(Number(b.dataset.filter)===filter)));
  $('#projects').innerHTML = projects.map((p,i) => filter !== -1 && p.service !== filter ? '' :
    `<button class="project" data-project="${i}" aria-haspopup="dialog">
      <img src="${p.src}" alt="" loading="lazy">
      ${p.before ? `<span class="compare-tag">${t('Before & after','Antes y después')}</span>` : ''}
      <span><h3>${t(...p.title)}</h3><small>${p.place}, NC</small></span>
      <span class="circle">${icon('expand')}</span>
    </button>`).join('');
  all('.project').forEach(b => b.onclick = () => openProject(Number(b.dataset.project)));
}
function comparison(p) {
  return `<div class="comparison">
    <img src="${p.src}" alt="${t('After — new concrete driveway','Después — entrada de concreto nueva')}">
    <img class="prior" src="${p.before}" alt="${t('Before — worn asphalt','Antes — asfalto desgastado')}">
    <span class="compare-tag">${t('Before','Antes')}</span>
    <span class="compare-tag after">${t('After','Después')}</span>
    <div class="divider"><span><svg viewBox="0 0 24 24"><path d="m8 7-5 5 5 5m8-10 5 5-5 5"/></svg></span></div>
    <input id="reveal" type="range" value="50" min="0" max="100"
      aria-label="${t('Compare driveway before and after','Compara la entrada antes y después')}">
  </div>`;
}
function moveDivider() {
  const value = $('#reveal').value;
  $('.comparison').style.setProperty('--position', value + '%');
  $('#reveal').setAttribute('aria-valuetext', value + t('% before','% antes'));
}
async function shareProject(project,button) {
  const url = new URL('https://lasting-oasis.github.io/concrete-service/');
  url.searchParams.set('lang',language);
  url.searchParams.set('project',project.id);
  try {
    await navigator.clipboard.writeText(url.href);
    button.innerHTML = icon('check') + t('Link copied','Enlace copiado');
    setTimeout(() => button.innerHTML = icon('copy') + t('Copy project link','Copiar enlace'),2500);
  } catch {
    const input = document.createElement('input');
    input.readOnly = true;
    input.value = url.href;
    input.setAttribute('aria-label', t('Copy project link','Copiar enlace'));
    button.replaceWith(input);
    input.select();
  }
}
function openProject(i) {
  activeProject = i;
  detail.classList.add('gallery');
  const p = projects[i];
  const focusedControl = document.activeElement.closest('.next,.prev');
  $('#detail-content').innerHTML = `
    <div class="detail-image">
      ${p.before ? comparison(p) : `<img src="${p.src}" alt="${t(...p.title)}">`}
      <button class="circle prev" aria-label="${t('Previous project','Proyecto anterior')}">${icon('arrow')}</button>
      <button class="circle next" aria-label="${t('Next project','Proyecto siguiente')}">${icon('arrow')}</button>
    </div>
    <div class="detail-body">
      <div aria-live="polite">
        <div class="eyebrow">${p.place}, NC</div>
        <h2 id="detail-title">${t(...p.title)}</h2><p>${t(...p.story)}</p>
      </div>
      <div class="project-actions">
        <button class="btn">${t('Plan a Similar Project','Planear algo similar')}${icon('diagonal')}</button>
        <button class="share-project" aria-live="polite">${icon('copy')}${t('Copy project link','Copiar enlace')}</button>
      </div>
    </div>`;
  $('.share-project').onclick = e => shareProject(p,e.currentTarget);
  if (p.before) {
    $('#reveal').oninput = moveDivider;
    moveDivider();
    $('.gallery .eyebrow').textContent += ' · ' + t('Illustrated comparison', 'Comparación ilustrativa');
  }
  $('#detail .prev').onclick = () => stepProject(-1);
  $('#detail .next').onclick = () => stepProject(1);
  $('#detail .btn').onclick = () => openPlanner(p.service, p.finish);
  if (!detail.open) detail.showModal();
  else if (focusedControl) $(focusedControl.matches('.prev')?'#detail .prev':'#detail .next').focus({preventScroll:true});
  detail.scrollTop = 0;
}
function stepProject(step) {
  openProject((activeProject + step + projects.length) % projects.length);
}

all('dialog').forEach(dialog => {
  dialog.querySelector('.close').onclick = () => dialog.close();
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
});

// Local planning worksheet. Sample rates are in USD per square foot.
// Projects that require elevations or engineered plans never get flatwork rates.
const removalRates = [3, 5];
const format = num => num.toLocaleString(language === 'es' ? 'es-US' : 'en-US', {maximumFractionDigits:2});
const dollars = n => '$' + format(n);
const range = pair => pair.map(dollars).join(' – ');
const getService = () => Number(fields.kind.value);
const rateLabel = () => t(' / sq ft',' / pie²');
const finishName = () => fields.finish.selectedOptions[0].textContent;
let exportContent = '';

function renderPlanner() {
  const initial = fields.kind ? getService() : 0;
  $('#types').innerHTML = services.map((s,i) =>
    `<label><input type="radio" name="kind" value="${i}" ${i===initial?'checked':''}>
      <span>${icon(s.icon)}${t(...s.name)}</span></label>`).join('');
  configureProject(fields.finish.value || null);
}
function configureProject(selected) {
  const i = getService();
  const allowed = i === 3 ? [3] : [0,1,2];
  fields.finish.innerHTML = allowed.map(n =>
    `<option value="${n}">${t(...finishes[n].name)}</option>`).join('') +
    `<option value="unsure">${t('Help me choose','Necesito ayuda para elegir')}</option>`;
  const fallback = i === 3 ? 'unsure' : '0';
  fields.finish.value = selected !== null && [...fields.finish.options].some(o => o.value===String(selected)) ? selected : fallback;
  $('#dimensions').hidden = !services[i].rates;
  updateBudget();
}

function calculate() {
  const service = services[getService()];
  const f = finishes[fields.finish.value];
  const length = fields.lengthFt.valueAsNumber;
  const width = fields.widthFt.valueAsNumber;
  const base = service.rates;
  if (!base) return {message:t('Site review needed','Se necesita una visita'),
    note:getService() === 2
      ? t('Step count, slope, and landings determine the price. Include these details in your notes.', 'El precio depende de la pendiente y del número de escalones y descansos. Incluye estos datos en tus notas.')
      : t('A foundation quote needs drawings, soil information, and a site visit.', 'Para cotizar los cimientos se necesitan planos, información del suelo y una visita.')};
  if (fields.unknown.checked) return {message:t('Measure on site','Medir en el sitio'),
    note:t('You can still save a plan and add measurements later.', 'Puedes guardar tu plan y agregar las medidas después.')};
  if (![fields.lengthFt, fields.widthFt].every(el => el.validity.valid)) {
    return {message:t('Enter your dimensions','Ingresa las medidas'),note:t('Use feet, from 0.1 to 1,000 per side.', 'Usa pies, de 0.1 a 1,000 por lado.')};
  }
  const area = length * width;
  const premium = f ? f.premium : [0,0];
  const removal = fields.removal.checked ? removalRates : [0,0];
  const rates = base.map((rate,i) => rate + premium[i] + removal[i]);
  const total = rates.map(rate => Math.round(area * rate * 100)/100);
  const pieces = [t('Base ','Base ') + range(base)];
  if (premium[0]) pieces.push(t('finish ','acabado ') + range(premium));
  if (removal[0]) pieces.push(t('removal ','retiro ') + range(removal));
  const breakdown = pieces.join(' + ') + rateLabel();
  const disclaimer = t('Illustrative USD rates only. Site conditions, permits, and minimum charges may change the price.',
    'Tarifas ilustrativas en USD. El terreno, los permisos y los cargos mínimos pueden cambiar el precio.');
  return {
    measure:`${format(length)} × ${format(width)} ${t('ft','pies')} · ${format(area)} ${t('sq ft','pies²')}`,
    message:range(total),
    note:breakdown + '. ' + (f ? '' : t('Assumes a broom finish. ', 'Se calcula con acabado escobillado. ')) + disclaimer
  };
}

function updateBudget() {
  const enabled = !$('#dimensions').hidden && !fields.unknown.checked;
  for (const field of [fields.lengthFt, fields.widthFt]) {
    field.disabled = !enabled;
    field.required = enabled;
  }
  const {measure, message, note} = calculate();
  $('#planner .budget').innerHTML = (measure ? `<small>${t('Sample budget','Presupuesto de ejemplo')} · ${measure}</small>` : '') +
    `<strong>${message}</strong><p>${note}</p>`;
}

function showReview(review) {
  form.hidden = review;
  $('#review').hidden = !review;
  $('#plan-title').textContent = review ? t('Your project plan','Tu plan de proyecto') : t('Plan your project','Planea tu proyecto');
  $('#copy-status').textContent = '';
  estimate.scrollTop = 0;
  $('#plan-title').focus({preventScroll:true});
}

function openPlanner(service, chosenFinish = null) {
  closeNav();
  if (detail.open) detail.close();
  if (service !== undefined) {
    fields.kind.value = String(service);
    configureProject(chosenFinish);
  }
  estimate.showModal();
  showReview(false);
}
all('.estimate').forEach(b => b.onclick = () => {
  if (b.classList.contains('mobile-estimate')) menu.focus();
  openPlanner();
});
form.addEventListener('input', e => {
  if (e.target.name === 'kind') configureProject(fields.finish.value);
  else if (['lengthFt','widthFt','unknown','removal','finish'].includes(e.target.name)) updateBudget();
});
fields.email.addEventListener('invalid', () => { $('.contact').open = true; });
form.onsubmit = e => {
  e.preventDefault();
  updateBudget();
  const {measure, message, note} = calculate();
  const lines = [
    t(...services[getService()].name) + ' · ' + finishName(),
    t('Concrete removal','Retiro de concreto') + ' — ' + (fields.removal.checked ? t('Yes','Sí') : t('No','No')),
    fields.notes.value.trim(), fields.customer.value.trim(), fields.email.value.trim()
  ].filter(Boolean);
  $('#summary').textContent = lines.join('\n');
  $('#review .budget').innerHTML = $('#planner .budget').innerHTML;
  exportContent = ['Concrete Service · ' + t('Sample project plan','Plan de proyecto de ejemplo'), ...lines,
    '', measure, message, note, '', $('.plan-head p').textContent].filter(v => v !== undefined).join('\n');
  $('#date').textContent = new Date().toLocaleDateString(t('en-US','es-US'), {dateStyle:'long'});
  $('#print-image').src = getService() + '.webp';
  $('#print-service').textContent = t(...services[getService()].name);
  $('#print-finish').textContent = t('Finish · ','Acabado · ') + finishName();
  $('#print-plan .budget').innerHTML = $('#planner .budget').innerHTML;
  $('#print-details').textContent = lines.slice(1).join('\n');
  showReview(true);
};
$('#edit').onclick = () => showReview(false);
$('#print').onclick = () => window.print();
$('#download').onclick = () => {
  const blob = new Blob([exportContent], {type:'text/plain;charset=utf-8'});
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = t('Concrete-Service-project-plan.txt','Concrete-Service-plan-de-proyecto.txt');
  link.click();
  setTimeout(() => URL.revokeObjectURL(url),60000);
};
$('#copy').onclick = async () => {
  try {
    await navigator.clipboard.writeText(exportContent);
    $('#copy-status').textContent = t('Plan copied.','Plan copiado.');
  } catch {
    const text = document.createElement('textarea');
    text.value = exportContent;
    text.readOnly = true;
    text.setAttribute('aria-label', t('Select and copy your plan','Selecciona y copia tu plan'));
    $('#copy-status').replaceChildren(text);
    text.select();
  }
};
setLanguage(language);

const linkedProject = projects.findIndex(p => p.id === query.get('project'));
if (linkedProject !== -1) {
  if (linkedProject < 3) showSlide(linkedProject);
  openProject(linkedProject);
  detail.addEventListener('close', () => {
    const url = new URL(location.href);
    url.searchParams.delete('project');
    history.replaceState(null,'',url);
  }, {once:true});
}
