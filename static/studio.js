'use strict';
const $ = s => document.querySelector(s);
const all = s => [...document.querySelectorAll(s)];
const icons = {
 mark:'<rect x="1" y="1" width="22" height="22" rx="7" fill="#6af1d5" stroke="none"/><path d="M12 5v10m-4-4 4 4 4-4M6 15v1q0 2 2 2h8q2 0 2-2v-1" stroke="#09232b" stroke-width="2.1"/>',
 home:'<path d="m3 9 9-7 9 7v10q0 2-2 2h-5v-7h-4v7H5q-2 0-2-2z"/>',
 history:'<path d="M3 5v5h5M3.4 10A9 9 0 1 1 5 18M12 7v5l3 2"/>',
 heart:'<path d="M12 21C10 19 2 14 2 8a5.5 5.5 0 0 1 10-3 5.5 5.5 0 0 1 10 3c0 6-8 11-10 13Z"/>',
 globe:'<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4" ry="9.5"/><path d="M3 12h18"/>',
 down:'<path d="m7 10 5 5 5-5"/>',
 sun:'<circle cx="12" cy="12" r="4.2"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5"/>',
 moon:'<path d="M20.8 14A9 9 0 0 1 10 3.2 9 9 0 1 0 20.8 14Z"/>',
 mobile:'<rect x="5.5" y="2" width="13" height="20" rx="3.3"/><path d="M11 18.5h2"/>',
 link:'<path d="m10 14 4-4m-6 1-3 3a4 4 0 0 0 5.7 5.7l3.3-3.3M14 13l4-4a4 4 0 0 0-5.7-5.7L9.5 6.1" transform="translate(.4 .6)"/>',
 paste:'<rect x="5" y="5" width="14" height="17" rx="3"/><rect x="9" y="2" width="6" height="5" rx="1.5"/><path d="M9 12h6M9 16h4"/>',
 video:'<rect x="2" y="4" width="20" height="16" rx="4"/><path d="m10 9 5 3-5 3z" fill="currentColor" stroke-width="1"/>',
 audio:'<path d="M9 18V6l12-3v13M9 10l12-3"/><ellipse cx="6" cy="18.5" rx="3" ry="2.5"/><ellipse cx="18" cy="16.5" rx="3" ry="2.5"/>',
 photo:'<rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="9" cy="9" r="1.5"/><path d="m4 18 5-5 3 3 4-5 5 5"/>',
 save:'<path d="M12 3v12m-5-5 5 5 5-5M4 15v3q0 2 2 2h12q2 0 2-2v-3"/>',
 close:'<path d="m6 6 12 12M6 18 18 6"/>',
 android:'<path d="m7 8-2-4m12 4 2-4M2 17a10 10 0 0 1 20 0ZM7.5 13h.1m8.8 0h.1"/>',
 arrow:'<path d="M3 12h17m-6-6 6 6-6 6"/>',
 play:'<path d="M6 4v16l14-8z" fill="currentColor"/>',
 trash:'<path d="M3 6h18M5 6l1 15h12l1-15M9 6V3h6v3m-5 5v5m4-5v5"/>',
 search:'<circle cx="10" cy="10" r="7"/><path d="m15.5 15.5 6 6"/>',
 refresh:'<path d="M20 5v6h-6m6-1a8.5 8.5 0 1 0-2 8"/>',
 zoom:'<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6M7 10h6m-3-3v6"/>'
};
const svg = name => '<svg aria-hidden="true" viewBox="0 0 24 24">'+icons[name]+'</svg>';
all('[data-icon]').forEach(el=>el.innerHTML=svg(el.dataset.icon));

