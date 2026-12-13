/* THE COSMETIC CABINET: inventory store and matching engine.
   Your inventory lives ONLY in this browser's localStorage (key beautyIndex.cabinet.v1).
   Nothing here is sent anywhere, and no personal inventory ships in the repo.
   Unknown values stay null or "unconfirmed". Names, shades and fragrance variants are never invented. */
(function(){
"use strict";
var R=window.CABINET_RULES,F=window.FACEFILES||{looks:[]};
var KEY="beautyIndex.cabinet.v1",LIPKEY="beautyIndex.lipCocktails.v1";
var BRANDS=["Anastasia Beverly Hills", "Victoria Beckham Beauty", "Victoria's Secret", "Charlotte Tilbury", "Fenty Beauty", "Huda Beauty", "Urban Decay", "Juicy Couture", "Marc Jacobs", "Dear Dahlia", "Too Faced", "Wonderskin", "Maybelline", "Smashbox", "Tresemme", "Burberry", "Givenchy", "Florasis", "Medicube", "Bed Head", "Benefit", "Bvlgari", "Drybar", "EltaMD", "Lancome", "Loreal", "Armani", "Disney", "Revlon", "SHEGLAM", "Sephora", "ONE/SIZE", "Gisou", "Gucci", "Prada", "Stila", "Kiku", "Rolly", "e.l.f.", "L.A.", "MAC", "NARS", "NYX", "YSL", "Dior", "WOW", "Rare Beauty", "Glossier", "Tom Ford", "Chanel", "Estee Lauder", "Clinique", "Laura Mercier", "Milani", "Covergirl", "Essence", "Kosas", "Tarte", "Bobbi Brown", "Hourglass", "Saie", "Summer Fridays", "Laneige", "CeraVe", "La Roche-Posay", "The Ordinary", "Olaplex", "Briogeo", "Kerastase", "Pat McGrath", "Natasha Denona", "Westman Atelier", "Lancôme", "Kylie Cosmetics", "ColourPop", "Morphe", "Hermes", "Versace", "Valentino", "Carolina Herrera", "Jo Malone", "Kayali", "Moschino", "Dolce & Gabbana", "Supergoop", "Neutrogena", "Dyson", "Conair", "T3", "GHD", "Amika", "Tangle Teezer", "Mielle", "Maison Aube", "Atelier Rose"].sort(function(a,b){return b.length-a.length});
function now(){return new Date().toISOString()}
function slug(s){return String(s||"x").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,40)||"x"}
var S=null;
function blank(){return{format:"beauty-index-cabinet",version:1,name:"The Cosmetic Cabinet",profile:{},records:[]}}
function load(){if(S)return S;try{var v=JSON.parse(localStorage.getItem(KEY));S=(v&&v.records)?v:blank()}catch(e){S=blank()}return S}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S));return true}catch(e){return false}}
function uid(base){var ids={};load().records.forEach(function(r){ids[r.id]=1});var n=1,id;do{id="c-"+slug(base)+"-"+n++}while(ids[id]);return id}
function mk(o){var r={id:null,brand:null,name:null,category:null,subcategory:null,shade:null,colorFamily:null,finish:null,texture:null,
  ownership:"owned",purchaseDate:null,expiryDate:null,favorite:false,rating:null,notes:"",image:null,link:null,price:null,compatibleLooks:[],idStatus:"unconfirmed",attrs:{},createdAt:now(),updatedAt:now()};
 for(var k in o)if(o[k]!==undefined)r[k]=o[k];return r}
/* ---------- conversion of the structured inventory ---------- */
function splitBrand(str){str=String(str).trim();var low=str.toLowerCase();
 for(var i=0;i<BRANDS.length;i++){var b=BRANDS[i],bl=b.toLowerCase();if(low===bl)return{brand:b,name:null};if(low.indexOf(bl+" ")===0)return{brand:b,name:str.slice(b.length).trim()}}
 return{brand:null,name:str}}
var TAGS=R.scentSeeds||{};
function seedScent(r){var k=((r.brand||"")+"|"+(r.name||"")).toLowerCase(),s=TAGS[k];
 if(s){r.attrs.occasions=s.occasions.slice();r.attrs.mood=s.mood.slice();r.attrs.seasons=s.seasons.slice();r.attrs.tagsSource="suggested"}}
