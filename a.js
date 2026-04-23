// --- SISTEMA DE BLOQUEO SEGURO (VicPersi) ---
document.addEventListener("DOMContentLoaded", function() {
    if (localStorage.getItem("visitado_regalo") === "true") {
        document.body.innerHTML = `
        <div style="display:flex; flex-direction:column; align-items:center; justify-content:center; height:100vh; text-align:center; font-family: 'Shippori Antique', sans-serif; background:#000; color:white; padding:20px; position:fixed; top:0; left:0; width:100%; z-index:9999;">
            <img src="https://feeldreams.github.io/gumush.gif" style="width:100px; margin-bottom:20px;">
            <h2 style="font-size:22px;">¡Lo siento, bebé! ❤️</h2>
            <p style="font-size:16px;">Este regalo especial ya fue abierto y se bloqueó por seguridad.</p>
            <p style="font-size: 14px; color: #888;">Para volver a verlo, pídeme permiso aquí:</p>
            <button onclick="pedirPermiso()" style="background:#FF0040; color:white; border:none; padding:15px 25px; border-radius:50px; font-size:16px; cursor:pointer; font-weight:bold; margin-top:10px; box-shadow: 0 4px 15px rgba(255,0,64,0.4);">
              Pedir Permiso (WhatsApp)
            </button>
        </div>`;
    }
});

function pedirPermiso() {
    const msj = encodeURIComponent("¡Hola VicPersi! Ya vi mi regalo una vez, ¿me dejas verlo de nuevo? 👉👈");
    window.location.href = "https://wa.me/524493377942?text=" + msj;
}

// --- RESTO DE TU LÓGICA ORIGINAL ---
function initengahan(){
    kadoIn.style="display:none";ket.style="display:none";
    Content.style = "opacity:1;margin-top:0";
    bodyblur.style="opacity:.7";
    wallpaper.style="transform: scale(1.5);";
}

async function mulainama() {
    bodyblur.style="opacity:.7";
    wallpaper.style="transform: scale(1);";
    fotostiker.style="display:inline-flex;";setTimeout(ftmuncul,200);
    setTimeout(kethalo,500);
}

function ftmuncul(){if(ftganti==0){fotostiker.src = deffotostiker;} if(ftganti==1){fotostiker.src = fotostiker1.src;} if(ftganti==2){fotostiker.src = fotostiker2.src;} if(ftganti==3){fotostiker.src = fotostiker3.src;} if(ftganti==4){fotostiker.src = fotostiker4.src;} fotostiker.style="display:inline-flex;opacity:1;transform:scale(1)";}
function fthilang(){fotostiker.style="display:inline-flex;opacity:1;transition:all .7s ease;transform:scale(.1)";}
function jjfoto(){fotostiker.style.animation="rto .8s infinite alternate";}

function bqmuncul(){bq.style = "position:relative;opacity:1;visibility:visible;transform: scale(1);margin-top:0";mulaiketik1();fungsi=1;}
function bqhilang(){wallpaper.style="transform: scale(2);";bodyblur.style="opacity:.3";bq.style = "position:relative;transition:all .7s ease;";}
function kethalo(){new TypeIt("#halo", {strings: ["" + vketikhalo], startDelay: 50, speed: 40, waitUntilVisible: true, afterComplete: function(){halo.innerHTML = vketikhalo;setTimeout(bqmuncul,200);},}).go();}

function tombol(){wallpaper.style="transform: scale(1);";Tombol.style="opacity:1;transform: scale(1);";fungsi=1}

document.getElementById("By").onclick = function() {if(fungsi==1){pertanyaan();} if(fungsi==2){menuju();}}

async function menuju(){
    // Guardar el bloqueo al finalizar
    localStorage.setItem("visitado_regalo", "true"); 
    await swals.fire('¡Eres genial!', '¡No olvides escribirme, bebé! ¡Tengo algo especial para ti aquí!', 'success');
    window.location = "https://cuongnobro.github.io/Baby/";
}

// Inicialización de textos
vketik1=kalimat.innerHTML;kalimat.innerHTML = "";
function mulaiketik1(){
  new TypeIt("#kalimat", {
  strings: ["" + vketik1], startDelay: 400, speed: 20, cursor: false, deleteSpeed: 20, breakLines: false, waitUntilVisible: true, lifelike: true,
  afterComplete: function(){
    aktiopsL();
  },}).go();
}

