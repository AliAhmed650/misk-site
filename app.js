/* ====== إعدادات المحل: عدّل من هنا ====== */
const SHOP = { whatsapp:"201064872534", giftPrice:50, currency:{ar:"ج.م",en:"EGP"} };

/* الأسعار تجريبية: {حجم: سعر} */
const PRODUCTS = [
 {img:"rose-oud",bg:"linear-gradient(160deg,#f6ddc6,#e6b79c)",petal:"petal4",price:{30:450,50:650,100:1100},
  ar:{n:"روز عود",f:"شرقي · وردي",d:"ورد طائفي على قلب من العود الدافئ.",top:"زعفران",mid:"ورد طائفي",base:"عود وعنبر"},
  en:{n:"Rose Oud",f:"Oriental · Floral",d:"Taif rose over a warm heart of oud.",top:"Saffron",mid:"Taif rose",base:"Oud & amber"}},
 {img:"crystal",bg:"linear-gradient(160deg,#f7e3da,#dfa9a2)",petal:"petal1",price:{30:400,50:580,100:980},
  ar:{n:"كريستال",f:"زهري · منعش",d:"انتعاش خفيف يلمع طول اليوم.",top:"ليتشي وبرغموت",mid:"فاوانيا",base:"مسك أبيض"},
  en:{n:"Crystal Blush",f:"Floral · Fresh",d:"A light sparkle that lasts all day.",top:"Lychee & bergamot",mid:"Peony",base:"White musk"}},
 {img:"silk",bg:"linear-gradient(160deg,#fbeedb,#e2bc8e)",petal:"petal1",price:{30:420,50:600,100:1000},
  ar:{n:"حرير",f:"ناعم · فانيليا",d:"دفا هادي كأنه شال حرير.",top:"كمثرى",mid:"ياسمين",base:"فانيليا وصندل"},
  en:{n:"Silk Ribbon",f:"Soft · Vanilla",d:"Quiet warmth, like a silk scarf.",top:"Pear",mid:"Jasmine",base:"Vanilla & sandalwood"}},
 {img:"pure",bg:"linear-gradient(160deg,#f3dccd,#cf9a86)",petal:"petal3",price:{30:380,50:550,100:920},
  ar:{n:"بيور بينك",f:"يومي · نظيف",d:"بسيط وأنيق للجامعة والشغل.",top:"توت أحمر",mid:"ورد دمشقي",base:"مسك وأخشاب"},
  en:{n:"Pure Pink",f:"Everyday · Clean",d:"Simple and chic, for work or class.",top:"Red berries",mid:"Damask rose",base:"Musk & woods"}}
];