var MAP={skinPreparation:{moisturizers:["Skin preparation","Moisturizer"],treatments:["Skin preparation","Treatment"],primers:["Skin preparation","Primer"],sunscreen:["Skin preparation","Sunscreen"],settingSprays:["Skin preparation","Setting spray"],faceMists:["Skin preparation","Face mist"]},
 complexion:{liquidFoundations:["Complexion","Liquid foundation"],cushionFoundations:["Complexion","Cushion foundation"],concealers:["Complexion","Concealer"],colorCorrectors:["Complexion","Color corrector"]},
 sculpting:{powderContour:["Sculpting","Powder contour"],liquidContour:["Sculpting","Liquid contour"],powderBronzer:["Sculpting","Powder bronzer"],powderBlush:["Sculpting","Powder blush"]},
 finishing:{settingPowders:["Finishing","Setting powder"],highlighters:["Finishing","Highlighter"]},
 eyes:{eyeshadowPalettes:["Eyes","Eyeshadow palette"],browGels:["Eyes","Brow gel"],browPencils:["Eyes","Brow pencil"],liquidEyeliners:["Eyes","Liquid eyeliner"],kohlPencils:["Eyes","Kohl pencil"],mascara:["Eyes","Mascara"],falseLashes:["Eyes","False lashes"],coloredContacts:["Eyes","Colored contacts"],decorativeAccents:["Eyes","Decorative accent"]},
 lips:{lipLinerBrands:["Lips","Lip liner"],lipTints:["Lips","Lip tint"],lipStains:["Lips","Lip stain"],lipGlosses:["Lips","Lip gloss"],lipOils:["Lips","Lip oil"]},
 hair:{oils:["Hair","Oil"],masks:["Hair","Mask"],treatmentTools:["Hair","Treatment tool"],heatProtection:["Hair","Heat protection"],stylingProducts:["Hair","Styling product"],hairFragrance:["Hair","Hair fragrance"],hotTools:["Hair","Hot tool"],heatlessTools:["Hair","Heatless tool"],accessories:["Hair","Accessory"]},
 fragrance:{bodyMists:["Fragrance","Body mist"]}};
function fromStructured(d){var recs=[],counts={},profile={};TAGS={};var k0;for(k0 in (R.scentSeeds||{}))TAGS[k0]=R.scentSeeds[k0];for(k0 in (d.scentTags||{}))TAGS[k0.toLowerCase()]=d.scentTags[k0];
 function push(o){o.id=uid((o.brand||"")+"-"+(o.name||o.subcategory)+"-"+o.subcategory);recs.push(o);load().records.push(o)} /* temp push keeps ids unique */
 var saved=load().records;S.records=[];
 function addStr(group,key,str,extra){var cs=MAP[group][key],sp=splitBrand(str),o=mk({category:cs[0],subcategory:cs[1],brand:sp.brand,name:sp.name});
  o.idStatus=(sp.brand&&!sp.name)?"brand-only":"identified";
  var m=/^(Juicy Tubes) (.+) Color Family$/i.exec(sp.name||"");if(m){o.name=m[1];o.colorFamily=m[2]}
  if(cs[1]==="Decorative accent")o.colorFamily="gold";
  if(extra)for(var k in extra)o[k]=extra[k];push(o);return o}
 Object.keys(MAP).forEach(function(g){var src=d[g]||{};Object.keys(MAP[g]).forEach(function(k){(src[k]||[]).forEach(function(s){addStr(g,k,s)})})});
 ((d.lips||{}).lipsticks||[]).forEach(function(x){var o=mk({category:"Lips",subcategory:"Lipstick",brand:x.brand||null,colorFamily:x.colorFamily||null,shade:x.shade||null,name:x.name||null});
  o.idStatus=(o.colorFamily||o.shade||o.name)?"partial":"brand-only";push(o)});
 ((d.fragrance||{}).perfumes||[]).forEach(function(x){var o=mk({category:"Fragrance",subcategory:"Perfume",brand:x.brand||null,name:x.name||x.reportedName||null});
  if(x.reportedName)o.attrs.reportedName=x.reportedName;if(x.description)o.attrs.description=x.description;if("exactVariantConfirmed" in x)o.attrs.exactVariantConfirmed=x.exactVariantConfirmed;
  o.idStatus=o.name?(x.exactVariantConfirmed===false?"partial":"identified"):(x.description?"partial":"brand-only");seedScent(o);push(o)});
 recs.filter(function(r){return r.category==="Fragrance"&&r.subcategory==="Body mist"}).forEach(seedScent);
 (d.tools||[]).forEach(function(s){var sp=splitBrand(s),o=mk({category:"Tools",subcategory:/brush/i.test(s)?"Brush":/blender|sponge/i.test(s)?"Sponge":/puff/i.test(s)?"Puff":/curler|lash comb/i.test(s)?"Lash tool":/eyebrow|brow/i.test(s)?"Brow tool":/tweezer/i.test(s)?"Tweezers":"Other",brand:sp.brand,name:sp.name,idStatus:"identified"});push(o)});
 profile={inventoryName:d.inventoryName||"The Cosmetic Cabinet",defaultOwnership:d.defaultOwnership||"owned",complexionProfile:d.complexionProfile||null,
  eyeColorFamilies:((d.eyes||{}).availableColorFamilies||[]).slice(),linerColorFamilies:((d.lips||{}).linerColorFamilies||[]).slice(),
  confirmedNotOwned:["mascara","falseLashes","coloredContacts"].filter(function(k){return !((d.eyes||{})[k]||[]).length}).map(function(k){return{mascara:"Mascara",falseLashes:"False lashes",coloredContacts:"Colored contacts"}[k]})};
 S.records=saved;return{profile:profile,records:recs}}
