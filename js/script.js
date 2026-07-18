/*=====================================
  レトロアニソン音楽室
  script.js
======================================*/

// 読み込み時
window.addEventListener("load", () => {
    powerOn();
    createStars();
    fadeInSections();
});

// -----------------------------
// 電源ON風演出
// -----------------------------
function powerOn(){

    const flash = document.createElement("div");

    flash.style.position="fixed";
    flash.style.left="0";
    flash.style.top="0";
    flash.style.width="100%";
    flash.style.height="100%";
    flash.style.background="white";
    flash.style.zIndex="99999";
    flash.style.opacity="1";
    flash.style.transition="opacity .8s";

    document.body.appendChild(flash);

    setTimeout(()=>{
        flash.style.opacity="0";
    },150);

    setTimeout(()=>{
        flash.remove();
    },1000);

}

// -----------------------------
// ネオン点滅
// -----------------------------

setInterval(()=>{

    const logo=document.querySelector(".logo");

    if(!logo) return;

    logo.style.filter="brightness(1.4)";

    setTimeout(()=>{
        logo.style.filter="brightness(1)";
    },300);

},3000);


// -----------------------------
// スクロールフェード
// -----------------------------

function fadeInSections(){

    const sections=document.querySelectorAll("section");

    const observer=new IntersectionObserver((entries)=>{

        entries.forEach(entry=>{

            if(entry.isIntersecting){

                entry.target.animate([

                    {
                        opacity:0,
                        transform:"translateY(80px)"
                    },

                    {
                        opacity:1,
                        transform:"translateY(0)"
                    }

                ],{

                    duration:900,
                    fill:"forwards"

                });

            }

        });

    });

    sections.forEach(sec=>{

        sec.style.opacity=0;

        observer.observe(sec);

    });

}


// -----------------------------
// 星
// -----------------------------

function createStars(){

    for(let i=0;i<80;i++){

        const star=document.createElement("div");

        star.className="star";

        star.style.position="fixed";

        star.style.left=Math.random()*100+"vw";

        star.style.top=Math.random()*100+"vh";

        star.style.width="2px";

        star.style.height="2px";

        star.style.background="white";

        star.style.borderRadius="50%";

        star.style.opacity=Math.random();

        star.style.pointerEvents="none";

        star.style.zIndex="-1";

        document.body.appendChild(star);

    }

}


// -----------------------------
// STARTボタン
// -----------------------------

const start=document.querySelector(".start");

if(start){

start.addEventListener("mouseenter",()=>{

start.style.boxShadow="0 0 40px cyan";

});

start.addEventListener("mouseleave",()=>{

start.style.boxShadow="0 0 20px #ff00ff";

});

}


// -----------------------------
// BGM
// -----------------------------

const bgm=document.getElementById("bgm");

const bgmButton=document.getElementById("bgmButton");

if(bgm && bgmButton){

bgmButton.onclick=function(){

if(bgm.paused){

bgm.play();

bgmButton.innerHTML="♪ BGM OFF";

}else{

bgm.pause();

bgmButton.innerHTML="♪ BGM ON";

}

}

}
