// ✨ PERSONALISE THIS SECTION — change these names before publishing.
const HER_NAME = "Manvi";
const MY_NAME = "Vishal";

// Countdown to the start of 1 January 2027 (India time).
const newYear = new Date("2027-01-01T00:00:00+05:30");
const byId = id => document.getElementById(id);

["herNameTop","herNamePoem","herNameLetter","herNameLetter2","herNameFooter"].forEach(id => byId(id).textContent = HER_NAME);
["myNameSign","myNameLetter"].forEach(id => byId(id).textContent = MY_NAME);

function updateCountdown(){
  let diff = Math.max(0, newYear - Date.now());
  const values = [
    Math.floor(diff/86400000),
    Math.floor(diff/3600000)%24,
    Math.floor(diff/60000)%60,
    Math.floor(diff/1000)%60
  ];
  ["days","hours","minutes","seconds"].forEach((id,i)=>byId(id).textContent=String(values[i]).padStart(2,"0"));
  if(diff===0) byId("days").textContent="🎉";
}
updateCountdown(); setInterval(updateCountdown,1000);

// Lightweight canvas fireworks — no libraries required.
const canvas=byId("fireworks"),ctx=canvas.getContext("2d");
let W,H,particles=[];
function resize(){W=canvas.width=innerWidth*devicePixelRatio;H=canvas.height=innerHeight*devicePixelRatio;ctx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0)}
addEventListener("resize",resize);resize();
function burst(x=Math.random()*innerWidth,y=Math.random()*innerHeight*.65){
  const colors=["#ff9ec8","#f8d48b","#bba2ff","#9ce8e0","#ffffff"];
  for(let i=0;i<65;i++){let a=Math.PI*2*i/65, speed=1+Math.random()*4;particles.push({x,y,vx:Math.cos(a)*speed,vy:Math.sin(a)*speed,life:65+Math.random()*25,color:colors[Math.floor(Math.random()*colors.length)],r:1+Math.random()*2})}
}
function animate(){ctx.clearRect(0,0,innerWidth,innerHeight);particles=particles.filter(p=>p.life>0);for(const p of particles){p.x+=p.vx;p.y+=p.vy;p.vy+=.025;p.vx*=.99;p.life--;ctx.globalAlpha=Math.min(1,p.life/35);ctx.fillStyle=p.color;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill()}ctx.globalAlpha=1;requestAnimationFrame(animate)}
animate();
setInterval(()=>burst(),2200);
byId("celebrateBtn").addEventListener("click",()=>{for(let i=0;i<7;i++)setTimeout(()=>burst(innerWidth*(.15+Math.random()*.7),innerHeight*(.15+Math.random()*.45)),i*180);});
