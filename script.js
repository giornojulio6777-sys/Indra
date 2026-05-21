const words = [

{word:"APPLE",hint:"Fruit"},
{word:"MANGO",hint:"Tropical fruit"},
{word:"BREAD",hint:"Bakery food"},
{word:"PIZZA",hint:"Italian food"},
{word:"SUSHI",hint:"Japanese food"},
{word:"TIGER",hint:"Wild animal"},
{word:"HORSE",hint:"Fast animal"},
{word:"SNAKE",hint:"Reptile"},
{word:"SHARK",hint:"Ocean predator"},
{word:"ZEBRA",hint:"Striped animal"},
{word:"SPACE",hint:"Beyond Earth"},
{word:"EARTH",hint:"Our planet"},
{word:"STORM",hint:"Bad weather"},
{word:"CLOUD",hint:"Sky object"},
{word:"RIVER",hint:"Flowing water"},
{word:"MUSIC",hint:"You listen to this"},
{word:"PIANO",hint:"Musical instrument"},
{word:"DRUMS",hint:"Percussion instrument"},
{word:"ROBOT",hint:"AI machine"},
{word:"GHOST",hint:"Scary spirit"},
{word:"MAGIC",hint:"Illusion power"},
{word:"SWORD",hint:"Weapon"},
{word:"LIGHT",hint:"Opposite of dark"},
{word:"DREAM",hint:"Sleep imagination"},
{word:"SMILE",hint:"Happy expression"},
{word:"HEART",hint:"Body organ"},
{word:"BRAIN",hint:"Thinking organ"},
{word:"HOUSE",hint:"Place to live"},
{word:"CHAIR",hint:"Furniture"},
{word:"TABLE",hint:"Furniture"},
{word:"PHONE",hint:"Communication device"},
{word:"MOUSE",hint:"Computer accessory"},
{word:"GAMER",hint:"Someone who plays games"},
{word:"LEVEL",hint:"Stage in a game"},
{word:"QUEST",hint:"Mission"},
{word:"POWER",hint:"Strength"},
{word:"LASER",hint:"Sci-fi beam"},
{word:"CYBER",hint:"Tech style"},
{word:"NINJA",hint:"Stealth warrior"},
{word:"ALIEN",hint:"Extraterrestrial being"},
{word:"TRAIN",hint:"Rail transport"},
{word:"TRUCK",hint:"Big vehicle"},
{word:"PLANE",hint:"Flying transport"},
{word:"BEACH",hint:"Sandy place"},
{word:"HOTEL",hint:"Travel accommodation"},
{word:"WATER",hint:"Drink liquid"},
{word:"JUICE",hint:"Fruit drink"},
{word:"COCOA",hint:"Chocolate drink"},
{word:"GREEN",hint:"Color"},
{word:"BLACK",hint:"Dark color"},
{word:"WHITE",hint:"Bright color"},
{word:"LUCKY",hint:"Good fortune"},
{word:"ANGEL",hint:"Heavenly being"},
{word:"DEVIL",hint:"Evil being"},
{word:"CANDY",hint:"Sweet snack"},
{word:"FRIES",hint:"Potato snack"},
{word:"INDRA",hint:"Handsome People"},
{word:"DONUT",hint:"Sweet ring snack"},
{word:"MOVIE",hint:"Cinema entertainment"},
{word:"ACTOR",hint:"Performer"},
{word:"QUEEN",hint:"Royal woman"},
{word:"KINGD",hint:"Royal ruler theme"},
{word:"SOLAR",hint:"Related to the sun"},
{word:"VENOM",hint:"Poisonous substance"},
{word:"FLAME",hint:"Fire"},
{word:"FROST",hint:"Cold ice layer"},
{word:"PIXEL",hint:"Screen dot"},
{word:"CODER",hint:"Programming person"},
{word:"STACK",hint:"Programming structure"},
{word:"DEBUG",hint:"Fix code errors"},
{word:"CACHE",hint:"Temporary memory"},
{word:"LOGIN",hint:"Access account"},
{word:"BLADE",hint:"Sharp edge"},
{word:"ARENA",hint:"Battle place"},
{word:"SKILL",hint:"Ability"},
{word:"BOOST",hint:"Increase power"},
{word:"TOWER",hint:"Tall structure"}

];

let answer = "";
let hint = "";
let row = 0;
let col = 0;
let score = 0;
let combo = 1;
let xp = 0;
let level = 1;
let timer = 60;
let countdown;

const board = document.getElementById("board");
const hintText = document.getElementById("hintText");

function startGame(){

board.innerHTML="";

row=0;
col=0;

const random =
words[Math.floor(Math.random()*words.length)];

answer = random.word;
hint = random.hint;

hintText.innerText = hint;

for(let r=0;r<6;r++){

let rowDiv=document.createElement("div");

rowDiv.classList.add("rowBoard");

for(let c=0;c<5;c++){

let tile=document.createElement("div");

tile.classList.add("tile");

tile.id=`${r}-${c}`;

rowDiv.appendChild(tile);

}

board.appendChild(rowDiv);

}

startTimer();

}

