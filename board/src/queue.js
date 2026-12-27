/* Supper Board: the meal queue and the two kitchen screens, Dinner and Next order (Dec 2026).
   Loaded before the main script in index.html, which calls SBQueue(api) and renders through the functions it returns.
   Colors and layout live in board.css. The meal colors are its --f-<protein> tokens.

   Data
   - meals/{id}: the queue. {kind:"cook", title, details, recipe, protein, thaw, thawDone, useBy, pick, addedAt}
       pick  = "YYYY-MM-DD" once someone chooses it for a night, "" otherwise
       useBy = cook-or-freeze-by date for fresh food, "" when its protein is frozen
       thaw  = what to move to the fridge the night before, "" when nothing is frozen
       leftovers:false = cooks up with nothing left over
       taste = one short line on how it tastes; main = the 3 to 5 main ingredients. Both show on the card.
   - meals/{id-left}: leftovers in the fridge. {kind:"leftovers", title, from, cookedOn, useBy}
   - draft/{id}: the next batch (proposed or on order). Same shape as a queue meal, plus fresh (bool) and swapOut.
   - history/{id}: cooked meals. date = the day it was cooked.
   - plan/current.perOrder: new meals per order. Reorder when REORDER_AT or fewer meals are in the queue. */
window.SBQueue = function(A){
  const {S,$,esc,fmt,addDays,today,keyOf,dateOf,ICON,SNOW,X,starsHtml,notesFor,mref,findMeal,save,toast,recipeHtml,status,short} = A;
  const AGENT = (window.SB_CONFIG||{}).agent || "your shopping agent";
  const REORDER_AT = 2, LEFTOVER_DAYS = 3, FRESH_DAYS = 2;
  const nowIso = () => new Date().toISOString();
  const btn = (act,id,label,cls) => '<button type="button" class="btn small'+(cls?' '+cls:'')+'" data-act="'+act+'" data-id="'+esc(id)+'">'+label+'</button>';
  const clean = m => { const o = Object.assign({}, m); delete o.id; delete o._col; return o; };
  const lower = s => s.charAt(0).toLowerCase()+s.slice(1);
  const plural = (n,w) => n+" "+w+(n===1?"":"s");
  const cooks = list => list.filter(m=>m.kind==="cook" && !m.date);
  const byNeed = (a,b) => ((a.useBy||"9999")+(a.addedAt||"")) < ((b.useBy||"9999")+(b.addedAt||"")) ? -1 : 1;
  const queue = () => cooks(S.meals).sort(byNeed);
  const batch = () => cooks(S.draft).sort((a,b)=>(a.fresh?0:1)-(b.fresh?0:1) || (a.id<b.id?-1:1));
  const lefts = () => S.meals.filter(m=>m.kind==="leftovers" && m.cookedOn).sort((a,b)=>(a.useBy||"")<(b.useBy||"")?-1:1);
  const picked = k => queue().find(m=>m.pick===k);
  const perOrder = () => (S.plan && S.plan.perOrder) || 3;
  const dayWord = k => k===today() ? "today" : k===addDays(today(),1) ? "tomorrow" : k===addDays(today(),-1) ? "yesterday" : fmt(k,{weekday:"long"});
  function nextDow(d){ const t = today(), n = (d - dateOf(t).getDay() + 7) % 7; return addDays(t, n); }

  /* ----- plates: a small top-down drawing of each meal, worked out from its recipe ----- */
  const words = m => ((m.title||"")+" "+(m.protein||"")).toLowerCase();
  const ingr = m => ((m.recipe && m.recipe.ingredients)||[]).filter(x=>!/^optional/i.test(x)).join(" ").toLowerCase();
  function proteinOf(m){ const w = words(m);
    return /shrimp|prawn/.test(w)?"shrimp":/salmon|cod|tilapia|tuna|fish/.test(w)?"fish":/steak|sirloin/.test(w)?"steak":/beef/.test(w)?"beef":/pork|ham|sausage/.test(w)?"pork":/turkey/.test(w)?"turkey":/chicken/.test(w)?"chicken":/egg|frittata|toast/.test(w)?"egg":"veg"; }
  function plate(m){
    const p = proteinOf(m), g = ingr(m)+" "+(m.title||"").toLowerCase(); let s = "";
    const at = (pts,f) => pts.map((q,i)=>f(q[0],q[1],i)).join("");
    // base, on the left
    if(/potato/.test(g)) s += at([[52,72],[74,60],[46,98],[70,88],[54,124],[78,114]],(x,y,i)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="14" ry="11" fill="'+(i%2?"#EBC25A":"#DFAF43")+'" transform="rotate('+(i*37)+' '+x+' '+y+')"/>');
    else if(/pasta|noodle|spaghetti/.test(g)) s += at([[62,80],[66,96],[60,112],[72,104]],(x,y,i)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+(30-i*4)+'" ry="'+(20-i*3)+'" fill="none" stroke="#EBCB7A" stroke-width="5"/>');
    else if(/rice/.test(g)) s += '<path d="M100 40C58 38 36 70 38 102C40 136 66 160 98 160C84 128 84 74 100 40Z" fill="#FFFFFF"/>'+at([[62,72],[78,62],[54,92],[72,90],[58,112],[76,116],[66,134],[84,140],[84,80],[50,104]],(x,y,i)=>'<rect x="'+x+'" y="'+y+'" width="8" height="3.4" rx="1.7" fill="#E4DAC6" transform="rotate('+(i*47)+' '+x+' '+y+')"/>');
    // vegetables, along the bottom right
    if(/green bean/.test(g)) s += at([[104,140],[112,146],[120,136],[126,144],[110,132]],(x,y,i)=>'<path d="M'+x+' '+y+'q16 -10 34 '+(-4-i*2)+'" fill="none" stroke="'+(i%2?"#5E9440":"#77AD52")+'" stroke-width="6" stroke-linecap="round"/>');
    else if(/slaw|cabbage/.test(g)) s += at([[104,60],[120,54],[136,66],[108,140],[126,146],[142,134],[150,112]],(x,y,i)=>'<path d="M'+x+' '+y+'q10 -8 20 2" fill="none" stroke="'+["#A9CC74","#F08A3C","#8DBB5C","#B46AA0"][i%4]+'" stroke-width="4.5" stroke-linecap="round"/>');
    else if(/broccoli/.test(g)) s += at([[116,140],[138,132],[128,152]],(x,y)=>'<g fill="#5E9440"><circle cx="'+x+'" cy="'+y+'" r="9"/><circle cx="'+(x+9)+'" cy="'+(y+3)+'" r="8"/><circle cx="'+(x-7)+'" cy="'+(y+5)+'" r="7"/></g>');
    else if(/spinach|zucchini|pea|cucumber/.test(g)) s += at([[112,142],[130,146],[146,132],[122,132]],(x,y,i)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="12" ry="6.5" fill="'+(i%2?"#4F8440":"#6BA04E")+'" transform="rotate('+(i*40-20)+' '+x+' '+y+')"/>');
    // protein, on top
    const cubes = (c1,c2) => at([[104,66],[126,60],[146,76],[112,88],[134,92],[152,102],[116,112],[138,116]],(x,y,i)=>'<rect x="'+(x-9)+'" y="'+(y-9)+'" width="19" height="18" rx="5" fill="'+(i%3===1?c2:c1)+'" transform="rotate('+(i*29)+' '+x+' '+y+')"/><path d="M'+(x-4)+' '+(y-3)+'l7 5" stroke="#fff" stroke-opacity=".35" stroke-width="2.4" stroke-linecap="round"/>');
    const crumb = (c1,c2) => at([[102,72],[116,62],[132,66],[146,78],[108,88],[124,82],[138,94],[152,98],[104,106],[120,102],[134,112],[148,116],[114,120]],(x,y,i)=>'<circle cx="'+x+'" cy="'+y+'" r="'+(7+i%3)+'" fill="'+(i%2?c1:c2)+'"/>');
    if(p==="fish") s += '<g transform="rotate(-24 126 94)"><rect x="82" y="68" width="88" height="50" rx="21" fill="#EF8354"/><path d="M100 72q9 21 0 42M118 70q10 23 0 47M136 71q9 22 0 45M152 75q7 18 0 37" fill="none" stroke="#FFC9AC" stroke-width="4" stroke-linecap="round"/></g>';
    else if(p==="steak") s += cubes("#7A3B25","#9A5136");
    else if(p==="chicken") s += (/tomato sauce|curry|tikka/.test(g)?'<ellipse cx="128" cy="92" rx="40" ry="42" fill="#D4552B"/>':'')+cubes("#E9A24B","#D98A35");
    else if(p==="pork") s += at([[112,66],[122,84],[130,102],[136,120]],(x,y)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="25" ry="13" fill="#C98A67" stroke="#8E5538" stroke-width="3"/>');
    else if(p==="shrimp") s += at([[108,74],[134,66],[150,90],[120,98],[142,116]],(x,y,i)=>'<path d="M'+(x-9)+' '+(y+7)+'a12 12 0 1 1 18 1" fill="none" stroke="'+(i%2?"#F28C6F":"#F6A288")+'" stroke-width="9" stroke-linecap="round" transform="rotate('+(i*50)+' '+x+' '+y+')"/>');
    else if(p==="turkey") s += crumb("#B97C4B","#CF9560");
    else if(p==="beef") s += crumb("#7F452C","#96583B");
    if(p==="egg" || /\beggs?\b/.test(ingr(m))) s += p==="egg" ? '<circle cx="122" cy="92" r="32" fill="#fff"/><circle cx="122" cy="92" r="13" fill="#F6B73C"/>' : at([[92,96],[126,130],[96,128]],(x,y)=>'<path d="M'+(x-10)+' '+y+'q4 -12 14 -8q12 2 7 12q-8 9 -21 -4z" fill="#F9D65C"/>');
    s += at([[90,62],[128,84],[104,118],[144,86],[84,130]],(x,y,i)=>'<circle cx="'+x+'" cy="'+y+'" r="2.4" fill="'+(i%2?"#4F8440":"#79AF55")+'"/>');
    return '<svg class="q-plate" viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="104" r="94" fill="#000" opacity=".1"/><circle cx="100" cy="100" r="94" fill="#FFFDF8"/><circle cx="100" cy="100" r="74" fill="#F3ECDF"/>'+s+'</svg>';
  }

  /* ----- small pieces ----- */
  function method(m){ const r = m.recipe||{}, t = (r.steps||[]).join(" ").toLowerCase(), sk = /skillet/.test(t);
    return r.oven ? (sk?"Oven and skillet":"Sheet pan") : sk ? "One skillet" : /\bpot\b/.test(t) ? "One pot" : "Stovetop"; }
  function minutes(m){ const x = String((m.recipe||{}).time||"").match(/\d+/); return x ? x[0] : ""; }
  function lastRating(m){ return S.history.filter(h=>h.rating && h.title===m.title).sort((a,b)=>a.date<b.date?1:-1).map(h=>h.rating)[0] || 0; }
  /* ----- the two kitchen screens ----- */
  const setHtml = (el,h) => { if(el._h===h) return false; el.innerHTML = h; el._h = h; return true; };
  const field = m => "var(--f-"+(m?proteinOf(m):"turkey")+")";
  const isLeft = m => m.kind==="leftovers";
  // Leftovers carry no recipe of their own, so they borrow the plate of the meal they came from.
  const look = m => { if(!isLeft(m) || !m.from) return m; const s = findMeal(m.from); return s ? Object.assign({}, m, {protein:s.protein, recipe:s.recipe}) : m; };
  const name = m => String(m.title||"").replace(/ with .*$/,"");
  const dayOnly = () => String((S.plan||{}).pickup || (S.dplan||{}).pickup || "").split(",")[0];     // "Sun Dec 27"
  const weekday = () => ({Sun:"Sunday",Mon:"Monday",Tue:"Tuesday",Wed:"Wednesday",Thu:"Thursday",Fri:"Friday",Sat:"Saturday"})[dayOnly().slice(0,3)] || "the next order";
  function pickupKey(){ const x = new Date(dayOnly()+" "+dateOf(today()).getFullYear()); if(isNaN(x)) return ""; const k = keyOf(x); return k<addDays(today(),-180) ? keyOf(new Date(x.getFullYear()+1,x.getMonth(),x.getDate())) : k; }
  let sel = null, turn = false, rateId = null, stars = 0, note = "";

  function strips(){
    const t = today(), q = queue(), st = status(), out = [];
    const s = (t1,sub,acts) => out.push('<div class="strip"><span>'+t1+(sub?'<small>'+sub+'</small>':'')+'</span>'+acts+'</div>');
    const tm = picked(t), tmr = picked(addDays(t,1)), pk = pickupKey();
    q.filter(m=>m.pick && m.pick<t).forEach(m=>s("Did you cook "+esc(lower(name(m)))+" "+esc(dayWord(m.pick))+"?","",btn("qCooked",m.id+"|"+m.pick,"Yes")+btn("qClear",m.id,"No","ghost")));
    if(tm && tm.thaw && !tm.thawDone) s("Is "+esc(tm.thaw)+" thawed?","If not, a sealed bag in cold water takes about an hour",btn("thaw",tm.id,"It's thawed"));
    if(tmr && tmr.thaw && !tmr.thawDone) s("Move "+esc(tmr.thaw)+" to the fridge","To thaw for tomorrow",btn("thaw",tmr.id,"Done"));
    if(st==="ordered" && (!pk || pk<=t)) s("Did the groceries arrive?","",'<button type="button" class="btn" data-act="qArrived">Yes, add the new meals</button>');
    if(st==="list_ready") s("OK the grocery order with "+esc(AGENT),"For "+esc(weekday()),'<button type="button" class="btn" data-act="ordered">I placed the order</button>');
    return out.join("");
  }
  function tray(cur){
    const t = today(), up = batch().filter(m=>!m.swapOut), mine = queue().concat(lefts());
    const it = m => '<li><button type="button" class="pl" data-act="qSel" data-id="'+esc(m.id)+'" aria-pressed="'+(m===cur)+'"><i style="background:'+field(m)+'">'+plate(look(m))+'</i><span><b>'+esc(name(m))+'</b><small>'+(m.pick===t?"Tonight":m.pick===addDays(t,1)?"Tomorrow":isLeft(m)?"Eat by "+esc(dayWord(m.useBy)):minutes(m)?minutes(m)+" min":"")+'</small></span></button></li>';
    const grp = (h,ms) => ms.length ? '<div><h2>'+h+'</h2><ul>'+ms.map(it).join("")+'</ul></div>' : "";
    return mine.length+up.length>1 ? '<div class="tray">'+grp("In your kitchen",mine)+grp((status()==="drafted"?"Suggested for ":"Coming ")+esc(weekday()),up)+'</div>' : "";
  }
  function mealHtml(m){
    const t = today(), tom = addDays(t,1), d = m._col==="draft", ton = m.pick===t, late = m.useBy && m.useBy<t;
    const flag = ton ? "Tonight" : m.pick===tom ? "Tomorrow" : isLeft(m) ? (late?"Past its date":"Eat by "+dayWord(m.useBy)) : late ? "Check it first, was due "+dayWord(m.useBy) : m.useBy ? "Cook or freeze by "+dayWord(m.useBy) : d ? (m.fresh?"Fresh, cook first":"Goes in the freezer") : m.thaw ? (m.thawDone?"Thawed":"Frozen, thaw overnight") : "";
    const r = lastRating(m), n = minutes(m);
    const facts = isLeft(m) ? "Reheat until steaming hot" : (n?n+" min, "+method(m).toLowerCase():method(m))+(m.leftovers===false?". No leftovers":". Makes leftovers")+(r?". You gave it "+plural(r,"star"):"");
    const rec = m.recipe ? '<button type="button" class="btn text" data-act="open" data-id="'+esc(m.id)+'">Recipe</button>' : '<button type="button" class="btn text" data-act="open" data-id="'+esc(m.id)+'">Details</button>';
    const big = (a,l,c) => '<button type="button" class="btn grow '+(c||"")+'" data-act="'+a+'" data-id="'+esc(m.id)+(a==="qPick"?(l==="Tonight"?"|0":"|1"):"")+'">'+l+'</button>';
    let go;
    if(ton) go = (m.recipe?big("cook","Start cooking"):big("qCooked","We cooked it"))+rec+'<button type="button" class="btn text" data-act="qClear" data-id="'+esc(m.id)+'">Change dinner</button>';
    else if(isLeft(m)) go = late ? big("qToss","Tossed it") : big("qAte","We ate it")+'<button type="button" class="btn text" data-act="qToss" data-id="'+esc(m.id)+'">Toss it</button>';
    else if(d) go = '<button type="button" class="btn grow" data-tab="plan">'+(status()==="drafted"?"Review the order":"See the order")+'</button>'+rec;
    else go = big("qPick","Tonight")+(m.pick===tom?'<button type="button" class="btn ghost grow" data-act="qClear" data-id="'+esc(m.id)+'">Not tomorrow</button>':big("qPick","Tomorrow","ghost"))+rec+(m.useBy?'<button type="button" class="btn text" data-act="qFroze" data-id="'+esc(m.id)+'">I froze it</button>':'');
    const nm = name(m);
    return '<div class="meal"><div class="bigplate'+(turn?' turn':'')+'">'+plate(look(m))+'</div><div class="say">'+(flag?'<span class="flag">'+esc(flag)+'</span>':'')+'<h1'+(nm.length>24?' class="long"':'')+'>'+esc(nm)+'</h1>'+(isLeft(m)?'<p class="taste">Dinner for two, already made</p>':m.taste?'<p class="taste">'+esc(m.taste)+'</p>':'')+'<p class="facts">'+esc(facts)+'</p><div class="go">'+go+'</div></div></div>';
  }
  function rateHtml(m){
    const tip = m.recipe && m.recipe.tip;
    return '<div class="meal"><div class="bigplate">'+plate(m)+'</div><div class="say"><h1>How was it?</h1><div class="rates" role="group" aria-label="Rate '+esc(m.title)+'">'+[1,2,3,4,5].map(n=>'<button type="button" class="'+(n<=stars?'on':'')+'" data-act="qStar" data-id="'+n+'" aria-label="'+plural(n,"star")+'" aria-pressed="'+(n===stars)+'">'+A.STAR+'</button>').join("")+'</div>'+
      (stars?'<input class="field" id="rateNote" value="'+esc(note)+'" aria-label="Anything to change next time" placeholder="Anything to change next time?">':tip&&m.leftovers!==false?'<p class="facts">'+esc(tip)+'</p>':'')+
      '<div class="go"><button type="button" class="btn grow" data-act="qRated">'+(stars?"Save":"Skip")+'</button></div></div></div>';
  }
  function renderToday(){
    const el = $("stage"), db = A.dbState();
    if(db!=="ready" || !S.loaded.meals){ el.style.setProperty("--field","var(--bg)"); setHtml(el,""); return; }
    const rm = rateId && S.history.find(h=>h.id===rateId);
    if(rm){ el.style.setProperty("--field",field(rm)); setHtml(el,rateHtml(rm)); return; }
    const t = today(), q = queue(), l = lefts(), up = batch().filter(m=>!m.swapOut), all = q.concat(l,up);
    const cur = all.find(m=>m.id===sel) || picked(t) || q[0] || l[0];
    const un = S.history.filter(m=>m.kind==="cook" && m.cookedAt && !m.rating && m.id!==skipped && m.date>=addDays(t,-5)).sort((a,b)=>a.cookedAt<b.cookedAt?1:-1)[0];
    let h = strips()+(un?'<div class="strip"><span>How was '+esc(lower(name(un)))+'?</span>'+btn("qRate",un.id,"Rate it")+btn("qSkip",un.id,"Skip","ghost")+'</div>':'');
    el.style.setProperty("--field", cur?field(cur):"var(--f-veg)");
    h += cur ? mealHtml(cur) : '<div class="meal"><div class="bigplate"><svg class="q-plate" viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="104" r="94" fill="#000" opacity=".1"/><circle cx="100" cy="100" r="94" fill="#FFFDF8"/><circle cx="100" cy="100" r="74" fill="#F3ECDF"/></svg></div><div class="say"><h1>Nothing to cook right now</h1><p class="taste">'+(status()==="drafted"?"New meals are waiting for your OK.":up.length?"New meals arrive "+esc(weekday())+".":"New ideas come "+esc(fmt(nextDow(2),{weekday:"long"}))+".")+'</p>'+(up.length?'<div class="go"><button type="button" class="btn grow" data-tab="plan">'+(status()==="drafted"?"Review the order":"See the order")+'</button></div>':'')+'</div></div>';
    h += tray(cur);
    const tr = el.querySelector(".tray"), x = tr ? tr.scrollLeft : 0, f = document.activeElement && el.contains(document.activeElement) ? document.activeElement.dataset : null;
    const fk = f && f.act ? '[data-act="'+f.act+'"][data-id="'+String(f.id||"").replace(/"/g,"")+'"]' : "";
    if(setHtml(el,h)){ const n = el.querySelector(".tray"); if(n) n.scrollLeft = x; const b = fk && el.querySelector(fk); if(b) b.focus({preventScroll:true}); }
    turn = false;
  }
  let skipped = null;

  /* ----- Next order ----- */
  const low = () => S.staples.filter(s=>s.status==="low");
  const QTY = /^([\d.\u00BC-\u00BE\u2150-\u215E\/ ]+(?:(?:lb|oz|bags?|box(?:es)?|cans?|heads?|jars?|bottles?|packs?|bunch(?:es)?|dozen)\b)?(?:\s*\([^)]*\))?(?:\s+(?:bag|pack|box)\b)?)\s+(.+)$/i;
  const COMMON = /^(frozen|fresh|boneless|skinless|chopped|baby|yellow|large|small|bags?|sauce)$/;
  // A grocery line belongs to a swapped meal, and drops off the list, when no meal being kept uses it.
  function groceries(){
    const b = batch(), out = b.filter(m=>m.swapOut), keep = b.filter(m=>!m.swapOut);
    const items = [].concat(...(((S.dplan||{}).groceries)||[]).map(g=>g.items||[]));
    return items.map(x=>{ const p = String(x).match(QTY); return p ? {n:p[2].replace(/^./,c=>c.toUpperCase()), q:p[1].trim()} : {n:String(x), q:""}; }).filter(i=>{
      if(!out.length || !["drafted","approved"].includes(status())) return true;
      const w = i.n.toLowerCase().match(/[a-z]{4,}/g)||[], k = w.filter(y=>!COMMON.test(y)), uses = m => k.length && k.every(y=>ingr(m).includes(y));
      return !(out.some(uses) && !keep.some(uses));
    });
  }
  const asks = () => ["drafted","approved"].includes(status()) ? S.staples.filter(s=>s.status==="unknown" && batch().some(m=>!m.swapOut && ingr(m).includes(String(s.name).toLowerCase()))) : [];
  const total = () => groceries().length+low().length+S.grocery.length;
  function renderPlan(){
    if(A.dbState()!=="ready" || !S.loaded.meals) return;
    const b = batch(), st = status(), p = S.plan||{}, d = S.dplan||{}, wd = esc(weekday()), keep = b.filter(m=>!m.swapOut).length, out = b.length-keep, live = b.length>0, g = live?groceries():[], n = total();
    const line = p.statusNote ? esc(p.statusNote) : !live ? (queue().length>REORDER_AT ? "You have "+plural(queue().length,"meal")+" to cook, so there's no rush." : "New meal ideas come "+esc(fmt(nextDow(2),{weekday:"long"}))+".") : st==="drafted" ? "OK it by Thursday afternoon for delivery "+wd+"." : st==="approved" ? "Approved. The list goes to "+esc(AGENT)+" Thursday evening." : st==="list_ready" ? "The list is with "+esc(AGENT)+". OK the total there." : "Ordered. Arrives "+wd+".";
    setHtml($("orderHead"), '<h1>'+(live?wd+"'s order":"Next order")+'</h1><p>'+line+'</p>');
    setHtml($("bandsDyn"), live ? '<ul class="bands">'+b.map(m=>'<li><div class="band'+(m.swapOut?' out':'')+'" style="--c:'+field(m)+'"><button type="button" class="open" data-act="open" data-id="'+esc(m.id)+'"><h2>'+esc(name(m))+'</h2>'+(m.swapOut?'<p>You\'ll get a different meal instead</p>':(m.taste?'<p>'+esc(m.taste)+'</p>':'')+'<small>'+(minutes(m)?minutes(m)+' min, ':'')+(m.fresh?'fresh, cook first':'keeps in the freezer')+'</small>')+'</button><div class="pp">'+plate(m)+'</div>'+(st==="drafted"?'<button type="button" class="swap" data-act="swapout" data-id="'+esc(m.id)+'">'+(m.swapOut?'Keep it':'Swap')+'</button>':'')+'</div></li>').join("")+'</ul>' : "");
    const rm = (act,id,t,v) => '<button type="button" class="iconbtn" data-act="'+act+'" data-id="'+esc(id)+'"'+(v?' data-v="'+v+'"':'')+' aria-label="Remove '+esc(t)+'">'+X+'</button>';
    const ex = S.grocery.slice().sort((a,c)=>(a.at||"")<(c.at||"")?-1:1);
    setHtml($("extrasDyn"), ex.length ? '<ul class="buy">'+ex.map(e=>'<li><span>'+esc(e.text)+'</span>'+rm("delGrocery",e.id,e.text)+'</li>').join("")+'</ul>' : '');
    const lw = low(), gro = asks().map(s=>'<div class="ask"><b>Do you have '+esc(lower(s.name))+'?</b><button type="button" class="btn small" data-act="staple" data-v="have" data-id="'+esc(s.id)+'">Yes</button><button type="button" class="btn small ghost" data-act="staple" data-v="low" data-id="'+esc(s.id)+'">Buy it</button></div>').join("")+
      (g.length?'<h3>For these meals</h3><ul class="buy">'+g.map(i=>'<li><span>'+esc(i.n)+'</span><small>'+esc(i.q)+'</small></li>').join("")+'</ul>':'')+
      (lw.length?'<h3>Running low</h3><ul class="buy">'+lw.map(s=>'<li><span>'+esc(s.name)+'</span>'+rm("staple",s.id,s.name,"have")+'</li>').join("")+'</ul>':'');
    setHtml($("groDyn"), gro ? '<h2>Groceries</h2>'+gro : ''); $("orderCols").classList.toggle("solo", !gro);
    setHtml($("lowDyn"), S.staples.slice().sort((a,c)=>(a.order||0)-(c.order||0)).map(s=>'<li><button type="button" data-act="staple" data-id="'+esc(s.id)+'" data-v="'+(s.status==="low"?"have":"low")+'" aria-pressed="'+(s.status==="low")+'">'+esc(s.name)+(s.status==="low"?'<em>Low</em>':'')+'</button></li>').join(""));
    const fz = S.freezer.slice().sort((a,c)=>(a.at||"")<(c.at||"")?-1:1);
    setHtml($("freezerDyn"), fz.length ? '<ul class="buy">'+fz.map(f=>'<li><span>'+esc(f.name)+'</span>'+(f.forMeal?'<small>'+esc(f.forMeal)+'</small>':'')+'<button type="button" class="btn small ghost" data-act="delFreezer" data-id="'+esc(f.id)+'">Used</button></li>').join("")+'</ul>' : '<p class="none">Nothing in the freezer.</p>');
    setHtml($("perDyn"), '<span class="seg pick" role="group" aria-label="New meals per order">'+[2,3,4].map(v=>'<button type="button" class="'+(v===perOrder()?'on':'')+'" data-act="qPer" data-id="'+v+'" aria-pressed="'+(v===perOrder())+'">'+v+'</button>').join("")+'</span>');
    let bar = ""; const say = t => '<p>'+t+'</p>', cp = '<button type="button" class="btn text" data-act="copy">Copy list</button>';
    if(live && st==="drafted") bar = say(plural(keep,"meal")+(out?" and "+plural(out,"swap"):"")+", "+plural(n,"thing")+" to buy")+'<button type="button" class="btn" data-act="approve">Approve order</button>';
    else if(live && st==="approved") bar = say("You're set for "+wd)+'<button type="button" class="btn text" data-act="qUnapprove">Make a change</button>';
    else if(live && st==="list_ready") bar = say("OK the order with "+esc(AGENT))+cp+(/^https:\/\/affil\.walmart\.com\/cart\/addToCart\?/.test(d.cartUrl||"")?'<a class="btn text" href="'+esc(d.cartUrl)+'" target="_blank" rel="noopener">Fill my Walmart cart</a>':'')+'<button type="button" class="btn" data-act="ordered">I placed the order</button>';
    else if(live && st==="ordered") bar = say("Arriving "+wd)+'<button type="button" class="btn" data-act="qArrived">Groceries arrived</button>';
    setHtml($("orderBar"), bar?'<div>'+bar+'</div>':''); $("orderBar").hidden = !bar; $("v-plan").classList.toggle("hasbar", !!bar);
    document.body.classList.toggle("hasbar", !!bar && !$("v-plan").hidden);
    $("dotPlan").hidden = !(live && (st==="drafted" || st==="list_ready"));
  }
  function show(id){ sel = id; turn = true; }
  // The kitchen tablet drifts back to tonight's dinner after three quiet minutes.
  let idle; const wake = () => { clearTimeout(idle); idle = setTimeout(()=>{ if(sel){ sel = null; renderToday(); } }, 180000); };
  document.addEventListener("pointerdown", wake); 
  document.addEventListener("input", e=>{ if(e.target.id==="rateNote") note = e.target.value; });
  async function saveRating(){
    const m = S.history.find(h=>h.id===rateId); if(!m){ rateId = null; renderToday(); return; }
    if(!stars){ skipped = m.id; rateId = null; renderToday(); return; }
    const r = stars, txt = note.trim();
    const ok = await save(async()=>{ await doc("history/"+m.id).update({rating:r}); if(txt) await A.db().collection("notes").add({meal:m.id, text:txt, at:nowIso()}); }, "Saved with "+plural(r,"star"));
    if(ok){ rateId = null; stars = 0; note = ""; sel = null; renderToday(); }
  }
  /* ----- Meal sheet ----- */
  function renderSheet(){
    const id = A.openId(), m = id && findMeal(id);
    if(!m){ A.closeSheet(); return; }
    const t = today(), inQ = m._col==="meals" && m.kind==="cook", prop = m._col==="draft" && status()==="drafted";
    const top = m._col==="history" ? (m.date?(m.unrecorded?"Planned ":"Cooked ")+fmt(m.date,{weekday:"long",month:"short",day:"numeric"}):"Cooked") : m._col==="draft" ? (prop?"Suggested":"On the way") : m.pick===t ? "Cooking tonight" : m.pick>t ? "Cooking "+dayWord(m.pick) : "Ready to cook";
    let h = '<div class="head"><div><span class="eyebrow">'+esc(top)+'</span><div class="meal-title" id="sheetTitle">'+esc(m.title)+'</div></div><button type="button" class="iconbtn" data-act="close" aria-label="Close">'+X+'</button></div><div class="stack" style="margin-top:10px">'+(m.details?'<p>'+esc(m.details)+'</p>':'')+'';
    if(inQ){
      h += '<div class="q-acts">'+(m.pick===t?'':btn("qPick",m.id+"|0","Tonight"))+(m.pick===addDays(t,1)?'':btn("qPick",m.id+"|1","Tomorrow","ghost"))+btn("qCooked",m.id,"Cooked it","ghost")+(m.pick>=t?btn("qClear",m.id,m.pick===t?"Not tonight":"Not tomorrow","ghost"):'')+(m.useBy?btn("qFroze",m.id,"I froze it","ghost"):'')+'</div>';
      if(m.pick>=t && m.thaw && !m.thawDone) h += '<div class="thaw">'+SNOW+'<div class="body"><span><strong>Thaw the night before:</strong> '+esc(m.thaw)+'.</span><div>'+btn("thaw",m.id,"Done, it\'s in the fridge","ice")+'</div></div></div>';
    }
    if(m._col==="history") h += '<div><span class="eyebrow">Your rating</span><div>'+starsHtml(m,false)+'</div></div>';
    h += '</div>'+recipeHtml(m);
    if(inQ) h += '<button type="button" class="linkbtn" data-act="qRemove" data-id="'+esc(m.id)+'">Remove this meal</button>';
    $("sheetDyn").innerHTML = h;
    const ns = notesFor(m.id);
    $("sheetNotes").innerHTML = ns.length ? ns.map(n=>'<li><span class="txt">'+esc(n.text)+(n.at?'<time>'+new Date(n.at).toLocaleDateString("en-US",{month:"short",day:"numeric"})+'</time>':'')+'</span><button type="button" class="iconbtn" data-act="delNote" data-id="'+esc(n.id)+'" aria-label="Delete note">'+X+'</button></li>').join("") : '<li class="muted" style="background:transparent;padding-left:0">No notes yet.</li>';
    $("replaceWrap").hidden = !prop;
    $("replaceBtn").innerHTML = prop ? '<button type="button" class="btn small'+(m.swapOut?'':' ghost')+'" data-act="swapout" data-id="'+esc(m.id)+'" aria-pressed="'+(!!m.swapOut)+'">'+(m.swapOut?'Marked to replace. Tap to keep it':'Replace this meal')+'</button>' : "";
  }

  /* ----- actions ----- */
  const doc = p => A.db().doc(p);
  async function pick(m, n){
    const k = addDays(today(), n), other = picked(k);
    const ok = await save(async()=>{ if(other && other.id!==m.id) await mref(other).update({pick:""}); await mref(m).update({pick:k}); });
    if(!ok) return;
    show(n?null:m.id); A.closeSheet(); renderToday();
    toast(m.title+" is on for "+(n?"tomorrow":"tonight")+"."+(m.thaw && !m.thawDone ? (n?" Remember to thaw it tonight.":" It still needs to thaw.") : ""), ()=>save(()=>mref(m).update({pick:m.pick||""})));
  }
  // After cooking, the Dinner screen asks for a rating.
  async function cooked(m, day){
    A.closeSheet(); A.exitCook();
    const before = clean(m), hist = Object.assign(clean(m), {date:day, cookedAt:nowIso(), rating:0}); delete hist.pick;
    const keep = m.leftovers!==false, lid = m.id+"-left", fz = S.freezer.filter(f=>f.meal===m.id).map(f=>({id:f.id, data:clean(f)}));
    const ok = await save(async()=>{
      await doc("history/"+m.id).set(hist);
      if(keep) await doc("meals/"+lid).set({kind:"leftovers", title:"Leftover "+lower(m.title), from:m.id, cookedOn:day, useBy:addDays(day,LEFTOVER_DAYS)});
      await doc("meals/"+m.id).delete();
      for(const f of fz) await doc("freezer/"+f.id).delete();
    });
    if(!ok) return;
    rateId = m.id; stars = 0; note = ""; sel = null; A.setTab("today"); renderToday();
    toast("Marked as cooked."+(keep?" Leftovers are in your kitchen.":""), async()=>{ rateId = null; await save(async()=>{
      await doc("meals/"+m.id).set(before); if(keep) await doc("meals/"+lid).delete(); await doc("history/"+m.id).delete(); for(const f of fz) await doc("freezer/"+f.id).set(f.data);
    }, "Undone"); });
  }
  async function drop(m, msg){
    const d = clean(m), p = "meals/"+m.id;
    if(await save(()=>doc(p).delete())){ if(A.openId()===m.id) A.closeSheet(); toast(msg, ()=>save(()=>doc(p).set(d), "Put back")); }
  }
  async function arrived(){
    const b = batch(), t = today();
    const ok = await save(async()=>{
      for(const m of b){
        const d = clean(m), fresh = !!d.fresh; delete d.fresh; delete d.swapOut;
        Object.assign(d, {pick:"", thawDone:false, useBy:fresh?addDays(t,FRESH_DAYS):"", addedAt:nowIso(), thaw:fresh?"":(d.thaw||"")});
        await doc("meals/"+m.id).set(d);
        if(!fresh && d.thaw) await doc("freezer/fz-"+m.id).set({name:(d.protein||d.thaw).replace(/^the /,"").replace(/^./,c=>c.toUpperCase()), forMeal:d.title, meal:m.id, at:nowIso()});
        await doc("draft/"+m.id).delete();
      }
      for(const x of S.draft.filter(x=>!b.includes(x))) await doc("draft/"+x.id).delete();
      if(S.dplan) await doc("plan/draft").delete();
      await doc("plan/current").update({status:"active", pickup:"", statusNote:""});
    });
    if(ok) toast(plural(b.length,"new meal")+" in your kitchen."+(b.some(m=>!m.fresh)?" Put the marked proteins in the freezer.":""));
  }
  document.addEventListener("click", e=>{
    const b = e.target.closest('[data-act^="q"]'); if(!b) return;
    const act = b.dataset.act, [id,arg] = (b.dataset.id||"").split("|");
    if(act==="qArrived"){ b.disabled = true; arrived().finally(()=>{ b.disabled = false; }); return; }
    if(act==="qPer"){ save(()=>doc("plan/current").update({perOrder:+id}), id+" new meals per order"); return; }
    if(act==="qSel"){ show(id); renderToday(); return; }
    if(act==="qStar"){ stars = +id; renderToday(); return; }
    if(act==="qRated"){ saveRating(); return; }
    if(act==="qRate"){ rateId = id; stars = 0; note = ""; renderToday(); window.scrollTo(0,0); return; }
    if(act==="qSkip"){ skipped = id; renderToday(); return; }
    if(act==="qUnapprove"){ save(()=>doc("plan/current").update({status:"drafted"}), "Open for changes. Approve it again when you're ready."); return; }
    const m = findMeal(id); if(!m) return;
    if(act==="qPick") pick(m, +arg);
    else if(act==="qClear") save(()=>mref(m).update({pick:""}), "Back in your kitchen");
    else if(act==="qCooked"){ if(m._col==="meals") cooked(m, arg||today()); }
    else if(act==="qAte") drop(m, "Leftovers finished");
    else if(act==="qToss") drop(m, "Leftovers cleared");
    else if(act==="qRemove") drop(m, m.title+" is off the board");
    else if(act==="qFroze") save(async()=>{ const p = m.protein||"its protein"; await mref(m).update({useBy:"", thaw:p, thawDone:false}); await doc("freezer/fz-"+m.id).set({name:p.replace(/^the /,"").replace(/^./,c=>c.toUpperCase()), forMeal:m.title, meal:m.id, at:nowIso()}); }, "Marked as frozen");
  });

  return {renderToday, renderPlan, renderSheet, picked, field, finish:m=>cooked(m, today())};
};