const marks = {
 YouTube:'<rect y="3.5" width="24" height="17" rx="5" fill="#ff1334"/><path fill="#fff" d="M10 8v8l7-4z"/>',
 TikTok:'<defs><path id="note" d="M14 2h3c.2 3.1 2.1 5 5 5.3v3.5a9 9 0 0 1-5-1.7v6.6a6.8 6.8 0 1 1-7.8-6.8v3.6a3.3 3.3 0 1 0 4.1 3.2V2z"/></defs><use href="#note" fill="#18f6f0" x="-1" y="-1"/><use href="#note" fill="#ff1850" x="1" y=".6"/><use href="#note" fill="var(--ink)"/>',
 Instagram:'<defs><radialGradient id="ig" cx=".15" cy="1" r="1.1"><stop stop-color="#ffdf5d"/><stop offset=".38" stop-color="#ff6038"/><stop offset=".7" stop-color="#ec136f"/><stop offset="1" stop-color="#8133eb"/></radialGradient></defs><rect width="24" height="24" rx="7" fill="url(#ig)"/><g stroke="white" fill="none" stroke-width="1.7"><rect x="4.5" y="4.5" width="15" height="15" rx="4.7"/><circle cx="12" cy="12" r="3.6"/></g><circle fill="white" cx="16.8" cy="7.4" r="1"/>',
 Facebook:'<circle cx="12" cy="12" r="12" fill="#1877f2"/><path fill="white" d="M14 24v-9h3l.6-3.5H14V9c0-1 .5-1.8 2-1.8h1.8V4.1c-5-1-7.6.6-7.6 4.8v2.6H7V15h3.2v9Z"/>',
 Pinterest:'<circle cx="12" cy="12" r="12" fill="#ed1331"/><path fill="#fff" d="M9 23c1-1.3 1.7-4.1 2-5.7 3.9 2.7 8.6-1.4 8.6-6.5 0-8.7-14.8-8.8-14.8.6 0 2 .9 3.6 2.3 4.2l.6-2c-2.5-4.1 1.6-8.4 5.6-7.2 5.8 1.3 3.2 11.6-.7 9.6-1.9-.8 1.3-5.4.3-6.6-1.5-2.1-4.8 1-3.3 4.4L8 21.9z"/>',
 X:'<path fill="var(--ink)" fill-rule="evenodd" d="M1 2h6.7l5.7 7.6L20 2h2.5l-8 9.2L23 22h-6.8l-6.1-8.1L3 22H.5l8.4-9.6ZM4.6 3.8l12.5 16.4h2.4L6.9 3.8z"/>',
 Snapchat:'<rect width="24" height="24" rx="6" fill="#fffc00"/><path fill="white" stroke="black" stroke-width="1" d="M12 3q5.7 0 5.5 7 3-1 2.5.6l-2.6 1.7q1 3 4.2 4.1l-2.6 1-.7 1.4C15 18 15 21 12 21s-3-3-6.3-2.2L5 17.4l-2.6-1q3.2-1.1 4.2-4.1L4 10.6Q3.5 9 6.5 10 6.3 3 12 3Z"/>'
};
if ($('#platforms')) $('#platforms').innerHTML=Object.entries(marks).map(([name,mark])=>
  '<span class="platform" data-source="'+name+'"><i><svg aria-hidden="true" viewBox="0 0 24 24">'+mark+'</svg></i>'+name+'</span>').join('');

