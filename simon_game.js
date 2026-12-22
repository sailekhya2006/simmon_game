let gameSeq = [];
let userSeq = [];
let btns = ["red","green","blue","orange"];
let started = false;
let level = 0;

 h3 = document.querySelector("h3");

document.addEventListener("keypress", function() {
    if(started == false){
        console.log("Game Started!!");
        started = true;
        levelUp();
    }
});

function btnFlash(btn) {
    btn.classList.add("flash");
    setTimeout(()=>btn.classList.remove("flash"),250);
}

function userBtnFlash(btn) {
    btn.classList.add("userflash");
    setTimeout(()=>btn.classList.remove("userflash"),250);
}
function levelUp() {
    userSeq = [];
    level++;
    h3.innerText = `Level ${level}`;

    let randIdx = Math.floor(Math.random()*4);
    let randColor = btns[randIdx];
    let randBtn = document.querySelector(`.${randColor}`);
   
    gameSeq.push(randColor);
    console.log(gameSeq);
    btnFlash(randBtn);
}

function checkBtn(idx){
    
    if(userSeq[idx] === gameSeq[idx]){
        if(userSeq.length == gameSeq.length){
           setTimeout(levelUp(),1000) ;
        }
    } else {
        h3.innerHTML = `Game Over!! Your Score was <b>${level*10}</b> <br> Press any key to start`;
        document.querySelector("body").style.backgroundColor = "red";
        setTimeout(()=>{document.querySelector("body").style.backgroundColor = "white";},200);
        reset();
    }
}
function btnPress(){
    // console.log(this);
    let btn = this;
    userBtnFlash(btn);

    let userColor = btn.getAttribute("id");
    userSeq.push(userColor);
    // console.log(userSeq);

    checkBtn(userSeq.length-1);
}

let allBtns = document.querySelectorAll(".grid_item");
for (btn of allBtns){
    btn.addEventListener("click",btnPress);
}

function reset(){
    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
}