const T = {
ar:{brand:"مسك",nav_notes:"المكونات",nav_shop:"العطور",nav_quiz:"اختار عطرك",nav_visit:"زورنا",bag:"الشنطة",
 c1_eye:"دار مسك للعطور",c1_title:"وُلد من مكونات <em>نادرة</em>",c1_sub:"ورد وعود وزعفران وعنبر، مختارين واحد واحد.",
 c2_eye:"لحظة المزج",c2_title:"أربع نغمات <em>وروح واحدة</em>",c2_sub:"زعفران · ورد · عود · عنبر",
 c3_eye:"العطر المميز",c3_title:"مسك <em>روز عود</em>",c3_sub:"عطر شرقي دافي، يفضل معاك من الصبح لآخر السهرة.",
 add_now:"أضف للشنطة",discover:"اكتشف المكونات",ch1:"المكونات",ch2:"المزج",ch3:"العطر",play:"▶ شغّل العرض",scroll:"انزل لتحت",
 n_eye:"المكونات",n_title:"جمعناها من <em>أندر ما نحب</em>",n_lead:"أربع خامات هي أساس كل تركيبة عندنا. قرّب على أي واحدة.",
 rose:"الورد الطائفي",rose_d:"يتقطف مع الفجر قبل ما الشمس تاخد زيته.",oud:"العود",oud_d:"خشب معتّق بعمق دافي وثبات طويل.",saf:"الزعفران",saf_d:"خيوط حمرا بتدي افتتاحية فخمة.",amber:"العنبر",amber_d:"قاعدة ذهبية ناعمة بتلم كل اللي فوقها.",
 s_eye:"حكايتنا",s_quote:"«العطر أقرب حاجة ممكن تلبسها، لازم تحس إنه <em style='color:var(--gold);font-style:normal'>بيتك</em>.»",
 s_p1:"بدأنا من فكرة بسيطة: كل واحد يستاهل ريحة تشبهه، مش نسخة من ريحة غيره.",s_p2:"عشان كده بنجرّب ونعدّل لحد ما التركيبة تبقى متوازنة من أول رشة لآخر أثر.",s_sign:"— أهل مسك",
 st1:"خامات أساسية",st2:"ساعة ثبات تقريبًا",st3:"أحجام لكل عطر",
 p_eye:"المجموعة",p_title:"أربع <em>توقيعات</em>",p_lead:"اضغط على أي زجاجة تشوف هرمها العطري وأحجامها.",add:"أضف للشنطة",details:"التفاصيل",
 q_eye:"مساعد الاختيار",q_title:"ثلاثة أسئلة <em>وتوقيع واحد</em>",q_lead:"جاوب بسرعة ومن غير تفكير، وإحنا نرشح لك.",
 r_eye:"توقيعك هو",r_again:"جرّب تاني",top:"الافتتاحية",mid:"القلب",base:"القاعدة",
 v_eye:"زورنا",v_title:"البس <em>حكايتك</em>",v_lead:"ابعت لنا على واتساب ونساعدك تختار، أو عدّي جرّب بنفسك.",v_btn:"كلّمنا على واتساب",
 v_where:"العنوان",v_where_d:"المنيا، مصر",v_hours:"المواعيد",v_hours_d:"يوميًا من ١٢ ظهرًا لـ ١١ مساءً",v_wa:"واتساب",v_gift:"تغليف الهدايا",v_gift_d:"علبة وشريطة وكارت برسالتك",
 foot:"© ٢٠٢٦ مسك للعطور",cart:"شنطتك",gift:"تغليف هدية",total:"الإجمالي",checkout:"أكمل الطلب على واتساب",empty:"الشنطة فاضية لسه.",added:"اتضاف للشنطة",ml:"مل",hello:"السلام عليكم، حابب أطلب:",ask:"السلام عليكم، محتاج مساعدة في اختيار عطر.",cname:"الاسم",cphone:"رقم الموبايل",caddr:"عنوان التوصيل",cerr:"اكتب اسمك ورقم موبايل صحيح وعنوان التوصيل."},
en:{brand:"Misk",nav_notes:"Notes",nav_shop:"Perfumes",nav_quiz:"Find yours",nav_visit:"Visit",bag:"Bag",
 c1_eye:"Maison Misk",c1_title:"Born from <em>rare notes.</em>",c1_sub:"Rose, oud, saffron and amber, chosen one by one.",
 c2_eye:"The blend",c2_title:"Four notes, <em>one soul.</em>",c2_sub:"Saffron · Rose · Oud · Amber",
 c3_eye:"Signature",c3_title:"Misk <em>Rose Oud</em>",c3_sub:"A warm oriental scent that stays from morning to late night.",
 add_now:"Add to bag",discover:"Explore notes",ch1:"Notes",ch2:"Blend",ch3:"Bottle",play:"▶ Play",scroll:"Scroll",
 n_eye:"The notes",n_title:"Gathered from <em>the rarest we love</em>",n_lead:"Four materials sit at the base of every blend. Hover over one.",
 rose:"Taif rose",rose_d:"Picked at dawn, before the sun takes its oil.",oud:"Oud",oud_d:"Aged wood with warm depth and long wear.",saf:"Saffron",saf_d:"Red threads that give a rich opening.",amber:"Amber",amber_d:"A soft golden base that holds it all.",
 s_eye:"Our story",s_quote:"“A scent is the most intimate thing you can wear. It should feel like <em style='color:var(--gold)'>home</em>.”",
 s_p1:"We started with a simple idea: everyone deserves a scent that sounds like them.",s_p2:"So we test and adjust until each blend holds from first spray to last trace.",s_sign:"— The people of Misk",
 st1:"core materials",st2:"hours of wear, approx.",st3:"sizes per scent",
 p_eye:"The collection",p_title:"Four <em>signatures</em>",p_lead:"Tap a bottle to see its note pyramid and sizes.",add:"Add to bag",details:"Details",
 q_eye:"Scent finder",q_title:"Three questions, <em>one signature.</em>",q_lead:"Answer on instinct and we'll match you.",
 r_eye:"Your signature",r_again:"Start over",top:"Top",mid:"Heart",base:"Base",
 v_eye:"Visit",v_title:"Wear your <em>story.</em>",v_lead:"Message us on WhatsApp, or drop by and try them.",v_btn:"Chat on WhatsApp",
 v_where:"Address",v_where_d:"Minya, Egypt",v_hours:"Hours",v_hours_d:"Daily, 12 pm – 11 pm",v_wa:"WhatsApp",v_gift:"Gift wrapping",v_gift_d:"Box, ribbon and a card with your message",
 foot:"© 2026 Misk Perfumes",cart:"Your bag",gift:"Gift wrap",total:"Total",checkout:"Order on WhatsApp",empty:"Your bag is empty.",added:"Added to bag",ml:"ml",hello:"Hello, I'd like to order:",ask:"Hello, I need help choosing a perfume.",cname:"Name",cphone:"Mobile number",caddr:"Delivery address",cerr:"Enter your name, a valid mobile number and a delivery address."}
};

