/* VESPER RECIPES: complete, reusable look recipes for Dress Me, Vesper.
   Each recipe is one object in the array below. To add a new look, COPY the first recipe, change the id and the content.
   No code changes are needed: the page (recipe-view.js) renders whatever fields exist.

   SCHEMA
   id, title, tagline, desc
   illustrationSlug   a Face Files slug; its Vesper illustration is shown (images/face-files/<slug>.webp)
   occasions[], minutes (total), moods[], colors[] (outfit color family), hairTags[] (matching tags), hairLabel
   defaultShade       name of one entry in shades[]
   shades[]           outfit shades. Each one changes the palette, lip, cheek, eye note and nails:
                      { n, h (swatch), lead[] (palette names to emphasise), palette[{n,h,role}], lip{n,h,application},
                        cheek, eye, nails, metal }
   phases[]           the preparation checklist. { id, title, minutes, steps[], shadeStep: "cheek"|"eye"|"lip"|null }
                      minutes of all phases must add up to `minutes`.
   products[]         { id, group, type, name, budget:{name,note}, note, shadeField? ("cheek"|"lip"|"nails" shows the chosen shade's text) }   (name "" shows "Your pick")
                      Ownership (Owned / Suggested / To confirm) is chosen on the page and stored in the browser.
   hair{style,products[],note}, accessories, fragrance{notes[],placement,note}
   Product names are suggestions only. Prices, shades and availability are NOT verified. */
