const puzzles = [
{
board:[
["","","","","♚","","",""],
["","","","","","","",""],
["","","","","","","",""],
["","","","","","","",""],
["","","","♕","","","",""],
["","","","","","","",""],
["","","","","","","",""],
["","","","","♔","","",""]
],
queenRow:4,
queenCol:3,
winRow:0,
winCol:4
},
{
board:[
["","","♚","","","","",""],
["","","","","","","",""],
["","","","","","","",""],
["","","♕","","","","",""],
["","","","","","","",""],
["","","","","","","",""],
["","","","","","","",""],
["","","","","♔","","",""]
],
queenRow:3,
queenCol:2,
winRow:0,
winCol:2
}
];

let currentPuzzle=0;
let board=[];
let queenRow=0;
let queenCol=0;
let winRow=0;
let winCol=0;
let selected=false;

const boardElement=document.getElementById("puzzle-board");
const message=document.getElementById("message");
const resetBtn=document.getElementById("reset-btn");

function loadPuzzle(index){
currentPuzzle=index;
board=JSON.parse(JSON.stringify(puzzles[index].board));
queenRow=puzzles[index].queenRow;
queenCol=puzzles[index].queenCol;
winRow=puzzles[index].winRow;
winCol=puzzles[index].winCol;
selected=false;
message.textContent="";
}
function isLegalMove(r,c){
    return r===queenRow ||
           c===queenCol ||
           Math.abs(r-queenRow)===Math.abs(c-queenCol);
}

function resetPuzzle(){
    loadPuzzle(currentPuzzle);
    drawBoard();
}

function drawBoard(){
    boardElement.innerHTML="";

    for(let r=0;r<8;r++){
        for(let c=0;c<8;c++){

            const square=document.createElement("div");
            square.className="puzzle-square "+((r+c)%2?"dark":"light");
            square.textContent=board[r][c];

            if(selected&&r===queenRow&&c===queenCol)
                square.style.outline="4px solid gold";

            if(selected&&board[r][c]==""&&isLegalMove(r,c))
                square.style.background="#5cb85c";

            square.onclick=function(){

                if(r===queenRow&&c===queenCol){
                    selected=!selected;
                    drawBoard();
                    if(selected&&board[r][c]==""&&isLegalMove(r,c)){
                    board[queenRow][queenCol]="";
                    board[r][c]="♕";

                    queenRow=r;
                    queenCol=c;
                    selected=false;

                    if(queenRow===winRow&&queenCol===winCol){
                        message.textContent="🎉 Puzzle Solved!";

                        if(currentPuzzle<puzzles.length-1){
                            setTimeout(()=>{
                                loadPuzzle(currentPuzzle+1);
                                drawBoard();
                            },1000);
                        }
                    }else{
                        message.textContent="❌ Wrong Move! Try Again.";
                    }

                    drawBoard();
                }
            };

            boardElement.appendChild(square);
        }
    }
}

resetBtn.onclick=resetPuzzle;

loadPuzzle(0);
drawBoard();