/* اختيارات الاختبار: كل إجابة تدي نقط للعطر المقابل [روز عود، كريستال، حرير، بيور] */
const QUIZ = [
 {ar:["وقتك المفضل؟",["سهرة","مناسبات وليل"],["الصبح","نشاط وحركة"],["العصر","هدوء وقعدة"]],en:["Your favourite hour?",["Evening","nights and occasions"],["Morning","energy and movement"],["Afternoon","quiet and slow"]],w:[[3,0,1,0],[0,2,0,2],[1,0,3,0]]},
 {ar:["تحب الريحة تكون؟",["قوية وفخمة","تتحس من بعيد"],["منعشة","خفيفة ولامعة"],["دافية وحلوة","ناعمة وقريبة"]],en:["How should it feel?",["Rich","noticed across the room"],["Fresh","light and bright"],["Sweet","soft and close"]],w:[[3,0,0,0],[0,3,0,1],[0,0,3,1]]},
 {ar:["هتستخدمه فين؟",["المناسبات","أفراح وعزومات"],["الخروجات","مع الصحاب"],["كل يوم","جامعة وشغل"]],en:["Where will you wear it?",["Occasions","weddings and dinners"],["Outings","with friends"],["Daily","class and work"]],w:[[2,0,1,0],[0,2,1,0],[0,1,0,3]]}
];

const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
let lang=store.get("lang","ar"), cart=store.get("cart",[]), gift=false;
const t=k=>T[lang][k], money=n=>`${n.toLocaleString("en")} ${SHOP.currency[lang]}`;
const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;

const shot=p=>`<img class="base" src="img/podium.webp" alt=""><img class="b" src="img/${p.img}.webp" alt="${p[lang].n}" loading="lazy"><img class="pt" src="img/${p.petal}.webp" alt=""><img class="pt2" src="img/petal1.webp" alt="">`;

function renderProducts(){
  $("#products").innerHTML=PRODUCTS.map((p,i)=>`<article class="card rv in">
    <button class="shot" style="--bg:${p.bg}" data-open="${i}" aria-label="${t("details")} ${p[lang].n}">${shot(p)}</button>
    <div class="row"><div><h3>${p[lang].n}</h3><span class="fam">${p[lang].f}</span></div><span class="price">${money(p.price[50])}</span></div>
    <p class="d">${p[lang].d}</p><button class="btn" data-add="${i}">${t("add")}</button></article>`).join("");
  $$(".card").forEach(c=>{
    c.onpointermove=e=>{if(e.pointerType!=="mouse")return;const r=c.getBoundingClientRect();c.style.setProperty("--ry",((e.clientX-r.left)/r.width-.5)*7+"deg");c.style.setProperty("--rx",-((e.clientY-r.top)/r.height-.5)*5+"deg")};
    c.onpointerleave=()=>{c.style.setProperty("--rx","0deg");c.style.setProperty("--ry","0deg")};
  });
}