function drawTide(){
  const canvas=$('canvas'), rect=canvas.getBoundingClientRect(), ratio=Math.min(devicePixelRatio,2);
  canvas.width=rect.width*ratio;
  canvas.height=rect.height*ratio;
  const c=canvas.getContext('2d');
  c.scale(canvas.width/1440,canvas.height/810);
  c.globalCompositeOperation='lighter';
  const light=document.documentElement.classList.contains('light');
  for (let side=0;side<2;side++) {
    c.save();
    if (side) {c.translate(1440,0);c.scale(-1,1)}
    const color=c.createLinearGradient(0,0,650,0);
    color.addColorStop(0,side?'#286dff':'#05d8c6');
    color.addColorStop(.25,side?'#309bea':'#1aa695');
    color.addColorStop(.68,'#126a9a80');
    color.addColorStop(1,'#1679ef00');
    c.strokeStyle=color;
    for(let band=0;band<2;band++) for (let i=0;i<97;i++){
      const t=i/96,top=side?175:250, shift=band*85;
      c.lineWidth=i===96?2.4:1.08;
      c.globalAlpha=(light?.44:1)*(band?.53:.94)*(.055+.47*t**6);
      c.beginPath();
      c.moveTo(-25,top+shift+220*t);
      c.bezierCurveTo(110,top+shift+130*t-70,178+72*t,540-shift+52*t,360,493+95*t);
      c.bezierCurveTo(459,475+152*t,542,430+62*t,770,544);
      c.stroke();
    }
    c.restore();
  }
}
let resizeTimer;
window.addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(drawTide,120)});
const pref = {
  get(key){try{return localStorage.getItem(key)}catch{return null}},
  set(key,value){try{localStorage.setItem(key,value)}catch{}}
};
function theme(mode){
  document.documentElement.classList.toggle('light',mode==='light');
  $('meta[name=theme-color]').content=mode==='light'?'#f1f8fa':'#060e15';
  $('#theme').innerHTML=svg(mode==='light'?'moon':'sun');
  drawTide();
}
theme(pref.get('quickdl_theme'));
$('#theme').onclick=()=>{
  const mode=document.documentElement.classList.contains('light')?'dark':'light';
  theme(mode);pref.set('quickdl_theme',mode);
};
const words={
 home:['Home','Hoyga','الرئيسية'],history:['History','Taariikhda','السجل'],favorites:['Favorites','Kuwa aan jeclahay','المفضلة'],
 app:['Get app','Hel app-ka','التطبيق'],lead:['Download','Soo deji','نزّل'],accent:['media.','faylasha.','وسائطك.'],
 caption:['Save videos, audio and photos from a public link.','Kaydso muuqaallo, codad iyo sawirro adigoo adeegsanaya xiriir dadweyne.','احفظ الفيديو والصوت والصور من رابط عام.'],
 paste:['Paste','Dheji','لصق'],placeholder:['Paste your link here','Geli xiriirka halkan','ألصق الرابط هنا'],
 video:['Video','Muuqaal','فيديو'],photo:['Photo','Sawir','صورة'],download:['Download','Soo deji','تنزيل'],
 recent:['Recent downloads','Faylashii u dambeeyey','التنزيلات الأخيرة'],view:['View all','Arag dhammaan','عرض الكل'],
 android:['ANDROID APP','APP-KA ANDROID','تطبيق أندرويد'],mobileTitle:['DL-Tavort for Android','DL-Tavort ee Android','DL-Tavort لأندرويد'],
 mobileBody:['Share a link to the app, download in the background and play your files offline.','La wadaag app-ka xiriirka, faylka soo deji adigoo app kale ku jira, kadibna daawo internet la’aan.','شارك الرابط مع التطبيق ونزّل في الخلفية وشغّل ملفاتك دون اتصال.'],
 explore:['Explore the app','Eeg app-ka','استكشف التطبيق'],legal:['Only download content you own or have permission to save.','Keliya soo deji wax aad leedahay ama aad fasax u haysato.','نزّل فقط المحتوى الذي تملكه أو لديك إذن بحفظه.'],
 about:['About','Nagu saabsan','من نحن'],privacy:['Privacy','Asturnaanta','الخصوصية'],contact:['Contact','Nala xiriir','تواصل معنا'],
 owner:['A product of Tavort','Waxa iska leh Tavort','منتج من Tavort'],install:['Install web app','Rakib web app-ka','تثبيت تطبيق الويب'],
 delete:['Clear history','Tirtir taariikhda','مسح السجل'],all:['All formats','Dhammaan','كل الصيغ'],
 search:['Search by title or platform','Raadi magac ama madal','ابحث بالعنوان أو المنصة'],
 hint:['Use an HTTPS image link or save the cover photo of a public post.','Isticmaal xiriirka HTTPS ee sawirka ama kaydi sawirka daboolka ee qoraal dadweyne.','أدخل رابط صورة HTTPS أو احفظ صورة الغلاف لمنشور عام.'],
 invalid:['Paste a valid public link.','Geli xiriir dadweyne oo sax ah.','أدخل رابطًا عامًا صالحًا.'],
 manual:['Long-press the field and choose Paste.','Riix oo hay sanduuqa kadibna dooro Dheji.','اضغط مطولاً على الحقل ثم اختر لصق.'],
 preparing:['Preparing your media…','Faylka waa la diyaarinayaa…','جارٍ تحضير الوسائط…'],
 queued:['In the queue…','Safka ku jira…','في قائمة الانتظار…'],ready:['Ready to save','Waa diyaar','جاهز للحفظ'],
 preview:['Preview','Daawo','معاينة'],retry:['Try again','Mar kale isku day','حاول مجددًا'],
 failed:['Unable to download. Check the link and try again.','Soo dejintu way fashilantay. Hubi xiriirka oo mar kale isku day.','تعذّر التنزيل. تحقّق من الرابط ثم حاول مجددًا.'],
 timeout:['Check History in a few minutes.','Ka eeg taariikhda daqiiqado kadib.','راجع السجل بعد بضع دقائق.'],
 empty:['No downloads here yet.','Weli waxba kuma jiraan.','لا توجد تنزيلات هنا بعد.'],
 unavailable:['History is currently unavailable.','Taariikhda lama heli karo hadda.','السجل غير متوفر حاليًا.'],
 confirm:['Delete all completed files from the server, including favorites?','Ma tirtiraysaa dhammaan faylasha server-ka ku jira oo ay ku jiraan kuwa aad jeceshahay?','هل تريد حذف الملفات المكتملة من الخادم بما فيها المفضلة؟'],
 expired:['Preview unavailable. Try saving the file.','Daawashada lama heli karo. Isku day kaydinta.','المعاينة غير متاحة. جرّب حفظ الملف.'],
 zoom:['Zoom','Weynee','تكبير'],loop:['Loop','Ku celi','تكرار'],
 apk:['Download APK','Soo deji APK','تنزيل APK'],
 how:['How to use Quick save','Isticmaalka badhanka sabbaynaya','كيفية استخدام الحفظ السريع'],
 instructions:['In Settings, choose Floating shortcut. Review the notice and enable DL-Tavort in Android Accessibility. Copy a link in a supported app and tap Paste & save.','Gudaha Dejin, dooro Badhanka sabbaynaya. Akhri ogeysiiska kadibna DL-Tavort ka daar Accessibility. Koobbi xiriir app la taageero oo taabo Dheji oo kaydi.','من الإعدادات اختر زر الحفظ العائم. اقرأ التنبيه وفعّل DL-Tavort في تسهيل الاستخدام. انسخ رابطًا من تطبيق مدعوم واضغط على ألصق واحفظ.'],
 optional:['This is optional. You can also use Share → DL-Tavort without Accessibility.','Waa ikhtiyaari. Share → DL-Tavort wuu shaqeeyaa Accessibility la’aan.','هذا الخيار اختياري. يمكنك استخدام مشاركة ← DL-Tavort دون تسهيل الاستخدام.']
};
let lang;
const tr = key=>words[key]?.[['en','so','ar'].indexOf(lang)]||key;
function language(code){
  lang=['en','so','ar'].includes(code)?code:'en';
  document.documentElement.lang=lang;
  document.documentElement.dir=lang==='ar'?'rtl':'ltr';
  $('#locale').textContent=lang.toUpperCase();
  $('#lang').value=lang;
  all('[data-t]').forEach(el=>el.textContent=tr(el.dataset.t));
  if($('#url')){
    $('#url').placeholder=tr('placeholder');
    $('#search').placeholder=tr('search');
    $('#hint').textContent=tr('hint');
    $('#paste').setAttribute('aria-label',tr('paste'));
    $('.appLink').setAttribute('aria-label',tr('app'));
  }
}
language(pref.get('quickdl_language')||navigator.language.slice(0,2));
$('#year').textContent=new Date().getFullYear();
$('#lang').onchange=e=>{
  pref.set('quickdl_language',e.target.value);language(e.target.value);
  if ($('#composer')) showPage(false);
};