window.VESPER_RECIPES=[{
 id:"siren-la-vie-en-rose",
 title:"The Siren — La Vie en Rose",
 tagline:"Smoked espresso eyes and rosewood lips, softened for a pink outfit.",
 desc:"The classic Siren eye, warmed with rose, mauve and a touch of antique gold so it flatters pink. Sultry, never severe, and finished with a voluminous blowout for a candlelit dinner.",
 illustrationSlug:"the-siren",
 occasions:["Dinner & cocktails","Date night","Evening out"],
 minutes:45,moods:["Sultry"],colors:["Pink"],hairTags:["Blowout"],hairLabel:"Voluminous blowout",
 defaultShade:"Dusty Rose",
 shades:[
  {n:"Baby Pink",h:"#f4c6d2",lead:["Champagne","Dusty rose"],
   palette:[{n:"Espresso",h:"#3b2620",role:"Lash line only"},{n:"Champagne",h:"#e3cba3",role:"Lid base"},{n:"Dusty rose",h:"#cd9aa0",role:"Cheek and lid wash"},{n:"Mauve",h:"#a98494",role:"Crease"},{n:"Rosewood",h:"#9a5c60",role:"Lip liner"},{n:"Antique gold",h:"#a58a55",role:"Lid accent"}],
   lip:{n:"Dusty Rose Satin",h:"#c0868b",application:"Line just outside the natural lip edge with a rose-brown liner, fill with a dusty-rose satin lipstick and blot once so it stays soft against the pastel."},
   cheek:"Tap a sheer dusty-rose cream blush onto the apples and blend toward the temples.",
   eye:"Keep the smoke shorter and softer: use espresso only on the upper lash line and outer third, and let champagne and mauve do the rest.",
   nails:"Sheer milky pink with a soft gloss.",metal:"gold or champagne"},
  {n:"Dusty Rose",h:"#c28a90",lead:["Mauve","Rosewood"],
   palette:[{n:"Espresso",h:"#3b2620",role:"Smoke and liner"},{n:"Champagne",h:"#e3cba3",role:"Inner corner and brow bone"},{n:"Dusty rose",h:"#c0868b",role:"Cheek and lid wash"},{n:"Mauve",h:"#9a7385",role:"Crease"},{n:"Rosewood",h:"#8a4a4f",role:"Lip and liner"},{n:"Antique gold",h:"#a58a55",role:"Lid accent"}],
   lip:{n:"Rosewood",h:"#8a4a4f",application:"Line and fill with a rosewood lipstick, then press a touch of dusty rose into the center of the lips for dimension. Blot, then reapply once."},
   cheek:"Blend a rosewood-tinted cream blush into the contour so cheeks and shadow read as one.",
   eye:"Go tonal: mauve through the crease and a wash of dusty rose over the lid, with espresso to define the outer corner.",
   nails:"Rosewood cream polish, almond shape.",metal:"gold"},
  {n:"Hot Pink",h:"#e0207e",lead:["Espresso","Champagne"],
   palette:[{n:"Espresso",h:"#3b2620",role:"Smoke and liner"},{n:"Champagne",h:"#e3cba3",role:"Lid base and highlight"},{n:"Dusty rose",h:"#b97c85",role:"Soft cheek"},{n:"Mauve",h:"#8e6678",role:"Crease and lip"},{n:"Rosewood",h:"#7e4a52",role:"Lip liner"},{n:"Antique gold",h:"#a58a55",role:"Lid accent"}],
   lip:{n:"Mauve Rose",h:"#a8707f",application:"Keep the lip muted so it does not compete with the outfit: line with rosewood, fill with a mauve-rose lipstick and blot to a soft stain."},
   cheek:"Use only a very light mauve blush, or let the contour do the work.",
   eye:"Let the eyes carry the drama in espresso and champagne. Avoid bright pink or orange tones near the eyes.",
   nails:"Soft nude or sheer mauve, short and polished.",metal:"gold or silver"},
  {n:"Blush Pink",h:"#eab6b4",lead:["Champagne","Dusty rose"],
   palette:[{n:"Espresso",h:"#3b2620",role:"Close to the lashes"},{n:"Champagne",h:"#e8d2ae",role:"Lid and inner corner"},{n:"Dusty rose",h:"#c98f90",role:"Cheek and lid wash"},{n:"Mauve",h:"#a07a86",role:"Soft crease"},{n:"Rosewood",h:"#94545a",role:"Lip liner"},{n:"Antique gold",h:"#a58a55",role:"Lid accent"}],
   lip:{n:"Rosewood Nude",h:"#a86a68",application:"Line with a rosewood pencil, fill with a warm rosewood-nude lipstick and blot. Keep the edges soft."},
   cheek:"Warm the cheeks with a dusty-rose blush, applied slightly higher on the cheekbone.",
   eye:"Make champagne the star across the lid and inner corner, with mauve softly in the crease and espresso kept close to the lashes.",
   nails:"Ballet-slipper pink, glossy.",metal:"gold"},
  {n:"Magenta",h:"#b0136b",lead:["Espresso","Mauve"],
   palette:[{n:"Espresso",h:"#3b2620",role:"Deep smoke"},{n:"Champagne",h:"#e3cba3",role:"Inner corner highlight"},{n:"Dusty rose",h:"#b36f85",role:"Lid wash"},{n:"Mauve",h:"#86536e",role:"Crease and outer corner"},{n:"Rosewood",h:"#6f3a52",role:"Cheek and liner"},{n:"Antique gold",h:"#a58a55",role:"Lid accent"}],
   lip:{n:"Mauve Plum",h:"#7e4660",application:"Line with a plum-brown pencil, fill with a mauve-plum lipstick, press a little extra at the center and blot."},
   cheek:"Use a sheer rosewood blush, kept low-key so the outfit stays the focus.",
   eye:"Deepen the smoke: build espresso into the crease and layer mauve over the outer third to echo the depth of the outfit.",
   nails:"Deep mauve or a sheer berry.",metal:"gold"}
 ],
 phases:[
  {id:"skin",title:"Skin preparation",minutes:5,shadeStep:null,steps:[
   "Cleanse, then pat a hydrating serum into damp skin.",
   "Moisturize and let it sink in for a minute. Add sunscreen if you will be outdoors before dinner.",
   "Press a thin veil of smoothing primer over the T-zone only, leaving the cheeks bare for cream products.",
   "Dab a little concealer or eye primer over the lids so the shadow grips and does not crease.",
   "Brush the brows up and set them with a clear or lightly tinted gel."]},
  {id:"hair",title:"Hair styling",minutes:15,shadeStep:null,steps:[
   "Towel-dry hair until damp, then work a heat protectant through the mid-lengths and ends.",
   "Apply a volumizing mousse at the roots and comb it through.",
   "Rough-dry the roots first, lifting them up and away from the scalp, until the hair is about 80% dry.",
   "Divide the hair into four sections and clip up the top and back.",
   "Blow-dry each section with a large round brush, rolling under at the ends and holding tension at the root for lift.",
   "Finish each section with a blast of cool air to set the shape.",
   "Brush through gently with your fingers, add height at the crown, and mist a flexible-hold hairspray."]},
  {id:"complexion",title:"Complexion",minutes:8,shadeStep:"cheek",steps:[
   "Apply a medium-coverage satin foundation or skin tint from the center of the face outward with a damp sponge.",
   "Conceal under the eyes and around the nose only.",
   "Draw a cream contour from just in front of the ear toward the corner of the mouth, stopping before the pupil line, and blend up and back.",
   "Set only the T-zone lightly with translucent powder.",
   "Press a little highlighter onto the tops of the cheekbones and the cupid's bow."]},
  {id:"eyes",title:"Eye makeup",minutes:10,shadeStep:"eye",steps:[
   "Map the shape: imagine a line from the outer corner of the eye toward the end of the brow. The smoke follows it.",
   "Press champagne over the whole lid and into the inner corner as a soft base.",
   "Smudge soft black or espresso along the upper lash line, thickest at the outer third, and drag it slightly out along the line.",
   "Press espresso shadow over the liner with a flat brush and blend in small windshield-wiper motions, lifting toward the temple.",
   "Sweep mauve through the crease to bridge the espresso into the skin.",
   "Pat antique-gold shimmer onto the center of the lid with a fingertip.",
   "Smudge a thin line of espresso along the outer half of the lower lashes.",
   "Curl the lashes and apply mascara, adding wispy lashes at the outer corner if you like."]},
  {id:"lips",title:"Lips",minutes:4,shadeStep:"lip",steps:[
   "Smooth the lips with a little balm, then blot off any excess.",
   "Press a thin layer of concealer around the lip edge to sharpen the shape (optional)."]},
  {id:"finish",title:"Finishing touches",minutes:3,shadeStep:null,steps:[
   "Mist a setting spray over the face with your eyes closed.",
   "Clean up any smudges with a cotton swab and re-check the brows.",
   "Add a tiny dab of highlighter to the inner corners of the eyes.",
   "Spritz fragrance on the pulse points, then put on earrings last so they do not catch the hair."]}
 ],
 products:[
  {id:"foundation",group:"Makeup",type:"Foundation",name:"Armani Luminous Silk",budget:{name:"L’Oréal Paris True Match Nude Serum",note:""},note:"Medium, buildable coverage with a satin finish."},
  {id:"concealer",group:"Makeup",type:"Concealer",name:"",budget:{name:"",note:"Any creamy drugstore concealer in your shade."},note:"Lightweight and creamy for under the eyes."},
  {id:"contour",group:"Makeup",type:"Contour",name:"Westman Atelier Face Trace",budget:{name:"e.l.f. Cosmetics Halo Glow Contour Beauty Wand",note:""},note:"A neutral taupe-brown cream, blended up and back."},
  {id:"eyeshadow",group:"Makeup",type:"Eyeshadow",name:"Natasha Denona I Need a Nude Palette",budget:{name:"ColourPop Going Coconuts Palette",note:""},note:"You need espresso, champagne, mauve and a gold shimmer."},
  {id:"eyepencil",group:"Makeup",type:"Eye pencil",name:"Urban Decay 24/7 Glide-On Eye Pencil",budget:{name:"NYX Professional Makeup Epic Wear Liner Stick",note:""},note:"Soft black or espresso, smudgeable."},
  {id:"mascara",group:"Makeup",type:"Mascara",name:"Lancôme Lash Idôle",budget:{name:"Maybelline Sky High",note:""},note:"Lengthening, so the lashes look wispy."},
  {id:"blush",group:"Makeup",type:"Cream blush",name:"",budget:{name:"",note:"Any cream blush in the shade family shown for your outfit."},note:"Shade changes with your outfit selection.",shadeField:"cheek"},
  {id:"highlighter",group:"Makeup",type:"Highlighter",name:"",budget:{name:"",note:"Any soft champagne highlighter."},note:"A fine, champagne glow rather than glitter."},
  {id:"lipstick",group:"Makeup",type:"Lipstick",name:"",budget:{name:"",note:"Any satin lipstick and matching liner in the shade shown."},note:"Shade changes with your outfit selection.",shadeField:"lip"},
  {id:"setting",group:"Makeup",type:"Setting spray",name:"",budget:{name:"",note:"Any fine-mist drugstore setting spray."},note:"A fine, even mist."},
  {id:"heat",group:"Hair",type:"Heat protectant",name:"",budget:{name:"",note:"Any drugstore heat protectant."},note:"Spray through damp mid-lengths and ends."},
  {id:"mousse",group:"Hair",type:"Volumizing mousse",name:"",budget:{name:"",note:"Any drugstore volumizing mousse."},note:"A golf-ball amount, applied at the roots."},
  {id:"round",group:"Hair",type:"Large round brush",name:"",budget:{name:"",note:"Any large barrel brush with boar or nylon bristles."},note:"Large enough to roll under without frizz."},
  {id:"spray",group:"Hair",type:"Flexible-hold hairspray",name:"",budget:{name:"",note:"Any flexible-hold hairspray."},note:"So the volume moves instead of stiffening."},
  {id:"polish",group:"Nails",type:"Nail polish",name:"",budget:{name:"",note:"Any polish in the shade shown for your outfit."},note:"Shade changes with your outfit selection.",shadeField:"nails"}
 ],
 hair:{style:"Voluminous blowout",note:"Big, bouncy and soft at the ends, with lift at the crown. A deep side part frames the eyes."},
 accessories:"Gold drop earrings with a small pearl or stone, a thin gold chain, a champagne satin clutch, and a delicate bracelet or stacked rings on one hand.",
 fragrance:{notes:["Damask rose","Vanilla","Amber","Soft musk"],placement:"Spritz the pulse points and the nape, and mist once into the air and walk through it.",note:"Dark rose with a warm, powdery base. A scent direction, not a specific bottle: choose a perfume you love in this family."}
}];