/* ---------- CRUD ---------- */
function all(){return load().records}
function get(id){return all().filter(function(r){return r.id===id})[0]}
function add(o){var r=mk(o);r.id=uid((r.brand||"")+"-"+(r.name||r.subcategory||"item"));all().push(r);save();return r}
function update(id,patch){var r=get(id);if(!r)return null;for(var k in patch)r[k]=patch[k];r.updatedAt=now();save();return r}
function remove(id){load().records=all().filter(function(r){return r.id!==id});save()}
function fav(id){var r=get(id);if(r)update(id,{favorite:!r.favorite})}
function clear(){S=blank();save()}
function active(){return all().length>0}
function exportData(){var s=load();return{format:"beauty-index-cabinet",version:1,exportedAt:now(),name:s.name,profile:s.profile,records:s.records}}
function importData(obj,mode){mode=mode||"replace";var s=load(),recs,profile;
 if(obj&&obj.format==="beauty-index-cabinet"&&Array.isArray(obj.records)){recs=obj.records.map(function(r){return mk(r)});profile=obj.profile||{}}
 else if(obj&&(obj.inventoryName||obj.skinPreparation||obj.lips||obj.hair||obj.fragrance||obj.tools)){var c=fromStructured(obj);recs=c.records;profile=c.profile}
 else throw new Error("This file is not a Beauty Index inventory.");
 if(mode==="replace"){s.records=[];s.profile={}}
 var ids={};s.records.forEach(function(r){ids[r.id]=1});
 recs.forEach(function(r){if(!r.id||ids[r.id])r.id=null;if(!r.id){var base=(r.brand||"")+"-"+(r.name||r.subcategory||"item"),n=1,id;do{id="c-"+slug(base)+"-"+n++}while(ids[id]);r.id=id}ids[r.id]=1;s.records.push(r)});
 for(var k in profile)s.profile[k]=profile[k];save();return recs.length}
function loadSample(){if(!window.CABINET_SAMPLE)throw new Error("No sample available.");return importData(window.CABINET_SAMPLE,"replace")}
/* ---------- matching ---------- */
var RULES=R.needs.map(function(n){n.rx=new RegExp(n.re,"i");return n});
function text(r){return[r.brand,r.name,r.shade,r.colorFamily].filter(Boolean).join(" ").toLowerCase()}
function ownedBy(entry){return all().filter(function(r){return r.ownership==="owned"&&r.category===entry[0]&&r.subcategory===entry[1]&&(!entry[2]||new RegExp(entry[2],"i").test(text(r)))})}
function refBrand(){var p=load().profile.complexionProfile;if(!p||!p.referenceShade)return null;var s=p.referenceShade.toLowerCase();
 for(var i=0;i<BRANDS.length;i++)if(s.indexOf(BRANDS[i].toLowerCase())===0)return BRANDS[i].toLowerCase();return null}
