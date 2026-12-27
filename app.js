const $=id=>document.getElementById(id);
const names=["Tanja","Ove","Ina","Tobias"];
const bank=[
["Pizza","Mat","Enkel"],["Brunost","Mat","Enkel"],["Taco","Mat","Enkel"],["Sushi","Mat","Blandet"],["Pinnekjøtt","Mat","Blandet"],["Kanelbolle","Mat","Enkel"],["Fårikål","Mat","Vanskelig"],["Vaffel","Mat","Enkel"],
["Troll","Norge","Enkel"],["17. mai","Norge","Enkel"],["Lofoten","Norge","Blandet"],["Holmenkollen","Norge","Blandet"],["Flåm","Norge","Vanskelig"],["Oljefondet","Norge","Vanskelig"],
["Fotball","Sport","Enkel"],["Ski","Sport","Enkel"],["Dart","Sport","Blandet"],["Håndball","Sport","Blandet"],[" Formel 1","Sport","Vanskelig"],
["Hund","Dyr","Enkel"],["Pingvin","Dyr","Blandet"],["Elg","Dyr","Enkel"],["Kameleon","Dyr","Vanskelig"],
["Harry Potter","Popkultur","Blandet"],["Taylor Swift","Popkultur","Blandet"],["Super Mario","Popkultur","Enkel"],["Batman","Popkultur","Enkel"],
["Paris","Steder","Enkel"],["Bergen","Steder","Enkel"],["Las Vegas","Steder","Blandet"],["Machu Picchu","Steder","Vanskelig"]
];
const hints={"Mat":"Mat","Norge":"Land","Sport":"Aktivitet","Dyr":"Natur","Popkultur":"Underholdning","Steder":"Reise"};
let round=0,imposter=0,word=null,current=0,selected=-1;
function show(id){["setup","reveal","discussion","vote","result"].forEach(x=>$(x).classList.toggle("hidden",x!==id))}
function setup(){ $("players").innerHTML=names.map((n,i)=>`<div class="player"><span>0${i+1}</span>${n}</div>`).join("");}
function start(){let cat=$("category").value,diff=$("difficulty").value;let pool=bank.filter(w=>(cat==="Alle"||w[1]===cat)&&(diff==="Blandet"||w[2]===diff));if(!pool.length)pool=bank;word=pool[Math.floor(Math.random()*pool.length)];imposter=Math.floor(Math.random()*4);current=0;round++;$("roundLabel").textContent="RUNDE "+round;$("hint").dataset.enabled=$("hint").checked?"1":"0";show("reveal");renderPlayer();}
function renderPlayer(){$("stepText").textContent=`SPILLER ${current+1} AV 4`;$("currentName").textContent=names[current];$("role").className="role hidden";$("role").innerHTML="";$("revealBtn").classList.remove("hidden");$("nextBtn").classList.add("hidden");}
$("revealBtn").onclick=()=>{let r=$("role");r.classList.remove("hidden");$("revealBtn").classList.add("hidden");$("nextBtn").classList.remove("hidden");if(current===imposter){r.className="role";r.innerHTML=`<div>🚨</div><strong>DU ER IMPOSTER</strong><p>Du kjenner ikke det hemmelige ordet.</p>${$("hint").checked?`<p>Hint: <b>${hints[word[1]]}</b></p>`:""}`;}else{r.className="role good";r.innerHTML=`<div>🔐</div><strong>DU ER IKKE IMPOSTER</strong><p>Det hemmelige ordet er:</p><strong>${word[0]}</strong><p>${word[1]}</p>`;}};
$("nextBtn").onclick=()=>{if(current<3){current++;renderPlayer();}else{show("discussion");}};
$("start").onclick=start;$("toVote").onclick=()=>{selected=-1;$("confirmVote").disabled=true;$("voteChoices").innerHTML=names.map((n,i)=>`<button class="choice" data-i="${i}">${n}</button>`).join("");document.querySelectorAll(".choice").forEach(b=>b.onclick=()=>{selected=+b.dataset.i;document.querySelectorAll(".choice").forEach(x=>x.classList.toggle("selected",x===b));$("confirmVote").disabled=false;});show("vote");};
$("confirmVote").onclick=()=>{let caught=selected===imposter;$("resultTitle").textContent=caught?"Tyven er tatt!":"Tyven slapp unna!";$("resultText").textContent=caught?`${names[selected]} ble avslørt som imposteren.`:`Dere stemte på ${names[selected]}, men imposteren var ${names[imposter]}.`; $("secretWord").textContent=word[0];$("secretCategory").textContent=word[1];show("result");};
$("again").onclick=()=>show("setup");setup();
if("serviceWorker" in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));