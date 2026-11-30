// Google reviews via Featurable. Paste your widget ID below (featurable.com > Embed > API).
(()=>{const ID="YOUR_FEATURABLE_WIDGET_ID";
const $=s=>document.querySelector(s),track=$("#bf-track"),msg=$("#bf-msg"),arrows=$("#bf-arrows");
const link=' <a href="https://maps.app.goo.gl/xnp92qKq2yYwovy96" target="_blank" rel="noopener" style="text-decoration:underline">Read our reviews on Google</a>.';
const note=t=>{msg.hidden=false;msg.innerHTML=t+link;arrows.hidden=true};
if(ID.startsWith("YOUR_"))return note("Client reviews will appear here soon.");
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const stars=r=>typeof r==="number"?r:({FIVE:5,FOUR:4,THREE:3,TWO:2,ONE:1})[String(r).toUpperCase()]||+r||0;
fetch("https://featurable.com/api/v1/widgets/"+ID).then(r=>{if(!r.ok)throw 0;return r.json()}).then(d=>{
 const list=(d.reviews||[]).filter(r=>stars(r.starRating)===5&&r.comment&&r.comment.trim());
 if(d.averageRating){const b=$("#bf-rating");b.hidden=false;b.querySelector(".bf-score").textContent=Number(d.averageRating).toFixed(1);b.querySelector(".bf-count").textContent=d.totalReviewCount+" Google reviews"}
 if(!list.length)return note("No written 5-star reviews to show yet.");
 track.innerHTML=list.map(r=>{const p=r.reviewer||{},n=p.displayName||"Google user",dt=r.createTime?new Date(r.createTime).toLocaleDateString("en-IN",{month:"short",year:"numeric"}):"";
  return `<article class="bf-card"><span class="bf-stars" aria-label="5 stars">★★★★★</span><p>${esc(r.comment)}</p><div class="bf-who">${p.profilePhotoUrl?`<img src="${esc(p.profilePhotoUrl)}" alt="" loading="lazy" referrerpolicy="no-referrer">`:""}<div><b>${esc(n)}</b><br><small>${esc(dt)}</small></div></div></article>`}).join("");
 const go=k=>track.scrollBy({left:k*track.clientWidth,behavior:"smooth"});
 $("#bf-prev").onclick=()=>go(-1);$("#bf-next").onclick=()=>go(1);
}).catch(()=>note("Reviews are temporarily unavailable."));
})();
