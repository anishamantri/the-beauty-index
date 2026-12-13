/* RECIPE VIEW: renders any recipe from vesper-recipes.js (see the schema there).
   Needs: face-files-data.js, dress-me-rules.js, dress-me-engine.js, vesper-recipes.js. Everything is stored in localStorage. */
(function(){
"use strict";
var F=window.FACEFILES,DM=window.DressMe;
function add(e,c){if(c==null||c===false)return;if(Array.isArray(c))c.forEach(function(x){add(e,x)});else e.appendChild(typeof c==="string"?document.createTextNode(c):c)}
function h(tag,attrs){var e=document.createElement(tag),i=2,k;
 if(attrs)for(k in attrs){var v=attrs[k];if(v==null||v===false)continue;if(k==="class")e.className=v;else if(k==="text")e.textContent=v;else if(k.slice(0,2)==="on")e.addEventListener(k.slice(2),v);else e.setAttribute(k,v===true?"":v)}
 for(;i<arguments.length;i++)add(e,arguments[i]);return e}
function toast(t){var e=document.getElementById("rv-toast");if(!e){e=h("div",{id:"rv-toast",class:"rv-toast",role:"status"});document.body.appendChild(e)}e.textContent=t;e.classList.add("on");clearTimeout(toast.t);toast.t=setTimeout(function(){e.classList.remove("on")},1900)}
function Plate(slug,eager){var l=F.looks.filter(function(x){return x.slug===slug})[0],f=h("figure",{class:"plate"});if(!l)return f;
 f.appendChild(h("div",{class:"ph","aria-hidden":"true"},h("div",{class:"soon",text:"Illustration coming"}),h("div",{class:"num",text:String(l.plate)}),h("div",{class:"nm",text:l.name})));
 if(l.ready){var im=h("img",{alt:l.alt||l.name,width:800,height:1000,decoding:"async",loading:eager?"eager":"lazy",src:F.site.imageFolder+l.slug+"."+(l.ext||F.site.imageExt)});
  im.addEventListener("load",function(){f.classList.add("has")});im.addEventListener("error",function(){im.remove()});f.appendChild(im)}return f}
function shadeOf(r,name){return r.shades.filter(function(s){return s.n===name})[0]||r.shades.filter(function(s){return s.n===r.defaultShade})[0]||r.shades[0]}
var ST={owned:"Owned",suggested:"Suggested",unconfirmed:"To confirm"};
function stateOf(inv,r,p){var it=DM.Inventory.item(inv,"recipe:"+r.id+":"+p.id);if(it&&it.state)return it.state;return DM.Inventory.hasType(inv,p.type)?"owned":"unconfirmed"}
function condLabel(c){var x=(window.CABINET_RULES&&CABINET_RULES.hairConditions||[]).filter(function(k){return k.v===c})[0];return x?x.l.toLowerCase():c}
function roman(n){var r=[[10,"X"],[9,"IX"],[5,"V"],[4,"IV"],[1,"I"]],s="";r.forEach(function(p){while(n>=p[0]){s+=p[1];n-=p[0]}});return s}
function getProg(r){var all=DM.Diary.progress();return all[r.id]||{}}
function putProg(r,patch){var all=DM.Diary.progress(),c=all[r.id]||{};for(var k in patch)c[k]=patch[k];all[r.id]=c;DM.Diary.setProgress(all)}
function phaseSteps(r,ph,shade,pl){var s=ph.steps.map(function(t){return{t:t}});
 if(ph.id==="hair"&&pl&&pl.hair){pl.hair.steps.forEach(function(t,i){s.push({t:t,shade:true,label:i===0?"With your cabinet · "+condLabel(pl.hair.cond)+" hair · about "+pl.hair.minutes+" min":null})})}
 if(ph.shadeStep){var txt=ph.shadeStep==="lip"?shade.lip.application:shade[ph.shadeStep];s.push({t:txt,shade:true,label:"For your "+shade.n.toLowerCase()+" outfit"+(ph.shadeStep==="lip"?" · "+shade.lip.n:"")})}return s}
function counts(r,inv){var c={owned:0,suggested:0,unconfirmed:0};r.products.forEach(function(p){c[stateOf(inv,r,p)]++});return c}
function snapshot(r,shade,done,inv,pl){
 return{title:r.title,occasion:r.occasions[0],mood:r.moods[0],minutes:r.minutes,hair:r.hairLabel,illustrationSlug:r.illustrationSlug,shade:shade.n,
  palette:shade.palette,lip:shade.lip,cheek:shade.cheek,eye:shade.eye,nails:shade.nails,metal:shade.metal,
  phases:r.phases.map(function(ph){return{id:ph.id,title:ph.title,minutes:ph.minutes,done:!!done[ph.id],steps:phaseSteps(r,ph,shade,pl).map(function(x){return x.t})}}),
  products:r.products.map(function(p){return{id:p.id,type:p.type,name:p.name,budget:p.budget,state:stateOf(inv,r,p)}}),
  hairStyle:r.hair,accessories:r.accessories,fragrance:r.fragrance,
  cabinet:pl?{hairCondition:pl.hair.cond,estimatedMinutes:pl.estimatedMinutes,missingEssentials:pl.missing.essential,missingOptional:pl.missing.optional}:null}}

function mount(el,r,opts){opts=opts||{};
 var prog=getProg(r),shade=shadeOf(r,opts.shade||prog.shade||r.defaultShade),done=prog.done||{},inv=DM.Inventory.load(),cond=opts.hairCondition||prog.hairCondition||"fresh";
 function plan(){return(window.Cabinet&&window.Cabinet.active())?window.Cabinet.plan(r,shade,{hairCondition:cond}):null}
 var slot={};function S(n){slot[n]=h("div");return slot[n]}
 function put(n,node){slot[n].replaceChildren(node)}
 function Block(t,s,body){return h("section",{class:"blk"},h("h3",null,t,s&&h("small",{text:s})),body)}
 function save(){putProg(r,{shade:shade.n,done:done,hairCondition:cond})}
 /* --- sections --- */
 function head(){var total=r.phases.length;
  return h("div",{class:"rv-top"},
   h("div",{class:"rv-fig"},h("div",{class:"card"},Plate(r.illustrationSlug,true)),h("p",{class:"rv-cap",text:"Vesper in "+((F.looks.filter(function(l){return l.slug===r.illustrationSlug})[0]||{}).name||"The Siren")})),
   h("div",null,h("div",{class:"eyebrow",text:"Complete recipe"+(opts.why&&opts.why.length?" · "+opts.why[0]:"")}),h("h2",{class:"title",text:r.title}),h("p",{class:"lead",text:r.tagline}),h("p",{text:r.desc}),
    opts.why&&opts.why.length>1&&h("div",{class:"rv-tags"},opts.why.map(function(w){return h("span",{text:w})})),opts.note&&h("p",{class:"rv-note",text:opts.note}),
    h("div",{class:"rv-facts"},h("div",null,h("b",{text:"Occasion"}),h("span",{text:r.occasions[0]})),h("div",null,h("b",{text:"Mood"}),h("span",{text:r.moods[0]})),h("div",null,h("b",{text:"Time"}),h("span",{text:r.minutes+" min"})),h("div",null,h("b",{text:"Hair"}),h("span",{text:r.hairLabel}))),
    h("div",{class:"rv-actions"},h("button",{type:"button",class:"btn",onclick:saveDiary,id:"rv-save"},diaryHas()?"Update My Look Diary":"Save to My Look Diary"),
     opts.onRegenerate&&h("button",{type:"button",class:"btn alt",onclick:opts.onRegenerate},"Regenerate look"),
     opts.pageHref&&h("a",{class:"btn alt",href:opts.pageHref},"Open recipe page")))) }
 function shadeSel(){return Block("Your outfit shade","Pink · choose one",[h("div",{class:"rv-shades",role:"group","aria-label":"Pink outfit shade"},r.shades.map(function(s){
   return h("button",{type:"button",class:"rv-shade","aria-pressed":String(s.n===shade.n),onclick:function(){shade=s;save();refresh(["shade","palette","cabinet","list","products","styling"])}},h("i",{style:"background:"+s.h}),s.n)})),
   h("p",{class:"rv-note",text:"The palette, lip color, cheek, eye notes and nails change with your outfit."})])}
 function palette(){var pl=plan(),ST2={match:"Owned shade family",approx:"Approximate match",missing:"Not in your cabinet"};
  return Block("Color palette","For your "+shade.n.toLowerCase()+" outfit",[h("div",{class:"rv-pal"},shade.palette.map(function(p,i){var d=h("span",{class:"dot","aria-hidden":"true"});d.style.background=p.h;var pp=pl&&pl.palette[i];
   return h("div",{class:"rv-sw"},d,h("b",{text:p.n}),h("span",{text:p.role}),shade.lead.indexOf(p.n)>-1&&h("em",{class:"lead-tag",text:"Lead"}),pp&&h("span",{class:"rv-st "+pp.status,text:ST2[pp.status]+(pp.from?": "+pp.from:"")}))})),
   pl&&h("p",{class:"rv-note",text:"Palette matching is approximate: your cabinet records color families, not exact shades."}),
   h("div",{class:"rv-lip"},h("i",{style:"background:"+shade.lip.h}),h("div",null,h("b",{text:"Lip: "+shade.lip.n}),h("p",{text:shade.lip.application})))])}
 function listView(){var mins=0,n=0;r.phases.forEach(function(p){if(done[p.id]){mins+=p.minutes;n++}});
  return Block("Preparation checklist",r.minutes+" minutes in total",[
   h("div",{class:"rv-prog"},h("div",{class:"rv-bar",role:"progressbar","aria-valuemin":"0","aria-valuemax":String(r.minutes),"aria-valuenow":String(mins),"aria-label":"Preparation progress"},h("i",{style:"width:"+Math.round(mins/r.minutes*100)+"%"})),
    h("p",{text:n+" of "+r.phases.length+" steps done · "+mins+" of "+r.minutes+" min · "+(r.minutes-mins)+" min left"})),
   h("ol",{class:"rv-list"},r.phases.map(function(ph,i){var id="rv-"+r.id+"-"+ph.id;
    return h("li",{class:"rv-item","data-done":String(!!done[ph.id])},
     h("div",{class:"rv-row"},h("input",{type:"checkbox",id:id,checked:done[ph.id]?"checked":null,onchange:function(e){if(e.target.checked)done[ph.id]=true;else delete done[ph.id];save();refresh(["list"])}}),
      h("label",{for:id,text:roman(i+1)+". "+ph.title}),h("span",{class:"rv-min",text:ph.minutes+" min"})),
     h("details",null,h("summary",null,"Show instructions"),h("ol",{class:"rv-steps"},phaseSteps(r,ph,shade,plan()).map(function(x){return h("li",{class:x.shade?"shade":null},x.label&&h("em",{text:x.label}),x.t)}))))})),
   h("div",{class:"rv-actions",style:"margin-top:12px"},h("button",{type:"button",class:"rv-link",onclick:function(){done={};save();refresh(["list"])}},"Reset checklist"))])}
 function cabinetPlan(){var pl=plan();
  if(!pl)return Block("From your cabinet","Not connected",[h("p",{class:"rv-note",text:"Add your products in The Cosmetic Cabinet and this recipe will use what you own, show alternatives, and list anything missing."}),h("a",{class:"btn alt",href:"cabinet.html"},"Open the Cabinet")]);
  var C=window.Cabinet,L=C.label,H=pl.hair,lp=pl.lip;
  function names(a){return a.map(L).join(", ")}
  var condSel=h("select",{"aria-label":"Hair condition",onchange:function(e){cond=e.target.value;save();refresh(["cabinet","list"])}},CABINET_RULES.hairConditions.map(function(c){return h("option",{value:c.v,selected:c.v===cond?"selected":null},c.l)}));
  function pickLine(k){if(!k.primary)return h("li",{class:"miss"},h("b",{text:k.label}),": not in your cabinet",k.essential&&h("em",{class:"rv-badge unconfirmed",text:"Essential"}));
   return h("li",null,h("b",{text:k.label}),": "+L(k.primary),k.viaAlt&&h("em",{class:"rv-badge suggested",text:"Stand-in"}),k.alts.length>0&&h("span",{class:"alt",text:" · also: "+names(k.alts)}))}
  var lipLines=[];
  lipLines.push(h("li",null,h("b",{text:"Liner"}),": "+(lp.liner.length?names(lp.liner)+(lp.linerFamilies.length?" · your liner families: "+lp.linerFamilies.join(", "):""):"none in your cabinet")));
  var bl=lp.lipsticks.filter(function(x){return x.score>0}).map(function(x){return x.rec}),rest=lp.lipsticks.filter(function(x){return x.score===0}).map(function(x){return x.rec});
  lipLines.push(h("li",null,h("b",{text:"Lipstick"}),": "+(bl.length?names(bl.slice(0,2))+" (closest to "+shade.lip.n+")":(lp.lipsticks.length?"no close match to "+shade.lip.n+". Try "+names(lp.lipsticks.slice(0,2).map(function(x){return x.rec})):"none in your cabinet"))+(rest.length&&bl.length?" · other options: "+names(rest.slice(0,3)):"")));
  var stn=lp.stains.filter(function(x){return x.score>0}).concat(lp.stains.filter(function(x){return x.score===0}));
  lipLines.push(h("li",null,h("b",{text:"Stain or tint"}),": "+(stn.length?names(stn.map(function(x){return x.rec})):"none in your cabinet")));
  lipLines.push(h("li",null,h("b",{text:"Gloss"}),": "+(lp.gloss.length?names(lp.gloss)+" (optional, over the center of the lips)":"none in your cabinet")));
  var fr=pl.fragrance;
  return Block("From your cabinet","Made with what you own",[
   h("div",{class:"rv-cab-top"},h("label",null,"Hair today ",condSel),h("p",{class:"rv-prog-p",text:"Estimated preparation: "+pl.estimatedMinutes+" min (recipe base "+pl.baseMinutes+" min)"})),
   h("h4",{class:"rv-sub",text:"Application order"}),
   h("ol",{class:"rv-order"},pl.steps.filter(function(s){return s.picks.length}).map(function(s){return h("li",null,h("b",{class:"rv-st-title",text:s.title+" · "+s.minutes+" min"}),h("ul",null,s.picks.map(pickLine)))})),
   h("h4",{class:"rv-sub",text:"Your lip combination"}),h("ul",{class:"rv-lines"},lipLines),
   h("h4",{class:"rv-sub",text:"Hair tools and accessories"}),
   h("ul",{class:"rv-lines"},H.tools.concat(H.products).map(function(t){return h("li",{class:t.recs.length?null:"miss"},h("b",{text:t.label}),": "+(t.recs.length?names(t.recs):"not in your cabinet"))}),
    H.accessories&&h("li",null,h("b",{text:H.accessories.label}),": "+(H.accessories.recs.length?names(H.accessories.recs):"not in your cabinet")),
    H.oil.length>0&&h("li",null,h("b",{text:"Finishing oil (optional)"}),": "+names(H.oil.slice(0,2))),H.perfume.length>0&&h("li",null,h("b",{text:"Hair fragrance"}),": "+names(H.perfume))),
   h("h4",{class:"rv-sub",text:"Fragrance"}),
   fr.picks.length?h("ul",{class:"rv-lines"},fr.picks.map(function(x,i){var a=x.rec.attrs||{};return h("li",null,h("b",{text:i?"Alternative":"Wear"}),": "+L(x.rec)+" (fits "+x.why.join(", ")+")"+(a.exactVariantConfirmed===false?". Exact variant unconfirmed.":""))}),fr.hairPerfume&&h("li",null,h("b",{text:"Hair"}),": "+L(fr.hairPerfume))):h("p",{class:"rv-note",text:"None of your fragrances are tagged for this look yet. Add occasions, moods and seasons in the Scent Library."+(fr.untagged.length?" Untagged: "+names(fr.untagged.slice(0,4))+".":"")}),
   h("h4",{class:"rv-sub",text:"What is missing"}),
   pl.missing.essential.length||pl.missing.optional.length?h("div",{class:"rv-legend"},pl.missing.essential.map(function(m){return h("span",{class:"rv-badge unconfirmed",text:"Essential: "+m})}),pl.missing.optional.map(function(m){return h("span",{class:"rv-badge",text:"Optional: "+m})})):h("p",{class:"rv-note",text:"Nothing missing for this look."}),
   pl.confirmedNotOwned.length>0&&h("p",{class:"rv-note",text:"Not owned, so never suggested as owned: "+pl.confirmedNotOwned.join(", ")+"."})])}
 function products(){var c=counts(r,inv),groups=[];r.products.forEach(function(p){if(groups.indexOf(p.group)<0)groups.push(p.group)});
  return Block("Products","Owned, suggested and to confirm",[
   h("div",{class:"rv-legend"},h("span",{class:"rv-badge owned",text:"Owned "+c.owned}),h("span",{class:"rv-badge suggested",text:"Suggested "+c.suggested}),h("span",{class:"rv-badge unconfirmed",text:"To confirm "+c.unconfirmed})),
   groups.map(function(g){return[h("div",{class:"rv-group",text:g}),h("ul",{class:"rv-prods"},r.products.filter(function(p){return p.group===g}).map(function(p){var st=stateOf(inv,r,p),dyn=p.shadeField?(p.shadeField==="lip"?shade.lip.n+" · "+shade.lip.application:shade[p.shadeField]):"";
     var cn=window.Cabinet&&window.Cabinet.active()?window.Cabinet.need(p.type):null,cl=cn?(cn.status==="missing"?"Not in your cabinet":"From your cabinet: "+window.Cabinet.label((cn.exact.concat(cn.alt))[0])+(cn.status==="alt"?" (stand-in)":"")+(cn.exact.concat(cn.alt).length>1?" · also "+cn.exact.concat(cn.alt).slice(1,3).map(window.Cabinet.label).join(", "):"")):"";
     return h("li",{class:"rv-prod","data-s":st},h("div",{class:"ty",text:p.type}),
      h("div",null,h("div",{class:"nm"+(p.name?"":" yours")},p.name||"Your pick"),cl&&h("p",{class:"cab"+(cn.status==="missing"?" miss":""),text:cl}),(dyn||p.note)&&h("p",{class:"sub",text:dyn||p.note}),
       (p.budget&&(p.budget.name||p.budget.note))&&h("p",{class:"bud"},h("b",{text:"Budget alternative "}),p.budget.name||p.budget.note)),
      h("div",{class:"rv-seg",role:"group","aria-label":p.type+" ownership"},["owned","suggested","unconfirmed"].map(function(k){return h("button",{type:"button","aria-pressed":String(st===k),onclick:function(){inv=DM.Inventory.setProduct("recipe:"+r.id+":"+p.id,p.type,k);refresh(["products"])}},ST[k])})))}))]}),
   h("p",{class:"rv-note",text:"Product names are suggestions. Prices, shades and availability are not verified. Owned items count toward future Dress Me recommendations."})])}
 function styling(){return Block("Hair, accessories, nails and fragrance","The finishing story",h("div",{class:"rv-style"},
   h("div",{class:"wide"},h("b",{text:"Hair"}),h("p",{text:r.hair.style+". "+r.hair.note})),
   h("div",null,h("b",{text:"Accessories"}),h("p",{text:r.accessories}),shade.metal&&h("p",{class:"extra",text:"With your "+shade.n.toLowerCase()+" outfit, lean toward "+shade.metal+"."})),
   h("div",null,h("b",{text:"Nails"}),h("p",{text:shade.nails})),
   h("div",{class:"wide"},h("b",{text:"Fragrance"}),h("div",{class:"rv-tags"},r.fragrance.notes.map(function(n){return h("span",{text:n})})),h("p",{text:r.fragrance.placement}),h("p",{class:"extra",text:r.fragrance.note}))))}
 function diaryHas(){return DM.Diary.all().some(function(x){return x.id===r.id+"|"+shade.n})}
 function saveDiary(){var prev=DM.Diary.all().filter(function(x){return x.id===r.id+"|"+shade.n})[0],pl0=plan(),e={notes:prev?prev.notes||"":"",id:r.id+"|"+shade.n,recipeId:r.id,title:r.title,shade:shade.n,shadeHex:shade.h,lipName:shade.lip.n,lipHex:shade.lip.h,palette:shade.palette.map(function(p){return p.h}),
   savedAt:new Date().toISOString(),doneCount:Object.keys(done).length,total:r.phases.length,done:JSON.parse(JSON.stringify(done)),snapshot:snapshot(r,shade,done,inv,pl0)};
  var upd=diaryHas();if(DM.Diary.save(e)){toast(upd?"My Look Diary updated":"Saved to My Look Diary");var b=document.getElementById("rv-save");if(b)b.textContent="Update My Look Diary";if(opts.onDiaryChange)opts.onDiaryChange()}else toast("Could not save in this browser")}
 var order=["head","shade","palette","cabinet","list","products","styling"],fn={head:head,shade:shadeSel,palette:palette,cabinet:cabinetPlan,list:listView,products:products,styling:styling};
 var root=h("article",{class:"rv"},order.map(S));
 function refresh(names){names.forEach(function(n){put(n,fn[n]())})}
 refresh(order);save();el.replaceChildren(root)}

function diary(el,opts){opts=opts||{};var all=DM.Diary.all();
 function when(s){try{return new Date(s).toLocaleDateString(undefined,{year:"numeric",month:"short",day:"numeric"})}catch(e){return""}}
 if(!all.length){el.replaceChildren(h("h2",{text:"My Look Diary",style:"font:600 32px var(--serif);margin:0 0 10px"}),h("p",{class:"rv-note",text:"No recipes saved yet. Save a complete recipe to keep your shade, checklist and products here."}));return}
 el.replaceChildren(h("h2",{text:"My Look Diary",style:"font:600 32px var(--serif);margin:0 0 12px"}),h("ul",{class:"rv-diary"},all.map(function(e){
  return h("li",{class:"rv-entry"},h("h4",{text:e.title}),h("p",{text:e.shade+" outfit · "+e.lipName+" lip"}),
   h("div",{class:"dots","aria-hidden":"true"},(e.palette||[]).map(function(c){return h("i",{style:"background:"+c})})),
   h("p",{text:e.doneCount+" of "+e.total+" steps done · saved "+when(e.savedAt)}),
   h("label",{class:"rv-notes"},"My notes",h("textarea",{rows:"2",placeholder:"What worked, what to change next time",onblur:function(ev){DM.Diary.note(e.id,ev.target.value);toast("Note saved")}},e.notes||"")),
   h("div",{class:"row"},h("button",{type:"button",class:"rv-link",onclick:function(){var r=(window.VESPER_RECIPES||[]).filter(function(x){return x.id===e.recipeId})[0];if(!r)return toast("Recipe no longer available");putProg(r,{shade:e.shade,done:e.done||{}});if(opts.onOpen)opts.onOpen(r,e.shade)}},"Open"),
    h("button",{type:"button",class:"rv-link",onclick:function(){DM.Diary.remove(e.id);diary(el,opts);if(opts.onDiaryChange)opts.onDiaryChange()}},"Remove")))})))}
window.RecipeView={mount:mount,diary:diary,toast:toast,find:function(id){return(window.VESPER_RECIPES||[]).filter(function(r){return r.id===id})[0]}};
})();
