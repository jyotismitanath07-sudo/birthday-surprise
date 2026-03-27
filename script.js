let pages=document.querySelectorAll(".page");
let i=0;

function next(){
pages[i].classList.remove("active");
i++;
pages[i].classList.add("active");
}

/* music */
document.body.addEventListener("click",()=>{
document.getElementById("music").play();
},{once:true});

/* candle */
function blow(){
document.getElementById("candle").style.display="none";
confetti();
document.getElementById("next1").classList.remove("hide");
}

/* scratch */
let c=document.getElementById("scratch");
if(c){
let ctx=c.getContext("2d");
c.width=c.offsetWidth;
c.height=c.offsetHeight;

ctx.fillStyle="#ccc";
ctx.fillRect(0,0,c.width,c.height);

c.addEventListener("touchmove",e=>{
let r=c.getBoundingClientRect();
let x=e.touches[0].clientX-r.left;
let y=e.touches[0].clientY-r.top;
ctx.clearRect(x,y,40,40);
});
}

/* slider */
let love=document.getElementById("love");
if(love){
love.oninput=()=>{
if(love.value>80){
document.getElementById("next2").classList.remove("hide");
}
}
}

/* balloons */
let area=document.getElementById("balloons");
if(area){
let count=0;
for(let i=0;i<5;i++){
let b=document.createElement("div");
b.innerHTML="🎈";

b.onclick=()=>{
b.remove();
count++;
if(count==5){
document.getElementById("next3").classList.remove("hide");
confetti();
}
};

area.appendChild(b);
}
}

/* hearts */
let game=document.getElementById("heartsGame");
if(game){
let caught=0;
for(let i=0;i<8;i++){
let h=document.createElement("div");
h.innerHTML="💖";
h.style.left=Math.random()*90+"%";
h.style.top=Math.random()*80+"%";

h.onclick=()=>{
h.remove();
caught++;
if(caught==5){
document.getElementById("next4").classList.remove("hide");
confetti();
}
};

game.appendChild(h);
}
}

/* floating hearts */
setInterval(()=>{
let h=document.createElement("div");
h.innerHTML="💖";
h.classList.add("heart");
h.style.left=Math.random()*100+"%";
document.body.appendChild(h);
setTimeout(()=>h.remove(),6000);
},500);

/* letter */
let text="Happy Birthday my love 💖 You are my heart, my happiness, my everything. I love you forever ✨";
let k=0;

function type(){
if(k<text.length){
document.getElementById("letter").innerHTML+=text[k];
k++;
setTimeout(type,40);
}
}
setTimeout(type,2000);
