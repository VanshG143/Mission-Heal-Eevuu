const stars=document.getElementById("stars");

for(let i=0;i<80;i++){

const star=document.createElement("div");

star.innerHTML="✨";

star.style.position="absolute";

star.style.left=Math.random()*100+"%";

star.style.top=Math.random()*100+"%";

star.style.fontSize=(10+Math.random()*12)+"px";

star.style.opacity=Math.random();

star.style.animation=`twinkle ${2+Math.random()*3}s infinite`;

stars.appendChild(star);

}

const style=document.createElement("style");

style.innerHTML=`

@keyframes twinkle{

50%{

opacity:.2;

transform:scale(.6);

}

}

`;

document.head.appendChild(style);

document.getElementById("startBtn").onclick=()=>{

alert("Welcome Eevuu ❤️\n\nYour healing adventure begins now...");

};
const container = document.querySelector(".container");

document.getElementById("startBtn").onclick = () => {

container.innerHTML = `

<h1 class="title">Mission Heal Eevuu ❤️</h1>

<div class="gameCard">

<h2>Healing Journey Begins 🌸</h2>

<p class="missionText">

Complete every mission to help Eevuu recover.

</p>

<div class="hpBox">

<div class="hpTitle">

❤️ Health

<span id="hpValue">

100%

</span>

</div>

<div class="hpBar">

<div class="hpFill" id="hpFill"></div>

</div>

</div>

<button id="missionBtn">

Start Mission 1 💊

</button>

</div>

`;

startMission();

};
function startMission() {

let hp = 0;
let mission = 1;

const missions = [
{
title:"💧 Drink Water",
message:"Drink a glass of water to stay hydrated."
},
{
title:"💊 Take Medicine",
message:"Take your medicine on time."
},
{
title:"🍲 Eat Something",
message:"Don't skip your meal."
},
{
title:"😴 Take Proper Rest",
message:"A little sleep heals a lot."
},
{
title:"😊 Smile For Snoruuu",
message:"Your smile heals his heart too ❤️"
}
];

showMission();

function showMission(){

const btn=document.getElementById("missionBtn");

btn.innerText="Complete Mission "+mission+" ✅";

document.querySelector(".missionText").innerHTML=
"<b>"+missions[mission-1].title+"</b><br><br>"+missions[mission-1].message;

btn.onclick=()=>{
    btn.disabled = true;
btn.innerText = "Healing... 💖";

setTimeout(() => {

btn.disabled = false;

if (hp < 100) {
    btn.innerText = "Complete Mission " + mission + " ✅";
}

}, 700);

hp = Math.min(100, hp + 20);

document.getElementById("hpFill").style.width=hp+"%";

document.getElementById("hpValue").innerText=hp+"%";
showSuccess(missions[mission-1].title);

mission++;

if(mission<=5){

showMission();

}else{

container.innerHTML=`

<h1 class="title">Mission Complete ❤️</h1>

<div class="gameCard">

<h2>You Did It Eevuu 🌸</h2>

<p>

Every mission was completed successfully.

Snoruuu is proud of you ❤️

</p>

<button id="loveBtn">

Open Secret Letter 💌

</button>

</div>

`;

document.getElementById("loveBtn").onclick = () => {

container.innerHTML = `

<h1 class="title">A Letter For Eevuu 💌</h1>

<div class="gameCard">

<p id="letter"></p>

<br>

<button id="finishBtn">

Forever ❤️

</button>

</div>

`;

typeLetter();

};

}

};

}

}
function showSuccess(title){

const popup=document.createElement("div");

popup.className="successPopup";

popup.innerHTML=`

<div class="popupCard">

<h2>🎉 Mission Complete!</h2>

<p>${title}</p>

<p>+20 Health ❤️</p>

</div>

`;

document.body.appendChild(popup);

setTimeout(()=>{

popup.remove();

},1800);

}
function typeLetter(){

const message = `

My Dearest Eevuu,

Every completed mission was just a tiny reminder that your smile means everything to me.

No matter how many kilometres separate us, my heart always wants to protect you, make you smile, and remind you that you are never alone.

Whenever you feel weak, remember that somewhere a Punjabi boy named Snoruuu is silently praying for your happiness every single day.

You are stronger than you think.
You are loved more than you know.

Forever yours,
Snoruuu ❤️

`;

let i = 0;

const target = document.getElementById("letter");

const timer = setInterval(()=>{

target.innerHTML += message.charAt(i);

i++;

if(i >= message.length){

clearInterval(timer);

}

},35);

}

document.addEventListener("click",function(e){

if(e.target.id==="finishBtn"){

container.innerHTML = `

<h1 class="title">Mission Complete ❤️</h1>

<div class="gameCard">

<div class="heart" style="font-size:90px;">🫂</div>

<h2>The Strongest Eevuu 🌸</h2>

<p>

You completed every mission.

You smiled.

You healed.

And somewhere in Delhi...

Snoruuu smiled too. ❤️

</p>

<button id="hugBtn">

Claim Unlimited Hugs 🫂

</button>

</div>

`;

document.getElementById("hugBtn").onclick=()=>{

celebrate();

};

}

});
function celebrate(){

for(let i=0;i<120;i++){

const heart=document.createElement("div");

heart.innerHTML=Math.random()>.5?"❤️":"✨";

heart.style.position="fixed";

heart.style.left=Math.random()*100+"vw";

heart.style.top="-30px";

heart.style.fontSize=(18+Math.random()*18)+"px";

heart.style.pointerEvents="none";

heart.style.zIndex="9999";

heart.style.transition="4s linear";

document.body.appendChild(heart);

setTimeout(()=>{

heart.style.top="110vh";

heart.style.transform="rotate(720deg)";

heart.style.opacity="0";

},50);

setTimeout(()=>{

heart.remove();

},4200);

}

alert("Unlimited Hugs Activated ❤️🫂");
setTimeout(()=>{

container.innerHTML=`

<h1 class="title">Thank You ❤️</h1>

<div class="gameCard">

<h2>For My Eevuu 🌸</h2>

<p>

I know this little game cannot heal every pain...

But I hope it reminds you that no matter what happens,

you'll always have someone praying for your smile.

Thank you for coming into my life.

Forever your,

❤️ Snoruuu ❤️

</p>

<button onclick="location.reload()">

Play Again 🌸

</button>

</div>

`;

},4500);

}