/* ====== الاختبار ====== */
let step=0, score=[0,0,0,0];
function renderQuiz(){
  const box=$("#quizBox"), bar=`<div class="bar"><i style="width:${step/QUIZ.length*100}%"></i></div>`;
  if(step<QUIZ.length){
    const [q,...o]=QUIZ[step][lang];
    box.innerHTML=bar+`<div class="q"><h3>${q}</h3><div class="opts">${o.map((x,i)=>`<button data-ans="${i}"><b>${x[0]}</b><small>${x[1]}</small></button>`).join("")}</div></div>`;
  }else{
    const i=score.indexOf(Math.max(...score)), p=PRODUCTS[i];
    box.innerHTML=bar+`<div class="q result"><div class="shot" style="--bg:${p.bg}">${shot(p)}</div><div><p class="eyebrow">${t("r_eye")}</p><h3>${p[lang].n}</h3><p>${p[lang].d}</p><button class="btn solid" data-add="${i}">${t("add")} · ${money(p.price[50])}</button><button class="btn" data-again>${t("r_again")}</button></div></div>`;
  }
}

/* ====== الشنطة ====== */
function renderCart(){
  cart=cart.filter(c=>PRODUCTS[c.i]?.price[c.s]&&c.q>0);
  $("#items").innerHTML=cart.length?cart.map((c,k)=>{const p=PRODUCTS[c.i];return `<div class="it"><img src="img/${p.img}.webp" alt=""><div><b>${p[lang].n}</b><small>${c.s} ${t("ml")} · ${money(p.price[c.s])}</small></div><div class="qty"><button data-q="${k}" data-d="-1">−</button><span>${c.q}</span><button data-q="${k}" data-d="1">+</button></div></div>`}).join(""):`<p class="empty">${t("empty")}</p>`;
  const total=cart.reduce((s,c)=>s+PRODUCTS[c.i].price[c.s]*c.q,0)+(gift&&cart.length?SHOP.giftPrice:0);
  $("#total").textContent=money(total);
  $("#count").textContent=cart.reduce((s,c)=>s+c.q,0);
  const lines=cart.map(c=>`• ${PRODUCTS[c.i][lang].n} ${c.s} ${t("ml")} × ${c.q}`);
  if(gift)lines.push("• "+t("gift"));
  const who=customer();
  const info=["cname","cphone","caddr"].filter(k=>who[k]).map(k=>`${t(k)}: ${who[k]}`);
  const a=$("#checkout");a.classList.toggle("off",!cart.length);
  a.href=`https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent([t("hello"),...lines,`${t("total")}: ${money(total)}`,...info].join("\n"))}`;
  store.set("cart",cart);
}
/* بيانات الزبون */
const FIELDS=["cname","cphone","caddr"];
const latin=s=>s.replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d));
function customer(){const v=id=>$("#"+id).value.trim();return{cname:v("cname"),cphone:latin(v("cphone")).replace(/[\s-]/g,""),caddr:v("caddr")}}
function badField(){const c=customer();return c.cname.length<2?"cname":!/^(01[0125]\d{8}|\+\d{8,15})$/.test(c.cphone)?"cphone":c.caddr.length<5?"caddr":null}
FIELDS.forEach(id=>{const el=$("#"+id);el.value=store.get(id,"");el.oninput=()=>{store.set(id,el.value);$("#cerr").hidden=true;renderCart()}});
$("#checkout").addEventListener("click",e=>{const f=badField();if(f){e.preventDefault();$("#cerr").hidden=false;$("#"+f).focus()}});
let toastT;
function toast(m){const el=$("#toast");el.textContent=m;el.classList.add("on");clearTimeout(toastT);toastT=setTimeout(()=>el.classList.remove("on"),1800)}
function fly(from,src){
  if(reduced)return;const a=from.getBoundingClientRect(),b=$("#count").getBoundingClientRect(),im=new Image();
  im.src=src;im.className="fly";Object.assign(im.style,{left:a.left+a.width/2-30+"px",top:a.top-60+"px",width:"60px"});document.body.append(im);
  im.getBoundingClientRect();Object.assign(im.style,{left:b.left+"px",top:b.top+"px",width:"16px",opacity:".3"});setTimeout(()=>im.remove(),900);
}
function add(i,s,from){
  const f=cart.find(c=>c.i===i&&c.s===s);f?f.q++:cart.push({i,s,q:1});
  if(from)fly(from,`img/${PRODUCTS[i].img}.webp`);
  renderCart();toast(`${t("added")}: ${PRODUCTS[i][lang].n}`);
  const n=$("#count");n.classList.remove("bump");void n.offsetWidth;n.classList.add("bump");
}
const openDrawer=on=>{$("#drawer").classList.toggle("on",on);$("#shade").classList.toggle("on",on)};

