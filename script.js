/* ===== GANTI BAGIAN INI ===== */
const WA = "62895339497286";               // contoh: "6281234567890"
const SOSMED = {
  "X / Twitter": "https://x.com/naozyid",
  "Instagram": "",
  "TikTok": ""
};
const TESTI = [             // tempel link tweet testimoni di "url"
  {judul:"Testi di X", ajakan:"Lihat tweet testimoni", url:"https://x.com/naozyid/status/2020907135580987501?a=1XzJyTsbk_NYfTJ0P10&s=20"},
  {judul:"Testi di Shopee", ajakan:"Buka toko Shopee", url:"https://t.co/RhOgWgNpNr"}
];
// Tempel foto pricelist (link data: atau nama file) per kategori
const FOTO = {
  "Top up game":"topup.jpg",
  "App premium":"premium.jpg",
  "Nomor kosong":"nomor.jpg",
  "Edu needs":"edu.jpg",
  "Sosmed needs":"sosmed.jpg"
};
/* ============================ */

const $ = id => document.getElementById(id);
let timer;
function say(t){const m=$("msg");m.textContent=t;m.style.display="block";clearTimeout(timer);timer=setTimeout(()=>m.style.display="none",3500)}
function link(cls,url,kosong){
  const a=document.createElement("a");a.className=cls;
  if(url){a.href=url;a.target="_blank";a.rel="noopener"}
  else{a.href="#";a.onclick=e=>{e.preventDefault();say(kosong)}}
  return a;
}
function show(k,btn){
  [...$("tabs").children].forEach(b=>{b.classList.toggle("on",b===btn);b.setAttribute("aria-pressed",b===btn)});
  const box=document.createElement("div");box.className="poster";
  box.insertAdjacentHTML("beforeend",`<div class="kosong"><h3>Pricelist ${k}</h3><p>Foto pricelist segera hadir.</p></div>`);
  const i=new Image();i.alt="Pricelist "+k;i.onload=()=>box.firstChild.replaceWith(i);i.src=FOTO[k];
  const url=WA?`https://wa.me/${WA}?text=${encodeURIComponent("Halo min, mau order "+k)}`:SOSMED["X / Twitter"];
  const a=link("btn red",url,"Kontak admin belum diisi.");a.textContent="Order "+k;box.append(a);
  $("list").replaceChildren(box);
}
Object.keys(FOTO).forEach((k,i)=>{
  const b=document.createElement("button");b.className="btn";b.textContent=k;b.onclick=()=>show(k,b);
  $("tabs").append(b);if(!i)show(k,b);
});
TESTI.forEach(t=>{
  const a=link("box",t.url,"Link tweet testimoni ini belum diisi.");
  a.innerHTML=`<h3>${t.judul}</h3><u>${t.ajakan}</u>`;$("tw").append(a);
});
Object.entries(SOSMED).forEach(([n,u])=>{
  const a=link("btn",u,"Link "+n+" belum diisi.");a.textContent=n;$("sos").append(a);
});
const buddy=$("buddy");
let lastX=0;
function ikut(x,y,naik){
  const miring=Math.max(-20,Math.min(20,x-lastX));lastX=x;
  buddy.style.visibility="visible";
  buddy.style.transform=`translate(${x-9}px,${y-9-naik}px) rotate(${miring}deg)`;
}
addEventListener("pointermove",e=>{if(e.pointerType==="mouse"){document.documentElement.classList.add("mouse");ikut(e.clientX,e.clientY,0)}});
const jari=e=>{document.documentElement.classList.remove("mouse");const t=e.touches[0];ikut(t.clientX,t.clientY,56)};
addEventListener("touchstart",jari,{passive:true});
addEventListener("touchmove",jari,{passive:true});
let suara;
function blup(t){
  const o=suara.createOscillator(),g=suara.createGain();
  o.frequency.setValueAtTime(170,t);o.frequency.exponentialRampToValueAtTime(750,t+.13);
  g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(.5,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+.16);
  o.connect(g).connect(suara.destination);o.start(t);o.stop(t+.17);
}
const KATA=["Kenapa?","Ragu?","Sini menyelam bersamaku untuk cek testimoni"];
let ke=0;
let diketuk=false;
$("shark").onclick=()=>{
  if(diketuk)ke=(ke+1)%KATA.length;
  diketuk=true;
  $("arti").textContent="“"+KATA[ke]+"”";
  try{suara=suara||new (window.AudioContext||window.webkitAudioContext)();suara.resume();const t=suara.currentTime;blup(t);blup(t+.2)}
  catch(e){say("Suara tidak bisa diputar di perangkat ini.")}
};
function menyelam(e){
  if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;
  e.preventDefault();
  if($("selam"))return;
  try{suara=suara||new (window.AudioContext||window.webkitAudioContext)();suara.resume();for(let i=0;i<8;i++)blup(suara.currentTime+i*.22)}catch(err){}
  const air=document.createElement("div");air.id="selam";
  air.style.cssText="position:fixed;inset:0;z-index:8;overflow:hidden;background:linear-gradient(#5fb4e8,#073a8c 75%)";
  const hiu=$("shark").querySelector("svg").cloneNode(true);
  hiu.style.cssText="position:absolute;left:calc(50% - 110px);top:0;width:220px";
  air.append(hiu);
  for(let i=0;i<24;i++){
    const b=document.createElement("i"),d=8+Math.random()*28;
    b.style.cssText=`position:absolute;bottom:-40px;left:${Math.random()*100}%;width:${d}px;height:${d}px;border:3px solid #fff;border-radius:50%`;
    air.append(b);
    b.animate([{transform:"translateY(0)"},{transform:"translateY(-115vh)"}],{duration:900+Math.random()*900,delay:Math.random()*600,fill:"forwards"});
  }
  document.body.append(air);
  air.animate([{transform:"translateY(100%)"},{transform:"translateY(0)"}],{duration:450,easing:"ease-out"});
  const kibas={duration:170,iterations:Infinity,direction:"alternate",easing:"ease-in-out"};
  const [ekor,sirip]=hiu.querySelectorAll("path");
  const bawah=hiu.querySelectorAll("path")[4];
  ekor.style.transformOrigin="128px 55px";ekor.animate([{transform:"rotate(-22deg)"},{transform:"rotate(22deg)"}],kibas);
  sirip.style.transformOrigin="80px 30px";sirip.animate([{transform:"rotate(-6deg)"},{transform:"rotate(8deg)"}],kibas);
  bawah.style.transformOrigin="80px 74px";bawah.animate([{transform:"rotate(20deg)"},{transform:"rotate(-18deg)"}],{...kibas,duration:260});
  hiu.animate([{rotate:"-6deg",scale:"1.04 .95"},{rotate:"6deg",scale:".97 1.04"}],{...kibas,duration:340});
  // lintasan meliuk: berenang masuk, berbelok, lalu menukik
  hiu.animate([
    {transform:"translate(60vw,12vh) rotate(8deg) scale(.7)"},
    {transform:"translate(22vw,22vh) rotate(-6deg) scale(.95)"},
    {transform:"translate(-12vw,30vh) rotate(-18deg) scale(1.15)"},
    {transform:"translate(-16vw,45vh) rotate(-48deg) scale(1.25)"},
    {transform:"translate(-2vw,62vh) rotate(-72deg) scale(1.15)"},
    {transform:"translate(6vw,115vh) rotate(-88deg) scale(.8)"}
  ],{duration:2300,easing:"cubic-bezier(.45,.1,.55,.9)",fill:"both"});
  setTimeout(()=>{location.hash="testimoni";air.animate([{opacity:1},{opacity:0}],{duration:500,fill:"forwards"}).onfinish=()=>air.remove()},2300);
}
document.querySelector('#ajak a[href="#testimoni"]').onclick=menyelam;
function halaman(){
  const h=location.hash.slice(1),p=["produk","hiu","testimoni","kontak"].includes(h)?h:"beranda";
  document.body.dataset.p=p;
  document.body.classList.toggle("dalam",p==="testimoni");
  requestAnimationFrame(()=>scrollTo(0,0));
}
addEventListener("hashchange",halaman);
halaman();
document.documentElement.addEventListener("mouseleave",()=>buddy.style.visibility="hidden");