function order(list,sub){var rb=(sub&&/foundation/i.test(sub))?refBrand():null;
 return list.map(function(r,i){return{r:r,i:i}}).sort(function(a,b){
  var fa=(rb&&(a.r.brand||"").toLowerCase()===rb?2:0)+(a.r.favorite?1:0),fb=(rb&&(b.r.brand||"").toLowerCase()===rb?2:0)+(b.r.favorite?1:0);
  return fb-fa||(b.r.rating||0)-(a.r.rating||0)||a.i-b.i}).map(function(x){return x.r})}
function uniq(a){var s={};return a.filter(function(r){if(s[r.id])return false;s[r.id]=1;return true})}
function ruleFor(type){var t=String(type).toLowerCase();for(var i=0;i<RULES.length;i++)if(RULES[i].rx.test(t))return RULES[i];return null}
function need(type){var rule=ruleFor(type);if(!rule)return{type:type,label:type,status:"unknown",exact:[],alt:[],essential:false,rule:null};
 var ex=uniq([].concat.apply([],(rule.exact||[]).map(ownedBy))),exIds={};ex.forEach(function(r){exIds[r.id]=1});
 var alt=uniq([].concat.apply([],(rule.alt||[]).map(ownedBy))).filter(function(r){return !exIds[r.id]});
 var sub=(rule.exact&&rule.exact[0]&&rule.exact[0][1])||"";ex=order(ex,sub);alt=order(alt,"");
 return{type:type,label:rule.label,essential:!!rule.essential,exact:ex,alt:alt,status:ex.length?"exact":(alt.length?"alt":"missing"),rule:rule}}
function hasType(type){var n=need(type);return n.status==="exact"||n.status==="alt"}
function typesOf(obj){var s=[],seen={};(obj.products||[]).forEach(function(p){var n=ruleFor(p.type),k=n?n.label:p.type;if(!seen[k]){seen[k]=1;s.push(p.type)}});return s}
function coverageForLook(obj){var items=typesOf(obj).map(need),cov=items.filter(function(n){return n.status==="exact"||n.status==="alt"});
 var miss=items.filter(function(n){return n.status==="missing"});
 return{items:items,total:items.length,covered:cov.length,pct:items.length?Math.round(cov.length/items.length*100):0,missing:miss.map(function(n){return n.label}),missingEssential:miss.filter(function(n){return n.essential}).map(function(n){return n.label})}}
function candidates(){var a=(F.looks||[]).map(function(l){return{kind:"look",id:l.slug,name:l.name,obj:l,href:"face-files.html#/look/"+l.slug}});
 (window.VESPER_RECIPES||[]).forEach(function(r){a.push({kind:"recipe",id:r.id,name:r.title,obj:r,href:"look-recipe.html#/"+r.id})});return a}
function shop(){return candidates().map(function(c){var v=coverageForLook(c.obj);v.cand=c;return v}).sort(function(a,b){return b.pct-a.pct||a.missing.length-b.missing.length})}
function productLooks(rec){var out=[];candidates().forEach(function(c){var best=null;
  typesOf(c.obj).forEach(function(t){var rule=ruleFor(t);if(!rule)return;
   function hit(list){return(list||[]).some(function(e){return e[0]===rec.category&&e[1]===rec.subcategory&&(!e[2]||new RegExp(e[2],"i").test(text(rec)))})}
   if(hit(rule.exact))best=best&&best.kind==="exact"?best:{kind:"exact",type:t};else if(hit(rule.alt)&&!best)best={kind:"alt",type:t}});
  var manual=(rec.compatibleLooks||[]).indexOf(c.id)>-1;
  if(best||manual)out.push({cand:c,kind:best?best.kind:"manual",type:best&&best.type,manual:manual})});
 return out.sort(function(a,b){var o={exact:0,manual:1,alt:2};return o[a.kind]-o[b.kind]})}