/* ====== نافذة التفاصيل ====== */
let mi=null, ms=50;
function renderModal(){
  const p=PRODUCTS[mi],l=p[lang];
  $("#modal .box").innerHTML=`<button class="x" data-close aria-label="close">×</button><div class="shot" style="--bg:${p.bg}">${shot(p)}</div>
  <div class="info"><p class="eyebrow">${l.f}</p><h3>${l.n}</h3><p>${l.d}</p>
  <ul class="pyr">${["top","mid","base"].map(k=>`<li><b>${t(k)}</b>${l[k]}</li>`).join("")}</ul>
  <div class="sizes">${Object.keys(p.price).map(s=>`<button class="${+s===ms?"on":""}" data-size="${s}">${s} ${t("ml")}</button>`).join("")}</div>
  <button class="btn solid" data-madd>${t("add")} · ${money(p.price[ms])}</button></div>`;
}
const closeModal=()=>{$("#modal").classList.remove("on");mi=null};

document.addEventListener("click",e=>{
  const b=e.target.closest("button,a");
  if(e.target.id==="modal")return closeModal();
  if(e.target.id==="shade")return openDrawer(false);
  if(!b)return;const d=b.dataset;
  if(d.add!==undefined)add(+d.add,50,b);
  else if(d.open!==undefined){mi=+d.open;ms=50;renderModal();$("#modal").classList.add("on");$("#modal .x").focus()}
  else if(d.size){ms=+d.size;renderModal()}
  else if(d.madd!==undefined){const i=mi;closeModal();add(i,ms)}
  else if(d.close!==undefined)closeModal();
  else if(d.ans!==undefined){QUIZ[step].w[+d.ans].forEach((v,i)=>score[i]+=v);step++;renderQuiz()}
  else if(d.again!==undefined){step=0;score=[0,0,0,0];renderQuiz()}
  else if(d.q!==undefined){cart[+d.q].q+=+d.d;renderCart()}
  else if(d.go!==undefined)goHero(+d.go);
  else if(b.id==="bagBtn")openDrawer(true);
  else if(b.closest("#drawer")&&b.classList.contains("x"))openDrawer(false);
  else if(b.id==="lang"){lang=lang==="ar"?"en":"ar";store.set("lang",lang);applyLang()}
  else if(b.id==="burger")$(".links").classList.toggle("on");
  if(b.closest(".links"))$(".links").classList.remove("on");
});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeModal();openDrawer(false)}});
$("#gift").onchange=e=>{gift=e.target.checked;renderCart()};

function applyLang(){
  const h=document.documentElement;h.lang=lang;h.dir=lang==="ar"?"rtl":"ltr";
  $$("[data-i]").forEach(el=>el.innerHTML=t(el.dataset.i));
  $("#lang").textContent=lang==="ar"?"EN":"عربي";
  const words=lang==="ar"?["صنع بإيدينا","ورد","زعفران","عود","عنبر","تغليف هدايا","اطلب على واتساب"]:["Blended by hand","Rose","Saffron","Oud","Amber","Gift wrapping","Order on WhatsApp"];
  $("#mq").innerHTML=[...words,...words,...words,...words].map(w=>`<span dir="auto">${w}</span>`).join("");
  $("#waDirect").href=`https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(t("ask"))}`;
  renderProducts();renderQuiz();renderCart();if(mi!==null)renderModal();
  layout();
}

/* ====== مشهد البداية ====== */
const hero=$("#hero"),pin=$(".pin"),stage=$("#stage"),bottle=$("#bottle");
/* [صورة، x، y (نسبة من المسرح)، عرض، دوران] */
const RING=[["rose",50,38,27,0],["oud1",51,19,35,-28],["oud2",31,45,31,52],["amber1",74,26,9,12],["amber2",63,58,8,-14],["amber2",28,27,5,-30],
  ["saffron1",42,58,21,0],["saffron2",66,40,16,40],["saffron2",36,33,14,100],["petal1",30,15,15,38],["petal4",76,45,16,-55],["petal3",55,8,9,20]];