let page='home', kind='video', entries=[], loadId=0, lastError=false, toastTimer, busy=false;
let favorites = new Set();
try { favorites=new Set(JSON.parse(pref.get('quickdl_favorites')||'[]')) }catch{}
const esc = value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fileUrl = x=>'/api/file/'+encodeURIComponent(x.job_id);
const previewUrl = x=>'/api/preview/'+encodeURIComponent(x.job_id);
function toast(message){
  const el=$('#toast');el.hidden=false;el.textContent=message;
  clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.hidden=true,3800);
}
async function api(path,options={}){
  const headers=new Headers(options.headers);
  const visitor=pref.get('quickdl_visitor');
  if(visitor && /^[a-f0-9]{32}$/.test(visitor)) headers.set('X-QuickDL-Visitor',visitor);
  const response=await fetch('/api/'+path,{credentials:'same-origin',cache:'no-store',...options,headers});
  const data=await response.json().catch(()=>null);
  if(!response.ok||!data)throw new Error(typeof data?.detail==='string'?data.detail:tr('failed'));
  return data;
}
function parseLink(input){
  const link=input.match(/https?:\/\/[^\s<>"']+/i)?.[0]?.replace(/[.,)\]،。]+$/,'');
  if(!link||link.length>4096)return null;
  try{
    const url=new URL(link);
    return !url.username&&!url.password&&url.hostname.includes('.')?url:null;
  }catch{return null}
}
const sources={TikTok:['tiktok.com'],Instagram:['instagram.com','instagr.am'],YouTube:['youtube.com','youtu.be'],Facebook:['facebook.com','fb.watch','fb.me'],Pinterest:['pinterest.com','pin.it'],X:['x.com','twitter.com'],Snapchat:['snapchat.com','snap.com']};
function selectType(value){
  kind=value;
  all('[data-kind]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.kind===value)));
  $('#hint').hidden=value!=='photo';
  pref.set('quickdl_kind',kind);
}
function inspect(){
  const input=$('#url'), url=parseLink(input.value);
  $('#paste').hidden=!!input.value;
  $('#clear').hidden=!input.value;
  all('.platform').forEach(el=>{
    const domains=sources[el.dataset.source];
    el.classList.toggle('highlight',!!url&&domains.some(x=>url.hostname===x||url.hostname.endsWith('.'+x)));
  });
  if(url&&(/\.(png|jpe?g|webp|gif)$/i.test(url.pathname)||url.pathname.includes('/photo/'))){
    const previous=pref.get('quickdl_kind')||'video';
    selectType('photo');
    pref.set('quickdl_kind',previous);
    input.dataset.auto='photo';
  }else if(input.dataset.auto){
    const previous=pref.get('quickdl_kind')||'video';
    selectType(previous);
    delete input.dataset.auto;
  }
  if(!busy){$('#status').hidden=true;$('#result').hidden=true}
}
function status(text,percent,failed=false){
  const root=$('#status');
  root.hidden=false;root.classList.toggle('failed',failed);
  root.querySelector('b').textContent=text;
  const bar=root.querySelector('progress');
  bar.hidden=failed;
  if(Number.isFinite(percent))bar.value=percent;
  else bar.removeAttribute('value');
  root.querySelector('span').textContent=Number.isFinite(percent)?percent+'%':'';
}
function action(x){
  return '<a class="soft" href="'+fileUrl(x)+'" download>'+svg('save')+tr('download')+'</a>';
}
function favoriteButton(x){
  return '<button class="circle '+(favorites.has(x.job_id)?'chosen':'')+'" aria-label="'+tr('favorites')+'" aria-pressed="'+favorites.has(x.job_id)+'" data-fav="'+esc(x.job_id)+'">'+svg('heart')+'</button>';
}
function showResult(x){
  const result=$('#result');
  result.hidden=false;
  result.innerHTML='<b dir="auto">'+esc(x.title)+'</b><button type="button" class="soft" data-open="'+esc(x.job_id)+'">'+tr('preview')+'</button>'+action(x);
}
function card(x){
  const img=x.kind==='photo'?previewUrl(x):(/^https:\/\//i.test(x.thumbnail||'')?x.thumbnail:null);
  const preview=img?'<img src="'+esc(img)+'" alt="" loading="lazy" referrerpolicy="no-referrer">':'';
  const meta=[x.platform,x.kind==='audio'?'MP3':tr(x.kind),x.size_bytes?new Intl.NumberFormat(lang,{maximumFractionDigits:1}).format(x.size_bytes/1048576)+' MB':'',
    x.created_at?new Date(x.created_at).toLocaleDateString(lang):''].filter(Boolean).join(' · ');
  return '<article class="tile"><button class="poster" aria-label="'+tr('preview')+'" data-open="'+esc(x.job_id)+'">'+preview+'<i>'+svg(x.kind==='photo'?'zoom':x.kind==='audio'?'audio':'play')+'</i></button>'+
    '<h3 dir="auto">'+esc(x.title||'QuickDL')+'</h3><p>'+esc(meta)+'</p><div class="cardActions">'+action(x)+favoriteButton(x)+'</div></article>';
}
function paint(){
  if(page==='home'){
    $('#recent').hidden=!entries.length;
    $('#recent .grid').innerHTML=entries.slice(0,3).map(card).join('');
    $('#files').replaceChildren();
  }else{
    $('#recent .grid').replaceChildren();
    const search=$('#search').value.trim().toLowerCase();
    const filter=$('#filter').value;
    const rows=entries.filter(x=>(page==='history'||favorites.has(x.job_id))&&
      (!filter||filter===x.kind)&&[x.platform,x.title].join(' ').toLowerCase().includes(search));
    $('#files').innerHTML=rows.length?rows.map(card).join(''):'<p class="empty">'+tr(lastError?'unavailable':'empty')+'</p>';
  }
}
async function refresh(){
  const id=++loadId;
  try{
    const {items}=await api('history');
    if(id!==loadId)return;
    entries=items||[];lastError=false;
  }catch{lastError=true}
  paint();
}
function showPage(scroll=true){
  page=['#history','#favorites'].includes(location.hash)?location.hash.slice(1):'home';
  all('#nav a').forEach(a=>a.hash==='#'+page?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  $('#home').hidden=page!=='home';
  $('#library').hidden=page==='home';
  $('#library h1').textContent=tr(page);
  $('#delete').hidden=page!=='history';
  if(scroll){$('#search').value='';$('#filter').value='';window.scrollTo(0,0)}
  paint();
}
function preview(x){
  const dialog=$('#viewer'),stage=$('#stage'),controls=$('.controls');
  $('#name').textContent=x.title;
  $('#meta').textContent=[x.platform,x.kind==='audio'?'MP3':tr(x.kind)].join(' · ');
  const photo=x.kind==='photo', media=document.createElement(photo?'img':x.kind==='audio'?'audio':'video');
  stage.replaceChildren(media);
  media.onerror=()=>{stage.textContent=tr('expired')};
  media.src=previewUrl(x);
  const options=photo?'<button class="soft" id="zoom">'+svg('zoom')+tr('zoom')+'</button>':
    '<select class="soft" id="speed" aria-label="Playback speed">'+[.5,.75,1,1.25,1.5,2].map(n=>'<option '+(n===1?'selected':'')+' value="'+n+'">'+n+'×</option>').join('')+'</select><button class="soft" id="loop" aria-pressed="false">'+tr('loop')+'</button>';
  controls.innerHTML=options+favoriteButton(x)+action(x);
  if(photo){
    media.alt=x.title;
    media.onclick=$('#zoom').onclick=()=>media.classList.toggle('zoom');
  }else{
    media.playsInline=true;media.controls=true;
    $('#speed').onchange=e=>media.playbackRate=Number(e.target.value);
    $('#loop').onclick=e=>{
      media.loop=!media.loop;e.currentTarget.setAttribute('aria-pressed',String(media.loop));
      e.currentTarget.classList.toggle('chosen',media.loop);
    };
    media.play().catch(()=>{});
  }
  dialog.showModal();
}
async function download(event){
  event.preventDefault();
  if(busy)return;
  const url=parseLink($('#url').value);
  if(!url){toast(tr('invalid'));$('#url').focus();return}
  $('#url').value=url.href;
  $('#result').hidden=true;
  busy=true;
  all('#composer button, #url').forEach(el=>el.disabled=true);
  status(tr('preparing'));
  try{
    const job=await api('download',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({url:url.href,kind})});
    if(!job.job_id)throw new Error(tr('failed'));
    for(let i=0;i<600;i++){
      await new Promise(r=>setTimeout(r,1500));
      const x=await api('download/'+encodeURIComponent(job.job_id));
      if(x.status==='completed'){
        status(tr('ready'),100);
        entries=[x,...entries.filter(y=>y.job_id!==x.job_id)];
        showResult(x);
        paint();
        const a=$('#result a');
        a.click();
        refresh();
        return;
      }
      if(['failed','expired'].includes(x.status))throw new Error(x.error||tr('failed'));
      status(tr(x.status==='queued'?'queued':'preparing'),x.progress);
    }
    throw new Error(tr('timeout'));
  }catch(error){status(error.message||tr('failed'),null,true)}
  finally{
    busy=false;
    all('#composer button, #url').forEach(el=>el.disabled=false);
  }
}
function init(){
  const input=$('#url'), viewer=$('#viewer');
  const preferred=pref.get('quickdl_kind');
  if(['video','photo','audio'].includes(preferred))selectType(preferred);
  all('[data-kind]').forEach(b=>b.onclick=()=>{delete input.dataset.auto;selectType(b.dataset.kind)});
  input.oninput=inspect;
  input.onpaste=e=>{
    const url=parseLink(e.clipboardData?.getData('text')||'');
    if(url){e.preventDefault();input.value=url.href;inspect()}
  };
  $('#paste').onclick=async()=>{
    try{
      const url=parseLink(await navigator.clipboard.readText());
      if(!url)return toast(tr('invalid'));
      input.value=url.href;inspect();
    }catch{input.focus();toast(tr('manual'))}
  };
  $('#clear').onclick=()=>{input.value='';input.focus();inspect()};
  $('#composer').onsubmit=download;
  $('#search').oninput=paint;
  $('#filter').onchange=paint;
  $('#refresh').onclick=refresh;
  $('#delete').onclick=async()=>{
    if(!confirm(tr('confirm')))return;
    try{
      await api('history',{method:'DELETE'});
      favorites.clear();pref.set('quickdl_favorites','[]');
      $('#result').hidden=true;
      entries=[];await refresh();
    }catch{toast(tr('unavailable'))}
  };
  $('#close').onclick=()=>viewer.close();
  viewer.onclick=e=>{if(e.target===viewer)viewer.close()};
  viewer.onclose=()=>{
    const player=$('#stage video, #stage audio');
    if(player){player.onerror=null;player.pause();player.removeAttribute('src');player.load()}
    $('#stage').replaceChildren();
  };
  document.addEventListener('error',e=>{if(e.target.matches?.('.poster img'))e.target.remove()},true);
  document.addEventListener('click',async e=>{
    const button=e.target.closest('[data-fav],[data-open]');
    if(!button)return;
    const id=button.dataset.fav||button.dataset.open;
    if(button.dataset.fav){
      favorites.has(id)?favorites.delete(id):favorites.add(id);
      pref.set('quickdl_favorites',JSON.stringify([...favorites]));
      button.setAttribute('aria-pressed',String(favorites.has(id)));
      button.classList.toggle('chosen',favorites.has(id));
      paint();return;
    }
    try{
      const item=entries.find(x=>x.job_id===id)||await api('download/'+encodeURIComponent(id));
      if(item.status!=='completed')throw new Error();
      preview(item);
    }catch{toast(tr('expired'))}
  });
  window.addEventListener('hashchange',()=>{showPage();refresh()});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!busy)refresh()});
  window.addEventListener('beforeinstallprompt',event=>{
    event.preventDefault();
    $('#install').hidden=false;
    $('#install').onclick=async()=>{await event.prompt();$('#install').hidden=true};
  });
  api('public-config').then(c=>{
    if(c.announcement_enabled&&c.announcement){$('#notice').hidden=false;$('#notice').textContent=c.announcement}
    if(c.ads_enabled&&c.ads_text){
      $('#ad').hidden=false;$('#ad span').textContent=c.ads_text;
      if(/^https?:\/\//i.test(c.ads_url)){$('#ad a').href=c.ads_url;$('#ad a').textContent=c.ads_button_text||c.ads_url}
    }
  }).catch(()=>{});
  if('serviceWorker' in navigator)navigator.serviceWorker.register('/sw.js').catch(()=>{});
  showPage();refresh();
}
if($('#composer'))init();

if($('#version'))api('app/update').then(info=>{
  if(info.version_name)$('#version').textContent='v'+info.version_name+'   ·   Android 6+';
}).catch(()=>{});
