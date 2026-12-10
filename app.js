const tasks = [
  {id:"physical",name:"Gymnasium · Fiziksel çalışma",detail:"Bugünkü programa uygun 20–30 dk hareket / antrenman",points:20},
  {id:"humanitas",name:"Humanitas · Beşerî bilimler",detail:"25 dk tarih, arkeoloji veya felsefe okuması",points:15},
  {id:"science",name:"İlim · Bilimsel çalışma",detail:"25 dk kavram, problem veya kaynak incelemesi",points:15},
  {id:"atelier",name:"Atelier · Sanat ve üretim",detail:"25 dk çizim, tasarım veya uygulama",points:15},
  {id:"hikmet",name:"Hikmet · Düşünme ve aktarım",detail:"20 dk: not tut, argüman kur ve öğrendiğini kendi sözlerinle açıkla",points:20}
];
const week = [
 ["Pazartesi","Gymnasium: kuvvet · Humanitas: Antik Yunan · Hikmet: kavram günlüğü"],
 ["Salı","İlim: matematik/fizik · Atelier: temel çizim · Kısa tekrar"],
 ["Çarşamba","Gymnasium: kondisyon · Humanitas: Türk tarihi · Kaynak karşılaştırma"],
 ["Perşembe","İlim: biyoloji/astronomi · Hikmet: mantık ve etik · Not çıkarma"],
 ["Cuma","Gymnasium: kuvvet/mobilite · Humanitas: arkeoloji · Kısa yazı"],
 ["Cumartesi","Atelier: uzun üretim oturumu · İlim: doğa gözlemi · Haftalık proje"],
 ["Pazar","Aktif dinlenme · Haftalık tekrar · Öğrenme günlüğü ve planlama"]
];
const syllabus = [
 {weeks:"01–02",title:"Öğrenmeyi öğrenmek",items:["Aktif hatırlama ve aralıklı tekrar","Not tutma: soru, kanıt, sonuç","Kaynak türleri ve güvenilirlik","Temel fiziksel ölçümler ve başlangıç değerlendirmesi"],output:"Kişisel çalışma defteri ve başlangıç ölçüm kaydı"},
 {weeks:"03–04",title:"Antik dünya ve tarihsel düşünme",items:["Antik Yunan polisleri ve yurttaşlık","Paideia, gymnasium ve felsefe okulları","Arkeolojide tabakalanma, buluntu ve bağlam","Birincil ve ikincil kaynak ayrımı"],output:"Bir antik uygarlık hakkında kaynaklı kısa araştırma"},
 {weeks:"05–06",title:"Doğa, matematik ve bilimsel yöntem",items:["Hipotez, değişken, gözlem ve deney","Temel mekanik: kuvvet, hareket ve enerji","Astronomiye giriş ve gökyüzü gözlemi","Bilim tarihi: Antikçağ ve İslam dünyası"],output:"Gözlem defteri ve küçük bir deney/inceleme"},
 {weeks:"07–08",title:"İnsan, sanat ve görsel düşünme",items:["Temel form, oran ve perspektif","İnsan/hayvan anatomisine giriş","Antik heykel ve Rönesans çizim anlayışı","Görsel analiz ve kompozisyon"],output:"Referanslı çizim dosyası ve eser analizi"},
 {weeks:"09–10",title:"Felsefe, mantık ve hikmet",items:["Sokrates, Platon ve Aristoteles'e giriş","Önerme, çıkarım ve safsata","Stoacılık ve etik sorunlar","İslam düşüncesinde akıl, hikmet ve ilim"],output:"Bir felsefi soruya dayanaklı kısa deneme"},
 {weeks:"11–12",title:"Bütünleştirme ve bitirme projesi",items:["Araştırma sorusu oluşturma","Kaynak tarama ve notları sentezleme","Bir görsel/uygulamalı çıktı üretme","Sunum, öz değerlendirme ve sonraki dönem planı"],output:"Araştırma + görsel üretim + sözlü/yazılı sunum"}
];
// These are sourced or explicitly qualified historical snippets, not invented quotations.
const quotes = [
 {text:"“Böyle ateş daha kimseler görmüş değildir!”",source:"Osmanlı subayının günlük kaydından aktarılan ifade",note:"25 Nisan 1915 anlatımı. “Meçhul Subay” günlüğünü tanıtan haber aktarımı; tam yazar ve sayfa bilgisi haberde belirtilmiyor.",url:"https://www.timeturk.com/tr/2015/03/18/canakkale-savasi-ni-askerler-gunluklerinde-anlatti.html"},
 {text:"“Kumsal ölü ve yaralılarla darmadağın olmuş.”",source:"Bir İngiliz subayının 25 Nisan 1915 günlüğünden aktarılan ifade",note:"Jonathan King'in “Gelibolu Günlükleri” kitabındaki günlükten haber aktarımı. Çeviri ve günlük sahibinin tam künyesi ayrıca doğrulanmalıdır.",url:"https://www.timeturk.com/tr/2015/03/18/canakkale-savasi-ni-askerler-gunluklerinde-anlatti.html"},
 {text:"“Çanakkale geçilmez.”",source:"Çanakkale savunmasının tarihî hafızasında yer etmiş ifade",note:"Belirli bir hatırat sahibine ait doğrudan alıntı değildir; tarihî slogan/özet ifade olarak sunulur."}
];
const ranks=[{name:"Piyade Er",xp:0},{name:"Onbaşı",xp:100},{name:"Çavuş",xp:250},{name:"Uzman Çavuş",xp:450},{name:"Astsubay Çavuş",xp:700},{name:"Astsubay Kıdemli Çavuş",xp:1000},{name:"Teğmen",xp:1400},{name:"Üsteğmen",xp:1900},{name:"Yüzbaşı",xp:2500},{name:"Binbaşı",xp:3300},{name:"Yarbay",xp:4300},{name:"Albay",xp:5500}];
const $=id=>document.getElementById(id),today=new Date();
const dateKey=`${today.getFullYear()}-${String(today.getMonth()+1).padStart(2,"0")}-${String(today.getDate()).padStart(2,"0")}`;
const weekKey=(()=>{const d=new Date(today),day=(d.getDay()+6)%7;d.setDate(d.getDate()-day);return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`})();
const storeKey="tamu-beta-v2";let state=JSON.parse(localStorage.getItem(storeKey)||"{}");
state.days||={};state.weeks||={};state.notes||={};state.customTasks||=[];state.days[dateKey]||={};state.weeks[weekKey]||={};
const todayState=state.days[dateKey],weekState=state.weeks[weekKey];todayState.custom||={};
function persist(){localStorage.setItem(storeKey,JSON.stringify(state));}
function allPoints(){const taskPoints=Object.values(state.days).reduce((total,day)=>total+tasks.reduce((s,t)=>s+(day[t.id]?t.points:0),0)+state.customTasks.reduce((s,t)=>s+(day.custom?.[t.id]?t.points:0),0),0);const nutritionDays=(JSON.parse(localStorage.getItem("tamu-nutrition-v1")||"{}").days)||{};const nutritionPoints=Object.values(nutritionDays).reduce((s,d)=>s+Math.min(15,d.bonus||0),0);return taskPoints+nutritionPoints;}
function renderQuote(){const start=new Date(2026,0,1),n=Math.floor((new Date(today.getFullYear(),today.getMonth(),today.getDate())-start)/86400000),q=quotes[((n%quotes.length)+quotes.length)%quotes.length];$("quoteText").textContent=q.text;$("quoteSource").textContent=q.source;$("quoteNote").textContent=q.note;const a=$("quoteLink");if(q.url){a.href=q.url;a.hidden=false;}else a.hidden=true;}
function renderSyllabus(){const host=$("syllabus");host.innerHTML="";syllabus.forEach((m,i)=>{const details=document.createElement("details");details.className="module";if(i===0)details.open=true;const summary=document.createElement("summary");summary.innerHTML=`<span class="module-weeks">${m.weeks}. HAFTA</span><b>${m.title}</b><span class="chevron">＋</span>`;const body=document.createElement("div");body.className="module-body";const ul=document.createElement("ul");m.items.forEach(x=>{const li=document.createElement("li");li.textContent=x;ul.append(li);});const out=document.createElement("p");out.className="module-output";out.innerHTML=`<b>Dönem çıktısı:</b> ${m.output}`;body.append(ul,out);details.append(summary,body);host.append(details);});}
function taskRow(t,done,onChange){const row=document.createElement("label");row.className="task"+(done?" done":"");const input=document.createElement("input");input.type="checkbox";input.checked=done;input.addEventListener("change",()=>onChange(input.checked));const main=document.createElement("div");main.className="task-main";const title=document.createElement("div");title.className="task-title";title.textContent=t.name;const detail=document.createElement("div");detail.className="task-detail";detail.textContent=t.detail||"Kişisel görev";main.append(title,detail);const points=document.createElement("span");points.className="points";points.textContent=`${done?t.points:0}/${t.points} ÜP`;row.append(input,main,points);return row;}
function renderTasks(){let score=0;$("taskList").innerHTML="";tasks.forEach(t=>{const done=!!todayState[t.id];if(done)score+=t.points;$("taskList").append(taskRow(t,done,v=>{todayState[t.id]=v;persist();render();}));});$("customTaskList").innerHTML="";state.customTasks.forEach(t=>{const done=!!todayState.custom[t.id];if(done)score+=t.points;$("customTaskList").append(taskRow(t,done,v=>{todayState.custom[t.id]=v;persist();render();}));});$("todayScore").textContent=score;const xp=allPoints();$("totalXp").textContent=xp;let current=0;ranks.forEach((r,i)=>{if(xp>=r.xp)current=i;});const next=ranks[Math.min(current+1,ranks.length-1)],prev=ranks[current],top=current===ranks.length-1;$("rankPill").textContent=prev.name.toLocaleUpperCase("tr-TR");$("nextRank").textContent=top?"EN ÜST RÜTBE":next.name.toLocaleUpperCase("tr-TR");const span=top?1:next.xp-prev.xp,progress=top?100:Math.max(0,(xp-prev.xp)/span*100);$("rankProgress").textContent=top?`${xp} ÜP · Zirvedesin`:`${xp} / ${next.xp} ÜP`;$("progressBar").style.width=`${progress}%`;renderRanks(xp,current);}
function renderRanks(xp,current){const host=$("rankList");host.innerHTML="";ranks.forEach((r,i)=>{const row=document.createElement("div");row.className="rank-row"+(i===current?" current":"")+(xp>=r.xp?" achieved":"");const mark=document.createElement("span");mark.className="rank-mark";mark.textContent=xp>=r.xp?"✓":String(i+1).padStart(2,"0");const name=document.createElement("b");name.textContent=r.name;const threshold=document.createElement("small");threshold.textContent=i===0?"Başlangıç":`${r.xp.toLocaleString("tr-TR")} ÜP`;row.append(mark,name,threshold);host.append(row);});}
function renderWeek(){const host=$("weekList");host.innerHTML="";let count=0;week.forEach((d,i)=>{const row=document.createElement("div");row.className="week-item";const input=document.createElement("input");input.type="checkbox";input.checked=!!weekState[i];if(input.checked)count++;input.addEventListener("change",()=>{weekState[i]=input.checked;persist();renderWeek();});const label=document.createElement("label"),b=document.createElement("b"),small=document.createElement("small");b.textContent=d[0];small.textContent=d[1];label.append(b,small);row.append(input,label);host.append(row);});$("weekProgress").textContent=`${count}/7 gün`;}
function render(){renderTasks();renderWeek();$("journal").value=state.notes[dateKey]||"";$("dateLabel").textContent=today.toLocaleDateString("tr-TR",{day:"numeric",month:"long"});persist();}
$("addTaskForm").addEventListener("submit",e=>{e.preventDefault();const name=$("newTaskName").value.trim(),points=Math.max(5,Math.min(100,Number($("newTaskXp").value)||15));if(!name)return;state.customTasks.push({id:`custom_${Date.now()}_${Math.random().toString(36).slice(2,7)}`,name,detail:"Kişisel çalışma",points});$("newTaskName").value="";$("newTaskXp").value="15";persist();render();});
$("saveNote").addEventListener("click",()=>{state.notes[dateKey]=$("journal").value;persist();$("saveStatus").textContent="Kaydedildi ✓";});
renderQuote();renderSyllabus();render();if("serviceWorker" in navigator&&location.protocol.startsWith("http"))navigator.serviceWorker.register("./sw.js").catch(()=>{});


// TAMU Research Centre: live scholarly metadata from OpenAlex and Crossref.
const savedRefsKey="tamu-saved-bibliography-v1";
let savedRefs=JSON.parse(localStorage.getItem(savedRefsKey)||"[]");
let activeArchiveFilter="all";
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function persistRefs(){localStorage.setItem(savedRefsKey,JSON.stringify(savedRefs));}
function authorLine(authors){
  if(!Array.isArray(authors))return "";
  return authors.slice(0,5).map(a=>a.author?.display_name||a.given+" "+a.family).filter(Boolean).join(", ")+(authors.length>5?" et al.":"");
}
function sourceDoiUrl(doi){if(!doi)return "";return doi.startsWith("http")?doi:"https://doi.org/"+doi;}
function normaliseOpenAlex(w){
  const authors=authorLine(w.authorships);
  return {id:"oa_"+w.id,title:w.title||"Başlıksız kayıt",authors,year:w.publication_year||"",venue:w.primary_location?.source?.display_name||w.host_venue?.display_name||"",doi:w.doi||"",url:w.doi||w.primary_location?.landing_page_url||w.primary_location?.pdf_url||w.id,type:w.type||"Akademik yayın",abstract:w.abstract_inverted_index?unpackAbstract(w.abstract_inverted_index):"",source:"OpenAlex"};
}
function unpackAbstract(inv){
  try{const pairs=[];for(const [word,positions] of Object.entries(inv))for(const p of positions)pairs[p]=word;return pairs.filter(Boolean).join(" ");}catch{return "";}
}
function normaliseCrossref(w){
  const title=Array.isArray(w.title)?w.title[0]:"Başlıksız kayıt";
  const authors=(w.author||[]).slice(0,5).map(a=>[a.given,a.family].filter(Boolean).join(" ")).filter(Boolean).join(", ")+((w.author||[]).length>5?" et al.":"");
  const year=w.published?.["date-parts"]?.[0]?.[0]||w.created?.["date-parts"]?.[0]?.[0]||"";
  return {id:"cr_"+(w.DOI||title+year),title,authors,year,venue:Array.isArray(w["container-title"])?w["container-title"][0]:"",doi:w.DOI||"",url:w.URL||sourceDoiUrl(w.DOI),type:w.type||"Yayın",abstract:(w.abstract||"").replace(/<[^>]*>/g,"").slice(0,700),source:"Crossref"};
}
async function searchSources(query){
  const status=document.getElementById("sourceStatus"),host=document.getElementById("sourceResults"),btn=document.getElementById("sourceSearchButton");
  if(!status||!host)return;
  const language=document.getElementById("sourceLanguage").value;
  status.textContent="OpenAlex ve Crossref kataloglarında aranıyor…";host.innerHTML="";btn.disabled=true;
  const oaUrl="https://api.openalex.org/works?search="+encodeURIComponent(query)+"&per-page=12&select=id,title,publication_year,authorships,doi,primary_location,type,abstract_inverted_index";
  const crUrl="https://api.crossref.org/works?query.bibliographic="+encodeURIComponent(query)+"&rows=12&select=DOI,title,author,published,created,container-title,URL,type,abstract";
  const results=[];
  const requests=await Promise.allSettled([
    fetch(oaUrl).then(r=>{if(!r.ok)throw Error("OpenAlex yanıtı: "+r.status);return r.json();}),
    fetch(crUrl).then(r=>{if(!r.ok)throw Error("Crossref yanıtı: "+r.status);return r.json();})
  ]);
  if(requests[0].status==="fulfilled")results.push(...(requests[0].value.results||[]).map(normaliseOpenAlex));
  if(requests[1].status==="fulfilled")results.push(...(requests[1].value.message?.items||[]).map(normaliseCrossref));
  const seen=new Set();
  let unique=results.filter(x=>{const key=(x.doi||x.title).toLowerCase();if(seen.has(key))return false;seen.add(key);return true;});
  if(language!=="any"){
    // Language metadata is inconsistently populated across aggregators; do not falsely hide records.
    status.textContent="Dil filtresi seçildi. Katalog kayıtlarında dil bilgisi her zaman bulunmadığından sonuçlar otomatik elenmedi.";
  }
  if(!unique.length){
    status.textContent="Sonuç alınamadı. İnternet bağlantını kontrol et veya aşağıdaki katalog bağlantılarını kullan.";
    btn.disabled=false;return;
  }
  status.textContent=`${unique.length} kayıt bulundu. Sonuçlar katalog metaverisidir; tam metne erişim yayıncı koşullarına bağlıdır.`;
  unique.slice(0,20).forEach(item=>{
    const card=document.createElement("article");card.className="source-card";
    const h=document.createElement("h3");h.textContent=item.title;
    const meta=document.createElement("div");meta.className="source-meta";meta.textContent=[item.authors,item.year,item.venue,item.type,item.source].filter(Boolean).join(" · ");
    const actions=document.createElement("div");actions.className="source-actions";
    const url=item.url||sourceDoiUrl(item.doi);
    if(url){const a=document.createElement("a");a.href=url;a.target="_blank";a.rel="noopener";a.textContent="Yayını aç ↗";actions.append(a);}
    const save=document.createElement("button");save.type="button";save.textContent=savedRefs.some(x=>x.id===item.id||((x.doi||"")&&(x.doi===item.doi)))?"Kaydedildi":"Kaynakçama ekle";
    save.disabled=save.textContent==="Kaydedildi";
    save.addEventListener("click",()=>{const record={...item,savedAt:Date.now(),query};if(!savedRefs.some(x=>x.id===record.id||((x.doi||"")&&(x.doi===record.doi))))savedRefs.unshift(record);persistRefs();renderSavedRefs();save.textContent="Kaydedildi";save.disabled=true;});
    actions.append(save);card.append(h,meta,actions);host.append(card);
  });
  btn.disabled=false;
}
function renderSavedRefs(){
  const host=document.getElementById("savedSources");if(!host)return;
  document.getElementById("savedSourceCount").textContent=`${savedRefs.length} kaynak`;
  host.innerHTML="";
  if(!savedRefs.length){host.innerHTML='<div class="empty-state">Henüz kaynak kaydetmedin.</div>';return;}
  savedRefs.forEach((item,index)=>{
    const card=document.createElement("article");card.className="saved-source";
    const h=document.createElement("h3");h.textContent=item.title;
    const meta=document.createElement("div");meta.className="source-meta";meta.textContent=[item.authors,item.year,item.venue,item.doi?"DOI: "+item.doi:""].filter(Boolean).join(" · ");
    const actions=document.createElement("div");actions.className="source-actions";
    const link=item.url||sourceDoiUrl(item.doi);if(link){const a=document.createElement("a");a.href=link;a.target="_blank";a.rel="noopener";a.textContent="Kaynağı aç ↗";actions.append(a);}
    const copy=document.createElement("button");copy.textContent="Künyeyi kopyala";copy.addEventListener("click",()=>{const citation=`${item.authors||"Yazar bilgisi yok"} (${item.year||"t.y."}). ${item.title}. ${item.venue||""}. ${item.doi||item.url||""}`;navigator.clipboard?.writeText(citation).then(()=>copy.textContent="Kopyalandı").catch(()=>{copy.textContent="Kopyalama desteklenmiyor";});});
    const del=document.createElement("button");del.textContent="Listeden çıkar";del.addEventListener("click",()=>{savedRefs.splice(index,1);persistRefs();renderSavedRefs();});
    actions.append(copy,del);card.append(h,meta,actions);host.append(card);
  });
}
function setupResearch(){
  const form=document.getElementById("sourceSearchForm");if(!form)return;
  form.addEventListener("submit",e=>{e.preventDefault();const q=document.getElementById("sourceQuery").value.trim();if(q)searchSources(q);});
  document.querySelectorAll(".topic-chip").forEach(b=>b.addEventListener("click",()=>{document.getElementById("sourceQuery").value=b.dataset.query;searchSources(b.dataset.query);}));
  document.getElementById("sourceQuery").addEventListener("input",e=>{
    const q=encodeURIComponent(e.target.value.trim());
    document.getElementById("scholarLink").href="https://scholar.google.com/scholar?q="+q;
    document.getElementById("worldcatLink").href="https://search.worldcat.org/search?q="+q;
    document.getElementById("dergiparkLink").href="https://dergipark.org.tr/tr/search?q="+q;
  });
  renderSavedRefs();
}

// Local archive: file Blobs are stored in IndexedDB, separate from small settings in localStorage.
const ARCHIVE_DB="tamu-archive-db-v1",ARCHIVE_STORE="works";
function openArchiveDB(){return new Promise((resolve,reject)=>{const req=indexedDB.open(ARCHIVE_DB,1);req.onupgradeneeded=()=>{if(!req.result.objectStoreNames.contains(ARCHIVE_STORE))req.result.createObjectStore(ARCHIVE_STORE,{keyPath:"id"});};req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);});}
async function archiveRequest(mode,action){const db=await openArchiveDB();return new Promise((resolve,reject)=>{const tx=db.transaction(ARCHIVE_STORE,mode),store=tx.objectStore(ARCHIVE_STORE);let req;try{req=action(store);}catch(e){db.close();reject(e);return;}tx.oncomplete=()=>{db.close();resolve(req?.result);};tx.onerror=()=>{db.close();reject(tx.error);};tx.onabort=()=>{db.close();reject(tx.error||Error("Arşiv işlemi iptal edildi"));};});}
async function getArchive(){const db=await openArchiveDB();return new Promise((resolve,reject)=>{const tx=db.transaction(ARCHIVE_STORE,"readonly"),req=tx.objectStore(ARCHIVE_STORE).getAll();req.onsuccess=()=>resolve(req.result.sort((a,b)=>b.createdAt-a.createdAt));req.onerror=()=>reject(req.error);tx.oncomplete=()=>db.close();});}
const bytesLabel=n=>n<1024?`${n} B`:n<1048576?`${(n/1024).toFixed(1)} KB`:`${(n/1048576).toFixed(1)} MB`;
function renderArchive(){
  const host=document.getElementById("archiveList");if(!host)return;
  getArchive().then(items=>{
    document.getElementById("archiveCount").textContent=`${items.length} eser`;host.innerHTML="";
    const shown=items.filter(x=>activeArchiveFilter==="all"||x.portfolio);
    if(!shown.length){host.innerHTML='<div class="empty-state">Bu görünümde henüz çalışma yok.</div>';return;}
    shown.forEach(item=>{
      const card=document.createElement("article");card.className="archive-item";
      const top=document.createElement("div");top.className="archive-item-top";
      const title=document.createElement("div");title.className="archive-item-title";title.textContent=item.title;
      const date=document.createElement("span");date.className="muted";date.textContent=new Date(item.createdAt).toLocaleDateString("tr-TR");top.append(title,date);
      const meta=document.createElement("div");meta.className="archive-meta";meta.textContent=`${item.chair} · ${item.term} · ${item.kind} · ${bytesLabel(item.size)}`;
      const desc=document.createElement("div");desc.className="archive-description";desc.textContent=item.description||"Açıklama eklenmedi.";
      const badges=document.createElement("div");badges.className="archive-badges";
      if(item.portfolio){const b=document.createElement("span");b.className="archive-badge featured";b.textContent="Portfolyo";badges.append(b);}
      const award=(state.archiveAwards||[]).find(a=>a.id===item.id);if(award){const b=document.createElement("span");b.className="archive-badge";b.textContent=`Dönem çıktısı · +${award.points} ÜP`;badges.append(b);}
      const actions=document.createElement("div");actions.className="archive-actions";
      const url=URL.createObjectURL(item.blob);const open=document.createElement("a");open.href=url;open.target="_blank";open.rel="noopener";open.textContent="Dosyayı aç";
      const download=document.createElement("a");download.href=url;download.download=item.fileName;download.textContent="İndir";actions.append(open,download);
      const feature=document.createElement("button");feature.textContent=item.portfolio?"Portfolyodan çıkar":"Portfolyoya ekle";feature.addEventListener("click",async()=>{item.portfolio=!item.portfolio;await archiveRequest("readwrite",s=>s.put(item));renderArchive();});
      const remove=document.createElement("button");remove.className="danger";remove.textContent="Sil";remove.addEventListener("click",async()=>{if(!confirm("Bu dosya arşivden silinsin mi?"))return;await archiveRequest("readwrite",s=>s.delete(item.id));state.archiveAwards=(state.archiveAwards||[]).filter(a=>a.id!==item.id);persist();render();renderArchive();});
      actions.append(feature,remove);card.append(top,meta,badges,desc,actions);host.append(card);
    });
  }).catch(e=>{host.innerHTML=`<div class="empty-state">Arşiv açılamadı: ${esc(e.message)}</div>`;});
}
function setupArchive(){
  const form=document.getElementById("archiveForm");if(!form)return;
  if(navigator.storage?.persist){navigator.storage.persist().then(ok=>document.getElementById("archiveStatus").textContent=ok?"Tarayıcı kalıcı depolama izni verdi. Yine de yedek almanı öneririz.":"Dosyalar cihazda saklanır; tarayıcı verilerini temizlemek dosyaları silebilir.");}
  form.addEventListener("submit",async e=>{
    e.preventDefault();const file=document.getElementById("archiveFile").files[0];if(!file)return;
    if(file.size>30*1024*1024){document.getElementById("archiveStatus").textContent="Dosya sınırı 30 MB. Daha küçük bir dosya seç.";return;}
    const btn=document.getElementById("archiveSubmit");btn.disabled=true;
    const item={id:"work_"+Date.now()+"_"+Math.random().toString(36).slice(2,7),title:document.getElementById("archiveTitle").value.trim(),chair:document.getElementById("archiveChair").value,term:document.getElementById("archiveTerm").value,kind:document.getElementById("archiveKind").value,description:document.getElementById("archiveDescription").value.trim(),portfolio:document.getElementById("archivePortfolio").checked,fileName:file.name,mimeType:file.type||"application/octet-stream",size:file.size,blob:file,createdAt:Date.now()};
    try{await archiveRequest("readwrite",s=>s.put(item));form.reset();document.getElementById("archiveStatus").textContent="Çalışma arşive kaydedildi. Dönem çıktısı ÜP ödülü için ayrıca değerlendirilebilir.";renderArchive();}
    catch(err){document.getElementById("archiveStatus").textContent="Kaydedilemedi: "+err.message;}
    finally{btn.disabled=false;}
  });
  document.querySelectorAll("[data-filter]").forEach(b=>b.addEventListener("click",()=>{activeArchiveFilter=b.dataset.filter;document.querySelectorAll("[data-filter]").forEach(x=>x.classList.toggle("active",x===b));renderArchive();}));
  document.getElementById("exportBackup").addEventListener("click",async()=>{
    const btn=document.getElementById("exportBackup");btn.disabled=true;
    try{
      const items=await getArchive(),encoded=[];
      for(const item of items){const buffer=await item.blob.arrayBuffer();let binary="";new Uint8Array(buffer).forEach(b=>binary+=String.fromCharCode(b));encoded.push({...item,blobBase64:btoa(binary),blob:undefined});}
      const payload={format:"TAMU_BACKUP_V1",createdAt:new Date().toISOString(),appState:state,savedRefs,archive:encoded};
      const blob=new Blob([JSON.stringify(payload)],{type:"application/json"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="tamu-yedek-"+new Date().toISOString().slice(0,10)+".json";a.click();URL.revokeObjectURL(url);
      document.getElementById("archiveStatus").textContent="Yedek dosyası indirildi.";
    }catch(e){document.getElementById("archiveStatus").textContent="Yedek oluşturulamadı: "+e.message;}
    finally{btn.disabled=false;}
  });
  document.getElementById("importBackup").addEventListener("change",async e=>{
    const file=e.target.files[0];if(!file)return;
    try{
      const payload=JSON.parse(await file.text());if(payload.format!=="TAMU_BACKUP_V1")throw Error("Bu dosya TAMU yedeği değil.");
      if(!confirm("Yedekteki görev, not, ÜP, kaynakça ve dosyalar mevcut verilerle birleştirilsin mi?"))return;
      state={...state,...(payload.appState||{})};savedRefs=[...(payload.savedRefs||[]),...savedRefs];persist();persistRefs();
      for(const item of (payload.archive||[])){
        const binary=atob(item.blobBase64),bytes=new Uint8Array(binary.length);for(let i=0;i<binary.length;i++)bytes[i]=binary.charCodeAt(i);
        const blob=new Blob([bytes],{type:item.mimeType||"application/octet-stream"});delete item.blobBase64;item.blob=blob;
        await archiveRequest("readwrite",s=>s.put(item));
      }
      render();renderArchive();renderSavedRefs();document.getElementById("archiveStatus").textContent="Yedek başarıyla içe aktarıldı.";
    }catch(err){document.getElementById("archiveStatus").textContent="Yedek içe aktarılamadı: "+err.message;}
    finally{e.target.value="";}
  });
  renderArchive();
}
setupResearch();setupArchive();


// Nutrition and performance module. Food values are estimates entered by the user.
const nutritionKey="tamu-nutrition-v1";
let nutrition=JSON.parse(localStorage.getItem(nutritionKey)||"{}");
nutrition.days||={};
nutrition.targets||={calories:2400,protein:130,carbs:280,fat:75,water:2.5};
function nutritionDay(){nutrition.days[dateKey]||={meals:[],water:0,balanced:false,workoutMeal:false};return nutrition.days[dateKey];}
function saveNutrition(){localStorage.setItem(nutritionKey,JSON.stringify(nutrition));}
function num(id){return Math.max(0,Number(document.getElementById(id).value)||0);}
function renderNutrition(){
  const day=nutritionDay(),totals=day.meals.reduce((a,m)=>({calories:a.calories+m.calories,protein:a.protein+m.protein,carbs:a.carbs+m.carbs,fat:a.fat+m.fat}),{calories:0,protein:0,carbs:0,fat:0});
  const t=nutrition.targets;
  document.getElementById("nutritionDate").textContent=today.toLocaleDateString("tr-TR",{day:"numeric",month:"short"});
  document.getElementById("nutritionCalories").textContent=Math.round(totals.calories).toLocaleString("tr-TR");
  document.getElementById("nutritionProtein").textContent=Math.round(totals.protein)+" g";
  document.getElementById("nutritionCarbs").textContent=Math.round(totals.carbs)+" g";
  document.getElementById("nutritionFat").textContent=Math.round(totals.fat)+" g";
  const calLow=t.calories*.9,calHigh=t.calories*1.1,proteinOk=totals.protein>=t.protein*.9;
  const inRange=totals.calories>=calLow&&totals.calories<=calHigh;
  document.getElementById("nutritionTargetSummary").textContent=`Enerji hedef aralığı: ${Math.round(calLow)}–${Math.round(calHigh)} kcal · Protein hedefi: ${t.protein} g. ${inRange?"Enerji hedef aralığındasın.":totals.calories<calLow?"Henüz hedef aralığına ulaşmadın; aç kalmaya çalışma, ihtiyacına göre beslen.":"Enerji alımın hedef aralığının üzerinde; tek bir gün üzerinden karar verme."} ${proteinOk?"Protein hedefinle uyumlu.":"Protein hedefini gün boyunca öğünlere yaymayı düşünebilirsin."}`;
  document.getElementById("waterSummary").textContent=`${day.water.toFixed(2)} / ${t.water.toFixed(2)} L`;
  document.getElementById("waterBar").style.width=Math.min(100,day.water/t.water*100)+"%";
  document.getElementById("nutritionBalanced").checked=!!day.balanced;
  document.getElementById("nutritionWorkoutMeal").checked=!!day.workoutMeal;
  const logBonus=day.meals.length>=3?5:0,balancedBonus=day.balanced?5:0,workoutBonus=day.workoutMeal?5:0,waterBonus=day.water>=t.water?3:0;
  // The daily nutrition bonus is capped at 15 ÜP; hydration is tracked but not stacked beyond the cap.
  const bonus=Math.min(15,logBonus+balancedBonus+workoutBonus+waterBonus);
  day.bonus=bonus;saveNutrition();
  document.getElementById("nutritionPoints").textContent=`Beslenme bonusu: ${bonus} / 15 ÜP`;
  renderTasks();
  document.getElementById("mealCount").textContent=`${day.meals.length} kayıt`;
  const list=document.getElementById("mealList");list.innerHTML="";
  if(!day.meals.length){list.innerHTML='<div class="empty-state">Bugün henüz öğün kaydı yok.</div>';}
  day.meals.forEach((m,i)=>{
    const row=document.createElement("div");row.className="meal-item";
    const main=document.createElement("div");main.className="meal-item-main";
    const name=document.createElement("div");name.className="meal-item-name";name.textContent=m.name;
    const meta=document.createElement("div");meta.className="meal-item-meta";meta.textContent=`${m.type} · ${m.calories} kcal · P ${m.protein} g · K ${m.carbs} g · Y ${m.fat} g${m.estimate?" · tahmini":""}`;
    main.append(name,meta);
    const actions=document.createElement("div");actions.className="meal-item-actions";const del=document.createElement("button");del.type="button";del.textContent="Sil";del.addEventListener("click",()=>{day.meals.splice(i,1);saveNutrition();renderNutrition();});
    actions.append(del);row.append(main,actions);list.append(row);
  });
}
function setupNutrition(){
  const form=document.getElementById("mealForm");if(!form)return;
  const t=nutrition.targets;
  document.getElementById("targetCalories").value=t.calories;document.getElementById("targetProtein").value=t.protein;document.getElementById("targetCarbs").value=t.carbs;document.getElementById("targetFat").value=t.fat;document.getElementById("targetWater").value=t.water;
  form.addEventListener("submit",e=>{
    e.preventDefault();const day=nutritionDay();
    day.meals.push({id:"meal_"+Date.now(),type:document.getElementById("mealType").value,name:document.getElementById("mealName").value.trim(),calories:num("mealKcal"),protein:num("mealProtein"),carbs:num("mealCarbs"),fat:num("mealFat"),estimate:document.getElementById("mealEstimate").checked,createdAt:Date.now()});
    form.reset();document.getElementById("mealEstimate").checked=true;saveNutrition();renderNutrition();
  });
  document.getElementById("waterPlus").addEventListener("click",()=>{const d=nutritionDay();d.water=Math.round((d.water+.25)*100)/100;saveNutrition();renderNutrition();});
  document.getElementById("waterMinus").addEventListener("click",()=>{const d=nutritionDay();d.water=Math.max(0,Math.round((d.water-.25)*100)/100);saveNutrition();renderNutrition();});
  document.getElementById("nutritionBalanced").addEventListener("change",e=>{nutritionDay().balanced=e.target.checked;saveNutrition();renderNutrition();});
  document.getElementById("nutritionWorkoutMeal").addEventListener("change",e=>{nutritionDay().workoutMeal=e.target.checked;saveNutrition();renderNutrition();});
  document.getElementById("nutritionTargetsForm").addEventListener("submit",e=>{
    e.preventDefault();nutrition.targets={calories:Math.max(1000,num("targetCalories")),protein:Math.max(20,num("targetProtein")),carbs:Math.max(30,num("targetCarbs")),fat:Math.max(20,num("targetFat")),water:Math.max(.5,num("targetWater"))};saveNutrition();renderNutrition();
    document.getElementById("nutritionTargetSummary").textContent+=" Hedeflerin kaydedildi.";
  });
  renderNutrition();
}
setupNutrition();