const DECOR=[["oud3",26,76,31,-24],["petal1",25,68,19,18],["petal4",78,72,19,-14],["petal1",38,83,18,-8],["petal3",12,87,14,28],["petal4",66,86,11,160]];
const make=(list,box)=>list.map(([n,x,y,w,r])=>{const im=new Image();im.src=`img/${n}.webp`;im.alt="";box.append(im);return{im,x,y,w,r}});
const ring=make(RING,$("#notesRing")), decor=make(DECOR,$("#decor"));
let W=0,H=0,mobile=false;
function layout(){
  W=stage.clientWidth;H=stage.clientHeight;mobile=innerWidth<=800;
  const podW=W*.84,podH=podW*551/1723,surf=H*.79;
  $$(".pod").forEach((p,i)=>{p.style.top=(i?surf-podH*.23:surf+podH*.5)+"px"});
  const bh=Math.min(H*(mobile?.66:.64),W*1.15),base=surf+podH*.06;
  bottle.style.setProperty("--bh",bh+"px");bottle.style.setProperty("--by",base-bh+"px");
  const dy=surf-H*.77;
  decor.forEach(o=>{const s=Math.min(W,H*1.1);Object.assign(o.im.style,{left:o.x+"%",top:o.y/100*H+dy+"px",width:o.w/100*s+"px"})});
  ring.forEach(o=>o.im.style.width=o.w/100*Math.min(W,H)*1.05+"px");
}
const cl=v=>Math.max(0,Math.min(1,v)), seg=(p,a,b)=>cl((p-a)/(b-a)), ease=v=>v*v*(3-2*v), lerp=(a,b,k)=>a+(b-a)*k;
const progress=()=>cl(-hero.getBoundingClientRect().top/(hero.offsetHeight-innerHeight||1));
function show(el,o,shift){el.style.opacity=o;el.style.visibility=o>.01?"visible":"hidden";el.style.transform=`translateY(${shift}px)`}
let sp=0,t0=null,mx=0,my=0,playing=false;
addEventListener("pointermove",e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});

function frame(now){
  requestAnimationFrame(frame);
  if(t0===null)return;
  const rect=hero.getBoundingClientRect();
  if(rect.bottom<0)return;
  sp+=((reduced?1:progress())-sp)*.09;
  const p=sp, time=reduced?0:(now-t0)/1000, intro=reduced?1:cl(time/1.8);
  const conv=ease(seg(p,.27,.5)), born=ease(seg(p,.47,.62)), fill=ease(seg(p,.54,.72)), cap=ease(seg(p,.62,.77)), lab=ease(seg(p,.74,.83));
  const s=Math.min(W,H), cx=W*.5, cy=H*.4;
  /* المكونات: تدخل، تدور، ثم تتجمع في دوامة */
  ring.forEach((o,i)=>{
    const vx=(o.x-50)/100*W, vy=(o.y-38)/100*H, ang=conv*conv*4.2+Math.sin(time*.25)*.08, enter=1-Math.pow(1-cl(intro*1.4-i*.035),3);
    const k=(1-conv)*(1+(1-enter)*1.8);
    const x=cx+(vx*Math.cos(ang)-vy*Math.sin(ang))*k + mx*(10+i*3)*(1-conv);
    const y=cy+(vx*Math.sin(ang)+vy*Math.cos(ang))*k + Math.sin(time*1.1+i*1.7)*7*(1-conv) + my*(8+i*2)*(1-conv);
    o.im.style.left=x+"px";o.im.style.top=y+"px";
    o.im.style.transform=`rotate(${o.r+Math.sin(time*.7+i)*6+conv*220*(i%2?1:-1)}deg) scale(${lerp(1,.25,conv)})`;
    o.im.style.opacity=enter*(1-seg(p,.47,.53));
  });
  const flash=Math.sin(seg(p,.43,.66)*Math.PI);
  const fl=$(".flash");fl.style.opacity=flash;fl.style.transform=`scale(${.25+flash*.9})`;
  $(".halo").style.setProperty("--halo",1+flash*.25+born*.05);
  /* الزجاجة: تتجسد، تتملي، الغطا ينزل، ثم الملصق */
  bottle.style.opacity=born;
  bottle.style.transform=`translateY(${(1-born)*-H*.12+(born>.99&&!reduced?Math.sin(time*1.2)*3:0)}px) scale(${lerp(.7,1,born)})`;
  bottle.style.filter=`brightness(${1+(1-fill)*.35}) drop-shadow(0 16px 22px rgba(120,45,15,${.3*fill}))`;
  bottle.style.setProperty("--fill",(1-fill)*76+(fill<.001?24:0)+"%");
  bottle.style.setProperty("--capY",-(1-cap)*46+"%");
  bottle.style.setProperty("--capO",seg(p,.6,.66));
  bottle.style.setProperty("--label",lab);
  pin.style.setProperty("--lighten",ease(seg(p,.68,.85)));
  pin.style.setProperty("--hint",1-seg(p,0,.06));
  /* النصوص */
  show($("#c1"),ease(intro)*(1-seg(p,.22,.3)),(1-ease(intro))*30-seg(p,.22,.3)*30);
  show($("#c2"),seg(p,.3,.37)*(1-seg(p,.68,.75)),(1-seg(p,.3,.37))*30-seg(p,.68,.75)*30);
  show($("#c3"),seg(p,.77,.86),(1-ease(seg(p,.77,.86)))*30);
  const ch=p<.28?0:p<.72?1:2;$$(".chapters button").forEach((b,i)=>b.classList.toggle("on",i===ch));
  dust(time,conv,born);
}