opsLclick=0;opsLcheck=0;defopsL=opsL.innerHTML;
document.getElementById("bq").onclick = function() {
    if(opsLclick==1){
      if(opsLcheck==1){setTimeout(aktipesan1,400);}
      if(opsLcheck==2){mulaiketik3();}
      if(opsLcheck==3){mulaiketik4();}
      if(opsLcheck==4){mulaiketik5();}
      if(opsLcheck==5){kethalo2();}
      otomatis();opsL.style.opacity="0";opsLclick=0;
    }
}
function aktiopsL(){opsL.innerHTML=defopsL;opsL.style.opacity=".8";opsLclick=1;opsLcheck+=1;}
function gantiopsL(){opsL.innerHTML="[ Toca los CORAZONES ]";opsL.style.opacity=".8";}
function otomatis(){kalimat.style="opacity:0";setTimeout(otolanj,400);}
function otolanj(){kalimat.style="opacity:1";}

function aktipesan1(){kalimat.innerHTML=pesan1.innerHTML;kolombaru.style="position:relative;opacity:1;transform:scale(1);";}
vketik2=pesan2.innerHTML;vketik3=pesan3.innerHTML;
function aktipesan2(){
  wallpaper.style="transform: scale(1.5);";
  kolombaru.style="";kalimat.innerHTML="";
  new TypeIt("#kalimat", {
  strings: ["" + vketik2, "" + vketik3], startDelay: 20, speed: 30, cursor: true, deleteSpeed: 30, breakLines: false, waitUntilVisible: true, lifelike: true,
  afterComplete: function(){
    kalimat.innerHTML=vketik3;setTimeout(aktipesan4,700);
  },}).go();
}

vketik4=pesan4.innerHTML;pesan4.innerHTML="";
function aktipesan4(){
  wallpaper.style="transform: scale(1);";
  fthilang();ftganti=2;setTimeout(ftmuncul,300);
  new TypeIt("#pesan4", {
  strings: ["" + vketik4], startDelay: 1, speed: 52, cursor: true, waitUntilVisible: true, lifelike: true,
  afterComplete: function(){
    pesan4.innerHTML=vketik4;setTimeout(aktipesan5,700);
  },}).go();
}

vketik5=pesan5.innerHTML;pesan5.innerHTML="";
function aktipesan5(){
  wallpaper.style="transform: scale(1.5);";
  fthilang();ftganti=3;setTimeout(ftmuncul,300);
  new TypeIt("#pesan5", {
  strings: ["" + vketik5], startDelay: 1, speed: 52, cursor: true, waitUntilVisible: true, lifelike: true,
  afterComplete: function(){
    pesan5.innerHTML=vketik5 + " ><";setTimeout(aktipesan6,700);
  },}).go();
}

vketik6=pesan6.innerHTML;pesan6.innerHTML="";
function aktipesan6(){
  wallpaper.style="transform: scale(1);";
  fthilang();ftganti=4;setTimeout(ftmuncul,300);
  new TypeIt("#pesan6", {
  strings: ["" + vketik6], startDelay: 1, speed: 52, cursor: true, waitUntilVisible: true, lifelike: true,
  afterComplete: function(){
    pesan6.innerHTML=vketik6;setTimeout(tombol,400);
  },}).go();
}

var slov=0;
document.getElementById("lv1").onclick = function() {lv1.style="opacity:0";slov+=1;this.onclick=null;checkslov();}
document.getElementById("lv2").onclick = function() {lv2.style="opacity:0";slov+=1;this.onclick=null;checkslov();}
document.getElementById("lv3").onclick = function() {lv3.style="opacity:0";slov+=1;this.onclick=null;checkslov();}
document.getElementById("lv4").onclick = function() {lv4.style="opacity:0";slov+=1;this.onclick=null;checkslov();}

function checkslov() {if(slov==4){kolombaru.style="position:relative;transform:scale(1)";fthilang();ftganti=1;setTimeout(ftmuncul,300);otomatis();setTimeout(aktipesan2,400);}}