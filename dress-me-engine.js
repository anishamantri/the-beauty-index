/* DRESS ME, VESPER: rule-based engine. No network, no AI service, no backend.
   Pure functions: recommend(inputs, inventory, opts) -> result.
   INVENTORY FORMAT (the contract My Vanity and My Wardrobe will fill later):
     { vanity:   [ { id, type:"Mascara", name:"", brand:"", owned:true } ],
       wardrobe: [ { id, kind:"garment"|"jewelry"|"nails"|"fragrance", color:"Black", name:"" } ] }
   Phase 1 fills vanity from "I own this" toggles (localStorage key below). */
(function(){
"use strict";
var R=window.DRESSME_RULES,F=window.FACEFILES,W=R.weights;
var KEYS={vanity:"beautyIndex.vanity.v1",wardrobe:"beautyIndex.wardrobe.v1",saved:"beautyIndex.dressme.saved.v1",diary:"beautyIndex.lookDiary.v1",progress:"beautyIndex.recipe.progress.v1"};
function read(k,fb){try{var v=JSON.parse(localStorage.getItem(k));return v==null?fb:v}catch(e){return fb}}
function write(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}}
var Inventory={
 load:function(){return{vanity:read(KEYS.vanity,[]),wardrobe:read(KEYS.wardrobe,[])}},
 item:function(inv,id){return inv.vanity.filter(function(i){return i.id===id})[0]},
 setProduct:function(id,type,state){var v=read(KEYS.vanity,[]).filter(function(x){return x.id!==id});v.push({id:id,type:type,name:"",brand:"",owned:state==="owned",state:state,source:"recipe"});write(KEYS.vanity,v);return Inventory.load()},
 hasType:function(inv,type){if(window.Cabinet&&window.Cabinet.active())return window.Cabinet.hasType(type);return inv.vanity.some(function(i){return i.owned!==false&&i.type===type})},
 toggleType:function(type){var v=read(KEYS.vanity,[]),i=v.findIndex(function(x){return x.type===type&&x.source==="manual"});
  if(i>-1)v.splice(i,1);else v.push({id:"manual:"+type,type:type,name:"",brand:"",owned:true,source:"manual"});write(KEYS.vanity,v);return Inventory.load()}
};
function types(look){var s=[];look.products.forEach(function(p){if(s.indexOf(p.type)<0)s.push(p.type)});return s}
/* what you own vs. what you still need for a look */
function coverage(look,inv){var t=types(look),own=[],miss=[];
 t.forEach(function(x){(Inventory.hasType(inv,x)?own:miss).push(x)});
 return{owned:own,missing:miss,share:t.length?own.length/t.length:0}}
function wardrobeMatch(inv,color,kind){return(inv.wardrobe||[]).filter(function(i){return(!kind||i.kind===kind)&&(!color||i.color===color)})}
function tagsOf(c){return c.kind==="recipe"?{mood:c.obj.moods,colors:c.obj.colors,hair:c.obj.hairTags}:(R.looks[c.obj.slug]||{mood:[],colors:[],hair:[]})}
function score(c,inp,inv){var tag=tagsOf(c),s=0,why=[],occ=c.obj.occasions,al=(R.occasionAliases||{})[inp.occasion]||[];
 if(inp.occasion&&occ.indexOf(inp.occasion)>-1){s+=W.occasion;why.push("Made for "+inp.occasion.toLowerCase())}
 else if(inp.occasion&&al.some(function(a){return occ.indexOf(a)>-1})){s+=W.occasionNear;why.push("Close to "+inp.occasion.toLowerCase())}
 if(inp.mood&&tag.mood.indexOf(inp.mood)>-1){s+=W.mood;why.push("Matches your "+inp.mood.toLowerCase()+" mood")}
 if(inp.color&&tag.colors.indexOf(inp.color)>-1){s+=W.color;why.push("Pairs with your "+inp.color.toLowerCase()+" outfit")}
 if(inp.hair&&inp.hair!=="Any"&&tag.hair.indexOf(inp.hair)>-1){s+=W.hair;why.push({Down:"Great with hair worn down",Up:"Great as an updo",Sleek:"Great with sleek hair",Waves:"Great with soft waves",Blowout:"Great with a voluminous blowout"}[inp.hair])}
 {var cv=coverage(c.obj,inv);if(cv.owned.length){s+=W.owned*cv.share;why.push("You already own "+cv.owned.length+" of "+(cv.owned.length+cv.missing.length)+" product types")}}
 return{s:s,why:why}}
function candidates(){var a=F.looks.map(function(l){return{kind:"look",id:l.slug,obj:l,minutes:l.minutes}});
 (window.VESPER_RECIPES||[]).forEach(function(r){a.push({kind:"recipe",id:r.id,obj:r,minutes:r.minutes})});return a}
function recommend(inp,inv,opts){opts=opts||{};var rng=opts.rng||Math.random,exclude=opts.exclude||[],note="";
 var max=+inp.time||99,all=candidates(),pool=opts.only?all.filter(function(c){return c.id===opts.only}):all.filter(function(c){return c.minutes<=max});
 if(!pool.length){var fastest=Math.min.apply(null,all.map(function(c){return c.minutes}));pool=all.filter(function(c){return c.minutes===fastest});note="Nothing fits that window, so here is the quickest look ("+fastest+" min)."}
 var ranked=pool.map(function(c){var r=score(c,inp,inv);return{c:c,s:r.s,why:r.why}}).sort(function(a,b){return b.s-a.s||(a.c.obj.plate||99)-(b.c.obj.plate||99)});
 var fresh=ranked.filter(function(x){return exclude.indexOf(x.c.id)<0});if(!fresh.length)fresh=ranked;
 var top=fresh[0].s,cands=fresh.filter(function(x){return x.s>=top-1.5}).slice(0,3);
 var pick=cands[Math.floor(rng()*cands.length)],c=pick.c,obj=c.obj,why=pick.why.slice();
 if(!opts.only&&c.minutes<=max&&inp.time)why.push("Takes "+c.minutes+" minutes");
 if(inp.occasion&&obj.occasions.indexOf(inp.occasion)<0&&!opts.only&&!note&&!why.some(function(w){return w.indexOf("Close to")===0}))note="Nothing in that time window is made for "+inp.occasion.toLowerCase()+", so this is the closest match.";
 if(!why.length)why.push("A versatile pick from The Face Files");
 var alts=fresh.filter(function(x){return x.c!==c}).slice(0,3).map(function(x){return x.c.id});
 if(c.kind==="recipe")return{kind:"recipe",id:c.id,recipe:obj,why:why,note:note,alternatives:alts};
 var tag=R.looks[obj.slug]||{hair:[]},col=R.colors.filter(function(x){return x.n===inp.color})[0];
 return{kind:"look",id:c.id,look:obj,why:why,note:note,
  hairNote:(inp.hair&&inp.hair!=="Any"&&tag.hair.indexOf(inp.hair)<0)?R.hairNotes[inp.hair]:"",
  colorNote:col?col.note:"",metal:col?col.metal:"",coverage:coverage(obj,inv),wardrobe:wardrobeMatch(inv,inp.color,"garment"),alternatives:alts}}
var Saved={all:function(){return read(KEYS.saved,[])},
 add:function(slug,inp){var a=Saved.all(),key=slug+"|"+JSON.stringify(inp);
  if(a.some(function(x){return x.key===key}))return false;a.unshift({key:key,slug:slug,inputs:inp,at:new Date().toISOString()});return write(KEYS.saved,a)},
 remove:function(key){write(KEYS.saved,Saved.all().filter(function(x){return x.key!==key}))}};
/* MY LOOK DIARY: complete saved recipes (snapshot + your selections), localStorage only */
var Diary={all:function(){return read(KEYS.diary,[])},
 save:function(entry){var a=Diary.all().filter(function(x){return x.id!==entry.id});a.unshift(entry);return write(KEYS.diary,a)},
 remove:function(id){write(KEYS.diary,Diary.all().filter(function(x){return x.id!==id}))},
 note:function(id,text){var a=Diary.all();a.forEach(function(x){if(x.id===id)x.notes=text});return write(KEYS.diary,a)},
 progress:function(){return read(KEYS.progress,{})},setProgress:function(p){return write(KEYS.progress,p)}};
window.DressMe={recommend:recommend,coverage:coverage,Inventory:Inventory,Saved:Saved,Diary:Diary,types:types};
})();
