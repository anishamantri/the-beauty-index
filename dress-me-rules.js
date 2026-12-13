/* DRESS ME, VESPER: rules and tags. Edit freely; no code changes needed.
   Every key under "looks" is a Face Files slug (see face-files-data.js). */
window.DRESSME_RULES={
 moods:["Effortless","Polished","Romantic","Dramatic","Sultry","Fresh","Regal","Retro"],
 extraOccasions:["Dinner & cocktails"],
 /* an occasion you pick can also partly match these existing occasions */
 occasionAliases:{"Dinner & cocktails":["Evening out","Date night"]},
 times:[{v:5,l:"5 min"},{v:10,l:"10 min"},{v:15,l:"15 min"},{v:20,l:"20 min"},{v:45,l:"45 min or more"}],
 hair:["Down","Up","Sleek","Waves","Blowout"],
 colors:[
  {n:"Black",h:"#1d1716",metal:"gold or silver",note:"Black frames any lip. Let the makeup be the accent."},
  {n:"Ivory",h:"#f4ecd8",metal:"gold",note:"Ivory is soft against skin, so warm tones and gold jewelry look best."},
  {n:"Camel",h:"#b98b5e",metal:"gold",note:"Camel pairs with warm browns, bronze and peach. Stay in the same warm family."},
  {n:"Red",h:"#a4182b",metal:"gold",note:"With a red outfit keep the lip quieter or in the same red family, and let the eyes stay neutral."},
  {n:"Burgundy",h:"#6e2433",metal:"gold",note:"Burgundy loves plum, wine and espresso tones. Match the lip to the outfit or go a shade deeper."},
  {n:"Pink",h:"#e7b4bb",metal:"gold or silver",note:"Pink is softest with rosy, tonal makeup. Avoid orange-based lips."},
  {n:"Green",h:"#3f5b46",metal:"gold",note:"Green flatters bronze, warm brown and berry. Gold jewelry makes it look richer."},
  {n:"Blue",h:"#2f4568",metal:"silver",note:"Blue works with soft browns, rose and neutral lips. Silver jewelry keeps it crisp."},
  {n:"Gold",h:"#b8893a",metal:"gold",note:"A gold outfit is already the statement. Keep jewelry minimal and the lips warm."}
 ],
 hairNotes:{
  Down:"Wear it down, smoothed with a little shine serum.",
  Up:"Sweep it into a low bun or ponytail to keep the face clear.",
  Sleek:"Smooth with a paddle brush and finish with shine spray.",
  Waves:"Add soft waves with a wand or overnight braids.",
  Blowout:"Blow-dry with a large round brush for volume and a bouncy bend at the ends."},
 looks:{
  "italian-silk":{mood:["Polished","Sultry","Romantic"],colors:["Ivory","Camel","Black","Gold","Burgundy"],hair:["Down","Waves"]},
  "quiet-luxury":{mood:["Effortless","Polished"],colors:["Ivory","Camel","Black","Blue","Green"],hair:["Up","Sleek"]},
  "mob-wife":{mood:["Dramatic","Sultry"],colors:["Black","Burgundy","Camel","Gold"],hair:["Waves","Down","Blowout"]},
  "the-siren":{mood:["Sultry","Dramatic"],colors:["Black","Red","Burgundy","Gold"],hair:["Sleek","Down"]},
  "soft-focus":{mood:["Romantic","Fresh","Effortless"],colors:["Ivory","Pink","Green","Blue"],hair:["Down","Waves"]},
  "the-parisian":{mood:["Effortless","Fresh","Retro"],colors:["Blue","Ivory","Black","Red"],hair:["Down","Up"]},
  "the-minimalist":{mood:["Effortless","Fresh","Polished"],colors:["Ivory","Black","Camel","Blue","Green"],hair:["Sleek","Up"]},
  "glass-skin":{mood:["Fresh","Effortless"],colors:["Ivory","Pink","Blue","Green"],hair:["Sleek","Up"]},
  "the-power-muse":{mood:["Polished","Dramatic"],colors:["Black","Blue","Camel","Burgundy","Ivory"],hair:["Sleek","Up"]},
  "velvet-noir":{mood:["Sultry","Dramatic"],colors:["Black","Burgundy","Green","Blue"],hair:["Sleek","Down"]},
  "old-hollywood":{mood:["Retro","Dramatic","Regal"],colors:["Red","Black","Gold","Ivory"],hair:["Waves"]},
  "golden-hour":{mood:["Fresh","Romantic","Effortless"],colors:["Camel","Gold","Green","Pink"],hair:["Waves","Down"]},
  "the-maharani":{mood:["Regal","Dramatic"],colors:["Gold","Red","Green","Burgundy","Blue","Pink"],hair:["Up","Sleek"]},
  "bombay-velvet":{mood:["Retro","Sultry"],colors:["Red","Black","Gold","Pink"],hair:["Up"]},
  "the-romantic":{mood:["Romantic","Fresh"],colors:["Pink","Ivory","Blue","Green"],hair:["Waves","Down"]}
 },
 /* scoring weights */
 weights:{occasion:3,occasionNear:1.5,mood:3,color:2,hair:2,owned:2}
};