/* ---------- hair ---------- */
function styleById(id){return R.hairStyles.filter(function(s){return s.id===id})[0]}
function styleFor(tag){var m=R.hairStyles.filter(function(s){return s.matches.indexOf(tag)===0||s.matches[0]===tag});return m[0]||R.hairStyles.filter(function(s){return s.matches.indexOf(tag)>-1})[0]||R.hairStyles[0]}
function ownedTokens(cat,sub,any){return all().filter(function(r){return r.ownership==="owned"&&r.category===cat&&r.subcategory===sub&&(!any||any.some(function(t){return text(r).indexOf(t)>-1}))})}
function hairRecipe(styleId,cond){var st=styleById(styleId)||R.hairStyles[0];cond=cond||"fresh";var miss=[];
 var tools=st.tools.map(function(t){var recs=ownedTokens(t.cat,t.sub,t.any);if(!recs.length)miss.push(t.label);return{label:t.label,recs:recs}});
 var prods=st.products.map(function(t){var recs=ownedTokens(t.cat,t.sub,t.any);if(!recs.length)miss.push(t.label);return{label:t.label,recs:recs}});
 var acc=st.accessories?{label:st.accessories.label,recs:ownedTokens(st.accessories.cat,st.accessories.sub,st.accessories.any)}:null;
 var fin=st.finish?{label:st.finish.label,recs:ownedTokens(st.finish.cat,st.finish.sub,st.finish.any)}:null;
 /* tools: a style is ready if at least one listed tool group is owned, but report every group not owned */
 var toolsOwned=tools.filter(function(t){return t.recs.length}).length;
 var ready=st.tools.length===0||toolsOwned===tools.length;
 return{style:st,cond:cond,minutes:st.minutes[cond],steps:st.steps[cond]||st.steps.fresh,tools:tools,products:prods,accessories:acc,finish:fin,missing:miss,ready:ready,
  oil:ownedTokens("Hair","Oil"),perfume:ownedTokens("Hair","Hair fragrance")}}
/* ---------- fragrance ---------- */
function season(d){var m=(d||new Date()).getMonth();return m>=2&&m<=4?"Spring":m>=5&&m<=7?"Summer":m>=8&&m<=10?"Fall":"Winter"}
function scents(f){f=f||{};return all().filter(function(r){return r.ownership==="owned"&&r.category==="Fragrance"}).map(function(r){var a=r.attrs||{},s=0,why=[];
  if(f.occasion&&(a.occasions||[]).indexOf(f.occasion)>-1){s+=3;why.push(f.occasion.toLowerCase())}
  if(f.mood&&(a.mood||[]).indexOf(f.mood)>-1){s+=3;why.push(f.mood.toLowerCase())}
  if(f.season&&(a.seasons||[]).indexOf(f.season)>-1){s+=2;why.push(f.season.toLowerCase())}
  return{rec:r,score:s,why:why,tagged:!!((a.occasions||[]).length||(a.mood||[]).length||(a.seasons||[]).length)}})}
/* ---------- the recipe plan ---------- */
function lipPlan(shade){var wants=R.lipWants[shade.lip.n]||[],g=function(sub){return ownedBy(["Lips",sub])};
 function rank(list){return list.map(function(r){var t=text(r),s=0;wants.forEach(function(w){if(t.indexOf(w)>-1)s++});return{rec:r,score:s}}).sort(function(a,b){return b.score-a.score})}
 return{wants:wants,liner:g("Lip liner"),lipsticks:rank(g("Lipstick")),stains:rank(g("Lip stain").concat(g("Lip tint"))),gloss:g("Lip gloss"),oils:g("Lip oil"),linerFamilies:load().profile.linerColorFamilies||[]}}
