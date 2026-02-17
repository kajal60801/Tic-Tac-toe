let boxes=document.querySelectorAll(".box");
let reset=document.querySelector(".reset-btn");
let newbutton=document.querySelector(".new-btn");
let msgcontainer=document.querySelector(".msg-container");
let message=document.querySelector("#msg");
let turno=true;
let count=0;

const winPatterns = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
];

boxes.forEach((box)=>{
  box.addEventListener("click",()=>{
    if(turno){
      //playero
      box.innerText="O";
      turno=false;
    }
    else{
      box.innerText="x";
      turno=true;
    }
    
    box.disabled=true;
    count++;
    let isWinner=checkWinner();
    if (count === 9 && !isWinner) {
      gameDraw();
    }
  });
});
const gameDraw=()=>{
  message.innerText=`Game was a draw`;
  msgcontainer.classList.remove("hide");
  disableboxes();

};
const disableboxes=()=>{
  for (let box of boxes){
    box.disabled=true;
  }
};
const enableboxes=()=>{
  for (let box of boxes){
    box.disabled=false;
    box.innerText="";
  }
};
const showWinner=(winner)=>{
  message.innerText=`Congratulation Winner is ${winner}`;
  msgcontainer.classList.remove("hide");
  disableboxes();

};

const checkWinner=()=>{
  for(let pattern of winPatterns){
    let pos1val=boxes[pattern[0]].innerText;
    let pos2val=boxes[pattern[1]].innerText;
    let pos3val=boxes[pattern[2]].innerText;
    if(pos1val!="" && pos2val!=""&& pos3val!=""){
      if(pos1val===pos2val && pos2val===pos3val){
        showWinner(pos1val);
        return true;
      }
    }
  }
  return false;
  };
  

  const resetbtn=()=>{
    turno=true;
    count=0;
    enableboxes();
    msgcontainer.classList.add("hide");
  }
  newbutton.addEventListener("click",resetbtn);
  reset.addEventListener("click",resetbtn);
