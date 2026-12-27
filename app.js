const $=id=>document.getElementById(id);
const names=["Tanja","Ove","Ina","Tobias"];
const bank=[
["Pizza","Mat","Enkel"],["Brunost","Mat","Enkel"],["Taco","Mat","Enkel"],["Sushi","Mat","Blandet"],["Pinnekjøtt","Mat","Blandet"],["Kanelbolle","Mat","Enkel"],["Fårikål","Mat","Vanskelig"],["Vaffel","Mat","Enkel"],["Lutefisk","Mat","Vanskelig"],["Pølse i lompe","Mat","Enkel"],["Reker","Mat","Blandet"],["Sjokolade","Mat","Enkel"],
["Troll","Norge","Enkel"],["17. mai","Norge","Enkel"],["Lofoten","Norge","Blandet"],["Holmenkollen","Norge","Blandet"],["Flåm","Norge","Vanskelig"],["Oljefondet","Norge","Vanskelig"],["Rosenborg","Norge","Blandet"],["Svalbard","Norge","Vanskelig"],["Viking","Norge","Enkel"],["Skam","Norge","Blandet"],
["Fotball","Sport","Enkel"],["Ski","Sport","Enkel"],["Dart","Sport","Blandet"],["Håndball","Sport","Blandet"],["Formel 1","Sport","Vanskelig"],["Golf","Sport","Enkel"],["Boksing","Sport","Blandet"],["Maraton","Sport","Vanskelig"],
["Hund","Dyr","Enkel"],["Pingvin","Dyr","Blandet"],["Elg","Dyr","Enkel"],["Kameleon","Dyr","Vanskelig"],["Delfin","Dyr","Enkel"],["Gaupe","Dyr","Vanskelig"],["Katt","Dyr","Enkel"],
["Harry Potter","Popkultur","Blandet"],["Taylor Swift","Popkultur","Blandet"],["Super Mario","Popkultur","Enkel"],["Batman","Popkultur","Enkel"],["Barbie","Popkultur","Enkel"],["Spider-Man","Popkultur","Blandet"],["Shrek","Popkultur","Enkel"],
["Paris","Steder","Enkel"],["Bergen","Steder","Enkel"],["Las Vegas","Steder","Blandet"],["Machu Picchu","Steder","Vanskelig"],["New York","Steder","Enkel"],["Trolltunga","Steder","Blandet"],
["Kong Harald","Kjente personer","Enkel"],["Erling Braut Haaland","Kjente personer","Enkel"],["Karsten Warholm","Kjente personer","Blandet"],["Nicolai Tangen","Kjente personer","Vanskelig"],["Kronprins Haakon","Kjente personer","Blandet"],["Märtha Louise","Kjente personer","Blandet"],["Aurora","Kjente personer","Blandet"],["Aksel Hennie","Kjente personer","Vanskelig"],["Petter Northug","Kjente personer","Enkel"],["Magnus Carlsen","Kjente personer","Enkel"],["Cecilie Skog","Kjente personer","Vanskelig"],["Dronning Sonja","Kjente personer","Enkel"],["Leonardo DiCaprio","Kjente personer","Blandet"],["Rihanna","Kjente personer","Enkel"],["Cristiano Ronaldo","Kjente personer","Enkel"],["Beyoncé","Kjente personer","Blandet"],["Donald Trump","Kjente personer","Enkel"],["Barack Obama","Kjente personer","Blandet"],["MrBeast","Kjente personer","Blandet"],["Kim Kardashian","Kjente personer","Blandet"],
["Pippi Langstrømpe","Fiktive figurer","Enkel"],["Darth Vader","Fiktive figurer","Blandet"],["Emil i Lønneberget","Fiktive figurer","Enkel"],["Kaptein Sabeltann","Fiktive figurer","Enkel"],["Gollum","Fiktive figurer","Vanskelig"],["Elsa","Fiktive figurer","Enkel"],["Jack Sparrow","Fiktive figurer","Blandet"],["Gandalf","Fiktive figurer","Blandet"],
["A-ha","Musikk","Enkel"],["Kygo","Musikk","Enkel"],["Karpe","Musikk","Blandet"],["Queen","Musikk","Enkel"],["The Beatles","Musikk","Blandet"],["Billie Eilish","Musikk","Blandet"],["DDE","Musikk","Blandet"],["ABBA","Musikk","Enkel"],
["Exit","Film og TV","Blandet"],["Side om side","Film og TV","Enkel"],["Flåklypa","Film og TV","Enkel"],["Friends","Film og TV","Enkel"],["Game of Thrones","Film og TV","Blandet"],["The Office","Film og TV","Blandet"],["Oppenheimer","Film og TV","Vanskelig"],["Hjem til jul","Film og TV","Enkel"]
];
const hints={"Mat":"Noe du kan spise","Norge":"Norsk","Sport":"Aktivitet","Dyr":"Et levende vesen","Popkultur":"Underholdning","Steder":"Reise","Kjente personer":"Offentlig person","Fiktive figurer":"Oppdiktet","Musikk":"Lyd","Film og TV":"Skjerm"};
let round=0,imposter=0,word=null,current=0,selected=-1;
let scores=JSON.parse(localStorage.getItem("imposterScores")||"null")||[0,0,0,0];
function saveScores(){localStorage.setItem("imposterScores",JSON.stringify(scores));renderScores();}
function renderScores(){
 const markup=scores.map((s,i)=>`<div class="score-item"><span class="score-name">${names[i]}</span><strong>${s}</strong><small>POENG</small></div>`).join("");
 $("scores").innerHTML=markup;
 if($("resultScores"))$("resultScores").innerHTML=markup;
}
function show(id){["setup","reveal","discussion","vote","result"].forEach(x=>$(x).classList.toggle("hidden",x!==id));}
function setup(){ $("players").innerHTML=names.map((n,i)=>`<div class="player"><span>0${i+1}</span>${n}</div>`).join("");renderScores();}
function start(){
 let cat=$("category").value,diff=$("difficulty").value;
 let pool=bank.filter(w=>(cat==="Alle"||w[1]===cat)&&(diff==="Blandet"||w[2]===diff));
 if(!pool.length)pool=bank.filter(w=>cat==="Alle"||w[1]===cat);
 if(!pool.length)pool=bank;
 word=pool[Math.floor(Math.random()*pool.length)];
 imposter=Math.floor(Math.random()*4);current=0;round++;
 $("roundLabel").textContent="RUNDE "+round;
 show("reveal");renderPlayer();
}
function renderPlayer(){
 $("stepText").textContent=`SPILLER ${current+1} AV 4`;
 $("currentName").textContent=names[current];
 $("role").className="role hidden";$("role").innerHTML="";
 $("revealBtn").classList.remove("hidden");$("nextBtn").classList.add("hidden");
}
$("revealBtn").onclick=()=>{
 let r=$("role");r.classList.remove("hidden");$("revealBtn").classList.add("hidden");$("nextBtn").classList.remove("hidden");
 if(current===imposter){
   r.className="role";
   r.innerHTML=`<div>🚨</div><strong>DU ER IMPOSTER</strong><p>Du kjenner ikke det hemmelige ordet.</p>${$("hint").checked?`<p>Hint: <b>${hints[word[1]]||"Et hint"}</b></p>`:""}`;
 }else{
   r.className="role good";
   r.innerHTML=`<div>🔐</div><strong>DU ER IKKE IMPOSTER</strong><p>Det hemmelige ordet er:</p><strong>${word[0]}</strong><p>${word[1]}</p>`;
 }
};
$("nextBtn").onclick=()=>{if(current<3){current++;renderPlayer();}else{show("discussion");}};
$("start").onclick=start;
$("toVote").onclick=()=>{
 selected=-1;$("confirmVote").disabled=true;
 $("voteChoices").innerHTML=names.map((n,i)=>`<button class="choice" data-i="${i}">${n}</button>`).join("");
 document.querySelectorAll(".choice").forEach(b=>b.onclick=()=>{
   selected=+b.dataset.i;
   document.querySelectorAll(".choice").forEach(x=>x.classList.toggle("selected",x===b));
   $("confirmVote").disabled=false;
 });
 show("vote");
};
$("confirmVote").onclick=()=>{
 let caught=selected===imposter;
 if(caught){scores.forEach((s,i)=>{if(i!==imposter)scores[i]++;});}
 else{scores[imposter]+=2;}
 saveScores();
 $("resultTitle").textContent=caught?"Tyven er tatt!":"Tyven slapp unna!";
 $("resultText").textContent=caught?`${names[selected]} ble avslørt. Alle de tre andre får 1 poeng hver.`:`Dere stemte på ${names[selected]}, men imposteren var ${names[imposter]}. Imposteren får 2 poeng.`;
 $("secretWord").textContent=word[0];$("secretCategory").textContent=word[1];
 show("result");
};
$("again").onclick=()=>show("setup");
$("resetScores").onclick=()=>{if(confirm("Vil dere nullstille poengsummene?")){scores=[0,0,0,0];saveScores();}};
setup();
if("serviceWorker" in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));