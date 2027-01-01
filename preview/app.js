{
const CATS=[
 {k:'records',n:'Records',bg:'#e8742a',fg:'#3b2314',by:'Artist'},
 {k:'cds',n:'CDs',bg:'#c2452d',fg:'#fff',by:'Artist'},
 {k:'tapes',n:'Cassettes',bg:'#f2b134',fg:'#3b2314',by:'Artist'},
 {k:'books',n:'Books',bg:'#7a8b3a',fg:'#fff',by:'Author'},
 {k:'games',n:'Board games',bg:'#b5532f',fg:'#fff',by:'Publisher'},
 {k:'video',n:'Video games',bg:'#2f7f7a',fg:'#fff',by:'Studio'},
 {k:'movies',n:'Movies',bg:'#7d3f5c',fg:'#fff',by:'Director'}];
// Movies are one kind of item, shown as three shelves by how you own them, like music. One owned several ways is on each of its shelves.
const MVSHELF=[
 {k:'dvd',n:'DVD',bg:'#7d3f5c',fg:'#fff',by:'Director',add:'DVD',on:f=>mvPhys(f)&&f!=='VHS'},
 {k:'digital',n:'Digital',bg:'#2b4f57',fg:'#fff',by:'Director',on:f=>!mvPhys(f)},
 {k:'vhs',n:'VHS',bg:'#8a4b2a',fg:'#fff',by:'Director',add:'VHS',on:f=>f==='VHS'}];
const SHELVES=CATS.filter(c=>c.k!=='movies').concat(MVSHELF),ALLSH=CATS.concat(MVSHELF);
const isMvShelf=k=>k==='movies'||MVSHELF.some(c=>c.k===k);
const hashCat=k=>isMvShelf(k)?'movies':CATS.some(c=>c.k===k)?k:'records';
// A movie with no format yet waits on the disc shelf, so it is never lost
function onShelf(it,k){const m=MVSHELF.find(c=>c.k===k);if(!m)return it.cat===k;if(it.cat!=='movies')return false;const f=mvFmts(it.platform);return f.length?f.some(m.on):k==='dvd'}
const C=k=>ALLSH.find(c=>c.k===k)||CATS[0];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=id=>document.getElementById(id);
const hash=s=>{let h=7;for(const ch of String(s))h=(h*31+ch.charCodeAt(0))%100003;return h};
const range=p=>{const m=String(p||'').match(/(\d+)\s*[-–to]*\s*(\d+)?/);return m?[+m[1],+(m[2]||m[1])]:null};
const ICON={
pick:`<svg viewBox="0 0 160 96"><rect x="18" y="8" width="124" height="80" rx="14" fill="#3b2314"/><rect x="28" y="18" width="32" height="60" rx="5" fill="#f6e7c8"/><rect x="64" y="18" width="32" height="60" rx="5" fill="#f6e7c8"/><rect x="100" y="18" width="32" height="60" rx="5" fill="#f6e7c8"/><circle cx="44" cy="48" r="10" fill="#e8742a"/><rect x="70" y="38" width="20" height="20" rx="3" fill="#7a8b3a"/><path d="M116 36 L127 58 H105z" fill="#c2452d"/><rect x="22" y="46" width="116" height="3" fill="#f2b134"/><circle cx="148" cy="30" r="7" fill="#c2452d"/><rect x="145" y="30" width="6" height="30" rx="3" fill="#8a4b2a"/></svg>`,
records:`<svg viewBox="0 0 160 96"><rect x="70" y="8" width="80" height="80" rx="4" fill="rgba(0,0,0,.25)"/><circle cx="72" cy="48" r="40" fill="#3b2314"/><circle cx="72" cy="48" r="30" fill="none" stroke="#6b4a33" stroke-width="1.5"/><circle cx="72" cy="48" r="22" fill="none" stroke="#6b4a33" stroke-width="1.5"/><circle cx="72" cy="48" r="12" fill="#f2b134"/><circle cx="72" cy="48" r="2.5" fill="#3b2314"/><rect x="96" y="8" width="56" height="80" rx="4" fill="#fff" opacity=".92"/><circle cx="124" cy="40" r="16" fill="#e8742a"/><rect x="104" y="66" width="40" height="6" rx="3" fill="#e8742a" opacity=".5"/></svg>`,
cds:`<svg viewBox="0 0 160 96"><defs><linearGradient id="cdg" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#e9e6f5"/><stop offset=".5" stop-color="#b9f0ff"/><stop offset="1" stop-color="#ffd1f0"/></linearGradient></defs><rect x="30" y="6" width="84" height="84" rx="4" fill="rgba(255,255,255,.28)" stroke="#fff" stroke-width="2"/><circle cx="96" cy="48" r="38" fill="url(#cdg)"/><circle cx="96" cy="48" r="11" fill="#c2452d"/><circle cx="96" cy="48" r="5" fill="#fff"/><path d="M70 30 A34 34 0 0 1 96 14" stroke="#fff" stroke-width="3" fill="none" opacity=".8"/></svg>`,
tapes:`<svg viewBox="0 0 160 96"><rect x="20" y="10" width="120" height="76" rx="8" fill="#3b2314"/><rect x="30" y="18" width="100" height="40" rx="4" fill="#fff"/><rect x="30" y="18" width="100" height="10" fill="#e8742a"/><rect x="52" y="34" width="56" height="18" rx="9" fill="#3b2314"/><circle cx="62" cy="43" r="6" fill="#fff"/><circle cx="98" cy="43" r="6" fill="#fff"/><path d="M45 86 L52 66 H108 L115 86" fill="#6b4a33"/></svg>`,
books:`<svg viewBox="0 0 160 96"><rect x="20" y="86" width="124" height="6" rx="2" fill="rgba(0,0,0,.25)"/><rect x="28" y="22" width="20" height="64" rx="2" fill="#f2b134"/><rect x="50" y="10" width="24" height="76" rx="2" fill="#fff"/><rect x="50" y="24" width="24" height="6" fill="#e8742a"/><rect x="76" y="28" width="18" height="58" rx="2" fill="#3b2314"/><rect x="96" y="16" width="22" height="70" rx="2" fill="#b5532f"/><rect x="96" y="60" width="22" height="5" fill="#fff"/><rect x="122" y="30" width="16" height="56" rx="2" transform="rotate(12 130 86)" fill="#c2452d"/></svg>`,
games:`<svg viewBox="0 0 160 96"><rect x="24" y="30" width="112" height="58" rx="4" fill="#3b2314" opacity=".35"/><rect x="20" y="22" width="112" height="58" rx="4" fill="#fff"/><rect x="20" y="22" width="112" height="14" rx="4" fill="#f2b134"/><path d="M60 74 c0-10 5-14 8-16 a8 8 0 1 1 8 0 c3 2 8 6 8 16z" fill="#b5532f"/><path d="M92 74 c0-10 5-14 8-16 a8 8 0 1 1 8 0 c3 2 8 6 8 16z" fill="#2f7f7a"/><rect x="120" y="6" width="22" height="22" rx="5" fill="#fff" transform="rotate(14 131 17)"/><circle cx="127" cy="13" r="2.5" fill="#3b2314"/><circle cx="135" cy="21" r="2.5" fill="#3b2314"/></svg>`,
video:`<svg viewBox="0 0 160 96"><path d="M40 30 H120 a26 26 0 0 1 22 40 l-6 10 a12 12 0 0 1 -20 -2 l-6 -10 H52 l-6 10 a12 12 0 0 1 -20 2 l-6 -10 A26 26 0 0 1 40 30z" fill="#fff"/><rect x="40" y="46" width="22" height="6" rx="2" fill="#3b2314"/><rect x="48" y="38" width="6" height="22" rx="2" fill="#3b2314"/><circle cx="112" cy="42" r="5" fill="#e8742a"/><circle cx="124" cy="52" r="5" fill="#f2b134"/><circle cx="100" cy="52" r="5" fill="#2f7f7a"/><circle cx="112" cy="62" r="5" fill="#c2452d"/></svg>`,
dvd:`<svg viewBox="0 0 160 96"><rect x="26" y="8" width="58" height="80" rx="4" fill="#3b2314"/><rect x="32" y="8" width="52" height="80" rx="3" fill="#f6e7c8"/><circle cx="58" cy="36" r="16" fill="#e8742a"/><path d="M53 27 L68 36 L53 45z" fill="#f6e7c8"/><rect x="40" y="62" width="36" height="6" rx="3" fill="#3b2314"/><rect x="46" y="73" width="24" height="4" rx="2" fill="#e8742a"/><circle cx="104" cy="48" r="36" fill="#dfe6f2"/><path d="M104 48 L128 21 A36 36 0 0 1 140 48z" fill="#b9f0ff"/><path d="M104 48 L80 75 A36 36 0 0 1 68 48z" fill="#ffd1f0"/><circle cx="104" cy="48" r="11" fill="#f2b134"/><circle cx="104" cy="48" r="5" fill="#3b2314"/></svg>`,
digital:`<svg viewBox="0 0 160 96"><path d="M62 6 L80 22 L98 6" fill="none" stroke="#f6e7c8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><rect x="24" y="20" width="112" height="64" rx="10" fill="#3b2314"/><rect x="32" y="28" width="80" height="48" rx="6" fill="#f2b134"/><path d="M62 38 L86 52 L62 66z" fill="#c2452d"/><circle cx="124" cy="38" r="5" fill="#e8742a"/><circle cx="124" cy="54" r="5" fill="#7a8b3a"/><path d="M44 84 l-5 8 M116 84 l5 8" stroke="#f6e7c8" stroke-width="5" stroke-linecap="round"/></svg>`,
vhs:`<svg viewBox="0 0 160 96"><rect x="18" y="14" width="124" height="70" rx="5" fill="#24150c"/><rect x="28" y="20" width="104" height="14" rx="2" fill="#f6e7c8"/><path d="M28 25h104v2H28z" fill="#c2452d"/><path d="M28 29h104v2H28z" fill="#f2b134"/><rect x="36" y="42" width="88" height="32" rx="4" fill="#5a3a22"/><circle cx="56" cy="58" r="12" fill="#f6e7c8"/><circle cx="104" cy="58" r="12" fill="#f6e7c8"/><circle cx="56" cy="58" r="5" fill="#24150c"/><circle cx="104" cy="58" r="5" fill="#24150c"/><rect x="72" y="50" width="16" height="16" rx="2" fill="#24150c"/></svg>`,
movies:`<svg viewBox="0 0 160 96"><rect x="32" y="38" width="96" height="52" rx="5" fill="#3b2314"/><g transform="rotate(-9 32 34)"><rect x="32" y="18" width="96" height="16" rx="3" fill="#f6e7c8"/><path d="M44 18h14l-10 16H34z M72 18h14l-10 16H62z M100 18h14l-10 16H90z" fill="#3b2314"/></g><circle cx="40" cy="36" r="4" fill="#f2b134"/><path d="M70 50 L96 64 L70 78z" fill="#e8742a"/><rect x="40" y="46" width="14" height="5" rx="2" fill="#f2b134"/><rect x="40" y="55" width="14" height="5" rx="2" fill="#7a8b3a"/><rect x="106" y="77" width="14" height="5" rx="2" fill="#2f7f7a"/></svg>`};

function cover(it){
 const P=['#e8742a','#f2b134','#c2452d','#7a8b3a','#2f7f7a','#8a4b2a','#d9622b','#b5532f'],h=hash(it.title+it.by),v=hash(it.by+it.title)%3,c=P[h%8],c2=h%8===(h>>3)%8?'#f6e7c8':P[(h>>3)%8],c3=['#3b2314','#5a3a22','#2b3a2a'][h%3];
 if(it.cat==='tapes')return `<svg viewBox="0 0 160 100"><rect width="160" height="100" rx="8" fill="#3b2314"/><rect x="10" y="10" width="140" height="54" rx="4" fill="${c2}"/><rect x="10" y="10" width="140" height="14" fill="${c}"/><rect x="40" y="32" width="80" height="24" rx="12" fill="#3b2314"/><circle cx="54" cy="44" r="8" fill="#fff"/><circle cx="106" cy="44" r="8" fill="#fff"/><path d="M40 100 L48 74 H112 L120 100" fill="#6b4a33"/></svg>`;
 if(it.cat==='books')return `<svg viewBox="0 0 66 100"><rect width="66" height="100" fill="${c3}"/><rect width="5" height="100" fill="rgba(0,0,0,.25)"/><rect x="5" y="58" width="61" height="14" fill="${c2}"/>${v?`<circle cx="36" cy="30" r="14" fill="${c}"/>`:`<path d="M14 42 L36 14 L58 42z" fill="${c}"/>`}</svg>`;
 if(it.cat==='games'){let d='';for(let i=0;i<5;i++)for(let j=0;j<3;j++)d+=`<circle cx="${18+i*16}" cy="${48+j*16}" r="${(i+j+v)%3?3:6}" fill="${(i+j)%2?c2:'#fff'}" opacity=".9"/>`;return `<svg viewBox="0 0 100 100"><rect width="100" height="100" fill="${c}"/><rect width="100" height="26" fill="${c3}"/><rect x="0" y="26" width="100" height="3" fill="rgba(255,255,255,.6)"/>${d}</svg>`}
 if(it.cat==='video')return `<svg viewBox="0 0 75 100"><rect width="75" height="100" fill="${c}"/><rect width="75" height="14" fill="#c2452d"/><circle cx="52" cy="62" r="26" fill="${c2}"/><path d="M8 92 L30 40 L46 92z" fill="${c3}"/></svg>`;
 if(it.cat==='movies')return `<svg viewBox="0 0 67 100"><rect width="67" height="100" fill="${c3}"/>${v===0?`<circle cx="33.5" cy="40" r="25" fill="${c}"/><circle cx="33.5" cy="40" r="13" fill="${c2}"/>`:v===1?`<path d="M33.5 8 L67 66 H0z" fill="${c}"/><circle cx="33.5" cy="48" r="11" fill="${c2}"/>`:`<path d="M0 66 L67 10 V34 L0 90z" fill="${c}"/><circle cx="18" cy="24" r="11" fill="${c2}"/>`}<rect y="74" width="67" height="26" fill="#f6e7c8"/><rect x="9" y="81" width="49" height="5" rx="2" fill="${c3}"/><rect x="18" y="90" width="31" height="3" rx="1.5" fill="${c}"/></svg>`;
 let a='';
 if(v===0)for(let i=0;i<5;i++)a+=`<circle cx="50" cy="104" r="${96-i*16}" fill="none" stroke="${P[(h+i)%8]}" stroke-width="9"/>`;
 else if(v===1)for(let i=0;i<6;i++)a+=`<rect x="0" y="${i*17}" width="100" height="9" fill="${i%2?c2:c3}" transform="rotate(-18 50 50)"/>`;
 else a=`<rect x="12" y="12" width="44" height="44" fill="${c2}"/><rect x="44" y="44" width="44" height="44" fill="${c3}"/><circle cx="56" cy="56" r="10" fill="#fff"/>`;
 return `<svg viewBox="0 0 100 100"><rect width="100" height="100" fill="${c}"/>${a}${it.cat==='cds'?'<path d="M0 0 H100 V3 H0z" fill="rgba(255,255,255,.7)"/><rect x="0" y="0" width="7" height="100" fill="rgba(0,0,0,.25)"/>':''}</svg>`;
}

// When a search matches song titles, remember which songs, to show them in results and highlight them in details
let HITS={};
const NOTE='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 2.5v8.2A2.5 2.5 0 1 0 7.5 13V5.6l6-1.4v5A2.5 2.5 0 1 0 15 11.6V1z" fill="currentColor"/></svg>';
const songHit=it=>{const h=HITS[it.id];if(!h||!h.length)return '';const t=h[0];return `<span class="songhit">${NOTE}<span>${esc(t.t)}${t.p?' · '+esc(/^[A-Z]/i.test(t.p)?'Side '+t.p.charAt(0).toUpperCase()+', track '+(t.p.slice(1)||'1'):'track '+t.p):''}${h.length>1?` <em>+${h.length-1} more</em>`:''}</span></span>`};
const timeTxt=it=>(+it.minmin&&+it.minmin<+it.minutes?it.minmin+'–':'')+it.minutes+' min';
function card(it){
 const b=[];if(it.lentTo)b.push(lentTag(it));else if(it.location)b.push(bin(it.location));if(it.cat==='games'||it.cat==='video'){if(it.players)b.push(it.players+' players');if(it.minutes)b.push(timeTxt(it));if(it.weight)b.push(weightLabel(+it.weight));if(it.coop==='yes')b.push('Co-op');if(it.platform)b.push(it.platform)}else{if(it.cat==='movies')b.push(...mvFmts(it.platform));if(it.genre)b.push(it.genre)}
 return `<button class="it" data-c="${esc(it.cat)}" data-id="${esc(it.id)}">${cv(it)}<b>${esc(it.title)}</b><small>${esc(it.by)}${it.year?' · '+esc(it.year):''}</small>${songHit(it)}<span class="badges">${b.map(x=>`<span class="badge${x===lentTag(it)&&it.lentTo?' lentb':''}">${esc(x)}</span>`).join('')}</span></button>`;
}

function row(it){
 const b=[];if(it.lentTo)b.push(lentTag(it));else if(it.location)b.push(bin(it.location));if(it.cat==='games'||it.cat==='video'){if(it.players)b.push(it.players+' players');if(it.minutes)b.push(timeTxt(it));if(it.weight)b.push(weightLabel(+it.weight));if(it.coop==='yes')b.push('Co-op');if(it.platform)b.push(it.platform)}else{if(it.cat==='movies')b.push(...mvFmts(it.platform));if(it.genre)b.push(it.genre)}
 return `<button class="li" data-id="${esc(it.id)}">${cv(it)}<span><b>${esc(it.title)}</b><small>${esc(it.by)}${it.year?' · '+esc(it.year):''}</small>${songHit(it)}<span class="badges">${b.map(x=>`<span class="badge${x===lentTag(it)&&it.lentTo?' lentb':''}">${esc(x)}</span>`).join('')}</span></span><i aria-hidden="true">›</i></button>`;
}
let VIEW='tiles';try{VIEW=localStorage.getItem('hs-view')==='list'?'list':'tiles'}catch(e){}
const vt=()=>`<div class="vt compact" role="group" aria-label="View"><button data-view="tiles" aria-pressed="${VIEW==='tiles'}"><svg viewBox="0 0 16 16"><rect x="1" y="1" width="6" height="6" rx="1" fill="currentColor"/><rect x="9" y="1" width="6" height="6" rx="1" fill="currentColor"/><rect x="1" y="9" width="6" height="6" rx="1" fill="currentColor"/><rect x="9" y="9" width="6" height="6" rx="1" fill="currentColor"/></svg>Tiles</button><button data-view="list" aria-pressed="${VIEW==='list'}"><svg viewBox="0 0 16 16"><rect x="1" y="2" width="14" height="2.5" rx="1" fill="currentColor"/><rect x="1" y="7" width="14" height="2.5" rx="1" fill="currentColor"/><rect x="1" y="12" width="14" height="2.5" rx="1" fill="currentColor"/></svg>List</button></div>`;
const items=a=>VIEW==='list'?`<div class="list">${a.map(row).join('')}</div>`:`<div class="grid">${a.map(card).join('')}</div>`;
// When sorted by a name, drop a letter divider before each new starting letter (A, B, C… and # for numbers).
const fold=v=>String(v||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[æÆ]/g,'ae').replace(/[øØ]/g,'o').replace(/[œŒ]/g,'oe').replace(/ß/g,'ss').replace(/[þÞ]/g,'th').replace(/[ðÐđĐ]/g,'d').replace(/[łŁ]/g,'l').replace(/[ıİ]/g,'i');
// Sort and file by the first real word: skip leading punctuation (…, ", ') and a leading The/A/An.
const nameKey=v=>fold(v).toLowerCase().replace(/^[^a-z0-9]+/,'').replace(/^(the|a|an)\s+/,'').replace(/^[^a-z0-9]+/,'');
const letterOf=v=>{const c=nameKey(v).charAt(0).toUpperCase();return /[A-Z]/.test(c)?c:'#'};
function grouped(a){
 if(VIEW!=='list'||(SORT!=='title'&&SORT!=='by'))return items(a);
 const f=SORT==='by'?'by':'title',mk=VIEW==='list'?row:card;let last=null,html='';
 for(const it of a){const L=letterOf(it[f]);if(L!==last){html+=`<div class="ltr" id="ltr-${L==='#'?'num':L}" role="heading" aria-level="3"><button class="ltrb" data-a="ltrjump" aria-label="${L}. Jump to another letter">${L}</button></div>`;last=L}html+=mk(it)}
 return VIEW==='list'?`<div class="list">${html}</div>`:`<div class="grid">${html}</div>`;
}
/* ---------- movies: one title can be owned several ways, saved in the platform column as "DVD, Apple TV". Every disc counts as DVD: no 4K or Blu-ray ---------- */
const MVPHYS=['DVD','VHS'],MVDIG=['Movies Anywhere','Apple TV','Prime Video','Fandango at Home','YouTube'];
// Words that mean a format, for typed lists ("Jaws DVD") and store listings. The rest of the text is the title.
const MVWORDS=[[/\b4k(\s+ultra\s*hd)?(\s+blu-?\s?ray)?\b|\bultra hd\b|\buhd\b|\bblu-?\s?ray\b|\bdvd\b/ig,'DVD'],[/\bvhs\b/ig,'VHS'],[/\blaser ?disc\b/ig,'LaserDisc'],
 [/\bmovies anywhere\b/ig,'Movies Anywhere'],[/\bapple tv\b\+?|\bitunes\b/ig,'Apple TV'],[/\b(amazon )?prime video\b|\bamazon\s*$/ig,'Prime Video'],[/\bfandango at home\b|\bvudu\b/ig,'Fandango at Home'],[/\byoutube\b|\bgoogle play\b/ig,'YouTube']];
const mvFmts=v=>[...new Set(String(v||'').split(/[,;|]/).map(x=>x.trim()).filter(Boolean).map(x=>/^(4k|uhd|blu-?\s?ray|hd dvd)\b/i.test(x)?'DVD':[...MVPHYS,...MVDIG].find(f=>f.toLowerCase()===x.toLowerCase())||x))];
const mvPhys=f=>/^(dvd|vhs|laserdisc|betamax|umd|film reel)\b/i.test(f);
function mvSplit(line){
 let t=String(line||'');const fm=[];
 for(const [re,f] of MVWORDS)t=t.replace(re,()=>{if(!fm.includes(f))fm.push(f);return ' '});
 if(fm.length)t=t.replace(/[(\[][\s,;+&/-]*[)\]]/g,' ').replace(/(\s+(on|and)|[\s,;:+&/|(\[–-])+$/i,'');
 return {name:t.replace(/\s+/g,' ').trim(),fm:fm.join(', ')};
}
function fmtHTML(v){
 const on=mvFmts(v),known=[...MVPHYS,...MVDIG],ch=f=>`<button type="button" class="chip" data-a="fmt" data-v="${esc(f)}" aria-pressed="${on.includes(f)}">${esc(f)}</button>`;
 return `<div class="fmts" id="fmtbox" role="group" aria-label="How you own it"><p class="f">On DVD or tape <small>tap all you have</small></p><div class="chips">${MVPHYS.map(ch).join('')}</div><p class="f">Digital, bought on</p><div class="chips">${MVDIG.map(ch).join('')}</div><input id="fmt_o" placeholder="Somewhere else? Type it" aria-label="Another format or service" value="${esc(on.filter(f=>!known.includes(f)).join(', '))}"><input type="hidden" id="f_platform" value="${esc(on.join(', '))}"></div>`;
}
const syncFmt=()=>{$('f_platform').value=mvFmts([...document.querySelectorAll('#fmtbox .chip[aria-pressed=true]')].map(b=>b.dataset.v).concat($('fmt_o').value).join(', ')).join(', ')};
function movieChips(k,list){
 // The usual formats always show, even on an empty shelf; ones you typed in yourself join them
 const m=MVSHELF.find(c=>c.k===k),have=[...new Set(list.flatMap(i=>mvFmts(i.platform)))],all=[...MVPHYS,...MVDIG],fs=[...all,...have.filter(f=>!all.includes(f)).sort((a,b)=>a.localeCompare(b))].filter(f=>!m||m.on(f));
 return `<div class="gamefilt shelf mvfilt">${fs.length>1?`<div class="chips"><em>${k==='digital'?'Store':'Format'}</em>${fs.map(f=>fchip('fm',f,f)).join('')}</div>`:''}<div class="chips"><em>Length</em>${fchip('ln','s','Under 90')+fchip('ln','m','90–120')+fchip('ln','l','120+ min')}</div></div>`;
}
let FOPEN=false;
const fchip=(g,val,label)=>`<button class="chip" data-g="${g}" data-v="${esc(val)}" aria-pressed="${F[g]===String(val)}">${esc(label)}</button>`;
function moreFilters(list){
 const n=['wt','co','bin','g'].filter(k=>F[k]).length;
 return `<button class="custom mf" data-a="fopen" aria-expanded="${FOPEN}"><span>More filters${n?` <b class="cnt">${n}</b>`:''}</span><small>Weight, style, bin, kind</small><i aria-hidden="true">${FOPEN?'▴':'▾'}</i></button>`+
 (FOPEN?`<div class="custbox"><div class="gamefilt shelf"><div class="chips"><em>Weight</em>${fchip('wt','Light','Light')+fchip('wt','Medium','Medium')+fchip('wt','Heavy','Heavy')}</div><div class="chips"><em>Style</em>${fchip('co','yes','Co-op')+fchip('co','no','Competitive')}</div></div><div class="bar ctrls">${gameSelects(list)}</div>${n?'<button class="lnk" data-a="fclear">Clear these filters</button>':''}</div>`:'');
}
function gameSelects(list){
 const bs=[...new Set(list.map(i=>String(i.location||'').trim()).filter(Boolean))].sort((a,b)=>a.localeCompare(b,undefined,{numeric:true}));
 const kinds=[...new Set(list.flatMap(i=>tags(i.genre)))].sort((a,b)=>a.localeCompare(b));
 const opt=(v,l,cur)=>`<option value="${esc(v)}"${cur===v?' selected':''}>${esc(l)}</option>`;
 return `<label class="sl"><select id="fbin" aria-label="Bin">${opt('','All bins',F.bin||'')}${opt('__none','Not in a bin',F.bin)}${bs.map(v=>opt(v,/^\d+$/.test(v)?'Bin '+v:v,F.bin)).join('')}</select></label>`+
  (kinds.length?`<label class="sl"><select id="fgenre" aria-label="Kind of game">${opt('','All kinds',F.g||'')}${kinds.map(v=>opt(v,v,F.g)).join('')}</select></label>`:'');
}
function filters(k,list){
 const chip=(g,val,label)=>`<button class="chip" data-g="${g}" data-v="${esc(val)}" aria-pressed="${F[g]===String(val)}">${esc(label)}</button>`;
 if(k==='games'){return `<div class="gamefilt shelf"><div class="chips"><em>Players</em>${['2','3','4','5','6'].map(n=>chip('pl',n,n==='6'?'6+':n)).join('')}</div><div class="chips"><em>Time</em>${chip('tm','s','Under 30')+chip('tm','m','30–60')+chip('tm','l','60+ min')}</div></div>`}
 const vals=[...new Set(list.flatMap(i=>tags(k==='video'?i.platform:i.genre)))].sort((a,b)=>a.localeCompare(b));
 let where='';
 if(k==='books'){const sp=[...new Set(list.map(i=>String(i.location||'').trim()).filter(Boolean))].sort((a,b)=>{const x=spot(a),y=spot(b);return x.c.localeCompare(y.c,undefined,{numeric:true})||x.n-y.n});
  const cs=[...new Set(sp.map(v=>spot(v).c).filter(Boolean))],o=(v,l)=>`<option value="${esc(v)}"${(F.bin||'')===v?' selected':''}>${esc(l)}</option>`;
  const nl=list.filter(i=>i.lentTo).length;if(sp.length||nl)where=`<label class="sl"><select id="fbin" aria-label="Where it sits">${o('','Anywhere')}${nl?o('__lent',`Lent out (${nl})`):''}${o('__none','Not placed yet')}${cs.map(c=>o('case:'+c,c+' · all shelves')+sp.filter(v=>spot(v).c===c&&spot(v).n).map(v=>o(v,'  '+v)).join('')).join('')}${sp.filter(v=>!spot(v).c).map(v=>o(v,v)).join('')}</select></label>`}
 return where+(vals.length||isMvShelf(k)?`<label class="sl"><select id="fgenre" aria-label="${k==='video'?'Platform':'Genre'}"><option value="">${k==='video'?'All platforms':'All genres'}</option>${vals.map(v=>`<option value="${esc(v)}"${F.g===v?' selected':''}>${esc(v)}</option>`).join('')}</select></label>`:'');
}
// "Pop, disco" and "pop / Disco" both become the genres "Pop" and "Disco"
const tc=v=>v.toLowerCase().replace(/(^|[\s\-&(])([a-z])/g,(m,a,b)=>a+b.toUpperCase()).replace(/\b(And|Of|The|N)\b/g,w=>w.toLowerCase()).replace(/^./,c=>c.toUpperCase());
const tags=v=>String(v||'').split(/\s*[,;\/|]\s*/).map(x=>x.trim()).filter(Boolean).map(tc);
// Each shelf remembers its own sort. Until you change it: music by artist, everything else by title.
let SORT='title';
const sortDefault=k=>['records','cds','tapes'].includes(k)?'by':'title';
function sortFor(k){try{return localStorage.getItem('hs-sort-'+k)||sortDefault(k)}catch(e){return sortDefault(k)}}
const sortKey=v=>nameKey(v);
function sortSel(k){
 const by=C(k).by;
 return `<label class="sl"><select id="fsort" aria-label="Sort">${[['title','Title'],['by',by],['year','Year'],...(k==='books'?[['where','Where it sits']]:[]),['recent','Newest added']].map(([v,l])=>`<option value="${v}"${SORT===v?' selected':''}>Sort: ${l}</option>`).join('')}</select></label>`;
}
function sorted(a){
 const t=(x,y)=>sortKey(x.title).localeCompare(sortKey(y.title));
 return a.slice().sort(SORT==='by'?(x,y)=>sortKey(x.by).localeCompare(sortKey(y.by))||(+x.year||0)-(+y.year||0)||t(x,y)
  :SORT==='year'?(x,y)=>(+x.year||9999)-(+y.year||9999)||t(x,y)
  :SORT==='where'?(x,y)=>{const a=spot(x.location),b=spot(y.location);return (!a.c&&!a.n)-(!b.c&&!b.n)||a.c.localeCompare(b.c,undefined,{numeric:true})||(a.n||99)-(b.n||99)||t(x,y)}
  :SORT==='recent'?(x,y)=>String(y.created||'').localeCompare(String(x.created||''))
  :t);
}
function pass(it){
 if(F.bin==='__lent'){if(!it.lentTo)return false}
 else if(F.bin&&F.bin.startsWith('case:')){if(spot(it.location).c!==F.bin.slice(5))return false}
 else if(F.bin&&(F.bin==='__none'?!!String(it.location||'').trim():String(it.location)!==F.bin))return false;
 if(F.g&&!tags(it.cat==='video'?it.platform:it.genre).includes(F.g))return false;
 if(F.fm&&!mvFmts(it.platform).includes(F.fm))return false;
 if(F.ln){const m=+it.minutes||0;if(!m||(F.ln==='s'?m>=90:F.ln==='m'?m<90||m>120:m<=120))return false}
 if(F.pl){const r=range(it.players),n=+F.pl;if(!r||(n<6?(n<r[0]||n>r[1]):r[1]<6))return false}
 if(F.wt&&weightLabel(+it.weight)!==F.wt)return false;
 if(F.co&&it.coop!==F.co)return false;
 if(F.tm){const m=+it.minutes||0,lo=+it.minmin||m;if(F.tm==='s'&&lo&&lo<30)return true;if(F.tm==='s'&&!(m&&m<30))return false;if(F.tm==='m'&&!(m>=30&&m<=60))return false;if(F.tm==='l'&&!(m>60))return false}
 return true;
}

const FIELDS=['cat','title','by','year','pages','genre','platform','players','minutes','desc','rules','cover','barcode','location','tracks','dgid','minmin','weight','best','coop','age','bggid'];
const FS={
 music:[['title','Album title'],['by','Artist'],['year','Year','n'],['genre','Genre','','Rock, jazz, soul…'],['desc','About this album','t']],
 books:[['title','Book title'],['by','Author'],['year','Year published','n'],['pages','Pages','n'],['genre','Genre','','Sci-fi, memoir…'],['desc','What it is about','t']],
 games:[['title','Game name'],['by','Publisher'],['players','Players','','2-4'],['best','Best with','','3'],['minmin','Shortest play (min)','n','30'],['minutes','Longest play (min)','n','60'],['weight','Complexity (1–5)','','2.3'],['coop','Co-op?','s'],['age','Ages','n','10'],['location','Clear bin #','','Blank if in its own box'],['genre','Kind of game','','Strategy, party, family…'],['year','Year','n'],['desc','What the game is','t'],['rules','How to play','t']],
 video:[['title','Game name'],['platform','Platform','','Switch, PS5…'],['players','Players','','1-4'],['genre','Genre','','Racing, RPG…'],['by','Studio'],['year','Year','n'],['desc','What the game is','t']],
 movies:[['title','Movie title'],['platform','','f'],['by','Director'],['year','Year','n'],['genre','Genre','','Comedy, sci-fi…'],['minutes','Length (min)','n','120'],['desc','What it is about','t']]};
const fsFor=c=>FS[['records','cds','tapes'].includes(c)?'music':c]||FS.music;
const GAME_MAIN=['title','players','location'];
function fieldsHTML(cat,p){
 const v=f=>esc(p[f]??''),short=fsFor(cat).filter(x=>x[2]!=='t'),long=fsFor(cat).filter(x=>x[2]==='t');
 const sel=f=>`<select id="f_${f}">${[['','—'],['yes','Co-op'],['no','Competitive']].map(([a,l])=>`<option value="${a}"${String(p[f]||'')===a?' selected':''}>${l}</option>`).join('')}</select>`;
 const inp=([f,l,t,ph])=>t==='f'?fmtHTML(p[f]):`<div${f==='title'?' style="grid-column:1/-1"':''}><label class="f" for="f_${f}">${l}</label>${t==='s'?sel(f):`<input id="f_${f}"${t==='n'?' inputmode="numeric"':f==='weight'?' inputmode="decimal"':''}${ph?` placeholder="${esc(ph)}"`:''} value="${v(f)}">`}</div>`;
 const ta=([f,l])=>`<label class="f" for="f_${f}">${l}</label><textarea id="f_${f}" rows="3">${v(f)}</textarea>`;
 if(cat==='games'){
  const main=GAME_MAIN.map(f=>short.find(x=>x[0]===f)).filter(Boolean),rest=short.filter(x=>!GAME_MAIN.includes(x[0]));
  return `<div class="two">${main.map(inp).join('')}</div><details class="more"><summary>More details <small>filled in from BoardGameGeek</small></summary><div class="two">${rest.map(inp).join('')}</div>${long.map(ta).join('')}</details>`;
 }
 return `<div class="two">${short.map(inp).join('')}${cat==='books'?whereHTML(p):''}</div>`+long.map(ta).join('');
}

const bin=v=>/^\d+$/.test(String(v).trim())?'Bin '+String(v).trim():String(v);
// Books: where it sits, saved as "Bookcase · Shelf 2" (shelves counted from the top)
const spot=v=>{const m=String(v||'').trim().match(/^(.*?)\s*(?:·\s*)?Shelf\s*(\d+)$/i);return m?{c:m[1].trim(),n:+m[2]}:{c:String(v||'').trim(),n:0}};
const spotTxt=(c,n)=>[c.trim(),n?'Shelf '+n:''].filter(Boolean).join(' · ');
// Bookcase picker: a plain list of the bookcases you already use, plus "New bookcase…" which opens a text box.
// The text box keeps the id the rest of the app reads.
function bkcPick(id,val){
 const list=bookcases(),has=!val||list.includes(val);if(!has)list.push(val);
 return `<select id="${id}_s" data-bkc="${id}" aria-label="Bookcase"><option value="">—</option>${list.map(c=>`<option value="${esc(c)}"${c===val?' selected':''}>${esc(c)}</option>`).join('')}<option value="__new">New bookcase…</option></select><input id="${id}" class="bkcnew" placeholder="Name it, like Left" value="${esc(val||'')}" hidden>`;
}
const bookcases=()=>[...new Set(D.filter(i=>i.cat==='books').map(i=>spot(i.location).c).filter(Boolean))].sort((a,b)=>a.localeCompare(b,undefined,{numeric:true}));
function whereHTML(p){const s=spot(p.location);
 return `<div><label class="f" for="f_bkc_s">Bookcase</label>${bkcPick('f_bkc',s.c)}</div>
 <div><label class="f" for="f_bks">Shelf (1 = top)</label><select id="f_bks">${['',1,2,3,4,5,6,7,8].map(n=>`<option value="${n}"${s.n===n||(!n&&!s.n)?' selected':''}>${n||'—'}</option>`).join('')}</select></div>
 <input type="hidden" id="f_location" value="${esc(p.location||'')}">`}
const syncSpot=()=>{if($('f_location')&&$('f_bkc'))$('f_location').value=spotTxt($('f_bkc').value,+$('f_bks').value)};
const cv=it=>`<span class="cv">${cover(it)}${it.cover&&/^https:\/\//.test(it.cover)?`<img src="${esc(it.cover)}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()">`:''}</span>`;
const CFG=window.HS_CONFIG||{},DEMO=!CFG.url||!CFG.key||/YOUR_/.test(CFG.url+CFG.key);
let D=[],F={},sb=null,USER=null,QR=null;

/* ---------- data ---------- */
const parseTracks=v=>{if(Array.isArray(v))return v.length?v:null;try{const a=JSON.parse(v||'null');return Array.isArray(a)&&a.length?a:null}catch(e){return null}};
let BGGCOL=false,LENTCOL=false,LOGCOL=false;
// Loan log: [{to,out,back}] newest last; a CSV import brings it back as text
const loanList=v=>{if(Array.isArray(v))return v;try{const a=JSON.parse(v||'null');return Array.isArray(a)?a:[]}catch(e){return []}};
/* ---------- lending books ---------- */
const lentTag=it=>USER||DEMO?'Lent to '+it.lentTo:'On loan';
function lentWhen(d){if(!d)return '';const t=new Date(d+'T12:00:00'),days=Math.round((Date.now()-t)/864e5);
 return t.toLocaleDateString(undefined,{month:'short',day:'numeric',year:'numeric'})+(days<1?' (today)':days===1?' (yesterday)':` (${days} days ago)`)}
function lendBox(it){
 if(it.cat!=='books')return '';
 if(it.lentTo)return `<div class="lendbox"><b>${esc(lentTag(it))}</b>${USER||DEMO?`<span>${esc(lentWhen(it.lentOn))}</span><button class="btn" data-a="lendback" data-lid="${esc(it.id)}">Mark as returned</button>`:''}</div>`;
 return (USER||DEMO)&&it.id&&(LENTCOL||DEMO)?`<div class="row"><button class="btn lendbtn" data-a="lend" data-lid="${esc(it.id)}" style="flex:1">Lend this book</button></div>`:'';
}
const shortD=d=>d?new Date(d+'T12:00:00').toLocaleDateString(undefined,{month:'short',day:'numeric',year:'numeric'}):'?';
function loanLog(it){
 const log=loanList(it.loans);if(it.cat!=='books'||!(USER||DEMO)||!log.length)return '';
 return `<details class="tracks loanlog"><summary>Loan history (${log.length})</summary><ul>${[...log].reverse().map(x=>{const days=x.out&&x.back?Math.round((new Date(x.back)-new Date(x.out))/864e5):null;
  return `<li><b>${esc(x.to)}</b><span>${shortD(x.out)} → ${x.back?shortD(x.back)+(days!=null?` · ${days} ${days===1?'day':'days'}`:''):'still out'}</span></li>`}).join('')}</ul></details>`;
}
function returnForm(it){
 const today=new Date().toLocaleDateString('en-CA');
 sheet(`<div class="hd"><h2 style="flex:1">Returned?</h2><button class="x" data-a="close" aria-label="Close">&times;</button></div>
 <p class="meta" style="margin:0 0 8px">“${esc(it.title)}” was lent to ${esc(it.lentTo)} on ${shortD(it.lentOn)}.</p>
 <label class="f" for="rt_on">Returned on</label><input id="rt_on" type="date" value="${today}" min="${esc(it.lentOn||'')}" max="${today}">
 <div class="status" id="st"></div>
 <div class="row"><button class="btn" data-a="open" data-id="${esc(it.id)}">Cancel</button><button class="btn pri" data-a="returnsave" data-lid="${esc(it.id)}" style="flex:1">Mark as returned</button></div>`);
}
function lendForm(it){
 const past=[...new Set(D.filter(i=>i.lentTo).map(i=>i.lentTo))].sort(),today=new Date().toLocaleDateString('en-CA');
 sheet(`<div class="hd"><h2 style="flex:1">Lend “${esc(it.title)}”</h2><button class="x" data-a="close" aria-label="Close">&times;</button></div>
 <label class="f" for="ln_who">Who has it?</label><input id="ln_who" placeholder="Name" autocomplete="off">
 ${past.length?`<div class="chips lnpast">${past.map(n=>`<button class="chip" data-a="lnname" data-n="${esc(n)}">${esc(n)}</button>`).join('')}</div>`:''}
 <label class="f" for="ln_on">When</label><input id="ln_on" type="date" value="${today}" max="${today}">
 <div class="status" id="st"></div>
 <div class="row"><button class="btn" data-a="open" data-id="${esc(it.id)}">Cancel</button><button class="btn pri" data-a="lendsave" data-lid="${esc(it.id)}" style="flex:1">Lend it</button></div>`);
 $('ln_who').focus();
}
async function setLent(it,who,on){
 // Lending adds a line to the log; returning fills in that line's return date
 const log=loanList(it.loans).map(x=>Object.assign({},x));
 if(who)log.push({to:who,out:on});
 else{let open=[...log].reverse().find(x=>!x.back);if(!open&&it.lentTo){open={to:it.lentTo,out:it.lentOn||''};log.push(open)}if(open)open.back=on}
 const row={lent_to:who||null,lent_on:who?on:null};if(LOGCOL)row.loan_log=log.length?log:null;
 if(!DEMO){const {error}=await sb.from('items').update(row).eq('id',it.id);if(error){const st=$('st');if(st)st.textContent='Could not save: '+error.message;return false}}
 it.lentTo=who||'';it.lentOn=who?on:'';it.loans=log;render();return true;
}
// Rules tab for board games: the short summary plus links to written rules and how-to-play videos
function rulesBox(it){
 if(it.cat!=='games')return it.rules?`<details class="tracks howto"><summary>How to play</summary><p>${esc(it.rules)}</p></details>`:'';
 const q=encodeURIComponent(it.title),L=(h,t,s)=>`<a class="rlink" href="${h}" target="_blank" rel="noopener"><b>${t}</b><small>${s}</small></a>`;
 return `<details class="tracks howto rules"><summary>Rules</summary>
 ${it.rules?`<p>${esc(it.rules)}</p>`:(USER||DEMO)&&it.id?`<div class="rsum" id="rsum"><p class="meta" style="margin:0 0 8px">No summary yet.</p><button class="btn" data-a="rulesum" data-rid="${esc(it.id)}">Find a summary</button></div>`:'<p class="meta">No summary yet.</p>'}
 <div class="rlinks">
 ${L(`https://www.google.com/search?q=${encodeURIComponent('"'+it.title+'" board game rules pdf')}`,'Find written rules','Search the web for a rulebook PDF')}
 ${L(`https://www.youtube.com/results?search_query=${encodeURIComponent(it.title+' board game how to play')}`,'Watch how to play','How-to-play videos on YouTube')}
 </div></details>`;
}
const toRow=o=>({cat:o.cat,title:o.title,creator:o.by||'',year:+o.year||null,genre:o.genre||null,platform:o.platform||null,players:o.players||null,minutes:+o.minutes||null,descr:o.desc||null,rules:o.rules||null,cover_url:o.cover||null,barcode:o.barcode||null,location:o.location||null,pages:+o.pages||null,tracks:parseTracks(o.tracks),discogs_id:+o.dgid||null,min_minutes:+o.minmin||null,weight:+o.weight||null,best_players:o.best||null,coop:o.coop==='yes'?true:o.coop==='no'?false:null,min_age:+o.age||null,...(BGGCOL?{bgg_id:o.bggid?String(o.bggid):null}:{}),...(LENTCOL&&'lentTo' in o?{lent_to:o.lentTo||null,lent_on:o.lentOn||null}:{}),...(LOGCOL&&'loans' in o?{loan_log:loanList(o.loans).length?loanList(o.loans):null}:{})});
const fromRow=r=>({id:r.id,cat:r.cat,title:r.title,by:r.creator||'',year:r.year||'',genre:r.genre||'',platform:r.platform||'',players:r.players||'',minutes:r.minutes||'',desc:r.descr||'',rules:r.rules||'',cover:r.cover_url||'',barcode:r.barcode||'',location:r.location||'',pages:r.pages||'',tracks:Array.isArray(r.tracks)?r.tracks:[],dgid:r.discogs_id||'',minmin:r.min_minutes||'',weight:r.weight||'',best:r.best_players||'',coop:r.coop===true?'yes':r.coop===false?'no':'',age:r.min_age||'',bggid:r.bgg_id||'',lentTo:r.lent_to||'',lentOn:r.lent_on||'',loans:loanList(r.loan_log),created:r.created_at||''});
async function load(){
 if(DEMO){D=(window.HS_SEED||[]).slice();render();return}
 if(!sb){try{D=JSON.parse(localStorage.getItem('hs-cache')||'[]')}catch(e){D=[]}render();return}
 const {data,error}=await sb.from('items').select('*').order('title');
 if(error){toast('Could not load the shelf: '+error.message);return}
 // Only send the BoardGameGeek ID once its column exists in the database
 BGGCOL=!data.length||'bgg_id' in data[0];LENTCOL=!data.length||'lent_to' in data[0];LOGCOL=!data.length||'loan_log' in data[0];D=data.map(fromRow);try{localStorage.setItem('hs-cache',JSON.stringify(D))}catch(e){}render();
}

/* ---------- settings (shared by everyone, changed by signed-in owners) ---------- */
// Shelves left off the home page. Hiding never touches the items: search, links, quizzes and the jukebox still find them.
// HSAVED is what the database last confirmed; SETDB is false until its settings table exists, and then every shelf shows.
const hidList=v=>Array.isArray(v)?v.filter(k=>SHELVES.some(c=>c.k===k)):[];
let HIDDEN=[],HSAVED=[],SETDB=null,HPEND=0,HSEQ=0,HQ=Promise.resolve(),SETCH=null;
try{HIDDEN=HSAVED=hidList(JSON.parse(localStorage.getItem('hs-hidden')||'[]'))}catch(e){}
function keepHidden(v){HIDDEN=HSAVED=v;try{localStorage.setItem('hs-hidden',JSON.stringify(v))}catch(e){}}
async function loadSettings(){
 if(!sb)return;const seq=HSEQ;
 const {data,error}=await sb.from('settings').select('value').eq('key','hidden_shelves').maybeSingle();
 if(HPEND||seq!==HSEQ)return; // a switch was tapped meanwhile, and its save wins
 if(error){if(/^(PGRST205|42P01)$/.test(error.code)){SETDB=false;keepHidden([]);render()}return} // offline: keep the last known choice
 SETDB=true;keepHidden(hidList(data&&data.value));render();
 // Its own channel, opened only once the table exists, so a missing table can't stop the items' live sync
 if(!SETCH)SETCH=sb.channel('settings').on('postgres_changes',{event:'*',schema:'public',table:'settings'},()=>loadSettings()).subscribe();
}
function setShelf(k,on){
 const v=SHELVES.map(c=>c.k).filter(x=>x===k?!on:HIDDEN.includes(x));HIDDEN=v;HSEQ++;render();
 if(DEMO)return;
 HPEND++;
 // One save at a time, so quick taps land in order
 HQ=HQ.then(()=>sb.from('settings').upsert({key:'hidden_shelves',value:v})).then(({error})=>{if(error)throw error;HSAVED=v})
  .catch(e=>toast('Could not save: '+e.message,4000)).then(()=>{if(--HPEND)return;keepHidden(HSAVED);render();loadSettings()});
}
function settingsHTML(){
 if(!USER&&!DEMO)return `<div class="empty"><p>Sign in to choose which shelves show on the home page.</p><button class="btn pri" data-a="signin">Owner sign in</button></div>`;
 const off=!DEMO&&!SETDB;
 return `<section class="setbox"><h2>Shelves on the home page</h2><p class="meta">This changes the home page for everyone. Hiding a shelf keeps everything in it, and search still finds it.</p>${SETDB===false&&!DEMO?'<p class="setnote">These switches need a one-time database update in Supabase first. Until then, every shelf shows.</p>':''}
 <div class="setlist">${SHELVES.map(c=>{const on=!HIDDEN.includes(c.k),n=D.filter(i=>onShelf(i,c.k)).length;return `<button class="setrow" role="switch" aria-checked="${on}" data-a="shelfsw" data-v="${c.k}"${off?' disabled':''}><span class="setic" style="background:${c.bg}" aria-hidden="true">${ICON[c.k]}</span><span class="setn"><b>${esc(c.n)}</b><small>${n} ${n===1?'item':'items'}</small></span><span class="sw" aria-hidden="true"></span></button>`}).join('')}</div></section>`;
}

/* ---------- views ---------- */
const setTitle=(t,count)=>{$('ttl').innerHTML=esc(t)+(count!=null?`<span class="hcount">${esc(count)}</span>`:'')};
// Inside a shelf the heading becomes a compact band in the shelf's own colour and icon, like its home tile
function shelfBand(c){
 const b=document.body;if(!c){delete b.dataset.shelf;return}
 b.dataset.shelf=c.k||'plain';const r=$('hrow');r.style.setProperty('--sbg',c.bg||'');r.style.setProperty('--sfg',c.fg||'');
 if(c.k&&ICON[c.k])$('ttl').innerHTML=`<span class="bicon">${ICON[c.k]}</span><span class="btxt">${esc(c.n)}</span>`;
}
const setVT=()=>{};
function render(){
 const k=(location.hash||'').slice(1),cat=ALLSH.find(c=>c.k===k),q=$('q').value.trim().toLowerCase(),main=$('main');
 $('back').hidden=!cat&&!q&&k!=='settings';
 document.body.classList.toggle('picking',k==='pick');
 if(k==='pick'){$('q').value='';if(!SPIN)renderPick();return}
 HITS={};
 if(q){D.forEach(i=>{const h=(i.tracks||[]).filter(t=>String(t.t||'').toLowerCase().includes(q));if(h.length)HITS[i.id]=h});const r=D.filter(i=>[i.title,i.by,i.genre,i.platform,i.location&&bin(i.location),...(i.tracks||[]).map(t=>t.t)].join(' ').toLowerCase().includes(q));setTitle('Search');shelfBand({n:'Search'});$('sub').textContent=r.length+' found';$('q').placeholder='Search everything';main.innerHTML=(r.length?items(r):`<div class="empty">${masc('empty')}<p>Nothing matches that yet.</p></div>`);return}
 if(k==='settings'){
  const f=document.activeElement,fv=f&&f.dataset.a==='shelfsw'?f.dataset.v:'';
  $('fab').hidden=true;setTitle('Settings');shelfBand({n:'Settings'});$('sub').textContent='';$('q').placeholder='Search everything';main.innerHTML=settingsHTML();
  if(fv){const b=main.querySelector(`[data-a=shelfsw][data-v=${fv}]`);if(b)b.focus({preventScroll:true})}
  return;
 }
 if(!cat){
  const home=SHELVES.filter(c=>!HIDDEN.includes(c.k));
  $('fab').hidden=true;setVT(false);shelfBand(null);$('q').placeholder='Search everything';$('ttl').textContent='Home Shelf';$('sub').textContent=D.length+(D.length===1?' thing':' things')+' on the shelves';
  main.innerHTML=`${home.length?'':`<p class="note">Every shelf is hidden.${USER||DEMO?' Tap Settings below to show some.':''}</p>`}<div class="tiles">${home.map(c=>{const n=D.filter(i=>onShelf(i,c.k)).length;return `<button class="tile" data-k="${c.k}" style="background:${c.bg};color:${c.fg}">${ICON[c.k]}<b>${c.n}</b><span>${n} ${n===1?'item':'items'}</span></button>`}).join('')}</div><div class="shgrid hometools" role="group" aria-label="More to do"><button class="shb" data-k="pick" aria-label="Spin the jukebox">${ICON.pick}<span>Spin</span></button><button class="shb" data-a="quiz" aria-label="Learn your shelves"><svg viewBox="0 0 110 66" aria-hidden="true"><rect x="20" y="10" width="44" height="50" rx="6" fill="#2b4f57" stroke="#f3b23a" stroke-width="5" transform="rotate(-10 42 35)"/><rect x="46" y="8" width="44" height="50" rx="6" fill="#f6e7c8" stroke="#e8742a" stroke-width="5" transform="rotate(8 68 33)"/><path d="M62 26q6-8 13-2t-4 12v4" fill="none" stroke="#3b2314" stroke-width="5" stroke-linecap="round" transform="rotate(8 68 33)"/><circle cx="71" cy="49" r="3" fill="#3b2314" transform="rotate(8 68 33)"/></svg><span>Learn</span></button><button class="shb" data-a="lookup" aria-label="Look something up"><svg viewBox="0 0 110 66" aria-hidden="true"><path d="M70 46l22 17" stroke="#e8742a" stroke-width="13" stroke-linecap="round"/><circle cx="50" cy="29" r="26" fill="#2b4f57" stroke="#f3b23a" stroke-width="8"/><path d="M36 24a15 15 0 0 1 13-10" fill="none" stroke="#f6e7c8" stroke-width="6" stroke-linecap="round"/></svg><span>Look up</span></button></div>${DEMO?'<p class="note">Preview with sample items. Add your Supabase details to config.js to make it yours.</p>':''}`;
  return;
 }
 $('fab').hidden=!(USER||DEMO);
 SORT=sortFor(k);
 const list=D.filter(i=>onShelf(i,k)),shown=sorted(list.filter(pass));
 setTitle(cat.n);shelfBand(cat);$('sub').textContent='';const NOUN={records:['record','records'],cds:['CD','CDs'],tapes:['cassette','cassettes'],books:['book','books'],games:['board game','board games'],video:['video game','video games'],movies:['movie','movies']}[isMvShelf(k)?'movies':k],what=NOUN[list.length===1?0:1];$('q').placeholder=shown.length===list.length?`Search ${list.length} ${what}`:`Search ${shown.length} of ${list.length} ${what}`;
 main.innerHTML=(k==='games'?filters(k,list)+`<div class="bar ctrls srow">${sortSel(k)}${vt()}</div>`+moreFilters(list):(isMvShelf(k)?movieChips(k,list):'')+`<div class="bar ctrls srow">${filters(k,list)}${sortSel(k)}${vt()}</div>`)+(shown.length?grouped(shown):`<div class="empty">${masc('empty')}<p>${list.length?'Nothing fits those filters.':USER?'Empty shelf. Tap + Add to start it.':'Nothing on this shelf yet.'}</p></div>`);
}
// Mascots: the hedgehog and the dachshund, only at a few moments
const masc=(n,cls)=>`<img class="masc ${cls||''}" src="img/m-${n}.webp" alt="" aria-hidden="true">`;
let REVT=null,VSTK=null;
function sheet(html){clearInterval(REVT);clearInterval(VSTK);$('layer').innerHTML=`<div class="scrim" id="scrim"><div class="sheet" role="dialog" aria-modal="true">${html}</div></div>`}
function close(){clearInterval(REVT);clearInterval(VSTK);stopScan();$('layer').innerHTML=''}
function toast(t,ms){const d=document.createElement('div');d.className='toast';d.textContent=t;document.body.appendChild(d);setTimeout(()=>d.remove(),ms||2600)}

function tracklistHTML(it){
 const tr=Array.isArray(it.tracks)?it.tracks:[];if(!tr.length)return '';
 const sides=/^[A-Z]/i.test(tr[0].p||'');let last=null,html='';
 for(const t of tr){const side=sides?String(t.p||'').charAt(0).toUpperCase():'';if(sides&&side!==last){html+=`<li class="side">Side ${esc(side)}</li>`;last=side}
  const hit=(HITS[it.id]||[]).some(h=>h.t===t.t&&h.p===t.p);
  html+=`<li${hit?' class="hit"':''}><span class="tp">${esc(t.p||'')}</span><span class="tt">${esc(t.t)}</span><span class="td">${esc(t.d||'')}</span></li>`}
 return `<details class="tracks"${HITS[it.id]?' open':''}><summary>Tracklist · ${tr.length} ${tr.length===1?'song':'songs'}</summary><ol>${html}</ol></details>`;
}
function detail(id){
 const it=D.find(i=>i.id===id);if(!it)return;
 sheet(infoHTML(it,USER||DEMO?`<div class="row"><button class="btn" data-a="edit" data-id="${esc(it.id)}">Edit</button><button class="btn" data-a="del" data-id="${esc(it.id)}">Remove</button></div>`:''));
 const h=document.querySelector('.tracks li.hit');if(h)setTimeout(()=>h.scrollIntoView({block:'center',behavior:'smooth'}),150);
}
function infoHTML(it,actions){
 const facts=[it.year,it.pages&&it.pages+' pages',it.genre,...(it.cat==='movies'?mvFmts(it.platform):[it.platform]),it.players&&it.players+' players'+(it.best&&it.best!==it.players?' · best with '+it.best:''),it.minutes&&timeTxt(it),it.weight&&weightLabel(+it.weight)+' ('+it.weight+'/5)',it.coop==='yes'?'Co-op':it.coop==='no'&&it.cat==='games'?'Competitive':'',it.age&&'Ages '+it.age+'+'].filter(Boolean);
 
 return `<div class="hd">${cv(it)}<div style="flex:1"><h2>${esc(it.title)}</h2><div class="meta">${esc(it.by)}</div><div class="badges" style="margin-top:8px">${facts.map(f=>`<span class="badge">${esc(f)}</span>`).join('')}</div></div><button class="x" data-a="close" aria-label="Close">&times;</button></div>
 ${lendBox(it)}${loanLog(it)}
 ${it.location?`<div class="binbig">${/^\d+$/.test(String(it.location).trim())?`Clear bin <b>${esc(String(it.location).trim())}</b>`:`Kept in <b>${esc(it.location)}</b>`}</div>`:''}
 ${it.desc?`<h3>About</h3><p style="margin:0">${esc(it.desc)}</p>`:''}
 ${tracklistHTML(it)}
 ${rulesBox(it)}
 ${actions||''}`;
}

/* ---------- Learn your shelves: Learn (flashcards) and Solo (quiz) ---------- */
// Question kinds per shelf. ask(it) is the prompt, ans(it) the answer, ok(it) says whether this item can be asked that way.
const hasCover=it=>/^(https?:|data:)/.test(String(it.cover||''));
const firstSong=it=>{const t=parseTracks(it.tracks)||[];return t.length?t[Math.floor(Math.random()*t.length)].t:''};
const blankOut=(txt,title)=>{let t=String(txt||'');for(const w of String(title||'').split(/[^\p{L}\p{N}']+/u).filter(w=>w.length>2))t=t.replace(new RegExp('\\b'+w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\b','gi'),'____');return t.length>240?t.slice(0,240).replace(/\s+\S*$/,'')+'…':t};
const QK={
 bt:{label:'Title → author',ask:it=>({pre:'Who wrote',big:it.title}),ans:it=>it.by,ok:it=>!!it.by},
 ab:{label:'Author → title',ask:it=>({pre:'Name a book by',big:it.by}),ans:it=>it.title,ok:it=>!!it.by,multi:'by'},
 sa:{label:'Song → album',ask:it=>({pre:'Which album has the song',big:'“'+firstSong(it)+'”'}),ans:it=>it.title,ok:it=>!!(parseTracks(it.tracks)||[]).length},
 al:{label:'Album → artist',ask:it=>({pre:'Who made',big:it.title}),ans:it=>it.by,ok:it=>!!it.by},
 cv:{label:'Cover → name',ask:it=>({pre:'What is this?',img:it}),ans:it=>it.title,ok:hasCover},
 gd:{label:'About → game',ask:it=>({pre:'Which game is this?',txt:blankOut(it.desc,it.title)}),ans:it=>it.title,ok:it=>String(it.desc||'').length>40},
 vp:{label:'Game → system',ask:it=>({pre:'What system is this on?',big:it.title}),ans:it=>tags(it.platform)[0]||'',ok:it=>!!it.platform},
 dr:{label:'Movie → director',ask:it=>({pre:'Who directed',big:it.title}),ans:it=>it.by,ok:it=>!!it.by},
 md:{label:'About → movie',ask:it=>({pre:'Which movie is this?',txt:blankOut(it.desc,it.title)}),ans:it=>it.title,ok:it=>String(it.desc||'').length>40}
};
const QSHELF=[['books','Books',['bt','ab','cv']],['music','Music',['sa','al','cv']],['games','Board games',['gd','cv']],['video','Video games',['cv','vp']],['movies','Movies',['dr','md','cv']]];
let QZ={mode:'learn',shelf:'books',kinds:['bt'],answer:'mc',g:'',len:'10'};
try{Object.assign(QZ,JSON.parse(localStorage.getItem('hs-quiz')||'{}'))}catch(e){}
const qzSave=()=>{try{localStorage.setItem('hs-quiz',JSON.stringify(QZ))}catch(e){}};
const qzItems=()=>D.filter(i=>QZ.shelf==='music'?isMusic(i.cat):i.cat===QZ.shelf).filter(i=>!QZ.g||tags(QZ.shelf==='video'?i.platform:i.genre).includes(QZ.g));
const QICON={books:'books',music:'records',games:'games',video:'video',movies:'movies'};
const qShelfItems=k=>D.filter(i=>k==='music'?isMusic(i.cat):i.cat===k);
// A tiny example question from your own shelf, so each choice is obvious
function qExample(k){const it=qShelfItems(QZ.shelf).find(i=>QK[k].ok(i));if(!it)return '';const q=QK[k].ask(it);
 return q.big?`${q.pre} ${q.big}${/[?”]$/.test(q.big)?'':'?'}`:q.img?'Name it from its cover':q.txt?'Name it from its description':q.pre}
function quizSetup(){
 const sh=QSHELF.find(x=>x[0]===QZ.shelf)||QSHELF[0];QZ.kinds=QZ.kinds.filter(k=>sh[2].includes(k));if(!QZ.kinds.length)QZ.kinds=[sh[2][0]];
 const all=qShelfItems(QZ.shelf),gs=[...new Set(all.flatMap(i=>tags(QZ.shelf==='video'?i.platform:i.genre)))].sort();
 if(QZ.g&&!gs.includes(QZ.g))QZ.g='';
 const n=qzItems().filter(i=>QZ.kinds.some(k=>QK[k].ok(i))).length,unit=QZ.mode==='learn'?'card':'question',pl=m=>m+' '+unit+(m===1?'':'s');
 const seg=(a,opts,cur)=>`<div class="qtabs q${opts.length}" role="group">${opts.map(([v,l])=>`<button data-a="${a}" data-v="${v}" aria-pressed="${cur===v}">${esc(l)}</button>`).join('')}</div>`;
 const html=`<div id="qzsetup"><div class="hd qzhd"><img class="qzperch" src="img/m-perch.webp" alt="" aria-hidden="true"><h2 style="flex:1">Learn your shelves</h2><button class="x" data-a="close" aria-label="Close">&times;</button></div>
 ${seg('qzmode',[['learn','Learn'],['solo','Solo'],['vs','VS']],QZ.mode)}
 <p class="meta qzsub">${QZ.mode==='learn'?'Flip through cards at your own pace. No score.':QZ.mode==='vs'?'Two players take turns on one phone. A right answer scores 50 to 100: the faster, the more.':'Answer as many as you can. Keeps score and your streak.'}</p>${QZ.mode==='vs'?`<div class="vsnames"><label class="vsn"><img src="img/m-vs-dog.webp" alt="" aria-hidden="true"><input id="qz_p1" value="${esc(QZ.p1||'')}" placeholder="Player 1" aria-label="Player 1 name" maxlength="16"></label><b class="vsx" aria-hidden="true">VS</b><label class="vsn"><img src="img/m-vs-hog.webp" alt="" aria-hidden="true"><input id="qz_p2" value="${esc(QZ.p2||'')}" placeholder="Player 2" aria-label="Player 2 name" maxlength="16"></label></div>`:''}
 <p class="qzl">Shelf</p>
 <div class="shgrid q5">${QSHELF.map(([k,l])=>{const c=qShelfItems(k).length;return `<button class="shb" data-a="qzshelf" data-v="${k}" aria-pressed="${k===QZ.shelf}"${c<2?' aria-disabled="true"':''}>${ICON[QICON[k]]}<span>${esc(l)}</span><small>${c}</small></button>`}).join('')}</div>
 <p class="qzl">Questions <small>pick one or more</small></p>
 <div class="qkinds">${sh[2].map(k=>{const on=QZ.kinds.includes(k),ex=qExample(k);return `<button class="qkind" data-a="qzkind" data-v="${k}" aria-pressed="${on}"><span class="qkc" aria-hidden="true">${on?'✓':''}</span><span><b>${esc(QK[k].label)}</b>${ex?`<small>${esc(ex)}</small>`:''}</span></button>`}).join('')}</div>
 ${QZ.mode!=='learn'?`<p class="qzl">Answer by</p>${seg('qzans',[['mc','Multiple choice'],['type','Typing it']],QZ.answer)}`:''}
 <div class="qzrow">
 ${gs.length?`<label class="sl"><select id="qz_g" aria-label="${QZ.shelf==='video'?'Platform':'Genre'}"><option value="">${QZ.shelf==='video'?'All platforms':'All genres'}</option>${gs.map(v=>`<option value="${esc(v)}"${QZ.g===v?' selected':''}>${esc(v)}</option>`).join('')}</select></label>`:''}
 <label class="sl"><select id="qz_len" aria-label="Length">${['10','20','all'].map(v=>`<option value="${v}"${QZ.len===v?' selected':''}>${QZ.mode==='vs'?(v==='all'?`All ${n-n%2}`:v+' each'):v==='all'?`All ${n}`:pl(+v)}</option>`).join('')}</select></label>
 </div>
 <div class="status" id="st">${n<2?`<div class="qzfew">${masc('shrug','sm')}<span>Not enough to quiz on yet. Try another shelf, question or filter.</span></div>`:''}</div>
 <div class="row"><button class="btn pri big" data-a="qzgo" style="flex:1">${QZ.mode==='vs'?`Start · ${(m=>m+' each')(Math.floor(Math.min(n,QZ.len==='all'?n:2*QZ.len)/2))}`:`Start · ${pl(Math.min(n,QZ.len==='all'?n:+QZ.len))}`}</button></div></div>`;
 // Changing a setting updates the open panel in place, so it doesn't slide in again or jump to the top
 const cur=$('qzsetup');if(cur){const sc=cur.closest('.sheet'),top=sc?sc.scrollTop:0;cur.outerHTML=html;if(sc)sc.scrollTop=top}else sheet(html);
}
// Build the deck: each item once, asked one of the chosen ways it supports
let QD=null;
function qzStart(){
 const items=qzItems(),deck=[];
 for(const it of items.sort(()=>Math.random()-.5)){const ks=QZ.kinds.filter(k=>QK[k].ok(it));if(!ks.length)continue;const k=ks[Math.floor(Math.random()*ks.length)];
  const a=QK[k].ans(it),alts=k==='ab'?items.filter(i=>qnorm(i.by)===qnorm(it.by)).map(i=>i.title):[a];
  deck.push({it,k,q:QK[k].ask(it),a,alts})}
 const vs=QZ.mode==='vs';let n=QZ.len==='all'?deck.length:Math.min(deck.length,(vs?2:1)*QZ.len);if(vs)n-=n%2;
 if(n<2){$('st').textContent='Not enough to quiz on yet. Try another shelf, question or filter.';return}
 QD={deck:deck.slice(0,n),i:0,score:0,streak:0,best:0,miss:[],pool:items,done:0,vs,p:[{n:(QZ.p1||'').trim()||'Player 1',s:0,r:0,ms:0},{n:(QZ.p2||'').trim()||'Player 2',s:0,r:0,ms:0}]};
 QZ.mode==='learn'?learnCard():vs?vsPass():soloQ();
}
// Cover questions: tiles over the cover drop away one by one, so the title isn't readable at first
const revealHTML=(src,cls)=>`<span class="reveal ${cls||''}" id="rv"><img src="${esc(src)}" alt="Cover to identify, slowly revealed"><span class="rvg">${'<i></i>'.repeat(25)}</span></span>`;
function startReveal(){clearInterval(REVT);const ts=[...document.querySelectorAll('#rv .rvg i')].sort(()=>Math.random()-.5);
 REVT=setInterval(()=>{const t=ts.pop();if(!t||!document.body.contains(t)){clearInterval(REVT);return}t.classList.add('off')},650)}
function revealAll(){clearInterval(REVT);document.querySelectorAll('#rv .rvg i').forEach(t=>t.classList.add('off'))}
function qPrompt(c){const q=c.q;return `<p class="qzpre">${esc(q.pre)}</p>${q.big?`<p class="qzbig">${esc(q.big)}</p>`:''}${q.txt?`<p class="qztxt">${esc(q.txt)}</p>`:''}${q.img?`<div class="qzimg">${revealHTML(q.img.cover)}</div>`:''}`}
function qzHead(right){if(QD&&QD.vs)right=`${esc(QD.p[QD.i%2].n)}'s turn`;return `<div class="hd"><h2 style="flex:1">${QZ.mode==='learn'?'Learn':QD&&QD.vs?'VS':'Solo'}</h2><button class="x" data-a="close" aria-label="Close">&times;</button></div><div class="qzbar"><span>${QZ.mode==='learn'?`${QD.deck.length-QD.i} to go`:(QD.vs?`Round ${Math.floor(QD.i/2)+1} of ${QD.deck.length/2}`:`Question ${QD.i+1} of ${QD.deck.length}`)}</span><span>${right||''}</span></div>`}
// Learn: flip a card, then Got it or Again (Again puts it back at the end)
function learnCard(){
 if(QD.i>=QD.deck.length){sheet(`${qzHead()}<div class="qzdone">${masc('cuddle','big')}<p class="qzbig">All done</p><p class="meta">You went through ${QD.done} ${QD.done===1?'card':'cards'}.</p></div><div class="row"><button class="btn" data-a="quiz">Change setup</button><button class="btn pri" data-a="qzgo2" style="flex:1">Go again</button></div>`);return}
 const c=QD.deck[QD.i],q=c.q;
 // An index card: tap it to flip between the question and the answer
 sheet(`${qzHead()}<div class="ncstack"><img class="nchog" src="img/m-card.webp" alt="" aria-hidden="true"><button class="notecard" id="nc" data-a="qzflip" aria-pressed="false" aria-label="Card. Tap to flip">
 <span class="ncin"><span class="ncf front"><span class="ncl">${esc(q.pre)}</span>${q.big?`<span class="ncbig">${esc(q.big)}</span>`:''}${q.txt?`<span class="nctxt">${esc(q.txt)}</span>`:''}${q.img?revealHTML(q.img.cover,'ncimg'):''}<span class="nchint">Tap to flip</span></span>
 <span class="ncf back"><span class="ncl">Answer</span><span class="ncbig">${esc(c.a)}</span>${c.k==='cv'&&c.it.by?`<span class="ncby">${esc(c.it.by)}</span>`:''}${hasCover(c.it)?`<img class="ncimg sm" src="${esc(c.it.cover)}" alt="">`:''}<span class="nchint">Tap to flip back</span></span></span></button></div>
 <div class="row" id="qzrate" hidden><button class="btn" data-a="qzagain" style="flex:1">Again</button><button class="btn pri" data-a="qzgot" style="flex:1">Got it</button></div>`);
 if(q.img)startReveal();
}
// Solo: four choices from the same shelf, or a typed answer that forgives small slips
const qnorm=v=>fold(String(v||'')).toLowerCase().replace(/^(the|a|an)\s+/,'').replace(/[^a-z0-9]+/g,'');
function lev(a,b){const m=a.length,n=b.length;if(!m||!n)return m||n;let p=Array.from({length:n+1},(_,j)=>j);for(let i=1;i<=m;i++){const c=[i];for(let j=1;j<=n;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[n]}
function typedOK(typed,c){
 const t=qnorm(typed);if(!t)return false;
 // Several authors: any one counts. Authors and artists: the last name alone counts too.
 const opts=c.alts.flatMap(x=>String(x).split(/\s*(?:,|&| and )\s*/).concat([x])).filter(Boolean),last=['bt','al','dr'].includes(c.k);
 return opts.some(o=>{const a=qnorm(o);if(!a)return false;if(t===a)return true;if(lev(t,a)<=Math.max(1,Math.floor(a.length/6)))return true;
  if(last){const ln=qnorm(String(o).trim().split(/\s+/).pop());if(ln.length>2&&t===ln)return true}
  return a.length>6&&t.length>=a.length*0.7&&a.includes(t)});
}
function soloQ(){
 if(QD.i>=QD.deck.length){qzResults();return}
 const c=QD.deck[QD.i];
 if(QZ.answer==='mc'&&!c.opts){
  const wrong=[...new Set(QD.pool.map(i=>QK[c.k].ans(i)).filter(v=>v&&!c.alts.some(x=>qnorm(x)===qnorm(v))))].sort(()=>Math.random()-.5).slice(0,3);
  c.opts=[c.a,...wrong].sort(()=>Math.random()-.5)}
 sheet(`${qzHead(`Score ${QD.score}${QD.streak>1?` · streak ${QD.streak}`:''}`)}${QD.vs?'<div class="vsclock" id="vsclock" aria-hidden="true"><span class="vsbar"><i></i></span><b>100</b></div>':''}<div class="qzcard">${qPrompt(c)}</div>
 ${QZ.answer==='mc'?`<div class="qzopts">${c.opts.map((o,j)=>`<button class="qzopt" data-a="qzpick" data-j="${j}">${esc(o)}</button>`).join('')}</div>`
 :`<label class="f" for="qz_t">Your answer</label><input id="qz_t" autocomplete="off" aria-describedby="qz_err"><p class="qzerr" id="qz_err" aria-live="polite"></p><div class="row"><button class="btn" data-a="qzskip">Skip</button><button class="btn pri" data-a="qztype" style="flex:1">Check</button></div>`}
 <p class="qzfb" id="qzfb" aria-live="polite" aria-atomic="true"></p><div class="row" id="qznext" hidden><button class="btn pri big" data-a="qznext" style="flex:1">${QD.i+1<QD.deck.length?(QD.vs?`Pass to ${esc(QD.p[(QD.i+1)%2].n)}`:'Next'):'See results'}</button></div>`);
 if(QD.vs)vsClock(c);else if(c.q.img)startReveal();
 if($('qz_t')){$('qz_t').focus();$('qz_t').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();const b=document.querySelector('[data-a=qztype]');if(b&&!b.disabled)b.click()}});$('qz_t').addEventListener('input',()=>{$('qz_err').textContent=''})}
}
function qzMark(right,c){
 let vsGot='';
 if(QD.vs){clearInterval(VSTK);const p=QD.p[QD.i%2],ms=vsElapsed(),pts=right?vsPoints(ms,c):0;p.ms+=ms;if(right){p.s+=pts;p.r++}
  vsGot=right?` +${pts} points in ${(ms/1000).toFixed(1)} s`:'';vsShow(pts)}
 else if(right){QD.score++;QD.streak++;QD.best=Math.max(QD.best,QD.streak)}else{QD.streak=0;QD.miss.push(c)}
 $('qzfb').innerHTML=right?`${!QD.vs&&QD.streak>2&&QD.streak%3===0?masc('dance','sm'):''}<span><b class="good">Right!</b>${!QD.vs&&QD.streak>2?` ${QD.streak} in a row.`:''}${vsGot}</span>`:`${masc('shrug','sm')}<span><b class="bad">Not quite.</b> It's <b>${esc(c.a)}</b>.</span>`;
 revealAll();$('qznext').hidden=false;document.querySelectorAll('.qzopt,#qz_t,[data-a=qztype],[data-a=qzskip]').forEach(b=>b.disabled=true);
}
// VS scoring: a right answer is worth 100, sliding down to 50 as time runs out, so a slow right answer still beats a wrong one.
// Players get different questions, so each question first holds at 100 for the time it takes to read it (and to type the answer).
const VSMAX=100,VSMIN=50;
function vsTimes(c){const q=c.q,mc=QZ.answer==='mc',read=[q.pre,q.big,q.txt].concat(mc?c.opts:[]).filter(Boolean).join(' ').length*20;
 const key=['bt','al','dr'].includes(c.k)?String(c.a).trim().split(/\s+/).pop():c.a;
 return {hold:read+(mc?0:String(key).length*200),slide:q.img?16000:mc?10000:15000}}
function vsPoints(ms,c){const {hold,slide}=vsTimes(c);return Math.round(VSMAX-(VSMAX-VSMIN)*Math.min(1,Math.max(0,ms-hold)/slide))}
const vsElapsed=()=>QD.t0?performance.now()-QD.t0:0;
function vsShow(pts){const el=$('vsclock');if(!el)return;el.querySelector('i').style.width=Math.max(0,pts)+'%';el.querySelector('b').textContent=pts}
// The clock starts when the question is on screen. A cover question waits for its picture (5 seconds at most).
function vsClock(c){QD.t0=0;
 const go=()=>{if(QD.t0||QD.deck[QD.i]!==c||!$('vsclock')||!$('qznext').hidden)return;QD.t0=performance.now();if(c.q.img)startReveal();
  VSTK=setInterval(()=>{if(!$('vsclock')){clearInterval(VSTK);return}vsShow(vsPoints(vsElapsed(),c))},100)};
 const im=c.q.img&&document.querySelector('#rv img');
 if(im&&!im.complete){im.addEventListener('load',go);im.addEventListener('error',go);setTimeout(go,5000)}else go();
}
// VS: pass the phone between turns, so nobody sees the other player's question early
function vsBoard(){const [a,b]=QD.p,t=QD.i%2;return `<div class="vsboard"><div class="vsp${t===0?' on':''}"><img src="img/m-vs-dog.webp" alt=""><b>${esc(a.n)}</b><span>${a.s}</span></div><b class="vsx">VS</b><div class="vsp${t===1?' on':''}"><img src="img/m-vs-hog.webp" alt=""><b>${esc(b.n)}</b><span>${b.s}</span></div></div>`}
function vsPass(){
 const p=QD.p[QD.i%2],round=Math.floor(QD.i/2)+1,rounds=QD.deck.length/2;
 sheet(`<div class="hd"><h2 style="flex:1">VS</h2><button class="x" data-a="close" aria-label="Close">&times;</button></div>${vsBoard()}
 <div class="qzdone"><p class="meta">Round ${round} of ${rounds}</p><p class="qzbig">${esc(p.n)}'s turn</p><p class="meta">Pass the phone to ${esc(p.n)}.</p></div>
 <div class="row"><button class="btn pri big" data-a="vsgo" style="flex:1">I'm ${esc(p.n)}. Show me</button></div>`);
}
function vsResults(){
 const [a,b]=QD.p,tie=a.s===b.s,w=a.s>b.s?a:b;
 sheet(`<div class="hd"><h2 style="flex:1">Results</h2><button class="x" data-a="close" aria-label="Close">&times;</button></div>
 <div class="qzdone">${tie?masc('cuddle','big'):`<img class="masc big vswin" src="img/m-vs-${w===a?'dog':'hog'}.webp" alt="">`}<p class="qzbig">${tie?"It's a tie!":esc(w.n)+' wins!'}</p><div class="vsfin">${[a,b].map(p=>`<div><b>${esc(p.n)}</b><span>${p.s}</span><small>${p.r} of ${QD.deck.length/2} right<br>${(p.ms/1000/(QD.deck.length/2)).toFixed(1)} s a question</small></div>`).join('')}</div></div>
 <div class="row"><button class="btn pri big" data-a="qzgo2" style="flex:1">Rematch</button></div>
 <div class="row"><button class="btn" data-a="quiz" style="flex:1">Change setup</button></div>`);
}
function qzResults(){
 if(QD.vs){vsResults();return}
 const n=QD.deck.length,pct=Math.round(QD.score/n*100);
 sheet(`<div class="hd"><h2 style="flex:1">Results</h2><button class="x" data-a="close" aria-label="Close">&times;</button></div>
 <div class="qzdone">${masc(QD.score===n?'dance':'cuddle','big')}<p class="qzbig">${QD.score} of ${n}</p><p class="meta">${pct}% · best streak ${QD.best}</p></div>
 ${QD.miss.length?`<details class="tracks"><summary>Missed (${QD.miss.length})</summary><ul class="qzmiss">${QD.miss.map(c=>`<li><span>${esc(c.q.big||c.q.pre)}</span><b>${esc(c.a)}</b></li>`).join('')}</ul></details>`:'<p class="meta" style="text-align:center">Perfect round!</p>'}
 <div class="row"><button class="btn pri big" data-a="qzgo2" style="flex:1">Play again</button></div>
 <div class="row">${QD.miss.length?'<button class="btn" data-a="qzlearnmiss" style="flex:1">Learn the misses</button>':''}<button class="btn" data-a="quiz" style="flex:1">Change setup</button></div>`);
}
/* ---------- Look something up: info only, nothing saved ---------- */
let LKCH=null,LKCAT='games',LKIT=null;
function lookup(cat){
 stopScan();LKCAT=cat||LKCAT;
 sheet(`<div class="hd"><h2 style="flex:1">Look something up</h2><button class="x" data-a="close" aria-label="Close">&times;</button></div>
 <p class="meta" style="margin:0 0 8px">See a game, book, album or movie's info without adding it to your shelves.</p>
 <select id="lk_cat" aria-label="What is it">${CATS.map(c=>`<option value="${c.k}"${c.k===LKCAT?' selected':''}>${c.n}</option>`).join('')}</select>
 <div class="row"><button class="btn pri big" data-a="lkscan" style="flex:1">Scan a barcode</button></div>
 <div class="or"><input id="lk_q" type="text" placeholder="Or type the name" aria-label="Name to look up"><button class="btn" data-a="lkgo">Look up</button></div>
 <div id="reader" hidden></div><div class="status" id="st" aria-live="polite"></div>`);
}
async function lkShow(o){
 LKIT=o;const own=findDup(o);
 const acts=`${own?`<p class="note" style="margin:12px 0 0">You own this${own.location?' · '+esc(own.location):''}.</p>`:''}<div class="row"><button class="btn" data-a="lkback">Look up another</button>${(USER||DEMO)&&!own?'<button class="btn pri" data-a="lkadd">Add to my shelf</button>':''}</div>`;
 sheet(infoHTML(o,acts));
}
async function lkRun(fn){
 const st=$('st');st.textContent='Looking it up…';LKCAT=$('lk_cat').value;
 let r={};try{r=await fn()}catch(e){}
 if(!$('lk_cat'))return; // closed
 if(r.list&&r.list.length){LKCH=r.list;st.innerHTML=`<div class="dupbox dgch"><b>${r.list.length} matches</b><span>Tap the one you have.</span>${r.list.map((x,j)=>qlOpt({cat:LKCAT},x,j,0).replace('data-a="qlpick"','data-a="lkpick"')).join('')}</div>`;return}
 if(r.o&&r.o.title){r.o.cat=r.o.cat||LKCAT;lkShow(r.o);return}
 st.textContent=LKCAT==='games'?'No match. Board game barcodes are often missing from the free databases, so try typing the name.':'No match. Try typing the name, or add more words like the author or artist.';
}
/* ---------- add / edit ---------- */
function addForm(pre){
 const k=(location.hash||'').slice(1),p=pre||{cat:hashCat(k),platform:(MVSHELF.find(c=>c.k===k)||{}).add};
 sheet(`<div class="hd"><h2 style="flex:1">${p.id?'Edit item':'Add to the shelf'}</h2><button class="x" data-a="close" aria-label="Close">&times;</button></div>
 <div class="shelfpick"><label class="f" for="f_cat">Shelf</label><select id="f_cat">${CATS.map(c=>`<option value="${c.k}"${c.k===p.cat?' selected':''}>${c.n}</option>`).join('')}</select></div>
 ${p.id?`<div class="or"><input id="look" type="text" value="${esc(p.title||'')}" aria-label="Title to look up"><button class="btn" data-a="look">Fill blanks</button></div><p class="meta" style="margin:4px 0 0">Looks the title up again and fills only the empty fields.</p>`:`<div class="scanrow" id="scanrow"><button class="btn pri big" id="scanbtn" data-a="scan">Scan a barcode</button><button class="btn big alt" data-a="quick">Quick add<small>many in a row</small></button></div><div id="reader" hidden></div>
 <div class="or"><input id="look" type="text" placeholder="${lookHint(p.cat)}" aria-label="Title to look up"><button class="btn" data-a="look">Look up</button></div>
 <label class="btn photo" id="ocrlbl" for="ocr">${snapLabel(p.cat)}</label><input id="ocr" type="file" accept="image/*" capture="environment" hidden>`}
 <div class="status" id="st" aria-live="polite"></div>
 <hr class="fdiv">
 <div class="pv"><div id="cvp"></div><div style="flex:1"><input id="f_cover" type="hidden" value="${esc(p.cover||'')}"><div class="cvbtns"><span class="cvl">Cover</span><button class="btn sm" data-a="cvweb">Online</button><label class="btn sm" for="cvfile">Photo</label><input id="cvfile" type="file" accept="image/*" hidden><button class="btn sm" data-a="cvclear">Retro art</button></div></div></div>
 <input id="f_id" type="hidden" value="${esc(p.id||'')}"><input id="f_tracks" type="hidden" value="${esc(Array.isArray(p.tracks)&&p.tracks.length?JSON.stringify(p.tracks):'')}"><input id="f_dgid" type="hidden" value="${esc(p.dgid||'')}"><input id="f_bggid" type="hidden" value="${esc(p.bggid||'')}"><input id="f_barcode" type="hidden" value="${esc(p.barcode||'')}">
 <div id="flds">${fieldsHTML(p.cat,p)}</div>
 <div class="row savebar"><button class="btn pri" data-a="save" style="flex:1">Save to shelf</button></div>`);
 preview();
}
function curVals(){const o={};for(const f of FIELDS){const el=$('f_'+f);if(el&&el.value.trim())o[f]=el.value.trim()}return o}
const lookHint=c=>isMusic(c)?'No barcode? Title or catalog no.':c==='games'?'Type the game name':c==='movies'?'Title, plus year for remakes':'No barcode? Type the title';
const snapLabel=c=>c==='books'?'Or snap the cover':isMusic(c)?'Or snap the cover or label':'Or snap the box title';
function swapCat(c){const o=curVals();o.cat=c;
 // A game system isn't a movie format, and play time isn't a movie's length
 if(!!$('fmtbox')!==(c==='movies')){delete o.platform;delete o.minutes}
 if($('ocrlbl')){$('ocrlbl').textContent=snapLabel(c);$('look').placeholder=lookHint(c)}$('f_cat').value=c;$('flds').innerHTML=fieldsHTML(c,o);preview()}
function fill(o){const editing=$('f_id')&&$('f_id').value;if(!editing&&o.cat&&o.cat!==$('f_cat').value)swapCat(o.cat);for(const f of FIELDS){const el=$('f_'+f);if(el&&f!=='cat'&&o[f]!=null&&o[f]!==''&&o[f]!==0&&!(editing&&el.value.trim())&&!(Array.isArray(o[f])&&!o[f].length))el.value=Array.isArray(o[f])?JSON.stringify(o[f]):String(o[f])}if($('fmtbox'))$('fmtbox').outerHTML=fmtHTML($('f_platform').value);preview()}
function preview(){const o=curVals();o.title=o.title||'New';o.by=o.by||'';$('cvp').innerHTML=cv(o)}

const norm=v=>String(v||'').toLowerCase().replace(/[^a-z0-9]/g,'');
// Movie remakes share a title, so two movies with different years are not the same one
const findDup=o=>D.find(i=>(o.barcode&&i.barcode&&i.barcode===o.barcode)||(i.cat===o.cat&&norm(i.title)&&norm(i.title)===norm(o.title)&&!(o.cat==='movies'&&+i.year&&+o.year&&+i.year!==+o.year)));
// The database only accepts shelves it has been told about
const saveErr=(e,o)=>o.cat==='movies'&&/items_cat_check/.test(e.message)?'the Movies shelf needs its one-time database update in Supabase first.':e.message;
// The same movie in another format joins the one you have, instead of becoming a second copy
let MERGE=null;
const newFmts=(d,o)=>o.cat==='movies'&&d.cat==='movies'?mvFmts(o.platform).filter(f=>!mvFmts(d.platform).includes(f)):[];
async function addFmts(d,o){
 const v=mvFmts(d.platform).concat(newFmts(d,o)).join(', ');
 if(!DEMO){const {error}=await sb.from('items').update({platform:v}).eq('id',d.id);if(error)return error}
 d.platform=v;return null;
}
// After saving, stay on this shelf if the item is on it, otherwise go to one that has it
function goShelf(o){close();const k=(location.hash||'').slice(1);if(!onShelf(o,k))location.hash=(SHELVES.find(c=>onShelf(o,c.k))||C(o.cat)).k}
async function save(force){
 const o=curVals(),id=$('f_id').value;
 if(!o.title){$('st').textContent='Add a title first.';$('f_title').focus();return}
 if(o.cat==='movies'&&!o.platform){$('st').textContent='Tap how you own it first, like DVD or Apple TV.';$('fmtbox').scrollIntoView({block:'center',behavior:'smooth'});return}
 if(!id&&!force){const d=findDup(o);if(d){const st=$('st'),nf=newFmts(d,o);
 if(nf.length){MERGE={d,o};st.innerHTML=`<div class="dupbox"><b>You already have this movie</b><span>${esc(d.title)} is saved as ${esc(mvFmts(d.platform).join(', ')||'no format')}. Add ${esc(nf.join(', '))} to it?</span><div class="row"><button class="btn" data-a="close">Cancel</button><button class="btn pri" data-a="fmtmerge">Add ${esc(nf.join(', '))}</button></div></div>`;st.scrollIntoView({block:'center',behavior:'smooth'});return}
 st.innerHTML=`<div class="dupbox"><b>Already on the shelf</b><span>${esc(d.title)}${d.location?' · '+esc(bin(d.location)):''} is on ${esc(C(d.cat).n)}. Add another copy?</span><div class="row"><button class="btn" data-a="close">Cancel</button><button class="btn pri" data-a="saveforce">Add another copy</button></div></div>`;st.scrollIntoView({block:'center',behavior:'smooth'});return}}
 if(DEMO){toast('Preview only. Connect Supabase to save.');return}
 if(!USER){toast('Sign in to add items.');return}
 $('st').textContent='Saving…';
 const {error}=id?await sb.from('items').update(toRow(o)).eq('id',id):await sb.from('items').insert(toRow(o));
 if(error){$('st').textContent='Could not save: '+saveErr(error,o);return}
 goShelf(o);toast('Saved');load();
}
async function del(id){
 if(DEMO){toast('Preview only.');return}
 const {error}=await sb.from('items').delete().eq('id',id);
 if(error){toast('Could not remove: '+error.message);return}
 close();toast('Removed');load();
}

/* ---------- scanner ---------- */
async function startScan(onCode,keepOpen){
 const r=$('reader'),st=$('st');
 if(!window.Html5Qrcode){st.textContent='The scanner did not load. Type the title instead.';return false}
 r.hidden=false;
 const FM=window.Html5QrcodeSupportedFormats;
 QR=new Html5Qrcode('reader',{verbose:false,formatsToSupport:[FM.EAN_13,FM.EAN_8,FM.UPC_A,FM.UPC_E],experimentalFeatures:{useBarCodeDetectorIfSupported:true}});
 try{await QR.start({facingMode:'environment'},{fps:15,qrbox:(w,h)=>({width:Math.max(200,Math.floor(w*.85)),height:Math.max(100,Math.floor(Math.min(h*.5,w*.45)))})},code=>{if(!keepOpen)stopScan();onCode(code)},()=>{});return true}
 catch(e){QR=null;r.hidden=true;st.textContent='Camera is blocked. Allow camera access in your browser, or type the title.';return false}
}
async function scan(){if(QR){await stopScan();return}$('st').textContent='Point the camera at the barcode.';startScan(lookupCode,false)}
async function stopScan(){const q=QR;QR=null;if(q){try{await q.stop();q.clear()}catch(e){}}const r=$('reader');if(r)r.hidden=true}

/* ---------- books: Google Books first, Open Library as backup ---------- */
// Short, everyday genre names instead of library labels. Specific genres win over plain "Fiction".
const GENRES=[[/science fiction|sci-?fi/,'Sci-fi'],[/fantasy/,'Fantasy'],[/mystery|detective/,'Mystery'],[/thriller|suspense/,'Thriller'],[/horror/,'Horror'],[/romanc|romantic/,'Romance'],
 [/historical fiction/,'Historical fiction'],[/graphic novel|comic/,'Graphic novel'],[/crochet|knit|needlework|sewing|handicraft|crafts?\b/,'Crafts'],[/cook|recipe|baking/,'Cooking'],
 [/memoir|autobiograph/,'Memoir'],[/biograph/,'Biography'],[/poetry|poems/,'Poetry'],[/self-help|self help|personal development/,'Self-help'],[/humou?r/,'Humor'],[/travel/,'Travel'],
 [/young adult/,'Young adult'],[/juvenile|children/,"Children's"],[/\bhistory\b/,'History'],[/philosoph/,'Philosophy'],[/religio|spiritual|christian/,'Religion'],[/business|econom/,'Business'],
 [/\bscience\b|nature|biology|physics/,'Science'],[/\bart\b|photograph|design/,'Art'],[/\bmusic/,'Music'],[/sports?\b/,'Sports'],[/nonfiction|non-fiction/,'Nonfiction'],[/fiction|novel/,'Fiction']];
function pickGenre(list){const l=(list||[]).flatMap(x=>String(x).split('/')).map(x=>x.toLowerCase().trim()).filter(Boolean);for(const [re,name] of GENRES)if(l.some(x=>re.test(x)))return name;return ''}
const plain=v=>String(v||'').replace(/<[^>]+>/g,' ').replace(/&[a-z#0-9]+;/gi,' ').replace(/\s+/g,' ').trim();
function gbItem(v,code){
 const vi=v.volumeInfo||{},img=vi.imageLinks&&(vi.imageLinks.thumbnail||vi.imageLinks.smallThumbnail);
 return {cat:'books',title:vi.title||'',by:(vi.authors||[])[0]||'',year:yr(vi.publishedDate),pages:vi.pageCount||'',genre:pickGenre(vi.categories),
  desc:two(plain(vi.description)),cover:img?img.replace(/^http:/,'https:').replace(/&edge=curl/,''):'',barcode:code||''};
}
const gb=async q=>((await J(`https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(q)}&maxResults=8&printType=books${CFG.gbkey?'&key='+encodeURIComponent(CFG.gbkey):''}`,CFG.gbkey?3:1)).items)||[];
async function olDoc(title,by){try{const d=await J(`https://openlibrary.org/search.json?q=${encodeURIComponent(title+' '+(by||''))}&limit=1&fields=subject,number_of_pages_median`);return (d.docs||[])[0]||{}}catch(e){return {}}}
async function finishBook(o){
 const needG=!o.genre||o.genre==='Fiction'||o.genre==='Nonfiction';
 if(needG||!o.pages){const d=await olDoc(o.title,o.by);
  if(needG){const g=pickGenre(d.subject||[]);if(g&&g!=='Fiction'&&g!=='Nonfiction'||!o.genre)o.genre=g||o.genre}
  if(!o.pages&&d.number_of_pages_median)o.pages=d.number_of_pages_median}
 return o;
}
// Genre from the full Google record (search results often leave it out) or Open Library's subjects for this ISBN
async function gbFull(id){try{const v=await J(`https://www.googleapis.com/books/v1/volumes/${id}${CFG.gbkey?'?key='+encodeURIComponent(CFG.gbkey):''}`,1);return v.volumeInfo||{}}catch(e){return {}}}
async function olIsbn(isbn){try{const d=await J(`https://openlibrary.org/search.json?isbn=${isbn}&limit=1&fields=subject,number_of_pages_median`,1);return (d.docs||[])[0]||{}}catch(e){return {}}}
async function bookByIsbn(isbn){
 const ol=olIsbn(isbn); // start early, runs alongside Google
 try{const it=(await gb('isbn:'+isbn))[0];if(it){const o=gbItem(it,isbn);
  if(o.title){
   const needG=!o.genre||o.genre==='Fiction'||o.genre==='Nonfiction';
   if(needG||!o.pages){const [full,od]=await Promise.all([gbFull(it.id),ol]);
    if(needG){const g=pickGenre(full.categories)||pickGenre(od.subject);if(g&&(!o.genre||(g!=='Fiction'&&g!=='Nonfiction')))o.genre=g}
    if(!o.pages)o.pages=full.pageCount||full.printedPageCount||od.number_of_pages_median||''}
   if(!o.genre)await finishBook(o);
   if(!o.desc)o.desc=await wdesc(o,'book');return o}}}catch(e){}
 const b=await book(isbn);if(b){b.by=String(b.by||'').split(',')[0].trim();b.desc=await wdesc(b,'book');b.barcode=isbn}
 return b;
}
// Different books that match the typed title, one per title and author
let BKCH=[];
async function bookCands(q){
 let its=[];try{its=await gb(q)}catch(e){}
 const seen=new Set(),out=[];
 for(const x of its){const v=x.volumeInfo||{};if(!v.title||!relevant(q,v.title))continue;
  const k=norm(v.title.split(':')[0])+'|'+norm((v.authors||[''])[0]);if(seen.has(k))continue;seen.add(k);out.push(x)}
 return out.slice(0,6);
}
function bookChoices(list){
 BKCH=list;
 $('st').innerHTML=`<div class="dupbox dgch"><b>${list.length} books match</b><span>Tap the one you have.</span>${list.map((x,i)=>{const o=gbItem(x);return `<button class="dgopt" data-a="bkpick" data-i="${i}">${o.cover?`<img src="${esc(o.cover)}" alt="">`:'<span class="dgimg"></span>'}<span><b>${esc(o.title)}</b><br>${esc(o.by||'Unknown author')}${o.year?' · '+o.year:''}${o.pages?' · '+o.pages+' pages':''}</span></button>`}).join('')}<button class="btn" data-a="dgnone">None of these</button></div>`;
}
async function findBook(q){
 const w=q.split(/\s+/).filter(Boolean);
 try{for(let n=w.length,tries=0;n>=Math.min(2,w.length)&&tries<3;n--,tries++){
  const its=await gb(w.slice(0,n).join(' ')),hit=bestBook(q,its,x=>(x.volumeInfo||{}).title,x=>((x.volumeInfo||{}).authors||[]).join(' '));
  if(hit)return await finishBook(gbItem(hit));
 }}catch(e){}
 const b=await bookSearch(q);
 return b;
}

/* ---------- music: Discogs first, MusicBrainz as backup ---------- */
const DGFMT={records:'Vinyl',cds:'CD',tapes:'Cassette'};
const dgCat=f=>{const s=(f||[]).join(' ');return /vinyl|\bLP\b|7"|12"/i.test(s)?'records':/cassette/i.test(s)?'tapes':/\bCD\b|CDr|SACD/i.test(s)?'cds':null};
async function dg(params){
 if(!CFG.dgkey)return [];
 const qs=new URLSearchParams(Object.assign({type:'release',per_page:'10',key:CFG.dgkey,secret:CFG.dgsecret},params));
 return ((await J('https://api.discogs.com/database/search?'+qs.toString(),2)).results)||[];
}
function dgItem(r,code){
 const parts=String(r.title||'').split(' - '),by=parts.length>1?parts.shift().replace(/\s*\(\d+\)$/,'').replace(/\*$/,''):'',title=parts.join(' - ');
 return {cat:dgCat(r.format),title,by,year:+r.year||'',genre:(r.style&&r.style[0])||(r.genre&&r.genre[0])||'',cover:r.cover_image&&!/spacer\.gif/.test(r.cover_image)?r.cover_image:'',barcode:code||'',dgid:r.id||'',src:'Discogs'};
}
// Full release: the tracklist, kept as [{p:'A1',t:'Dreams',d:'4:14'}]
async function dgTracks(id){
 if(!id||!CFG.dgkey)return [];
 try{const r=await J(`https://api.discogs.com/releases/${id}?key=${CFG.dgkey}&secret=${CFG.dgsecret}`,2);
  return (r.tracklist||[]).filter(t=>(t.type_||'track')==='track'&&t.title).map(t=>({p:t.position||'',t:t.title,d:t.duration||''}))}catch(e){return []}
}
async function dgBarcode(code,cat){
 try{const rs=await dg({barcode:code});if(rs.length){const o=dgItem(rs[0],code);if(!o.cat)o.cat=isMusic(cat)?cat:'records';o.tracks=await dgTracks(o.dgid);return o}}catch(e){}
 return null;
}
const CATNO=/\b([A-Z]{1,6})[ -]?(\d{2,6}[A-Z]?)\b/;
const catnoOf=v=>{const m=String(v||'').toUpperCase().match(CATNO);return m&&!/^(VOL|NO|LP|EP|CD|USA|OF)$/.test(m[1])?m[1]+' '+m[2]:''};
async function dgCatno(c,cat,raw){
 if(!c)return null;
 try{for(const v of [...new Set([...(raw?cnWhole(raw):[]),c,c.replace(' ','-'),c.replace(' ','')].filter(Boolean))]){const rs=await dg({catno:v,format:DGFMT[cat]||''});if(rs.length){const o=dgItem(rs[0]);o.cat=isMusic(cat)?cat:(o.cat||'records');o.tracks=await dgTracks(o.dgid);return o}}}catch(e){}
 return null;
}
// Every different album that uses this catalog number (pressings of the same album count once)
let DGCH=[];
async function dgCatnoAll(n,cat){
 let rs=[];try{rs=await dg({catno:n,format:DGFMT[cat]||'',per_page:'50'})}catch(e){}
 const seen=new Set(),out=[];
 for(const r of rs){const k=r.master_id||String(r.title||'').toLowerCase();if(seen.has(k))continue;seen.add(k);out.push(r)}
 return out.slice(0,8);
}
function dgChoices(list,cat){
 DGCH=list.map(r=>({r,cat}));
 $('st').innerHTML=`<div class="dupbox dgch"><b>${list.length} records use this number</b><span>Tap the one you have.</span>${list.map((r,i)=>{const o=dgItem(r);return `<button class="dgopt" data-a="dgpick" data-i="${i}">${o.cover?`<img src="${esc(r.thumb||o.cover)}" alt="">`:'<span class="dgimg"></span>'}<span><b>${esc(o.title)}</b><br>${esc(o.by)}${o.year?' · '+o.year:''}${r.label&&r.label[0]?' · '+esc(r.label[0]):''}${r.country?' · '+esc(r.country):''}</span></button>`}).join('')}<button class="btn" data-a="dgnone">None of these</button></div>`;
}
async function dgSearch(q,cat){
 // A catalog number typed on its own (from the spine or label) is the most exact match for older records
 if(/^\s*[A-Z]{1,6}[ -]?\d{2,6}[A-Z]?(-\d{1,6})?\s*$/i.test(q)){const o=await dgCatno(catnoOf(q),cat,q.trim().toUpperCase().replace(/\s+/g,' '));if(o)return o}
 try{
  let rs=await dg({q,format:DGFMT[cat]||''});if(!rs.length)rs=await dg({q});
  const sq=fold(q).toLowerCase().replace(/[^a-z0-9]/g,'');
  // Short album names ("I Am") are checked together with the artist, and the album name must also be in what was typed
  const hit=rs.find(r=>{const full=String(r.title||''),alb=full.split(' - ').slice(1).join(' - ')||full;if(relevant(q,alb))return true;
   const a=fold(alb).toLowerCase().replace(/[^a-z0-9]/g,'');return a.length>0&&sq.includes(a)&&relevant(q,full)});
  if(hit){const o=dgItem(hit);o.cat=cat;o.tracks=await dgTracks(o.dgid);return o}
 }catch(e){}
 return null;
}

/* ---------- board games: BoardGameGeek first (through the private bgg helper in Supabase), Wikipedia as backup ---------- */
async function bggXML(params){
 const u=`${CFG.url}/functions/v1/bgg?`+new URLSearchParams(params).toString();
 let last=null;
 for(let i=0;i<3;i++){
  try{const r=await fetch(u);if(r.status===202){await sleep(1500);continue}if(!r.ok)throw new Error('HTTP '+r.status);
   return new DOMParser().parseFromString(await r.text(),'text/xml')}catch(e){last=e;await sleep(900*(i+1))}
 }
 throw last||new Error('bgg');
}
// BGG text arrives with HTML entities still inside (like &#10; for line breaks)
const decodeEnt=v=>{const t=document.createElement('textarea');t.innerHTML=v;return t.value};
const xv=(el,sel)=>{const n=el.querySelector(sel);return n?(n.getAttribute('value')||n.textContent||'').trim():''};
// Several games can share a name (Parks): get each one's details, most-played first
async function bggThings(ids){
 // Ask for all at once; if the helper only takes one id, fetch the first few one by one
 try{const doc=await bggXML({path:'thing',id:ids.join(',')}),its=[...doc.querySelectorAll('item')];
  if(its.length===ids.length)return its.map(it=>bggParse(it,it.getAttribute('id')))}catch(e){}
 const out=[];for(const id of ids.slice(0,5)){try{const g=await bggGame(id);if(g)out.push(g)}catch(e){}}
 return out;
}
async function bggCands(q){
 if(DEMO||!CFG.url)return [];
 const doc=await bggXML({path:'search',query:q});
 const its=[...doc.querySelectorAll('item')].map(i=>({id:i.getAttribute('id'),name:xv(i,'name'),year:+xv(i,'yearpublished')||0}));
 const exact=its.filter(i=>norm(i.name)===norm(q)),good=its.filter(i=>relevant(q,i.name));
 const ids=[...new Set((exact.length?exact:good).map(i=>i.id))].slice(0,8);
 if(!ids.length)return [];
 if(ids.length===1){const g=await bggGame(ids[0]);return g?[g]:[]}
 return (await bggThings(ids)).sort((a,b)=>b.fans-a.fans);
}
async function bggFind(q){const c=await bggCands(q);return c[0]||null}
// Short, consistent kinds of game. BGG's own sub-lists (Party, Family…) are the best signal, then its categories.
const KINDRANK={partygames:'Party',familygames:'Family',strategygames:'Strategy',abstracts:'Abstract',thematic:'Thematic',wargames:'War',childrensgames:'Kids',cgs:'Card'};
const KINDCAT=[[/party game/i,'Party'],[/abstract strategy/i,'Abstract'],[/children's game/i,'Kids'],[/card game/i,'Card'],[/word game/i,'Word'],[/trivia/i,'Trivia'],[/deduction|bluffing/i,'Deduction'],[/dice/i,'Dice'],[/puzzle/i,'Puzzle'],[/wargame/i,'War']];
function gameKind(it,cats){
 const ranks=[...it.querySelectorAll('rank[type="family"]')].filter(r=>+r.getAttribute('value')>0||r.getAttribute('value')==='Not Ranked').map(r=>KINDRANK[r.getAttribute('name')]).filter(Boolean);
 if(ranks.length)return ranks[0];
 for(const [re,k] of KINDCAT)if(cats.some(c=>re.test(c)))return k;
 return cats.length?'Strategy':'';
}
function bestWith(it){
 const s=it.querySelector('poll-summary[name="suggested_numplayers"] result[name="bestwith"]');
 if(s){const m=(s.getAttribute('value')||'').match(/(\d+(?:\s*[–-]\s*\d+)?)/);if(m)return m[1].replace(/\s/g,'')}
 let best=null,top=0;
 for(const r of it.querySelectorAll('poll[name="suggested_numplayers"] results')){
  const v=+(r.querySelector('result[value="Best"]')||{getAttribute:()=>0}).getAttribute('numvotes')||0;
  if(v>top){top=v;best=r.getAttribute('numplayers')}
 }
 return top>=3&&best?String(best).replace('+',''):'';
}
const weightLabel=w=>!w?'':w<2?'Light':w<3?'Medium':'Heavy';

async function bggGame(id){
 const doc=await bggXML({path:'thing',id}),it=doc.querySelector('item');if(!it)return null;
 return bggParse(it,id);
}
function bggParse(it,id){
 const links=t=>[...it.querySelectorAll(`link[type="${t}"]`)].map(l=>l.getAttribute('value'));
 const mn=+xv(it,'minplayers')||0,mx=+xv(it,'maxplayers')||0,cats=links('boardgamecategory'),mech=links('boardgamemechanic'),tmin=+xv(it,'minplaytime')||0,tmax=+xv(it,'maxplaytime')||+xv(it,'playingtime')||0,wt=Math.round((+xv(it,'statistics averageweight')||0)*10)/10,txt=decodeEnt(xv(it,'description')||'').replace(/[ \t]+\n/g,'\n');
 const para=txt.split(/\n{1,}/).map(s=>s.trim()).filter(Boolean);
 return {cat:'games',title:(it.querySelector('name[type="primary"]')||it.querySelector('name'))?.getAttribute('value')||'',by:links('boardgamepublisher')[0]||'',
  year:+xv(it,'yearpublished')||'',players:mn&&mx?(mn===mx?String(mn):mn+'-'+mx):'',minutes:tmax||'',minmin:tmin&&tmin<tmax?tmin:'',best:bestWith(it),weight:wt||'',coop:mech.some(m=>/cooperative/i.test(m))?'yes':'no',age:+xv(it,'minage')||'',
  genre:gameKind(it,cats),desc:(para[0]||'').slice(0,700),cover:xv(it,'image')||xv(it,'thumbnail'),thumb:xv(it,'thumbnail'),fans:+xv(it,'statistics usersrated')||0,bggid:id,src:'BoardGameGeek'};
}
async function gameRules(o,q){try{const w=await wiki((q||o.title)+' board game',o.title);if(w){const d=await wikiDetails(w.title,'games');if(d.rules)o.rules=d.rules}}catch(e){}return o}
let BGCH=[];
function bggChoices(list,keep){
 BGCH=list;BGCH.keep=keep;
 $('st').innerHTML=`<div class="dupbox dgch"><b>${list.length} games go by this name</b><span>Tap the one you have. Most played first.</span>${list.map((g,i)=>`<button class="dgopt" data-a="bgpick" data-i="${i}">${g.thumb||g.cover?`<img src="${esc(g.thumb||g.cover)}" alt="">`:'<span class="dgimg"></span>'}<span><b>${esc(g.title)}</b><br>${g.year?g.year+' · ':''}${esc(g.by||'')}${g.players?' · '+esc(g.players)+' players':''}</span></button>`).join('')}<button class="btn" data-a="dgnone">None of these</button></div>`;
}
async function gameLookup(q,choose){
 let o=null;
 if(choose){let c=[];try{c=await bggCands(q)}catch(e){}if(c.length>1)return {choices:c};o=c[0]||null}
 else{try{o=await bggFind(q)}catch(e){o=null}}
 if(!o)return null;
 // BGG has no rules summary: borrow the gameplay section from Wikipedia when it has one
 try{const w=await wiki(q+' board game',o.title);if(w){const d=await wikiDetails(w.title,'games');if(d.rules)o.rules=d.rules}}catch(e){}
 return o;
}

/* ---------- free lookups ---------- */
// Free services sometimes stumble on the first request (busy, rate-limited or slow to wake).
// Retry up to 3 times with a short pause, and give up on any single try after 9 seconds.
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function J(u,tries=3){
 let last=null;
 for(let i=0;i<tries;i++){
  const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),9000);
  try{const r=await fetch(u,{signal:ac.signal});clearTimeout(tm);if(r.ok)return await r.json();last=new Error('HTTP '+r.status);if(r.status<500&&r.status!==429)break}
  catch(e){clearTimeout(tm);last=e}
  if(i<tries-1)await sleep(900*(i+1));
 }
 throw last||new Error('failed');
}
const yr=s=>{const m=String(s||'').match(/\d{4}/);return m?+m[0]:''};
const two=s=>(String(s||'').match(/[^.!?]+[.!?]+/g)||[String(s||'')]).slice(0,2).join('').trim();
const FMT=f=>/vinyl|"/i.test(f)?'records':/cassette/i.test(f)?'tapes':/cd/i.test(f)?'cds':null;
const isMusic=c=>['records','cds','tapes'].includes(c);
// Pull the facts from a Wikipedia article's info box, plus a short "how to play" from its Gameplay section.
const wclean=v=>String(v||'').replace(/<ref[^>]*\/>/g,'').replace(/<ref[\s\S]*?<\/ref>/g,'').replace(/<!--[\s\S]*?-->/g,'').replace(/<br\s*\/?>/gi,'\n')
 .replace(/\{\{\s*(?:nowrap|nobr|small)\s*\|([^{}]*)\}\}/gi,'$1').replace(/\{\{\s*(?:plainlist|plain list|unbulleted list|ubl|flatlist|flat list|hlist|bulleted list)\s*\|?/gi,'\n')
 .replace(/\[\[(?:[^\]|]*\|)?([^\]]*)\]\]/g,'$1').replace(/\{\{[^{}]*\}\}/g,'').replace(/'{2,}/g,'').replace(/[{}]/g,'').replace(/<[^>]+>/g,'')
 .split(/\n|\|/).map(x=>x.replace(/^\s*[*#:]\s*/,'').replace(/&nbsp;/g,' ').trim()).filter(Boolean);
function ibox(src,names,raw){for(const n of names){const m=src.match(new RegExp('\\n\\s*\\|\\s*'+n+'\\s*=([\\s\\S]*?)(?=\\n\\s*\\|\\s*[A-Za-z_ ]+\\s*=|\\n\\}\\})','i'));if(m){if(raw)return m[1];const v=wclean(m[1]);if(v.length)return v}}return []}
function gameplay(text){
 const m=('\n'+String(text||'')).match(/\n==\s*(Gameplay|Game play|Rules|How to play|Play|Game mechanics|Overview)\s*==\s*\n([\s\S]*?)(?=\n==[^=]|$)/i);if(!m)return '';
 const t=m[2].replace(/\n=+[^=\n]+=+\n/g,'\n').replace(/\s+/g,' ').trim(),ss=t.match(/[^.!?]+[.!?]+/g)||[t];let out='';
 for(const x of ss){if((out+x).length>600)break;out+=x}return out.trim();
}
async function wikiDetails(title,cat){
 const d=await J(`https://en.wikipedia.org/w/api.php?action=query&prop=revisions|extracts&rvprop=content&rvslots=main&explaintext=1&exsectionformat=wiki&redirects=1&titles=${encodeURIComponent(title)}&format=json&formatversion=2&origin=*`);
 const pg=d&&d.query&&d.query.pages&&d.query.pages[0];if(!pg||!pg.revisions)return {};
 return parseDetails(pg.revisions[0].slots.main.content||'',pg.extract||'',cat);
}
function parseDetails(src,extract,cat){
 const o={};let m;
 // Box art: the image in the article's info box (Wikipedia's own preview skips most box art).
 const im=String(ibox(src,['image','image_file','cover'],true)||'').replace(/<!--[\s\S]*?-->/g,'').replace(/^\s*\[\[/,'').replace(/^\s*(File|Image):/i,'').split(/[|\]\n]/)[0].trim();
 if(/\.(jpe?g|png|gif|webp|svg)$/i.test(im))o.cover='https://en.wikipedia.org/wiki/Special:FilePath/'+encodeURIComponent(im.replace(/ /g,'_'))+'?width=500';
 const yr1=String(ibox(src,['years','date','released','release','published','first_publication','publication'],true)||'').replace(/<ref[\s\S]*?<\/ref>/g,'').match(/\b(1[89]\d\d|20\d\d)\b/);if(yr1)o.year=+yr1[1];
 const gen=ibox(src,['genre','genres','type']).filter(g=>!/^(board|tabletop|video) game$/i.test(g));if(gen.length)o.genre=gen[0].replace(/\s*\(.*\)$/,'');
 if(cat==='movies')return movieDetails(src,extract,o);
 if(cat==='video'){
  const dev=ibox(src,['developer','developers']),pub=ibox(src,['publisher','publishers']);if(dev.length||pub.length)o.by=(dev[0]||pub[0]).replace(/\s*\(.*\)$/,'');
  const pf=ibox(src,['platform','platforms']);if(pf.length)o.platform=pf[0];
  return o;
 }
 const pub=ibox(src,['publisher','publishers']);if(pub.length)o.by=pub[0].replace(/\s*\(.*\)$/,'');
 const pl=ibox(src,['players','player_count']).join(' ');
 if((m=pl.match(/(\d+)\s*(?:[–—\-]|to)\s*(\d+)/i)))o.players=m[1]+'-'+m[2];else if((m=pl.match(/(\d+)\s*\+/)))o.players=m[1]+'+';else if((m=pl.match(/\d+/)))o.players=m[0];
 const pt=ibox(src,['playing_time','playtime','play_time','playing time']).join(' ');
 if((m=pt.match(/(\d+)\s*(?:[–—\-]|to)\s*(\d+)\s*(hour|hr|h\b|min)/i))){const k=/min/i.test(m[3])?1:60;o.minutes=Math.round(((+m[1]+ +m[2])/2*k)/5)*5}
 else if((m=pt.match(/(\d+(?:\.\d+)?)\s*(hour|hr|h\b|min)/i)))o.minutes=Math.round(+m[1]*(/min/i.test(m[2])?1:60));
 const how=gameplay(extract);if(how)o.rules=how;
 return o;
}
// Is a found title really what was typed? Most of the title's main words must appear in the search
// (close spellings count), and "List of…" pages never count.
const STOPW=new Set(['the','and','for','with','from','book','books','novel','album','game','board','video','series','edition','volume','vol']);
const toks=v=>fold(v).toLowerCase().replace(/\([^)]*\)/g,' ').split(/[^a-z0-9]+/).filter(w=>w.length>2&&!STOPW.has(w));
function relevant(q,title){
 if(/^list of\b/i.test(String(title||'')))return false;
 const qt=toks(q),tt=toks(title);if(!tt.length){const a=fold(title).toLowerCase().replace(/[^a-z0-9]/g,''),b=fold(q).toLowerCase().replace(/[^a-z0-9]/g,'');return a.length>0&&b.includes(a)&&a.length>=b.length*0.5}
 const near=(a,b)=>a===b||(a.length>4&&b.length>4&&a.slice(0,5)===b.slice(0,5));
 return tt.filter(w=>qt.some(x=>near(x,w))).length/tt.length>=0.6;
}
// Books: the found title must match the search, and the search must be mostly explained by that
// title and author. Stops a single word ("Land") winning for "In the Land of Blue Burqas".
function bookFit(q,title,by){
 const qt=toks(q),tt=toks(title),bt=toks(by);if(!qt.length)return relevant(q,title)?1:0;
 const near=(a,b)=>a===b||(a.length>4&&b.length>4&&a.slice(0,5)===b.slice(0,5));
 if(!relevant(q,title))return 0;
 const cov=qt.filter(x=>tt.concat(bt).some(w=>near(x,w))).length/qt.length;
 return cov>=0.5?cov+tt.filter(w=>qt.some(x=>near(x,w))).length/Math.max(tt.length,1):0;
}
const bestBook=(q,list,ti,au)=>{let best=null,bs=0;for(const x of list){const sc=bookFit(q,ti(x),au(x));if(sc>bs){bs=sc;best=x}}return best};
// Drop filler people naturally type first: "book …", "album called …", "game: …"
const cleanQ=q=>String(q).trim().replace(/^(the\s+)?(book|novel|album|record|cd|tape|cassette|board game|video game|game)\s*(title|called|named)?\s*[:\-]?\s+/i,'').trim()||String(q).trim();
async function wiki(q,ref){
 let s=await J(`https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(q)}&srlimit=6&srinfo=suggestion&format=json&origin=*`);
 let hit=((s.query&&s.query.search)||[]).find(r=>relevant(ref||q,r.title)&&(!ref||relevant(r.title,ref)));
 const sug=s.query&&s.query.searchinfo&&s.query.searchinfo.suggestion;
 if(!hit&&sug){s=await J(`https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(sug)}&srlimit=6&format=json&origin=*`);hit=((s.query&&s.query.search)||[]).find(r=>relevant(ref||sug,r.title)&&(!ref||relevant(r.title,ref)))}
 const t=hit&&hit.title;if(!t)return null;
 const p=await J(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(t.replace(/ /g,'_'))}`);
 return {title:p.title,desc:two(p.extract),cover:(p.thumbnail&&p.thumbnail.source)||''};
}
/* ---------- movies: Wikipedia for now. A movie database can replace the inside of movieFind without touching the rest. ---------- */
const MVGENRE=[[/documentary/,'Documentary'],[/animat|anime/,'Animation'],[/musical/,'Musical'],[/romantic comedy/,'Rom-com'],[/science fiction|sci-?fi|space opera/,'Sci-fi'],[/superhero/,'Superhero'],[/horror|slasher/,'Horror'],[/fantasy/,'Fantasy'],[/western/,'Western'],[/\bwar\b/,'War'],[/thriller/,'Thriller'],[/mystery|noir/,'Mystery'],[/crime|gangster|heist/,'Crime'],[/comedy/,'Comedy'],[/biograph/,'Biopic'],[/roman(ce|tic)/,'Romance'],[/adventure/,'Adventure'],[/action/,'Action'],[/historical/,'Historical'],[/drama/,'Drama'],[/family|children/,'Family']];
function movieDetails(src,extract,o){
 if(!/\{\{\s*Infobox (film|movie)/i.test(src))return {};
 const by=ibox(src,['director','directors']);if(by.length)o.by=by.join(', ');
 const min=ibox(src,['runtime','running_time']).join(' ').match(/(\d+)\s*min/i);if(min)o.minutes=+min[1];
 const intro=String(extract||'').split(/\n/)[0],kind=(intro.match(/\b(?:is|was) an? (.{0,120}?)\bfilms?\b/i)||['',intro.slice(0,120)])[1].toLowerCase();
 const g=MVGENRE.find(([re])=>re.test(kind));if(g)o.genre=g[1];else delete o.genre;
 o.desc=two(intro);o.film=true;return o;
}
async function movieFind(line){
 const {name,fm}=mvSplit(line);if(!name)return null;
 const bare=t=>t.replace(/\s*\([^)]*\bfilm\)$/i,''),ym=name.match(/^(.+?)[\s(]+((?:19|20)\d\d)\)?$/),year=ym?+ym[2]:0,plainName=ym?ym[1].trim():name;
 const s=await J(`https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(name+' film')}&srlimit=10&format=json&origin=*`);
 // Best first: the exact title, then the year typed after it, then how much of the search the title covers
 const cover=t=>{const a=toks(plainName),b=toks(t);return a.length?a.filter(w=>b.includes(w)).length/a.length:0};
 const score=t=>(norm(bare(t))===norm(name)||norm(bare(t))===norm(plainName)?4:0)+(year&&t.includes(year)?3:0)+(/\bfilm\)$/i.test(t)?1:0)+cover(bare(t));
 const hits=((s.query&&s.query.search)||[]).map(r=>r.title).filter(t=>relevant(name,bare(t))).map((t,i)=>({t,n:score(t)-i/100})).sort((a,b)=>b.n-a.n).slice(0,4);
 for(const h of hits){
  const o=await wikiDetails(h.t,'movies');if(!o.film)continue;
  if(year&&!bare(h.t).includes(year)&&o.year&&Math.abs(o.year-year)>1)continue;
  delete o.film;return Object.assign(o,{cat:'movies',title:bare(h.t)},fm?{platform:fm}:{});
 }
 return null;
}
// Store listings: "Jaws (4K Ultra HD + Blu-ray) [Widescreen]" is the movie Jaws on DVD
async function movieUpc(title,code){
 const {name,fm}=mvSplit(title),t=name.replace(/\s*[(\[][^)\]]*[)\]]/g,' ').replace(/\b(widescreen|full ?screen|(special|collector'?s|limited|anniversary|\d+th anniversary) edition|steelbook|digital (copy|code|hd)|\d-disc( set)?)\b/ig,' ').replace(/[\s+,:;/|–-]+$/,'').replace(/\s+/g,' ').trim()||title;
 let o=null;try{o=await movieFind(t)}catch(e){}
 return Object.assign({title:t},o,{cat:'movies',barcode:code},fm?{platform:fm}:{});
}
async function book(isbn){
 const d=await J(`https://openlibrary.org/api/books?bibkeys=ISBN:${isbn}&format=json&jscmd=data`),b=d['ISBN:'+isbn];if(!b)return null;
 return {cat:'books',title:b.title+(b.subtitle?': '+b.subtitle:''),by:(b.authors||[]).map(a=>a.name).join(', '),year:yr(b.publish_date),genre:((b.subjects||[])[0]||{}).name||'',cover:(b.cover&&b.cover.medium)||'',barcode:isbn};
}
async function bookSearch(q){
 const w=q.split(/\s+/).filter(Boolean);let b=null;
 // Try the whole search, then drop words off the end (handles a misspelled author tacked on)
 for(let n=w.length,tries=0;n>=Math.min(2,w.length)&&tries<4&&!b;n--,tries++){
  const qq=w.slice(0,n).join(' '),d=await J(`https://openlibrary.org/search.json?q=${encodeURIComponent(qq)}&limit=5&fields=title,author_name,first_publish_year,subject,cover_i,number_of_pages_median`);
  b=bestBook(q,d.docs||[],x=>x.title,x=>(x.author_name||[]).join(' '));
 }
 if(!b)return null;
 return {cat:'books',title:b.title,by:(b.author_name||[])[0]||'',year:b.first_publish_year||'',pages:b.number_of_pages_median||'',genre:pickGenre(b.subject||[]),cover:b.cover_i?`https://covers.openlibrary.org/b/id/${b.cover_i}-M.jpg`:''};
}
const music=async q=>((await J(`https://musicbrainz.org/ws/2/release/?query=${encodeURIComponent(q)}&limit=8&fmt=json`)).releases)||[];
const mbRel=r=>({cat:FMT((r.media||[]).map(m=>m.format||'').join(' ')),title:r.title,by:(r['artist-credit']||[]).map(a=>(a.name||'')+(a.joinphrase||'')).join(''),year:yr(r.date),cover:r['release-group']&&r['release-group'].id?`https://coverartarchive.org/release-group/${r['release-group'].id}/front-500`:`https://coverartarchive.org/release/${r.id}/front-500`,barcode:r.barcode||'',location:r.location||''});
async function addWiki(o,kind){
 if(!$('f_desc')||$('f_desc').value)return;
 try{const w=await wiki(`${o.title} ${o.by||''} ${kind}`,o.title);if(w&&w.desc)fill({desc:w.desc})}catch(e){}
}
const done=()=>{$('st').textContent='Filled in. Check it, then tap Save.'};

async function wdesc(o,kind){try{const w=await wiki(`${o.title} ${o.by||''} ${kind}`,o.title);return (w&&w.desc)||''}catch(e){return ''}}
// Store listings pad game names with the maker and extras: "Spin Master Games We're Still Good Party Game for Adults"
function upcName(t,brand){
 let n=String(t||'');if(brand){const b=n.replace(new RegExp('^'+brand.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\s*','i'),'');if(b.replace(/^\s*[(,:].*$/,'').trim())n=b}
 n=n.replace(/\s+[-–|]\s+.*$|\s*[(,:].*$/,'').replace(/\b(spin master|hasbro gaming|hasbro|mattel|asmodee|ravensburger|board game|card game|party game|family game|strategy game|games?|gaming|for (adults|kids|families|teens)|ages? \d+.*|\d+\s*(-|to)\s*\d+ players?|\d+ players?)\b/gi,' ').replace(/\d+\+/g,' ').replace(/\s+/g,' ').trim();
 return n||String(t||'').trim();
}
async function upcGame(code,cat,choose){
 const u=await J(`https://api.upcitemdb.com/prod/trial/lookup?upc=${code}`),it=(u.items||[])[0];if(!it)return null;
 if(cat==='movies')return movieUpc(it.title,code);
 const name=upcName(it.title,it.brand);
 if(cat==='games'){const g=await gameLookup(name,choose)||(name!==it.title?await gameLookup(it.title.replace(/\s*[-–(].*$/,''),choose):null);if(g){if(!g.choices)g.barcode=code;return g}}
 const o={cat,title:cat==='games'?name:it.title,barcode:code};
 try{const w=await wiki(o.title+(cat==='games'?' board game':cat==='video'?' video game':''));if(w){o.desc=w.desc;o.cover=w.cover;if(cat==='games'||cat==='video'){try{Object.assign(o,await wikiDetails(w.title,cat))}catch(e){}}}}catch(e){}
 return o;
}
async function resolveCode(code,cat,choose){
 if(/^97[89]\d{10}$/.test(code)){const b=await bookByIsbn(code);if(b)return b}
 // Games, video games and movies: try the product database first, then music in case a record was scanned on this shelf
 if(cat==='games'||cat==='video'||cat==='movies'){try{const g=await upcGame(code,cat,choose);if(g)return g}catch(e){}}
 {const d=await dgBarcode(code,cat);if(d){d.desc=await wdesc(d,'album');return d}}
 const rs=await music('barcode:'+code);
 if(rs.length){const m=mbRel(rs[0]);if(!m.cat)m.cat=isMusic(cat)?cat:'records';m.desc=await wdesc(m,'album');m.barcode=code;return m}
 if(cat!=='games'&&cat!=='video'&&cat!=='movies'){try{const g=await upcGame(code,cat,choose);if(g)return g}catch(e){}}
 return null;
}
async function lookupCode(raw){
 const code=String(raw).replace(/[^\dX]/gi,''),st=$('st');if(!st)return;
 st.textContent='Looking up '+code+'…';$('f_barcode').value=code;
 const cat=$('f_cat').value;
 try{const o=await resolveCode(code,cat,!($('f_id')&&$('f_id').value));if(o&&o.choices){bggChoices(o.choices);return}if(o){fill(o);done()}
  else{st.textContent=cat==='games'||cat==='video'||cat==='movies'?'This barcode isn\'t in the free databases. Type the name above and tap Look up, or snap the box title. The barcode is still saved with it.':'No match for that barcode. Type the title above instead.';if($('look'))$('look').focus()}}
 catch(e){st.textContent='Lookup failed. Check your connection, or type the title.'}
}

/* ---------- quick scan ---------- */
let QSEEN=new Set();
// Words for the Type a list box on each shelf
function qlText(cat){
 const ai=w=>`Tip: snap a photo of a shelf and ask Claude or another AI app to list ${w}, one per line. Paste that list here.`;
 if(cat==='books')return {tip:ai('each title and author'),ph:'One per line. Add the author if you know it, like Beloved Toni Morrison',help:'Each book is saved to the bookcase and shelf above. Books that share a title wait for you to pick.'};
 if(isMusic(cat))return {tip:ai('each album and artist'),ph:'One per line: an album and artist (ABBA Gold) or a catalog number (FC 35730)',help:'Catalog numbers work best with their letters. Ones that match more than one record wait for you to pick.'};
 if(cat==='games')return {tip:ai('each game name'),ph:'Parks\nCodenames\nTicket to Ride',help:'Each game is looked up on BoardGameGeek. Games that share a name wait for you to pick.'};
 if(cat==='movies')return {tip:ai('each movie title'),ph:'One per line, like Jaws or The Princess Bride',help:'Each movie is looked up on Wikipedia. Add the year for remakes, like Dune 1984.'};
 return {tip:ai('each game name and system'),ph:'One per line, like Mario Kart 8 Switch',help:'Each game is looked up on Wikipedia.'};
}
// Scan or type: each shelf remembers which tab you used last.
function qmode(m,save){
 const cat=$('q_cat').value;
 if(save)try{localStorage.setItem('hs-qmode-'+cat,m)}catch(e){}
 document.querySelectorAll('#qtabs button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===m));
 $('qlrow').hidden=m!=='list';
 if(m==='list'){stopScan();if($('st'))$('st').textContent=''}
 else if(!QR){$('st').textContent='Point the camera at a barcode.';startScan(onQuick,true)}
}
function qcatSet(cat){
 const t=qlText(cat);$('qltip').textContent=t.tip;$('q_list').placeholder=t.ph;$('qlhelp').textContent=t.help;
 $('qfmrow').hidden=cat!=='movies';$('qbinrow').hidden=cat!=='games';$('qbkrow').hidden=cat!=='books';
 // Many board game barcodes aren't in the free databases, so games start on the list tab
 let m=cat==='games'?'list':'scan';try{m=localStorage.getItem('hs-qmode-'+cat)||m}catch(e){}
 qmode(m);
}
function quick(){
 stopScan();QSEEN=new Set();CNQ=[];
 const k=(location.hash||'').slice(1),cat=hashCat(k),t=qlText(cat);
 sheet(`<div class="hd"><h2 style="flex:1">Quick add</h2><button class="x" data-a="close" aria-label="Close">&times;</button></div>
 <p class="meta" style="margin:0">Scan barcodes one after another, or type a list. Each is saved as soon as it's found. Scanned books and music sort themselves; everything else goes on this shelf:</p>
 <select id="q_cat" aria-label="Shelf" style="margin-top:8px">${CATS.map(c=>`<option value="${c.k}"${c.k===cat?' selected':''}>${c.n}</option>`).join('')}</select>
 <div id="qfmrow"${cat==='movies'?'':' hidden'}><label class="f" for="q_fm">How you own these</label><select id="q_fm">${[...MVPHYS,...MVDIG].map(f=>`<option${f===((MVSHELF.find(c=>c.k===k)||{}).add||(k==='digital'?MVDIG[0]:'DVD'))?' selected':''}>${esc(f)}</option>`).join('')}</select><p class="meta" style="margin:4px 0 0">A format in the barcode or on the line is used instead.</p></div>
 <div id="qbinrow"${cat==='games'?'':' hidden'}><label class="f" for="q_bin">Clear bin # for these games (optional)</label><input id="q_bin" inputmode="numeric" placeholder="Blank if in their own boxes"></div>
 <div id="qbkrow"${cat==='books'?'':' hidden'}><p class="meta" style="margin:0 0 4px">Where these books go (optional). Every book you scan gets this spot.</p><div class="two"><div><label class="f" for="q_bkc_s">Bookcase</label>${bkcPick('q_bkc','')}</div><div><label class="f" for="q_bks">Shelf (1 = top)</label><select id="q_bks">${['',1,2,3,4,5,6,7,8].map(n=>`<option value="${n}">${n||'—'}</option>`).join('')}</select></div></div></div>
 <div class="qtabs" id="qtabs" role="group" aria-label="How to add"><button data-a="qmode" data-m="scan">Scan barcodes</button><button data-a="qmode" data-m="list">Type a list</button></div>
 <div id="qlrow" hidden>
 <p class="aitip" id="qltip">${t.tip}</p>
 <textarea id="q_list" rows="5" placeholder="${esc(t.ph)}" aria-label="List, one per line"></textarea>
 <p class="meta" id="qlhelp" style="margin:4px 0 0">${t.help}</p>
 <div class="row"><button class="btn pri" data-a="qlgo" style="flex:1">Add these</button></div></div>
 <div id="reader" hidden></div><div class="status" id="st" aria-live="polite"></div>
 <div class="qlist" id="qlist"></div>
 <div class="row"><button class="btn" data-a="close" style="flex:1">Done</button></div>`);
 if(!USER&&!DEMO){$('st').textContent='Sign in first to save.';return}
 qcatSet(cat);
}
async function onQuick(raw){
 const code=String(raw).replace(/[^\dX]/gi,'');if(!code||QSEEN.has(code))return;QSEEN.add(code);
 try{navigator.vibrate&&navigator.vibrate(60)}catch(e){}
 const li=document.createElement('div');li.className='qi t';li.textContent='Looking up '+code+'…';$('qlist').prepend(li);
 const dup=D.find(i=>i.barcode===code);if(dup){li.className='qi n';li.innerHTML=`<span><b>Already on the shelf</b><small>${esc(dup.title)}</small></span><button class="btn sm" data-a="qforce" data-code="${esc(code)}">Add another</button>`;return}
 qAdd(code,li);
}
async function qAdd(code,li,force){
 li.className='qi t';li.textContent='Looking up '+code+'…';
 let o=null;try{o=await resolveCode(code,$('q_cat')?$('q_cat').value:'games')}catch(e){}
 if(!o){li.className='qi n';li.innerHTML=`<span>No match for ${esc(code)}</span><button class="btn sm" data-a="qhand" data-code="${esc(code)}">Add by hand</button>`;return}
 if(o.cat==='movies'&&!o.platform&&$('q_fm'))o.platform=$('q_fm').value;
 if(o.cat==='games'&&$('q_bin')&&$('q_bin').value.trim())o.location=$('q_bin').value.trim();
 if(o.cat==='books'&&$('q_bkc')){const w=spotTxt($('q_bkc').value,+$('q_bks').value);if(w)o.location=w}
 if(!force){const d=findDup(o);if(d&&newFmts(d,o).length){await qMerge(d,o,li);return}if(d){li.className='qi n';li.innerHTML=`<span><b>Already on the shelf</b><small>${esc(d.title)}</small></span><button class="btn sm" data-a="qforce" data-code="${esc(code)}">Add another</button>`;return}}
 if(DEMO){li.className='qi';li.innerHTML=`${cv(o)}<span><b>${esc(o.title)}</b><small>Preview only, not saved</small></span><span></span>`;return}
 const {data,error}=await sb.from('items').insert(toRow(o)).select().single();
 if(error){li.textContent='Could not save '+o.title+': '+saveErr(error,o);return}
 li.className='qi';li.innerHTML=`${cv(o)}<span><b>${esc(o.title)}</b><small>${esc(C(o.cat).n)}${o.location?' · '+esc(bin(o.location)):''}${o.by?' · '+esc(o.by):''}</small></span><button class="btn sm" data-a="qundo" data-id="${esc(data.id)}">Undo</button>`;
 load();
}
// Typed book titles in Quick add: each is looked up and saved to the chosen bookcase and shelf
let BTQ=[];
async function qbt(){
 const box=$('q_bt'),lines=box.value.split(/\n+/).map(l=>l.trim()).filter(Boolean),where=spotTxt($('q_bkc').value,+$('q_bks').value);
 if(!lines.length){box.focus();return}
 if(!USER&&!DEMO){$('st').textContent='Sign in first to save.';return}
 box.value='';$('st').textContent='Looking up '+lines.length+(lines.length>1?' books…':' book…');
 for(const line of lines){
  const n=BTQ.length,li=document.createElement('div');li.className='qi t';li.textContent='Looking up '+line+'…';$('qlist').prepend(li);
  BTQ.push({line,where,li});
  let o=null;try{o=await findBook(line)}catch(e){}
  if(!o||!o.title){li.className='qi n';li.innerHTML=`<span>No match for ${esc(line)}</span><button class="btn sm" data-a="bthand" data-i="${n}">Add by hand</button>`;continue}
  o.cat='books';if(where)o.location=where;if(!o.desc){try{o.desc=await wdesc(o,'book')}catch(e){}}
  BTQ[n].o=o;await qSaveItem(o,li,false,{a:'btforce',i:n});
 }
 $('st').textContent='Done.';
}
// Typed catalog numbers in Quick add: one match is saved, several wait for a pick
let CNQ=[];
async function qMerge(d,o,li){const nf=newFmts(d,o).join(', '),e=await addFmts(d,o);
 li.className=e?'qi t':'qi';li.innerHTML=e?'Could not save '+esc(d.title)+': '+esc(e.message):`${cv(d)}<span><b>${esc(d.title)}</b><small>Already yours, added ${esc(nf)}</small></span><span></span>`;if(!e)render()}
async function qSaveItem(o,li,force,again){
 if(!force){const d=findDup(o);if(d&&newFmts(d,o).length){await qMerge(d,o,li);return}if(d){li.className='qi n';li.innerHTML=`<span><b>Already on the shelf</b><small>${esc(d.title)}</small></span><button class="btn sm" data-a="${again.a}" data-i="${again.i}">Add another</button>`;return}}
 if(DEMO){li.className='qi';li.innerHTML=`${cv(o)}<span><b>${esc(o.title)}</b><small>Preview only, not saved</small></span><span></span>`;return}
 const {data,error}=await sb.from('items').insert(toRow(o)).select().single();
 if(error){li.className='qi t';li.textContent='Could not save '+o.title+': '+saveErr(error,o);return}
 li.className='qi';li.innerHTML=`${cv(o)}<span><b>${esc(o.title)}</b><small>${esc(C(o.cat).n)}${o.by?' · '+esc(o.by):''}</small></span><button class="btn sm" data-a="qundo" data-id="${esc(data.id)}">Undo</button>`;
 load();
}
// The whole number as typed, plus spacing variants: "Sd33-219" -> SD33-219, SD 33-219, SD-33-219
function cnWhole(line){
 const raw=String(line).trim().toUpperCase().replace(/\s+/g,' '),m=raw.match(/^([A-Z]{1,6})[ -]?(\d[\d-]*[A-Z]?)$/);
 return m?[raw,m[1]+' '+m[2],m[1]+'-'+m[2],m[1]+m[2]]:[raw];
}
// Type a list in Quick add: one line at a time, for any shelf
const catnoLike=l=>/^\s*[A-Z]{0,6}[ -]?\d[\d-]{2,}[A-Z]?\s*$/i.test(l);
async function qlFind(line,cat){
 // Returns {o} for one match, {list} for several, or {} for none
 if(cat==='books'){const l=await bookCands(line);if(l.length>1)return {list:l};
  const o=l.length?await finishBook(gbItem(l[0])):await findBook(line);return o&&o.title?{o}:{}}
 if(isMusic(cat)){
  if(catnoLike(line)){const l=await cnFind(line,cat);if(l.length>1)return {list:l};if(l.length)return {o:await qlResolve({cat},l[0])}}
  const o=await dgSearch(line,cat);return o&&o.title?{o}:{}}
 if(cat==='games'){const l=await bggCands(line);if(l.length>1)return {list:l};return l.length?{o:await qlResolve({cat},l[0])}:{}}
 if(cat==='movies'){const o=await movieFind(line);return o?{o}:{}}
 // Video games: a system name on the line (Mario Kart 8 Switch) fills in the platform
 const PF=[[/\b(nintendo )?switch( 2)?\b/i,'Switch'],[/\bps ?5\b|playstation 5/i,'PS5'],[/\bps ?4\b|playstation 4/i,'PS4'],[/\bps ?3\b|playstation 3/i,'PS3'],[/\bps ?2\b|playstation 2/i,'PS2'],[/\bxbox series [xs]\b/i,'Xbox Series X'],[/\bxbox one\b/i,'Xbox One'],[/\bxbox 360\b/i,'Xbox 360'],[/\bwii u\b/i,'Wii U'],[/\bwii\b/i,'Wii'],[/\bn64\b|nintendo 64/i,'N64'],[/\bgamecube\b/i,'GameCube'],[/\b3ds\b/i,'3DS'],[/\bgame ?boy\b/i,'Game Boy'],[/\bsnes\b/i,'SNES'],[/\bnes\b/i,'NES'],[/\bpc\b|\bsteam\b/i,'PC']];
 let pf='',name=line;for(const [re,v] of PF)if(re.test(name)){pf=v;name=name.replace(re,' ').replace(/\s+/g,' ').trim();break}
 let w=null;try{w=await wiki(name+' video game')}catch(e){}
 if(!w||!w.title||!relevant(name,w.title))return {};
 const o={cat,title:w.title.replace(/\s*\([^)]*\)\s*$/,''),desc:w.desc,cover:w.cover};try{Object.assign(o,await wikiDetails(w.title,'video'))}catch(e){}
 if(pf)o.platform=pf;
 return {o};
}
async function qlResolve(q,r){
 if(q.cat==='books')return await finishBook(gbItem(r));
 if(isMusic(q.cat)){const o=dgItem(r);o.tracks=await dgTracks(o.dgid);return o}
 const g=Object.assign({},r);delete g.thumb;delete g.fans;try{await gameRules(g)}catch(e){}return g;
}
function qlOpt(q,r,j,n){
 let o,sub;
 if(q.cat==='books'){o=gbItem(r);sub=[o.by||'Unknown author',o.year,o.pages&&o.pages+' pages']}
 else if(isMusic(q.cat)){o=dgItem(r);sub=[o.by,o.year,r.label&&r.label[0],r.country];o.cover=r.thumb||o.cover}
 else{o={title:r.title,cover:r.thumb||r.cover};sub=[r.by,r.year,r.players&&r.players+' players']}
 return `<button class="dgopt" data-a="qlpick" data-i="${n}" data-j="${j}">${o.cover?`<img src="${esc(o.cover)}" alt="">`:'<span class="dgimg"></span>'}<span><b>${esc(o.title)}</b><br>${sub.filter(Boolean).map(esc).join(' · ')}</span></button>`;
}
async function qlSave(n,o,force){
 const q=CNQ[n];if(!q)return;
 if(!o){q.li.className='qi t';q.li.textContent='Adding '+q.line+'…';o=await qlResolve(q,q.r)}
 if(!force){o.cat=q.cat;if(q.fm&&!o.platform)o.platform=q.fm;if(q.where)o.location=q.where;if(q.cat==='books'&&!o.desc){try{o.desc=await wdesc(o,'book')}catch(e){}}}
 q.o=o;await qSaveItem(o,q.li,force,{a:'qlforce',i:n});
}
const qlWaiting=()=>CNQ.filter(q=>q.list&&!q.r&&!q.skip).length;
async function qlgo(){
 const box=$('q_list'),cat=$('q_cat').value,lines=box.value.split(/\n+/).map(l=>l.replace(/^\s*(\d+[.)]|[-*•])\s+/,'').trim()).filter(Boolean);
 if(!lines.length){box.focus();return}
 if(!USER&&!DEMO){$('st').textContent='Sign in first to save.';return}
 const where=cat==='books'?spotTxt($('q_bkc').value,+$('q_bks').value):cat==='games'?$('q_bin').value.trim():'';
 const fm=cat==='movies'?$('q_fm').value:'';
 box.value='';$('st').textContent=`Looking up ${lines.length} ${lines.length>1?'items':'item'}…`;
 for(const line of lines){
  const n=CNQ.length,li=document.createElement('div');li.className='qi t';li.textContent='Looking up '+line+'…';$('qlist').prepend(li);
  CNQ.push({line,cat,li,where,fm});
  let f={};try{f=await qlFind(line,cat)}catch(e){}
  if(f.list){CNQ[n].list=f.list;li.className='qi n';li.innerHTML=`<span><b>${esc(line)}</b><small>${f.list.length} matches</small></span><button class="btn sm" data-a="qlshow" data-i="${n}">Pick one</button>`;continue}
  if(f.o){await qlSave(n,f.o);continue}
  li.className='qi n';li.innerHTML=`<span>No match for ${esc(line)}</span><button class="btn sm" data-a="qlhand" data-i="${n}">Add by hand</button>`;
 }
 const w=qlWaiting();$('st').textContent=w?`Done. ${w} waiting for you to pick.`:'Done.';
}
async function cnFind(line,cat){
 const c=catnoOf(line),d=String(line).replace(/\D/g,'');
 const tries=[...new Set([...cnWhole(line),...(c?[c,c.replace(' ','-'),c.replace(' ','')]:[]),...(/^\s*\d{3,6}\s*$/.test(line)?[d]:[])])];
 for(const v of tries){const l=await dgCatnoAll(v,cat);if(l.length)return l}
 return [];
}

let LK=0;
async function textLookup(q,cat,keepTitle){
 if(cat!=='movies')q=cleanQ(q);const my=++LK,st=$('st'),btn=document.querySelector('[data-a=look]'),live=()=>my===LK&&$('st');
 st.textContent='Looking up…';if(btn){btn.disabled=true;btn.textContent='Looking…'}
 const slow=setTimeout(()=>{if(live())$('st').textContent='Still looking… some sources are slow to answer.'},4000);
 try{
  let o=null;
  try{
   if(isMusic(cat)&&/^\s*\d{3,6}\s*$/.test(q)){
    // Just the number part (e.g. 35730 for FC 35730): show choices when several records share it
    const list=await dgCatnoAll(q.trim(),cat);if(!live())return;
    if(list.length>1){clearTimeout(slow);if(btn){btn.disabled=false;btn.textContent='Look up'}dgChoices(list,cat);return}
    if(list.length===1){o=dgItem(list[0]);o.cat=cat;o.tracks=await dgTracks(o.dgid)}
   }
   if(o){}
   else if(cat==='movies')o=await movieFind(q);
   else if(cat==='books'){
    // Several books with this title (If the Shoe Fits): let them pick
    if(!(keepTitle||($('f_id')&&$('f_id').value))){const list=await bookCands(q);if(!live())return;
     if(list.length>1){clearTimeout(slow);if(btn){btn.disabled=false;btn.textContent='Look up'}bookChoices(list);return}
     if(list.length===1)o=await finishBook(gbItem(list[0]))}
    if(!o)o=await findBook(q);
   }
   else if(isMusic(cat)&&(o=await dgSearch(q,cat))){}
   else if(isMusic(cat)){
    const clean=q.replace(/"/g,'');let rs=await music('release:"'+clean+'"');if(!rs.length)rs=await music(clean);
    const want={records:/vinyl|"/i,cds:/cd/i,tapes:/cassette/i}[cat],good=rs.filter(r=>relevant(q,r.title)),r=good.find(r=>want.test((r.media||[]).map(m=>m.format||'').join(' ')))||good[0];
    if(r){o=mbRel(r);o.cat=cat}
   }
  }catch(e){o=null}
  if(!live())return;
  if(o){if(cat==='movies'&&keepTitle)delete o.title;fill(o);if(cat!=='movies')await addWiki(o,cat==='books'?'book':'album');if(live())done();return}
  if(cat==='games'){if(live())$('st').textContent='Checking BoardGameGeek…';const editing=keepTitle||($('f_id')&&$('f_id').value),g=await gameLookup(q,!editing);if(!live())return;if(g&&g.choices){bggChoices(g.choices);return}if(g){if(keepTitle||($('f_id')&&$('f_id').value))delete g.title;fill(g);$('st').textContent='Filled in from BoardGameGeek. Check it, then tap Save.';return}}
  if(cat==='movies'){$('st').textContent='No match. Check the spelling or add the year, or fill it in by hand.';return}
  const pf=cat==='video'&&$('f_platform')?$('f_platform').value.trim():'';
  let w=null;try{w=await wiki(q+(cat==='games'?' board game':cat==='video'?' '+(pf?pf+' ':'')+'video game':isMusic(cat)?' album':cat==='books'?' book':''))}catch(e){}
  if(!live())return;
  if(w){o={desc:w.desc,cover:w.cover};if(!keepTitle&&!($('f_id')&&$('f_id').value))o.title=w.title.replace(/ \((board |video )?game\)$/,'');if(cat==='games'||cat==='video'){if(live())$('st').textContent='Getting players, play time and rules…';try{Object.assign(o,await wikiDetails(w.title,cat))}catch(e){}}if(!live())return;fill(o);const miss=cat==='games'?['players','minutes'].filter(f=>$('f_'+f)&&!$('f_'+f).value):[];$('st').textContent=miss.length?'Filled in what I could find. Add '+miss.map(f=>f==='minutes'?'play time':f).join(' and ')+', then Save.':'Filled in. Check it, then tap Save.';return}
  $('st').textContent='Nothing found after a few tries. Check the spelling, or fill it in by hand.';
 }finally{clearTimeout(slow);const b2=document.querySelector('[data-a=look]');if(my===LK&&b2){b2.disabled=false;b2.textContent='Look up'}}
}

/* ---------- photo of the box: read the title on the phone (Tesseract) ---------- */
let TES=null;
function loadTes(){return TES||(TES=new Promise((ok,no)=>{const sc=document.createElement('script');sc.src='https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js';sc.onload=()=>ok(window.Tesseract);sc.onerror=()=>{TES=null;no(new Error('load'))};document.head.appendChild(sc)}))}
async function prepImage(file){
 const img=await createImageBitmap(file),k=Math.min(1,1600/Math.max(img.width,img.height));
 const c=document.createElement('canvas');c.width=Math.round(img.width*k);c.height=Math.round(img.height*k);
 const g=c.getContext('2d');g.filter='grayscale(1) contrast(1.4)';g.drawImage(img,0,0,c.width,c.height);return c;
}
// Book covers: the biggest lines (title and author), with stray letters from fancy fonts dropped
const SHORTW=new Set(['a','i','an','as','at','be','by','do','go','he','if','in','is','it','me','my','no','of','oh','on','or','so','to','up','us','we']);
function pickBookText(lines){
 const ok=lines.map(l=>({t:l.text.replace(/[^A-Za-z0-9'&:\- ]+/g,' ').split(/\s+/).filter(w=>w.length>2||SHORTW.has(w.toLowerCase())||/^\d+$/.test(w)).join(' '),h:l.bbox.y1-l.bbox.y0,y:l.bbox.y0,c:l.confidence})).filter(l=>l.c>45&&/[A-Za-z]{3,}/.test(l.t)&&!/pseudonym|bestsell|author of|novel$/i.test(l.t));
 if(!ok.length)return '';
 const top=ok.slice().sort((a,b)=>b.h-a.h),big=top[0].h;
 return top.filter(l=>l.h>=big*0.4).slice(0,4).sort((a,b)=>a.y-b.y).map(l=>l.t).join(' ').replace(/\b(\w)(\w*)/g,(m,a,b)=>a.toUpperCase()+b.toLowerCase()).slice(0,100);
}
function pickTitle(lines){
 const ok=lines.map(l=>({t:l.text.replace(/[^A-Za-z0-9'&:!?\- ]+/g,' ').replace(/\s+/g,' ').trim(),h:l.bbox.y1-l.bbox.y0,y:l.bbox.y0,c:l.confidence})).filter(l=>l.c>45&&/[A-Za-z]{3,}/.test(l.t));
 if(!ok.length)return '';
 const top=ok.slice().sort((a,b)=>b.h-a.h),big=top[0].h;
 return top.filter(l=>l.h>=big*0.45).slice(0,2).sort((a,b)=>a.y-b.y).map(l=>l.t).join(' ').replace(/\b(\w)(\w*)/g,(m,a,b)=>a.toUpperCase()+b.toLowerCase()).slice(0,80);
}
async function readBox(file){
 const st=$('st'),cat0=$('f_cat').value;st.textContent='Loading the reader (first time takes a few seconds)…';
 try{
  const T=await loadTes(),c=await prepImage(file);st.textContent=cat0==='books'?'Reading the cover…':'Reading the box…';
  const r=await T.recognize(c,'eng',{logger:m=>{if(m.status==='recognizing text'&&$('st'))$('st').textContent=(cat0==='books'?'Reading the cover… ':'Reading the box… ')+Math.round(m.progress*100)+'%'}});
  const lines=(r.data&&r.data.lines)||[],cat=$('f_cat').value;
  if(isMusic(cat)&&CFG.dgkey){
   const cn=lines.map(l=>catnoOf(l.text)).find(Boolean);
   if(cn){st.textContent='Found catalog number '+cn+'. Looking it up…';const o=await dgCatno(cn,cat);if(o){$('look').value=cn;fill(o);await addWiki(o,'album');done();return}}
   const cands=lines.map(l=>({t:l.text.replace(/[^A-Za-z0-9'& ]+/g,' ').replace(/\s+/g,' ').trim(),h:l.bbox.y1-l.bbox.y0,c:l.confidence})).filter(l=>l.c>55&&/[A-Za-z]{4,}/.test(l.t)).sort((a,b)=>b.h-a.h).slice(0,4);
   for(const c of cands){const o=await dgSearch(c.t,cat);if(o){$('look').value=c.t;fill(o);await addWiki(o,'album');done();return}}
   st.textContent="Couldn't match this cover. Fancy lettering is hard to read. Type the catalog number from the spine or label (like AFLP 1860), or the title.";return
  }
  const t=cat==='books'?pickBookText(lines):pickTitle(lines);
  if(!t){st.textContent="Couldn't read a title. Try closer, with the title filling the photo, or type it.";return}
  $('look').value=t;st.textContent='Read "'+t+'". Looking it up…';
  await textLookup(t,$('f_cat').value);
  if(!$('f_title').value)$('f_title').value=t;
  const s2=$('st');if(s2)s2.textContent+=' Not right? Fix the words above and tap Look up.';
 }catch(e){st.textContent="The photo reader didn't load. Check your connection, or type the title."}
}

/* ---------- find a cover online for whatever title is in the form ---------- */
async function coverOnline(){
 const st=$('st'),cat=$('f_cat').value,t=($('f_title')&&$('f_title').value.trim())||'',by=($('f_by')&&$('f_by').value.trim())||'';
 if(!t){st.textContent='Add a title first.';return}
 st.textContent='Looking for a cover online…';let url='';
 try{
  if(cat==='books'){const b=await findBook(t+(by?' '+by:''));url=b&&b.cover}
  else if(isMusic(cat)&&(url=((await dgSearch(t+(by?' '+by:''),cat))||{}).cover||'')){}
  else if(isMusic(cat)){let rs=await music('release:"'+t.replace(/"/g,'')+'"'+(by?' AND artist:"'+by.replace(/"/g,'')+'"':''));if(!rs.length)rs=await music(t+' '+by);if(rs.length)url=mbRel(rs[0]).cover}
  else if(cat==='games'&&(url=(await bggFind(t).catch(()=>null)||{}).cover||'')){}
  else if(cat==='movies')url=((await movieFind(t+($('f_year').value?' '+$('f_year').value:'')))||{}).cover||'';
  else{const w=await wiki(t+(cat==='games'?' board game':' video game'));if(w){try{url=(await wikiDetails(w.title,cat)).cover||''}catch(e){}url=url||w.cover}}
 }catch(e){}
 if(url){$('f_cover').value=url;preview();st.textContent='Found one. Tap Save to keep it.'}
 else st.textContent='No cover found online. Try Photo instead.';
}

/* ---------- your own cover photo (stored free in Supabase Storage) ---------- */
async function coverPhoto(file){
 const st=$('st');
 if(DEMO||!sb){st.textContent='Cover photos need the real app (Supabase connected).';return}
 if(!USER){st.textContent='Sign in to add cover photos.';return}
 st.textContent='Saving cover photo…';
 try{
  const img=await createImageBitmap(file),k=Math.min(1,800/Math.max(img.width,img.height)),c=document.createElement('canvas');
  c.width=Math.round(img.width*k);c.height=Math.round(img.height*k);c.getContext('2d').drawImage(img,0,0,c.width,c.height);
  const blob=await new Promise(r=>c.toBlob(r,'image/jpeg',0.82));
  const path=`${Date.now()}-${Math.random().toString(36).slice(2,8)}.jpg`;
  const {error}=await sb.storage.from('covers').upload(path,blob,{contentType:'image/jpeg',cacheControl:'31536000'});
  if(error)throw error;
  $('f_cover').value=sb.storage.from('covers').getPublicUrl(path).data.publicUrl;preview();
  st.textContent='Cover photo added. Tap Save to keep it.';
 }catch(e){st.textContent='Could not save the photo: '+((e&&e.message)||'try again')}
}


/* ---------- Can't decide? jukebox reel ---------- */
const PICON={
 listen:`<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17" fill="#24150c"/><circle cx="20" cy="20" r="12" fill="none" stroke="#6b4a33" stroke-width="1.5"/><circle cx="20" cy="20" r="6" fill="#f2b134"/><circle cx="20" cy="20" r="1.6" fill="#24150c"/></svg>`,
 play:`<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="7" y="7" width="26" height="26" rx="6" fill="#f6e7c8" transform="rotate(-10 20 20)"/><g fill="#24150c" transform="rotate(-10 20 20)"><circle cx="14" cy="14" r="2.6"/><circle cx="20" cy="20" r="2.6"/><circle cx="26" cy="26" r="2.6"/></g></svg>`,
 read:`<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M4 10c6-2 11-1 16 3v20c-5-4-10-5-16-3z" fill="#f6e7c8"/><path d="M36 10c-6-2-11-1-16 3v20c5-4 10-5 16-3z" fill="#e9d3a8"/><path d="M20 13v20" stroke="#24150c" stroke-width="1.5"/></svg>`,
 watch:`<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="4" y="16" width="32" height="20" rx="3" fill="#24150c"/><g transform="rotate(-10 4 15)"><rect x="4" y="8" width="32" height="7" rx="2" fill="#f6e7c8"/><path d="M9 8h5l-3 7H6z M19 8h5l-3 7h-5z M29 8h5l-3 7h-5z" fill="#24150c"/></g><path d="M17 21l9 5-9 5z" fill="#f2b134"/></svg>`};
const PRESETS=[['listen','Something to listen to',['records','cds','tapes']],['play','Something to play',['games','video']],['watch','Something to watch',['movies']],['read','Something to read',['books']]];
let PK={cats:['records','cds','tapes'],pl:'',tm:'',g:''},SPIN=false,NOPE=new Set(),PICKED=null;
try{const v=JSON.parse(localStorage.getItem('hs-pick')||'null');if(v&&Array.isArray(v.cats))PK=Object.assign(PK,v);if(!['','s','m','l'].includes(PK.tm))PK.tm=''}catch(e){}
const savePK=()=>{try{localStorage.setItem('hs-pick',JSON.stringify(PK))}catch(e){}};
function mix(){
 const gamesOn=PK.cats.some(c=>c==='games'||c==='video'),readOn=PK.cats.some(c=>c!=='games'&&c!=='video');
 return D.filter(i=>{
  if(!PK.cats.includes(i.cat)||NOPE.has(i.id))return false;
  const isGame=i.cat==='games'||i.cat==='video';
  if(isGame&&gamesOn&&PK.pl){const r=range(i.players),n=+PK.pl;if(r&&(n<6?(n<r[0]||n>r[1]):r[1]<6))return false}
  // Same time buckets as the Board games shelf
  if(i.cat==='games'&&PK.tm){const m=+i.minutes||0,lo=+i.minmin||m;if(!m)return false;
   if(PK.tm==='s'&&!(lo<30))return false;if(PK.tm==='m'&&!(m>=30&&m<=60))return false;if(PK.tm==='l'&&!(m>60))return false}
  if(!isGame&&readOn&&PK.g&&!tags(i.genre).includes(PK.g))return false;
  return true;
 });
}
let PKOPEN=false;
function mixSummary(){
 const names=CATS.filter(c=>PK.cats.includes(c.k)).map(c=>c.n),bits=[names.length===CATS.length?'Everything':names.length?names.join(', '):'Nothing picked'];

 return bits.join(' · ');
}
function renderPick(){
 const main=$('main');$('back').hidden=false;setVT(false);$('ttl').textContent="Can't decide?";shelfBand({n:"Can't decide?"});
 const m=mix(),gamesOn=PK.cats.some(c=>c==='games'||c==='video'),other=PK.cats.filter(c=>c!=='games'&&c!=='video');
 const genres=[...new Set(D.filter(i=>other.includes(i.cat)).flatMap(i=>tags(i.genre)))].sort((a,b)=>a.localeCompare(b));
 if(PK.g&&!genres.includes(PK.g))PK.g='';
 $('sub').textContent='';
 const pc=(a,v,l,on)=>`<button class="chip" data-pk="${a}" data-v="${esc(v)}" aria-pressed="${on}">${esc(l)}</button>`;
 main.innerHTML=`<div class="pick">
 <h3 class="mood">What are you in the mood for?</h3>
 <div class="presets">${PRESETS.map(([k,l,cs])=>`<button class="preset p-${k}" data-preset="${k}" aria-pressed="${cs.length===PK.cats.length&&cs.every(c=>PK.cats.includes(c))}">${PICON[k]}<span><small>Something to</small>${l.replace('Something to ','')}</span></button>`).join('')}</div>
 ${gamesOn?`<div class="gamefilt"><div class="chips"><em>Players</em>${pc('pl','','Any',!PK.pl)}${['2','3','4','5','6'].map(n=>pc('pl',n,n==='6'?'6+':n,PK.pl===n)).join('')}</div>
 <div class="chips"><em>Time</em>${[['','Any'],['s','Under 30'],['m','30–60'],['l','60+ min']].map(([v,l])=>pc('tm',v,l,PK.tm===v)).join('')}</div></div>`:''}
 ${other.length&&genres.length?`<div class="chips genrefilt"><em>Genre</em><label class="sl"><select id="pkg" aria-label="Genre"><option value="">Any genre</option>${genres.map(g=>`<option value="${esc(g)}"${PK.g===g?' selected':''}>${esc(g)}</option>`).join('')}</select></label></div>`:''}
 <button class="custom" data-a="pkopen" aria-expanded="${PKOPEN}"><span>Customize the mix</span><small>${esc(mixSummary())}</small><i aria-hidden="true">${PKOPEN?'▴':'▾'}</i></button>
 ${PKOPEN?`<div class="custbox">
 <div class="shgrid">${CATS.map(c=>`<button class="shb" data-pk="cat" data-v="${c.k}" aria-pressed="${PK.cats.includes(c.k)}">${ICON[c.k]}<span>${c.n}</span></button>`).join('')}</div>
 </div>`:''}
 <div class="jukebox"><img class="jbdog" id="jbdog" src="img/m-dance.webp" alt="" aria-hidden="true"><svg class="jbtop" viewBox="0 0 200 74" aria-hidden="true"><path d="M8 72 A92 66.2 0 0 1 192 72 Z" fill="#24150c"/><path d="M8 72 A92 66.2 0 0 1 192 72" fill="none" stroke="#c2452d" stroke-width="8"/><path d="M17 72 A83 59.8 0 0 1 183 72" fill="none" stroke="#e8742a" stroke-width="8"/><path d="M26 72 A74 53.3 0 0 1 174 72" fill="none" stroke="#f2b134" stroke-width="8"/><path d="M35 72 A65 46.8 0 0 1 165 72" fill="none" stroke="#7a8b3a" stroke-width="8"/><path d="M44 72 A56 40.3 0 0 1 156 72" fill="none" stroke="#2f7f7a" stroke-width="8"/><path d="M52 72 A48 34.6 0 0 1 148 72 Z" fill="#3b2314"/><g fill="#f6e7c8" opacity=".55"><circle cx="70" cy="62" r="3"/><circle cx="85" cy="54" r="3"/><circle cx="100" cy="51" r="3"/><circle cx="115" cy="54" r="3"/><circle cx="130" cy="62" r="3"/></g></svg>
  <div class="mixcount"><b>${m.length}</b> ${m.length===1?'thing':'things'} in the mix${NOPE.size?`<small>${NOPE.size} skipped tonight</small>`:''}</div>
  <div class="reelwin${PICKED&&m.find(i=>i.id===PICKED)?' tap':''}"${PICKED&&m.find(i=>i.id===PICKED)?` data-a="open" data-id="${esc(PICKED)}" role="button" tabindex="0" aria-label="${esc(m.find(i=>i.id===PICKED).title)}. Tap for details"`:''}><div class="reel" id="reel">${PICKED&&m.find(i=>i.id===PICKED)?`<div class="rc">${cv(m.find(i=>i.id===PICKED))}</div>`:`<div class="rc empty">${m.length?'Ready when you are':masc('shrug','jb')+'Nothing fits. Loosen the filters.'}</div>`}</div><div class="pointer l"></div><div class="pointer r"></div></div>
  <button class="spin" data-a="spin"${m.length?'':' disabled'}>${PICKED?'Spin again':'Spin'}</button>
 </div>
 <div id="pickres">${PICKED?resultHTML(D.find(i=>i.id===PICKED)):''}</div>
 </div>`;
}
function resultHTML(it){
 if(!it)return '';
 return `<div class="result" data-a="open" data-id="${esc(it.id)}" role="button" tabindex="0" aria-label="${esc(it.title)}. Tap for details"><b>${esc(it.title)}</b><span>${esc(it.by||'')}${it.year?' · '+esc(it.year):''}</span>${it.location?`<div class="binbig">${/^\d+$/.test(String(it.location).trim())?`Clear bin <b>${esc(String(it.location).trim())}</b>`:`Kept in <b>${esc(it.location)}</b>`}</div>`:`<small>${esc(C(it.cat).n)}</small>`}
 <div class="row"><button class="btn" data-a="nope" data-id="${esc(it.id)}">Not tonight</button></div><small class="taphint">Tap the picture for details</small></div>`;
}
// The picture in the jukebox window opens the details once it stops
function markWin(it){const w=document.querySelector('.reelwin');if(!w)return;
 if(it){w.dataset.a='open';w.dataset.id=it.id;w.setAttribute('role','button');w.tabIndex=0;w.setAttribute('aria-label',it.title+'. Tap for details');w.classList.add('tap')}
 else{delete w.dataset.a;delete w.dataset.id;w.removeAttribute('role');w.removeAttribute('tabindex');w.removeAttribute('aria-label');w.classList.remove('tap')}}
function spin(){
 if(SPIN)return;const m=mix();if(!m.length)return;
 const win=m[Math.floor(Math.random()*m.length)],reel=$('reel'),N=Math.min(34,Math.max(18,m.length*2));
 const seq=[];for(let i=0;i<N;i++)seq.push(m[Math.floor(Math.random()*m.length)]);seq.push(win);
 reel.style.transition='none';reel.style.transform='translateY(0)';
 reel.innerHTML=seq.map(it=>`<div class="rc">${cv(it)}</div>`).join('');
 $('pickres').innerHTML='';SPIN=true;markWin(null);if($('jbdog'))$('jbdog').classList.add('on');
 const h=reel.firstElementChild.getBoundingClientRect().height,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const done=()=>{SPIN=false;PICKED=win.id;markWin(win);setTimeout(()=>{const d=$('jbdog');if(d)d.classList.remove('on')},700);try{navigator.vibrate&&navigator.vibrate([30,40,60])}catch(e){}$('pickres').innerHTML=resultHTML(win);const b=document.querySelector('.spin');if(b){b.textContent='Spin again';b.disabled=false}};
 const b=document.querySelector('.spin');if(b){b.disabled=true;b.textContent='Spinning…'}
 if(reduce){reel.style.transform=`translateY(${-h*seq.length+h}px)`;done();return}
 requestAnimationFrame(()=>requestAnimationFrame(()=>{reel.style.transition='transform 3.4s cubic-bezier(.12,.72,.18,1)';reel.style.transform=`translateY(${-h*(seq.length-1)}px)`}));
 setTimeout(done,3500);
}

/* ---------- light / dark switch (starts by following the phone, then remembers your choice) ---------- */
const SUN='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="5" fill="currentColor"/><g stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 1.5v2.5M12 20v2.5M1.5 12H4M20 12h2.5M4.6 4.6l1.8 1.8M17.6 17.6l1.8 1.8M4.6 19.4l1.8-1.8M17.6 6.4l1.8-1.8"/></g></svg>';
const MOON='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" fill="currentColor"/></svg>';
const isDark=()=>{const t=document.documentElement.getAttribute('data-theme');return t?t==='dark':matchMedia('(prefers-color-scheme: dark)').matches};
function themeUI(){const b=$('themeb');if(!b)return;const d=isDark();b.innerHTML=d?SUN:MOON;b.setAttribute('aria-label',d?'Switch to light mode':'Switch to dark mode');const m=document.querySelector('meta[name=theme-color]');if(m)m.setAttribute('content',d?'#24150c':'#e8742a')}
$('themeb')&&$('themeb').addEventListener('click',()=>{const t=isDark()?'light':'dark';document.documentElement.setAttribute('data-theme',t);try{localStorage.setItem('hs-theme',t)}catch(e){}themeUI()});
try{matchMedia('(prefers-color-scheme: dark)').addEventListener('change',themeUI)}catch(e){}
themeUI();

/* ---------- version ---------- */
{const v=$('ver');if(v&&window.HS_VERSION)v.textContent='Home Shelf v'+window.HS_VERSION+(/\/preview\//.test(location.pathname)?' · preview':'')}
function exportHistory(){
 const q=v=>{const t=Array.isArray(v)?(v.length?JSON.stringify(v):''):String(v??'');return /[",\n\r]/.test(t)?'"'+t.replace(/"/g,'""')+'"':t};
 const rows=[['version','date','changes'].join(',')].concat((window.HS_HISTORY||[]).map(r=>r.map(q).join(',')));
 saveCSV(rows,'home-shelf-version-history','Home Shelf version history');
}

function pickRelease(rs,it){
 const named=rs.filter(r=>relevant(it.title,String(r.title||'').split(' - ').slice(1).join(' - ')||r.title));
 return named.find(r=>it.year&&+r.year===+it.year)||named.find(r=>+r.year)||named[0]||null;
}

/* ---------- export ---------- */
async function exportCSV(){
 // Headers match the database columns exactly, so this file can be imported straight back into Supabase.
 const cols=['id','cat','title','by','year','genre','platform','players','minutes','location','pages','desc','rules','cover','barcode','tracks','dgid','minmin','weight','best','coop','age','bggid','lentTo','lentOn','loans','created'];
 const head=['id','cat','title','creator','year','genre','platform','players','minutes','location','pages','descr','rules','cover_url','barcode','tracks','discogs_id','min_minutes','weight','best_players','coop','min_age','bgg_id','lent_to','lent_on','loan_log','created_at'];
 const q=v=>{const t=String(v??'');return /[",\n\r]/.test(t)?'"'+t.replace(/"/g,'""')+'"':t};
 const rows=[head.join(',')].concat(D.slice().sort((a,b)=>a.cat.localeCompare(b.cat)||a.title.localeCompare(b.title)).map(it=>cols.map(c=>q(c==='coop'?(it.coop==='yes'?'true':it.coop==='no'?'false':''):it[c])).join(',')));
 saveCSV(rows,'home-shelf-backup','Home Shelf backup');
}
async function saveCSV(rows,base,label){
 const d=new Date(),day=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
 const name=`${base}-${day}.csv`,blob=new Blob(['\ufeff'+rows.join('\r\n')],{type:'text/csv'});
 try{const file=new File([blob],name,{type:'text/csv'});
  if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],title:label});return}}catch(e){if(e&&e.name==='AbortError')return}
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000);
 toast(label+' saved to your downloads.',4000);
}

/* ---------- sign in ---------- */
function signIn(){
 sheet(`<div class="hd"><h2 style="flex:1">Owner sign in</h2><button class="x" data-a="close" aria-label="Close">&times;</button></div>
 <p class="meta">Guests can browse without signing in. Sign in to add or edit.</p>
 <label class="f" for="si_e">Email</label><input id="si_e" type="email" autocomplete="username">
 <label class="f" for="si_p">Password</label><input id="si_p" type="password" autocomplete="current-password">
 <div class="status" id="st" aria-live="polite"></div>
 <div class="row"><button class="btn pri" data-a="dosignin" style="flex:1">Sign in</button></div>`);
}
async function doSignIn(){
 $('st').textContent='Signing in…';
 const {error}=await sb.auth.signInWithPassword({email:$('si_e').value.trim(),password:$('si_p').value});
 if(error){$('st').textContent=error.message;return}close();toast('Signed in');
}
function ui(){$('fab').hidden=!(USER||DEMO)||!location.hash.slice(1);$('exp').hidden=!(USER||DEMO);if($('exph'))$('exph').hidden=!(USER||DEMO);$('set').hidden=!(USER||DEMO);$('who').hidden=DEMO;$('who').textContent=USER?'Sign out':'Owner sign in';render()}

/* ---------- events ---------- */
document.addEventListener('click',e=>{
 const t=e.target.closest('#exph,[data-pk],[data-preset],[data-k],[data-id],[data-g],[data-a],[data-view],#back,#fab,#scrim,#who,#exp,#set');if(!t)return;
 if(t.id==='scrim'){if(e.target===t)close();return}
 if(t.id==='back'){$('q').value='';if(location.hash)location.hash='';else render();return}
 if(t.id==='fab'){addForm();return}
 if(t.id==='set'){$('q').value='';if(location.hash==='#settings'){window.scrollTo(0,0);render()}else location.hash='settings';return}
 if(t.id==='exp'){exportCSV();return}
 if(t.id==='exph'){exportHistory();return}
 if(t.id==='who'){if(USER)sb.auth.signOut();else signIn();return}
 if(t.dataset.preset){const pr=PRESETS.find(p=>p[0]===t.dataset.preset);PK.cats=pr[2].slice();PICKED=null;savePK();renderPick();return}
 if(t.dataset.pk){const g=t.dataset.pk,v=t.dataset.v;if(g==='cat'){PK.cats=PK.cats.includes(v)?PK.cats.filter(c=>c!==v):PK.cats.concat(v)}else PK[g]=v;PICKED=null;savePK();renderPick();return}
 const a=t.dataset.a;
 if(a==='close'){close();return}
 if(a==='fopen'){FOPEN=!FOPEN;render();return}
 if(a==='fclear'){['wt','co','bin','g'].forEach(k=>delete F[k]);render();return}
 if(a==='spin'){spin();return}
 if(a==='pkopen'){PKOPEN=!PKOPEN;renderPick();return}
 if(a==='open'){detail(t.dataset.id);return}
 if(a==='nope'){NOPE.add(t.dataset.id);PICKED=null;renderPick();toast('Skipped for tonight');return}
 if(a==='scan'){scan();return}
 if(a==='cvweb'){coverOnline();return}
 if(a==='cvclear'){$('f_cover').value='';preview();$('st').textContent='Cover removed. Tap Save to keep the retro art.';return}
 if(a==='quick'){quick();return}
 if(a==='qforce'){qAdd(t.dataset.code,t.closest('.qi'),true);return}
 if(a==='qundo'){if(sb)sb.from('items').delete().eq('id',t.dataset.id).then(({error})=>{const li=t.closest('.qi');if(li){li.className='qi t';li.textContent=error?'Could not undo':'Removed'}load()});return}
 if(a==='qhand'){const c=t.dataset.code,cat=$('q_cat')?$('q_cat').value:'games',fm=cat==='movies'?$('q_fm').value:undefined;close();addForm({cat,barcode:c,platform:fm});$('st').textContent='No match for '+c+'. Type the title and tap Look up, or fill it in.';return}
 if(a==='fmtmerge'){const m=MERGE;if(!m)return;if(DEMO){toast('Preview only. Connect Supabase to save.');return}if(!USER){toast('Sign in to add items.');return}t.disabled=true;addFmts(m.d,m.o).then(e=>{if(e){$('st').textContent='Could not save: '+e.message;return}goShelf(m.o);toast('Saved');load()});return}
 if(a==='fmt'){t.setAttribute('aria-pressed',t.getAttribute('aria-pressed')!=='true');syncFmt();return}
 if(a==='look'){const v=$('look').value.trim();if(v)textLookup(v,$('f_cat').value);return}
 if(a==='save'){save();return}
 if(a==='saveforce'){save(true);return}
 if(a==='qbt'){qbt();return}
 if(a==='btforce'){const q=BTQ[+t.dataset.i];if(q&&q.o)qSaveItem(q.o,q.li,true,{a:'btforce',i:+t.dataset.i});return}
 if(a==='bthand'){const q=BTQ[+t.dataset.i];close();addForm({cat:'books',title:q.line,location:q.where});$('look').value=q.line;$('st').textContent='No match for '+q.line+'. Fix the title and tap Look up, or fill it in.';return}
 if(a==='bkpick'){const x=BKCH[+t.dataset.i];if(!x)return;const o=gbItem(x);fill(o);$('st').textContent='Filled in. Check it, then tap Save.';
  (async()=>{if(!o.genre||o.genre==='Fiction'||o.genre==='Nonfiction'){const g=pickGenre((await gbFull(x.id)).categories);if(g&&$('f_genre')&&(!$('f_genre').value||/^(non)?fiction$/i.test($('f_genre').value)))$('f_genre').value=g}
   if(!o.genre&&$('f_genre')&&!$('f_genre').value){await finishBook(o);if(o.genre)$('f_genre').value=o.genre}})();return}
 if(a==='bgpick'){const g=Object.assign({},BGCH[+t.dataset.i]);if(!g.title)return;delete g.thumb;delete g.fans;fill(g);$('st').textContent='Filled in from BoardGameGeek. Check it, then tap Save.';gameRules(g).then(o=>{if(o.rules&&$('f_title')&&$('f_title').value===g.title)fill({rules:o.rules})});return}
 if(a==='ltrjump'){const have=new Set([...document.querySelectorAll('.ltr .ltrb')].map(b=>b.textContent));
  sheet(`<div class="hd"><h2 style="flex:1">Jump to</h2><button class="x" data-a="close" aria-label="Close">&times;</button></div><div class="ltrgrid">${['#',...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].map(L=>`<button class="ltrg" data-a="ltrgo" data-l="${L}"${have.has(L)?'':' disabled'}>${L}</button>`).join('')}</div>`);return}
 if(a==='ltrgo'){const L=t.dataset.l;close();const d=$('ltr-'+(L==='#'?'num':L));if(d)d.scrollIntoView({behavior:'smooth',block:'start'});return}
 if(a==='dgnone'){const st=$('st');st.textContent='Try adding more to the search (like the author or artist) and tap Look up, or fill it in below.';$('look').focus();return}
 if(a==='qlgo'){qlgo();return}
 if(a==='quiz'){quizSetup();return}
 if(a==='qzmode'){QZ.mode=t.dataset.v;qzSave();quizSetup();return}
 if(a==='qzshelf'){if(t.getAttribute('aria-disabled')==='true')return;QZ.shelf=t.dataset.v;QZ.g='';qzSave();quizSetup();return}
 if(a==='qzkind'){const k=t.dataset.v,on=QZ.kinds.includes(k);if(on&&QZ.kinds.length===1)return;QZ.kinds=on?QZ.kinds.filter(x=>x!==k):[...QZ.kinds,k];qzSave();quizSetup();return}
 if(a==='qzans'){QZ.answer=t.dataset.v;qzSave();quizSetup();return}
 if(a==='qzlen'){QZ.len=t.dataset.v;qzSave();quizSetup();return}
 if(a==='qzgo'){qzStart();return}
 if(a==='qzgo2'){qzStart();return}
 if(a==='qzflip'){const n=$('nc'),on=n.getAttribute('aria-pressed')!=='true';n.setAttribute('aria-pressed',on);n.classList.toggle('flip',on);$('qzrate').hidden=false;if(on)revealAll();return}
 if(a==='qzgot'){QD.done++;QD.i++;learnCard();return}
 if(a==='qzagain'){QD.deck.push(QD.deck[QD.i]);QD.i++;learnCard();return}
 if(a==='qzpick'){const c=QD.deck[QD.i],o=c.opts[+t.dataset.j],right=qnorm(o)===qnorm(c.a);
  document.querySelectorAll('.qzopt').forEach((b,j)=>{if(qnorm(c.opts[j])===qnorm(c.a))b.classList.add('right');else if(b===t)b.classList.add('wrong')});qzMark(right,c);return}
 if(a==='qztype'){const v=$('qz_t').value.trim();if(!v){$('qz_err').textContent='Type an answer first, or tap Skip.';$('qz_t').focus();return}qzMark(typedOK(v,QD.deck[QD.i]),QD.deck[QD.i]);return}
 if(a==='qzskip'){qzMark(false,QD.deck[QD.i]);return}
 if(a==='qznext'){QD.i++;QD.vs&&QD.i<QD.deck.length?vsPass():soloQ();return}
 if(a==='vsgo'){soloQ();return}
 if(a==='qzlearnmiss'){const m=QD.miss.map(c=>Object.assign({},c,{opts:null}));QZ.mode='learn';qzSave();QD={deck:m,i:0,score:0,streak:0,best:0,miss:[],pool:QD.pool,done:0};learnCard();return}
 if(a==='lend'){const it=D.find(i=>String(i.id)===t.dataset.lid);if(it)lendForm(it);return}
 if(a==='lnname'){$('ln_who').value=t.dataset.n;return}
 if(a==='lendsave'){const it=D.find(i=>String(i.id)===t.dataset.lid),who=$('ln_who').value.trim();if(!it)return;if(!who){$('ln_who').focus();$('st').textContent='Add who has it.';return}
  t.disabled=true;setLent(it,who,$('ln_on').value||new Date().toLocaleDateString('en-CA')).then(ok=>{if(ok)detail(it.id);else t.disabled=false});return}
 if(a==='lendback'){const it=D.find(i=>String(i.id)===t.dataset.lid);if(it)returnForm(it);return}
 if(a==='returnsave'){const it=D.find(i=>String(i.id)===t.dataset.lid);if(!it)return;t.disabled=true;setLent(it,'',$('rt_on').value||new Date().toLocaleDateString('en-CA')).then(ok=>{if(ok)detail(it.id);else t.disabled=false});return}
 if(a==='lookup'){lookup();return}
 if(a==='lkgo'){const q=$('lk_q').value.trim();if(!q){$('lk_q').focus();return}stopScan();lkRun(()=>qlFind(q,$('lk_cat').value));return}
 if(a==='lkscan'){if(QR){stopScan();return}$('st').textContent='Point the camera at the barcode.';startScan(code=>lkRun(async()=>{const o=await resolveCode(code,$('lk_cat').value,true);return o&&o.choices?{list:o.choices}:{o}}),false);return}
 if(a==='lkpick'){const r=LKCH&&LKCH[+t.dataset.j];if(!r)return;$('st').textContent='Getting the details…';qlResolve({cat:LKCAT},r).then(o=>{o.cat=o.cat||LKCAT;lkShow(o)});return}
 if(a==='lkback'){lookup();return}
 if(a==='lkadd'){const o=LKIT;if(!o)return;close();addForm(Object.assign({},o));$('st').textContent='Filled in. Check it, then tap Save.';return}
 if(a==='rulesum'){const it=D.find(i=>String(i.id)===t.dataset.rid);if(!it)return;t.disabled=true;t.textContent='Looking…';
  (async()=>{const o=await gameRules({title:it.title});const box=$('rsum');
   if(!o.rules){if(box)box.innerHTML='<p class="meta" style="margin:0">No summary found online for this game. The links below have the full rules.</p>';return}
   if(!DEMO){const {error}=await sb.from('items').update({rules:o.rules}).eq('id',it.id);if(error){if(box)box.innerHTML=`<p class="meta" style="margin:0">Could not save: ${esc(error.message)}</p>`;return}}
   it.rules=o.rules;if(box)box.outerHTML=`<p>${esc(o.rules)}</p>`;if(!DEMO)load()})();return}
 if(a==='qmode'){qmode(t.dataset.m,true);return}
 if(a==='qlshow'){const n=+t.dataset.i,q=CNQ[n];if(!q)return;q.li.className='qi pick';q.li.innerHTML=`<span><b>${esc(q.line)}</b><small>Tap the one you have.</small></span>`+q.list.map((r,j)=>qlOpt(q,r,j,n)).join('')+`<button class="btn" data-a="cnskip" data-i="${n}">None of these</button>`;return}
 if(a==='qlpick'){const n=+t.dataset.i,q=CNQ[n];if(!q)return;q.r=q.list[+t.dataset.j];qlSave(n).then(()=>{const w=qlWaiting();if($('st'))$('st').textContent=w?w+' still waiting for you to pick.':'All set.'});return}
 if(a==='qlforce'){const n=+t.dataset.i,q=CNQ[n];if(q&&q.o)qlSave(n,q.o,true);return}
 if(a==='qlhand'){const q=CNQ[+t.dataset.i];if(!q)return;close();const mv=q.cat==='movies'?mvSplit(q.line):null;addForm({cat:q.cat,location:q.where||undefined,...(mv?{title:mv.name,platform:mv.fm||q.fm}:{})});$('look').value=mv?mv.name:q.line;$('look').focus();$('st').textContent=(q.list?'None matched ':'No match for ')+q.line+'. Change the search and tap Look up, or fill it in.';return}
 if(a==='cnskip'){const n=+t.dataset.i,q=CNQ[n];if(!q)return;q.skip=1;q.li.className='qi n';q.li.innerHTML=`<span><b>${esc(q.line)}</b><small>None matched. Add it by hand when you're done.</small></span><button class="btn sm" data-a="qlhand" data-i="${n}">Add by hand</button>`;const w=qlWaiting();$('st').textContent=w?w+' still waiting for you to pick.':'All set.';return}
 if(a==='dgpick'){const c=DGCH[+t.dataset.i];if(!c)return;const st=$('st');st.textContent='Getting the tracklist…';(async()=>{const o=dgItem(c.r);o.cat=c.cat;o.tracks=await dgTracks(o.dgid);fill(o);await addWiki(o,'album');done()})();return}
 if(a==='signin'){signIn();return}
 if(a==='shelfsw'){setShelf(t.dataset.v,t.getAttribute('aria-checked')!=='true');return}
 if(a==='dosignin'){doSignIn();return}
 if(a==='edit'){const it=D.find(i=>i.id===t.dataset.id);if(it)addForm(Object.assign({},it));return}
 if(a==='del'){if(t.dataset.sure)del(t.dataset.id);else{t.dataset.sure=1;t.classList.add('sure');t.textContent='Tap again to remove'}return}
 if(t.dataset.view){VIEW=t.dataset.view;try{localStorage.setItem('hs-view',VIEW)}catch(e){}render();return}
 if(t.dataset.k){location.hash=t.dataset.k;return}
 if(t.dataset.g){F[t.dataset.g]=F[t.dataset.g]===t.dataset.v?undefined:t.dataset.v;render();return}
 if(t.classList.contains('it')||t.classList.contains('li'))detail(t.dataset.id);
});
document.addEventListener('input',e=>{if(e.target.id==='f_bkc')syncSpot();if(e.target.id==='fmt_o')syncFmt()});
document.addEventListener('change',e=>{if(e.target.dataset&&e.target.dataset.bkc){const inp=$(e.target.dataset.bkc),nw=e.target.value==='__new';inp.hidden=!nw;if(nw){inp.value='';inp.focus()}else inp.value=e.target.value;if(inp.id==='f_bkc')syncSpot()}
 if(e.target.id==='f_bkc'||e.target.id==='f_bks')syncSpot();if(e.target.id==='pkg'){PK.g=e.target.value;PICKED=null;savePK();renderPick();return}if(e.target.id==='cvfile'&&e.target.files[0]){coverPhoto(e.target.files[0]);e.target.value='';return}if(e.target.id==='fgenre'){F.g=e.target.value||undefined;render();return}if(e.target.id==='fbin'){F.bin=e.target.value||undefined;render();return}if(e.target.id==='fsort'){SORT=e.target.value;try{localStorage.setItem('hs-sort-'+(location.hash||'').slice(1),SORT)}catch(x){}render();return}if(e.target.id==='ocr'&&e.target.files[0]){readBox(e.target.files[0]);e.target.value=''}if(e.target.id==='f_cat')swapCat(e.target.value);if(e.target.id==='q_cat'&&$('qlrow'))qcatSet(e.target.value);if(e.target.id==='qz_g'){QZ.g=e.target.value;qzSave();quizSetup()}if(e.target.id==='qz_len'){QZ.len=e.target.value;qzSave();quizSetup()}if(e.target.id==='qz_p1'||e.target.id==='qz_p2'){QZ[e.target.id.slice(3)]=e.target.value.trim();qzSave()}});
document.addEventListener('input',e=>{if(e.target.id==='f_cover'||e.target.id==='f_title')preview()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')close();if(e.key==='Enter'&&e.target.id==='look'){const v=e.target.value.trim();if(v)textLookup(v,$('f_cat').value)}if(e.key==='Enter'&&e.target.id==='si_p')doSignIn()});
$('q').addEventListener('input',render);
addEventListener('hashchange',()=>{F={};window.scrollTo(0,0);render()});

/* ---------- start ---------- */
(async()=>{
 if(DEMO||!window.supabase){if(!DEMO)toast('Could not reach the database. Showing sample items.');ui();load();return}
 sb=supabase.createClient(CFG.url,CFG.key);
 try{D=JSON.parse(localStorage.getItem('hs-cache')||'[]')}catch(e){}
 const {data}=await sb.auth.getSession();USER=data.session?data.session.user:null;ui();
 sb.auth.onAuthStateChange((_e,s)=>{USER=s?s.user:null;ui()});
 load();loadSettings();
 sb.channel('items').on('postgres_changes',{event:'*',schema:'public',table:'items'},()=>load()).subscribe();
})();
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});

}
