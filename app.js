let boxes=document.querySelectorAll(".box")
let resetBtn=document.querySelector("#reset")
let newGameBtn=document.querySelector("#new-btn")
let msgContainer=document.querySelector(".uphead")
let msg=document.querySelector("#msg")

let turnO=true; // playerO, playerX
let count=0;
const winPatterns=[
    [0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]
];

const resetGame=()=>{
    count=0;
    turnO=true;
    enabledBoxes();
}

boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        if(turnO){
            box.innerHTML="O";
            count++;
            turnO=false;
        } else{
            box.innerHTML="X";
            count++;
            turnO=true;
        }
        box.disabled=true;
        checkWinner();
        if(count===9){
            msg.innerHTML="Match was draw";
            msgContainer.classList.remove("hide");
        }
    });
});

const disabledBoxes=()=>{
    for(let box of boxes){
        box.disabled=true;
    }
}
const enabledBoxes=()=>{
    for(let box of boxes){
        box.disabled=false;
        box.innerHTML="";
        msgContainer.classList.add("hide");
    }
}

const showWinner=(winner)=>{
    msg.innerHTML="Congratulations!!, Winner is "+winner;
    msgContainer.classList.remove("hide");
    disabledBoxes();
}

const checkWinner=()=>{
    for(let pattern of winPatterns){
            let pos1val=boxes[pattern[0]].innerHTML;
            let pos2val=boxes[pattern[1]].innerHTML;
            let pos3val=boxes[pattern[2]].innerHTML; 
            if(pos1val!= "" && pos2val!="" && pos3val!=""){
                if(pos1val===pos2val && pos2val===pos3val){
                    console.log("winner",pos1val);
                    showWinner(pos1val);
                    return true;
                }
            }       
    }
    return false;
}

resetBtn.addEventListener("click",resetGame)
newGameBtn.addEventListener("click",resetGame)