function plan(recipe,shade,opts){opts=opts||{};var P=load().profile||{},cond=opts.hairCondition||"fresh";
 var fam=(P.eyeColorFamilies||[]).map(function(x){return x.toLowerCase()}),accents=ownedBy(["Eyes","Decorative accent"]);
 var steps=recipe.phases.map(function(ph){var needs=R.phaseNeeds[ph.id]||[];
  return{id:ph.id,title:ph.title,minutes:ph.minutes,picks:needs.map(function(n){var r=need(n),all2=r.exact.concat(r.alt);
   return{label:r.label,essential:r.essential,status:r.status,primary:all2[0]||null,alts:all2.slice(1,4),viaAlt:r.status==="alt"}})}});
 var lp=lipPlan(shade);steps.forEach(function(st){st.picks.forEach(function(k){if(k.label==="Lipstick"&&lp.lipsticks.length){var o=lp.lipsticks.map(function(x){return x.rec});k.primary=o[0];k.alts=o.slice(1,4);k.viaAlt=false;k.status="exact"}})});
 var palette=shade.palette.map(function(p){var m=R.paletteMap[p.n]||{families:[p.n.toLowerCase()],exact:true},hit=m.families.some(function(f){return fam.indexOf(f)>-1}),st="missing",from="";
  if(hit){st=m.exact?"match":"approx";from=m.exact?"your "+m.families.filter(function(f){return fam.indexOf(f)>-1}).join(" and ")+" shades":"closest: your "+m.families.filter(function(f){return fam.indexOf(f)>-1}).join(" or ")+" shades"}
  else if(m.accentText&&accents.length){st="approx";from="accent: "+(accents[0].name||"gold accent")}
  return{n:p.n,h:p.h,role:p.role,status:st,from:from}});
 var style=styleFor((recipe.hairTags||[])[0]||"Down"),hair=hairRecipe(style.id,cond),hp=recipe.phases.filter(function(p){return p.id==="hair"})[0];
 var est=recipe.minutes-(hp?hp.minutes:0)+hair.minutes;
 /* missing: every need used by the recipe (products + phases) */
 var seen={},miss={essential:[],optional:[]};
 recipe.products.map(function(p){return p.type}).concat([].concat.apply([],recipe.phases.map(function(ph){return R.phaseNeeds[ph.id]||[]}))).forEach(function(t){var n=need(t);if(seen[n.label])return;seen[n.label]=1;
  if(n.status==="missing"||n.status==="unknown")(n.essential?miss.essential:miss.optional).push(n.label)});
 var occ=recipe.occasions[0],mood=recipe.moods[0],sc=scents({occasion:occ,mood:mood,season:season()}).sort(function(a,b){return b.score-a.score});
 var picks=sc.filter(function(x){return x.score>0}),untagged=sc.filter(function(x){return !x.tagged});
 return{active:active(),steps:steps,palette:palette,lip:lp,missing:miss,hair:hair,estimatedMinutes:est,baseMinutes:recipe.minutes,
  fragrance:{picks:picks.slice(0,3),untagged:untagged,hairPerfume:hair.perfume[0]||null,season:season()},
  confirmedNotOwned:P.confirmedNotOwned||[],complexion:P.complexionProfile||null}}
/* ---------- lip cocktails ---------- */
function lipRead(){try{return JSON.parse(localStorage.getItem(LIPKEY))||[]}catch(e){return[]}}
var Lip={list:lipRead,save:function(o){var a=lipRead();o.id="lc-"+Date.now().toString(36);o.at=now();a.unshift(o);try{localStorage.setItem(LIPKEY,JSON.stringify(a));return o}catch(e){return null}},
 remove:function(id){try{localStorage.setItem(LIPKEY,JSON.stringify(lipRead().filter(function(x){return x.id!==id})))}catch(e){}}};
function label(r){if(!r)return"";var n=[r.brand,r.name].filter(Boolean).join(" ");if(!n)n=r.subcategory||"Product";
 var extra=[r.shade,r.colorFamily].filter(Boolean).join(", ");return n+(extra?" ("+extra+")":"")+((r.name==null&&r.brand&&r.subcategory)?" "+r.subcategory.toLowerCase():"")}
window.Cabinet={KEY:KEY,load:load,all:all,get:get,add:add,update:update,remove:remove,fav:fav,clear:clear,active:active,profile:function(){return load().profile},
 exportData:exportData,importData:importData,loadSample:loadSample,fromStructured:fromStructured,need:need,hasType:hasType,coverageForLook:coverageForLook,shop:shop,productLooks:productLooks,
 hairRecipe:hairRecipe,styleFor:styleFor,scents:scents,season:season,plan:plan,Lip:Lip,label:label,candidates:candidates,ownedBy:ownedBy,
 _reset:function(){S=null}};
})();
