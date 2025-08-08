const boxes=document.querySelectorAll(".box");
const gameInfo=document.querySelector(".game-info");
const newGameBtn=document.querySelector(".btn");

let currentPlayer;
let gameGrid;
const winningPosition=[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

//let create the function to intiliase the game

function initGame(){
    currentPlayer="X";
    gameGrid=["","","","","","","","",""];
    //Want to empty to ui update it
boxes.forEach((box,index)=>{
box.innerText="";
boxes[index].style.pointerEvents="all";

//remove green color,intialze boxes with css property
box.classList=`box box${index+1}`

})
    newGameBtn.classList.remove("active");
    gameInfo.innerText=`Current Player-${currentPlayer}`;
}
initGame();

//function for swap turn
function swapTurn(){
    if(currentPlayer=="X"){
        currentPlayer="O";
    }
    else{
        currentPlayer="X"
    }
    //UI update
    gameInfo.innerText=`Current Player-${currentPlayer}`;
}

//gameover function
function checkGameOver(){
   let answer="";
   
    winningPosition.forEach((position)=>{
      //all three boxws non-empty and exactly same in value
        if((gameGrid[position[0]]!=="" && gameGrid[position[1]]!=="" && gameGrid[position[2]]!=="") && (gameGrid[position[0]]===gameGrid[position[1]]) && ( gameGrid[position[1]]===gameGrid[position[2]] )){

            //check if winner is X
            if(gameGrid[position[0]]=="X"){
                answer="X";
            }
            else
                answer="O";
            //disable pointer event
            boxes.forEach((box)=>{
             box.style.pointerEvents="none";
            })

                //now we know x or 0 is a winner
                boxes[position[0]].classList.add("win");
                boxes[position[1]].classList.add("win");
                boxes[position[2]].classList.add("win");    
            
        }

    });

 //it means we have a winner
    if(answer!==""){
        
gameInfo.innerText=` Winner Player-${answer}`
newGameBtn.classList.add("active");
 return;
    }

    //no winner,lets check when there is tie
      let fillCount=0;
      gameGrid.forEach((box)=>{
  if(box!="")
    fillCount++;
      });
      //board is fill,game is tie
      if(fillCount===9){
        gameInfo.innerText="Game Tied";
        newGameBtn.classList.add("active");
      }

}

//function handle click
function handleClick(index){
    if(gameGrid[index]===""){
        boxes[index].innerText=currentPlayer;
        gameGrid[index]=currentPlayer;
        boxes[index].style.pointerEvents="none"
        //swap karo turn ko
        swapTurn();
        //check  if someone already won 
        checkGameOver();
    }
}
boxes.forEach((box,index)=>{
    box.addEventListener("click",()=>{
        handleClick(index)
    })
});

newGameBtn.addEventListener('click',initGame);