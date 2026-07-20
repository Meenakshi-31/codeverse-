const board = document.getElementById("chessboard");

const pieces = [
    ["♜","♞","♝","♛","♚","♝","♞","♜"],
    ["♟","♟","♟","♟","♟","♟","♟","♟"],
    ["","","","","","","",""],
    ["","","","","","","",""],
    ["","","","","","","",""],
    ["","","","","","","",""],
    ["♙","♙","♙","♙","♙","♙","♙","♙"],
    ["♖","♘","♗","♕","♔","♗","♘","♖"]
];

let selectedSquare = null;

function drawBoard() {

    board.innerHTML = "";

    for(let row=0; row<8; row++){

        for(let col=0; col<8; col++){

            const square = document.createElement("div");

            square.classList.add("square");

            if((row+col)%2===0){
                square.classList.add("light");
            }else{
                square.classList.add("dark");
            }

            square.dataset.row=row;
            square.dataset.col=col;

            square.textContent = pieces[row][col];

            square.addEventListener("click",squareClicked);

            board.appendChild(square);

        }

    }

}

function squareClicked(){

    const row=parseInt(this.dataset.row);
    const col=parseInt(this.dataset.col);

    if(selectedSquare===null){

        if(pieces[row][col]!=""){

            selectedSquare={row,col};

            this.classList.add("selected");

        }

    }else{

        pieces[row][col]=pieces[selectedSquare.row][selectedSquare.col];

        pieces[selectedSquare.row][selectedSquare.col]="";

        selectedSquare=null;

        drawBoard();

    }

}

function newGame(){

    location.reload();

}

function flipBoard(){

    pieces.reverse();

    drawBoard();

}

function undoMove(){

    alert("Undo will be added in the next update.");

}

drawBoard();