function typeLetter(letter){

if(col>=5) return;

let tile=document.getElementById(
`${row}-${col}`
);

tile.innerText=letter;

col++;

}

function deleteLetter(){

if(col===0) return;

col--;

let tile=document.getElementById(
`${row}-${col}`
);

tile.innerText="";

}

function submitGuess(){

if(col<5) return;

let guess="";

for(let c=0;c<5;c++){

guess += document.getElementById(
`${row}-${c}`
).innerText;

}

guess = guess.toUpperCase();

for(let c=0;c<5;c++){

let tile=document.getElementById(
`${row}-${c}`
);

let letter=guess[c];

if(letter===answer[c]){

tile.classList.add("correct");

}

else if(answer.includes(letter)){

tile.classList.add("present");

}

else{

tile.classList.add("absent");

}

}

if(guess===answer){

win();

return;

}

row++;
col=0;

if(row===6){

lose();

}

}

function win(){

playSound("winSound");

score += 100*combo;
combo++;
xp += 50;

if(xp>=200){

level++;
xp=0;

}

updateStats();

unlockAchievement("Word Master");

showModal(
"YOU WIN ⚡",
`Correct word: ${answer}`
);

saveLeaderboard();

clearInterval(countdown);

}

function lose(){

playSound("wrongSound");

combo=1;

updateStats();

showModal(
"GAME OVER",
`Word: ${answer}`
);

clearInterval(countdown);

}

function updateStats(){

document.getElementById(
"score"
).innerText=score;

document.getElementById(
"combo"
).innerText="x"+combo;

document.getElementById(
"xp"
).innerText=xp;

document.getElementById(
"level"
).innerText=level;

}

function startTimer(){

clearInterval(countdown);

timer=60;

document.getElementById(
"timer"
).innerText=timer;

countdown=setInterval(()=>{

timer--;

document.getElementById(
"timer"
).innerText=timer;

if(timer<=0){

lose();

}

},1000);

}

function showModal(title,text){

document.getElementById(
"modalTitle"
).innerText=title;

document.getElementById(
"modalText"
).innerText=text;

document.getElementById(
"modal"
).classList.remove("hidden");

}

function closeModal(){

document.getElementById(
"modal"
).classList.add("hidden");

startGame();

}

function unlockAchievement(name){

const list =
document.getElementById(
"achievementList"
);

let li=document.createElement("li");

li.innerText=
"🏆 "+name;

list.appendChild(li);

}

function saveLeaderboard(){

let data=
JSON.parse(
localStorage.getItem(
"leaderboard"
)
)||[];

data.push(score);

data.sort((a,b)=>b-a);

data=data.slice(0,5);

localStorage.setItem(
"leaderboard",
JSON.stringify(data)
);

loadLeaderboard();

}

function loadLeaderboard(){

let data=
JSON.parse(
localStorage.getItem(
"leaderboard"
)
)||[];

const list=
document.getElementById(
"leaderboardList"
);

list.innerHTML="";

data.forEach(s=>{

let li=
document.createElement("li");

li.innerText=
`${s} pts`;

list.appendChild(li);

});

}

function playSound(id){

let audio=
document.getElementById(id);

audio.currentTime=0;

audio.play();

}

document.addEventListener(
"keydown",
e=>{

if(e.key==="Enter"){

submitGuess();

}

else if(
e.key==="Backspace"
){

deleteLetter();

}

else if(
/^[a-zA-Z]$/.test(e.key)
){

typeLetter(
e.key.toUpperCase()
);

}

}
);

document.querySelectorAll(
".keyboard button"
).forEach(btn=>{

btn.addEventListener(
"click",
()=>{

let text=
btn.innerText;

if(text==="ENTER"){

submitGuess();

}

else if(
text==="⌫"
){

deleteLetter();

}

else{

typeLetter(text);

}

});

});

document.getElementById(
"restartBtn"
).onclick=startGame;

document.getElementById(
"continueBtn"
).onclick=closeModal;

loadLeaderboard();
startGame();

/* PARTICLES */

const canvas=
document.getElementById(
"particles"
);

const ctx=
canvas.getContext("2d");

canvas.width=
window.innerWidth;

canvas.height=
window.innerHeight;

let particles=[];

for(let i=0;i<80;i++){

particles.push({

x:Math.random()*
canvas.width,

y:Math.random()*
canvas.height,

r:Math.random()*3

});

}

function animate(){

ctx.clearRect(
0,0,
canvas.width,
canvas.height
);

ctx.fillStyle=
"#00f7ff";

particles.forEach(p=>{

ctx.beginPath();

ctx.arc(
p.x,
p.y,
p.r,
0,
Math.PI*2
);

ctx.fill();

p.y+=1;

if(
p.y>
canvas.height
){

p.y=0;

}

});

requestAnimationFrame(
animate
);

}

animate();
