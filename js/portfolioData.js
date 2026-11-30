// Edit this file only to change albums. Set USE_LOCAL = true once photos exist at ./portfolio/<category>/<album>/01.webp ... 12.webp
const USE_LOCAL = false;
const U = id => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1200&q=75`;
const POOLS = {
  "weddings/album-1": ["1519741497674-611481863552","1511795409834-ef04bbd61622","1519167758481-83f550bb49b3","1464366400600-7168b8af9bc3"],
  "weddings/album-2": ["1464366400600-7168b8af9bc3","1519741497674-611481863552","1511795409834-ef04bbd61622","1519167758481-83f550bb49b3"],
  "events/album-1": ["1511578314322-379afb476865","1492684223066-81342ee5ff30","1527529482837-4698179dc6ce"],
  "events/album-2": ["1492684223066-81342ee5ff30","1527529482837-4698179dc6ce","1511578314322-379afb476865"],
  "birthdays/album-1": ["1530103862676-de8c9debad1d","1558636508-e0db3814bd1d","1513151233558-d860c5398176"],
  "birthdays/album-2": ["1513151233558-d860c5398176","1530103862676-de8c9debad1d","1558636508-e0db3814bd1d"],
  "interiors/album-1": ["1600585154340-be6161a56a0c","1586023492125-27b2c045efd7","1600607687939-ce8a6c25118c","1505691938895-1758d7feb511"],
  "interiors/album-2": ["1497366216548-37526070297c","1524758631624-e2822e304c36","1497366216548-37526070297c"]
};
const COUNT = 12; // keep each album between 10 and 15
const imgs = path => Array.from({length: COUNT}, (_, i) => USE_LOCAL
  ? `./portfolio/${path}/${String(i+1).padStart(2,"0")}.webp`
  : U(POOLS[path][i % POOLS[path].length]) + `&sig=${i}`);
const ALBUMS = [
 {cat:"Weddings", path:"weddings/album-1", title:"Traditional South Indian Wedding", city:"Kerala / Chennai", desc:"Rituals, candid emotions and vibrant silks."},
 {cat:"Weddings", path:"weddings/album-2", title:"Contemporary Destination Wedding", city:"Bengaluru / Hyderabad", desc:"Golden hour portraits and reception grandeur."},
 {cat:"Events", path:"events/album-1", title:"Corporate Gala & Leadership Summit", city:"Bengaluru / Hyderabad", desc:"Keynotes, networking and stage moments."},
 {cat:"Events", path:"events/album-2", title:"Cultural & Milestone Celebration", city:"Kerala", desc:"Social gatherings told through faces and details."},
 {cat:"Birthdays", path:"birthdays/album-1", title:"Intimate First Birthday & Family Portraits", city:"Chennai", desc:"Small hands, big joy."},
 {cat:"Birthdays", path:"birthdays/album-2", title:"Thematic Milestone Celebration", city:"Bengaluru", desc:"Candid laughter and decor details."},
 {cat:"Interiors", path:"interiors/album-1", title:"Luxury Residential Villa", city:"Bengaluru", desc:"Warm natural light and architectural symmetry."},
 {cat:"Interiors", path:"interiors/album-2", title:"Modern Corporate Workspace", city:"Hyderabad", desc:"Commercial interiors in calibrated wide angles."}
].map(a=>({...a, id:a.path.replace("/","-"), images: imgs(a.path)}));
const TESTIMONIALS = [
 {q:"Kannan caught every ritual and every tear without us noticing him. The album feels like our day.", n:"Anjali & Rohit", t:"Wedding in Kochi"},
 {q:"The interior shots made our villa look exactly as it feels: warm, calm, precise.", n:"Meera S.", t:"Residential Interior in Bengaluru"},
 {q:"Fast delivery, clean colour, and a team that understood a leadership summit.", n:"Vikram R.", t:"Corporate Event in Hyderabad"},
 {q:"Our daughter's first birthday, beautifully remembered. Relaxed and professional.", n:"Divya K.", t:"First Birthday in Chennai"}
];