/* غبار ذهبي */
const cv=$("#dust"),cx2=cv.getContext("2d");
const motes=Array.from({length:90},()=>({x:Math.random(),y:Math.random(),r:Math.random()*2.2+.4,v:Math.random()*.02+.006,a:Math.random()*6.28,d:Math.random()*.28+.03}));
function dust(time,conv,born){
  const w=cv.clientWidth,h=cv.clientHeight;if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
  cx2.clearRect(0,0,w,h);
  const sr=stage.getBoundingClientRect(),pr=pin.getBoundingClientRect(),ox=sr.left-pr.left+sr.width/2,oy=sr.top-pr.top+sr.height*.42;
  const pull=Math.sin(cl(conv*.5+born*.5)*Math.PI);
  motes.forEach(m=>{
    let x=m.x*w+Math.sin(time*.4+m.a)*18, y=((m.y-time*m.v)%1+1)%1*h;
    const ang=m.a+time*1.4, R=m.d*sr.height*(1.1-born*.3);
    x=lerp(x,ox+Math.cos(ang)*R,pull);y=lerp(y,oy+Math.sin(ang)*R,pull);
    cx2.globalAlpha=(.35+.55*Math.abs(Math.sin(time*1.5+m.a*3)));
    cx2.fillStyle="#fff2c8";cx2.shadowColor="#ffcf6b";cx2.shadowBlur=8;
    cx2.beginPath();cx2.arc(x,y,m.r*(1+pull*.5),0,6.283);cx2.fill();
  });
}
function goHero(k){playing=false;scrollTo({top:hero.offsetTop+(hero.offsetHeight-innerHeight)*k,behavior:"smooth"})}
/* زرار تشغيل العرض: سكرول تلقائي */
$("#play").onclick=()=>{
  if(playing){playing=false;return}
  playing=true;document.documentElement.style.scrollBehavior="auto";
  const end=hero.offsetTop+hero.offsetHeight-innerHeight, from=scrollY>end-20?0:scrollY, dur=9000*(1-from/end), s0=performance.now();
  (function run(n){const k=cl((n-s0)/dur);if(playing){scrollTo(0,lerp(from,end,k));if(k<1)return requestAnimationFrame(run)}playing=false;document.documentElement.style.scrollBehavior=""})(s0);
};
["wheel","touchstart"].forEach(ev=>addEventListener(ev,()=>playing=false,{passive:true}));

/* ظهور العناصر مع السكرول + العدادات */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add("in");io.unobserve(e.target);
  if(e.target.classList.contains("words"))$$("[data-count]",e.target).forEach(el=>{const n=+el.dataset.count,s=performance.now();(function r(now){const k=cl((now-s)/1200);el.textContent=Math.round(n*ease(k));if(k<1)requestAnimationFrame(r)})(s)})}),{threshold:.12});
$$(".arches article").forEach((a,i)=>a.style.setProperty("--d",i*.12+"s"));
addEventListener("scroll",()=>$("#nav").classList.toggle("solid",scrollY>hero.offsetHeight-innerHeight*.5),{passive:true});
addEventListener("resize",layout);

applyLang();
$$(".rv:not(.in)").forEach(el=>io.observe(el));
requestAnimationFrame(frame);
const ready=()=>{if(t0!==null)return;layout();t0=performance.now();$("#loader").classList.add("done")};
Promise.all($$("#hero img").map(i=>i.decode().catch(()=>{}))).then(ready);setTimeout(ready,3500);
