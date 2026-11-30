const WA="919961882807";
const wa = t => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
const $ = s=>document.querySelector(s);
document.querySelectorAll("[data-wa]").forEach(a=>a.href=wa(a.dataset.wa));

const grid=$("#albums");
grid.innerHTML=ALBUMS.map(a=>`<button class="album" data-id="${a.id}" data-cat="${a.cat}"><div class="im"><img loading="lazy" src="${a.images[0]}" alt="${a.title}"></div><div class="t"><h3>${a.title}</h3><small>${a.cat} · ${a.city} · ${a.images.length} photos</small><p class="mute">${a.desc}</p></div></button>`).join("");
$("#tabs").innerHTML=["All","Weddings","Events","Birthdays","Interiors"].map((c,i)=>`<button class="tab${i?"":" on"}" data-c="${c}">${c}</button>`).join("");
$("#tabs").onclick=e=>{const c=e.target.dataset.c;if(!c)return;
 document.querySelectorAll(".tab").forEach(t=>t.classList.toggle("on",t===e.target));
 document.querySelectorAll(".album").forEach(a=>a.classList.toggle("hide",c!=="All"&&a.dataset.cat!==c))};

const modal=$("#modal"), viewer=$("#viewer"); let cur=null, idx=0;
grid.onclick=e=>{const b=e.target.closest(".album");if(!b)return;cur=ALBUMS.find(a=>a.id===b.dataset.id);
 $("#mtitle").textContent=cur.title;$("#mmeta").textContent=cur.city;
 $("#mgrid").innerHTML=cur.images.map((s,i)=>`<img loading="lazy" src="${s}" data-i="${i}" alt="${cur.title} photo ${i+1}">`).join("");
 $("#mwa").href=wa(`Hi Kannan, I loved your ${cur.title} gallery and would like to check availability.`);
 modal.classList.add("open");document.body.style.overflow="hidden"};
const closeModal=()=>{modal.classList.remove("open");document.body.style.overflow=""};
$("#mclose").onclick=closeModal;
$("#mbook").onclick=()=>{closeModal();$("#cat").value=({Weddings:"Wedding",Events:"Event",Birthdays:"Birthday",Interiors:"Residential Interior"})[cur.cat];$("#contact").scrollIntoView()};
const show=i=>{idx=(i+cur.images.length)%cur.images.length;$("#vimg").src=cur.images[idx]};
$("#mgrid").onclick=e=>{if(e.target.dataset.i){show(+e.target.dataset.i);viewer.classList.add("open")}};
$("#vprev").onclick=()=>show(idx-1);$("#vnext").onclick=()=>show(idx+1);$("#vclose").onclick=()=>viewer.classList.remove("open");
document.addEventListener("keydown",e=>{
 if(viewer.classList.contains("open")){if(e.key==="ArrowLeft")show(idx-1);if(e.key==="ArrowRight")show(idx+1);if(e.key==="Escape")viewer.classList.remove("open")}
 else if(e.key==="Escape")closeModal()});
let sx=0;viewer.addEventListener("touchstart",e=>sx=e.touches[0].clientX,{passive:true});
viewer.addEventListener("touchend",e=>{const d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>50)show(idx+(d<0?1:-1))});

if(!TESTIMONIALS.length)$("#slider").style.display="none";
$("#slider").innerHTML=TESTIMONIALS.map(t=>`<figure class="card" style="margin:0"><blockquote style="margin:0 0 14px">“${t.q}”</blockquote><figcaption><b>${t.n}</b><br><small class="mute">${t.t}</small></figcaption></figure>`).join("");

const f=$("#form"), msg=$("#msg");
const val=n=>f.elements[n].value.trim();
$("#fwa").onclick=()=>{const t=`Hi Kannan, I'd like to book a shoot.\nName: ${val("name")||"-"}\nCategory: ${val("category")}\nCity: ${val("city")}\nDate: ${val("date")||"-"}\nNotes: ${val("notes")||"-"}`;window.open(wa(t),"_blank","noopener")};
f.onsubmit=async e=>{e.preventDefault();let ok=true;
 ["name","phone"].forEach(n=>{const bad=!val(n)||(n==="phone"&&val(n).replace(/\D/g,"").length<10);f.elements[n].classList.toggle("err",bad);if(bad)ok=false});
 if(!ok){msg.textContent="Please add your name and a valid phone number.";return}
 const b=$("#send");b.disabled=true;b.textContent="Sending…";
 try{const r=await fetch("https://api.web3forms.com/submit",{method:"POST",body:new FormData(f)});const j=await r.json();
  if(!j.success)throw 0;msg.innerHTML=`Thank you, ${val("name")}. Kannan will reply shortly. <a href="${wa("Hi Kannan, I just sent an inquiry on your website.")}" style="text-decoration:underline">Also ping us on WhatsApp for a faster response.</a>`;f.reset()}
 catch{msg.innerHTML=`Could not send. <a href="${wa("Hi Kannan, I'd like to book a shoot.")}" style="text-decoration:underline">Send it on WhatsApp instead.</a>`}
 b.disabled=false;b.textContent="Send inquiry"};

const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}}),{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>io.observe(el));
