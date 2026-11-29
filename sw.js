const V='rosookh-15d860af2e';
const FILES=["assets/changelog.js", "assets/lessons.js", "assets/makharij-thumb.webp", "assets/rz.css", "assets/rz.js", "assets/tour.js", "fonts/amiri-arabic-400-normal.woff2", "fonts/amiri-arabic-700-normal.woff2", "fonts/amiri-latin-400-normal.woff2", "fonts/amiri-latin-700-normal.woff2", "fonts/amiri-quran-arabic-400-normal.woff2", "fonts/amiri-quran-latin-400-normal.woff2", "fonts/aref-ruqaa-arabic-700-normal.woff2", "fonts/fonts.css", "fonts/ibm-plex-sans-arabic-arabic-400-normal.woff2", "fonts/ibm-plex-sans-arabic-arabic-500-normal.woff2", "fonts/ibm-plex-sans-arabic-arabic-600-normal.woff2", "fonts/ibm-plex-sans-arabic-arabic-700-normal.woff2", "fonts/ibm-plex-sans-arabic-latin-400-normal.woff2", "fonts/ibm-plex-sans-arabic-latin-500-normal.woff2", "fonts/ibm-plex-sans-arabic-latin-600-normal.woff2", "fonts/ibm-plex-sans-arabic-latin-700-normal.woff2", "fonts/noto-naskh-arabic-arabic-500-normal.woff2", "fonts/noto-naskh-arabic-arabic-700-normal.woff2", "fonts/noto-naskh-arabic-latin-500-normal.woff2", "fonts/noto-naskh-arabic-latin-700-normal.woff2", "fonts/reem-kufi-arabic-500-normal.woff2", "fonts/reem-kufi-arabic-600-normal.woff2", "fonts/reem-kufi-arabic-700-normal.woff2", "fonts/reem-kufi-latin-500-normal.woff2", "fonts/reem-kufi-latin-600-normal.woff2", "fonts/reem-kufi-latin-700-normal.woff2", "games/sifni.html", "games/sukkan.html", "hifz/data.json", "hifz/index.html", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png", "imara/index.html", "index.html", "library/data.js", "library/diagrams.js", "library/engine.js", "library/exam.js", "library/img/m01.webp", "library/img/m02.webp", "library/img/m03.webp", "library/img/m04.webp", "library/img/m05.webp", "library/img/m06.webp", "library/img/m07.webp", "library/img/m08.webp", "library/img/m09.webp", "library/img/m10.webp", "library/img/m11.webp", "library/img/m12.webp", "library/img/m13.webp", "library/img/m14.webp", "library/img/m15.webp", "library/img/m16.webp", "library/img/m17.webp", "library/img/m18.webp", "library/img/m19.webp", "library/img/m20.webp", "library/img/m21.webp", "library/img/m22.webp", "library/img/m23.webp", "library/img/m24.webp", "library/img/m25.webp", "library/img/m26.webp", "library/img/m27.webp", "library/img/m28.webp", "library/img/m29.webp", "library/index.html", "library/lessons.js", "library/riddles.js", "makharij/img/m01.webp", "makharij/img/m02.webp", "makharij/img/m03.webp", "makharij/img/m04.webp", "makharij/img/m05.webp", "makharij/img/m06.webp", "makharij/img/m07.webp", "makharij/img/m08.webp", "makharij/img/m09.webp", "makharij/img/m10.webp", "makharij/img/m11.webp", "makharij/img/m12.webp", "makharij/img/m13.webp", "makharij/img/m14.webp", "makharij/img/m15.webp", "makharij/img/m16.webp", "makharij/img/m17.webp", "makharij/img/m18.webp", "makharij/img/m19.webp", "makharij/img/m20.webp", "makharij/img/m21.webp", "makharij/img/m22.webp", "makharij/img/m23.webp", "makharij/img/m24.webp", "makharij/img/m25.webp", "makharij/img/m26.webp", "makharij/img/m27.webp", "makharij/img/m28.webp", "makharij/img/m29.webp", "makharij/img/rest.webp", "makharij/index.html", "makharij/mov/m01.mp4", "makharij/mov/m02.mp4", "makharij/mov/m03.mp4", "makharij/mov/m04.mp4", "makharij/mov/m05.mp4", "makharij/mov/m06.mp4", "makharij/mov/m07.mp4", "makharij/mov/m08.mp4", "makharij/mov/m09.mp4", "makharij/mov/m10.mp4", "makharij/mov/m11.mp4", "makharij/mov/m12.mp4", "makharij/mov/m13.mp4", "makharij/mov/m14.mp4", "makharij/mov/m15.mp4", "makharij/mov/m16.mp4", "makharij/mov/m17.mp4", "makharij/mov/m18.mp4", "makharij/mov/m19.mp4", "makharij/mov/m20.mp4", "makharij/mov/m21.mp4", "makharij/mov/m22.mp4", "makharij/mov/m23.mp4", "makharij/mov/m24.mp4", "makharij/mov/m25.mp4", "makharij/mov/m26.mp4", "makharij/mov/m27.mp4", "makharij/mov/m29.mp4", "manifest.webmanifest", "privacy.html", "progress.html", "settings.html", "sifat/index.html"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(['./'].concat(FILES.map(f=>'./'+f),FILES.filter(f=>f.endsWith('/index.html')).map(f=>'./'+f.slice(0,-10))).map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&k!=='rz-state').map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
// daily reminder: the page keeps a tiny state in the "rz-state" cache; Chrome wakes this worker about once a day
self.addEventListener('periodicsync',e=>{if(e.tag!=='rz-daily')return;e.waitUntil(caches.open('rz-state').then(c=>c.match('./__state').then(r=>r?r.json():null).then(s=>{
  if(!s||!s.on)return;const t=new Date();const day=t.getFullYear()+'-'+String(t.getMonth()+1).padStart(2,'0')+'-'+String(t.getDate()).padStart(2,'0');
  if(s.day===day&&s.done)return;const h=t.getHours();if(h<9||h>21)return;
  return c.match('./__last').then(r=>r?r.json():0).then(prev=>{const m=rzPick(s,t,prev);c.put('./__last',new Response(JSON.stringify(m[0])));
  return self.registration.showNotification((s.name?s.name+'، ':'')+'تحدّي اليوم ينتظرك',{body:m[1],icon:'./icons/icon-192.png',badge:'./icons/icon-192.png',tag:'rz-daily',lang:'ar',dir:'rtl'});});
})).catch(()=>{}))});
// the daily reminder's wording (batch 9, note 8): 18 messages Fatima approved, picked by the learner's state, the hour and the day; never the same one twice in a row
function rzPick(s,t,prev){
  const ar=n=>String(n).replace(/[0-9]/g,x=>'٠١٢٣٤٥٦٧٨٩'[x]);
  const few=n=>n%100>=3&&n%100<=10;
  const days=n=>ar(n)+(few(n)?' أيام':' يومًا');
  const row=n=>ar(n)+(few(n)?' أيام متتالية':' يومًا متتاليًا');
  const n=s.streak||0,h=t.getHours(),A=[],B=[];
  if(n>=3){A.push([1,'🔥 سلسلتك '+days(n)+'… لا تكسرها اليوم!'],[2,row(n)+'، ما شاء الله! خمسة أسئلة وتصير '+ar(n+1)+'.'],[3,'شعلتك ما زالت مشتعلة 🔥 دقيقتان تكفيان اليوم.']);}
  else if((s.was||0)>=2){A.push([4,'اشتقنا لك! ابدأ سلسلة جديدة اليوم بخمسة أسئلة فقط.'],[5,'كل بداية جديدة خير، وسؤال واحد يكفي لتعود.']);}
  if(t.getDay()===5)A.push([10,'جمعة مباركة 🌿 لا تنسَ سورة الكهف، وتحدّي اليوم ينتظرك.']);
  if(s.x>0&&s.gx&&s.x<s.gx)A.push([11,'باقي لك القليل لتصل إلى هدف اليوم 🎯'],[12,'أنت على بُعد خطوة من هدفك… أكمِلها!']);
  if(h<12)B.push([6,'صباح الخير ☀️ ابدأ يومك بخمسة أسئلة في التجويد.'],[7,'"خيركم من تعلّم القرآن وعلّمه"، فابدأ يومك بدرس صغير.']);
  else if(h>=17)B.push([8,'قبل أن ينتهي يومك 🌙 هل حللت تحدّي اليوم؟'],[9,'خمس دقائق مع التجويد قبل النوم، تثبّت ما تعلّمته.']);
  if(s.ch)B.push([13,s.ch==='الصفات'?'أنت في باب «الصفات»، فهل تعرف صفات الضاد كلها؟ 😉':'أنت في باب «'+s.ch+'»، فهل تذكر أحكامه كلها؟ 😉']);
  if(s.les)B.push([14,'درسك القادم: «'+s.les+'». اقرأ الشرح في دقيقتين.']);
  B.push([15,'حزيرة اليوم جديدة… هل تحلّها من أول محاولة؟ 🧩'],[16,'الدولاب ينتظرك 🎡 أدِره واختبر نفسك.'],[18,'تعلّم القرآن عبادة، وكل سؤال تحلّه خطوة 🌱']);
  if(s.who)B.push([17,'"من أنا؟": هل تعرف الحرف من صفاته؟']);
  const a=A.filter(m=>m[0]!==prev),b=B.filter(m=>m[0]!==prev);
  const pool=a.length&&(Math.random()<0.65||!b.length)?a:b;
  return pool[Math.floor(Math.random()*pool.length)];
}

self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window'}).then(cs=>{for(const c of cs){if('focus' in c)return c.focus()}return self.clients.openWindow('./library/#/daily')}))});
// content (pages, scripts, styles, data) comes from the network first so a new version shows at once; the cache is the offline fallback.
// fonts, pictures and videos stay cache-first.
const FRESH=/[.](html|js|css|json|webmanifest)$/;
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;const u=new URL(q.url);if(u.origin!==location.origin)return;
  const save=res=>{if(res.ok){const c=res.clone();caches.open(V).then(x=>x.put(q,c))}return res};
  const cached=()=>caches.match(q,{ignoreSearch:true});
  if(q.mode==='navigate'||u.pathname.endsWith('/')||FRESH.test(u.pathname)){
    e.respondWith(Promise.race([fetch(q,{cache:'no-cache'}).then(save),new Promise((_,no)=>setTimeout(no,4000))]).catch(()=>cached().then(r=>r||fetch(q).catch(()=>caches.match('./index.html')))));return}
  e.respondWith(cached().then(r=>r||fetch(q).then(save).catch(()=>caches.match('./index.html'))))});
