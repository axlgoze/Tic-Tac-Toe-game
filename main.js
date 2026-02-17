const gameBoard = document.getElementById('board');
const currentPlayer = document.getElementById('current-player');

const gameState = {
    playerTurn: "X",
    isGameOver : false,
    victoryPattern: null,
    board: Array(9).fill(null),
    winner: null,
    draw: null
};

const UIManager = {
    createBoard: () => {
        const {board, playerTurn} = gameState;
        gameBoard.innerHTML = "";
        currentPlayer.textContent = `Turn: ${playerTurn}`;
        
        gameBoard.innerHTML = board.map((__,i) => `
            <div class="cell"
                data-cell-code="${i}">
            </div>
        `).join('');


        gameBoard.addEventListener("click", (e) => {
            const clickedCell = e.target.closest('.cell');
            handleClick(clickedCell);
    });
    },

    renderUI: () => {
        const {playerTurn} = gameState;
        currentPlayer.textContent = `Turn: ${playerTurn}`;
        const cells = document.querySelectorAll('.cell');

        gameState.board.forEach((mark,i) => {
            cells[i].textContent = mark;
        });

    },
    winnerCelebration: (victory)=>{
        victory.victoryPattern.forEach(index => {
            const cells = document.querySelectorAll('.cell');
            cells[index].classList.add('winner');
        });
        setTimeout(() => {
            gameLogic.resetGame()
            UIManager.createBoard();
            alert(`The winner is player ${victory.winner}`);
        }, 1000);
    },
    drawCelebration: ()=>{
        const cells = document.querySelectorAll('.cell');
         gameState.board.forEach((__,i) => {
            cells[i].textContent = "Draw";
        });
        setTimeout(() => {
            gameLogic.resetGame()
            UIManager.createBoard();
        }, 3000);
    }
}

const victories = [
    [0,1,2],
    [3,4,5],
    [6,7,8],

    [0,3,6],
    [1,4,7],
    [2,5,8],

    [0,4,8],
    [6,4,2],
];

const gameLogic = {
    checkWinner: (victories) => {
        const { board } = gameState
        for (const combo of victories) { 
            const [a,b,c] = combo;
            if (board[a] && board[a] === board[b] && board[a] == board[c]){
                    return result = {
                        isWinner: true,
                        winner: board[a],
                        victoryPattern: combo,
                        isGameOver: true
                    }
            }            
        }
        
        if (!board.includes(null)) {
            // no winner
            return result = {
                        isWinner: false,
                        isGameOver: true,
                        draw: true
                    }
        }
        
        return result = {
                        isWinner: false,
                        isGameOver: false,
                        winner: null,
                    }
    },

    resetGame: () =>{
        gameState.playerTurn = "X";
        gameState.isGameOver  = false;
        gameState.victoryPattern = "";
        gameState.board = Array(9).fill(null);
        gameState.winner = null;
        gameState.draw = null;
    }
    
}




function handleClick(cell){
    if (!cell) return;
    let clickedIndex = cell.dataset.cellCode

    if ( gameState.isGameOver || gameState.board[clickedIndex]) return;
    
    // set mark
    gameState.board[clickedIndex] = gameState.playerTurn;

    const victory = gameLogic.checkWinner(victories);
    
    if(victory.isWinner){
        gameState.isGameOver = victory.isGameOver
        UIManager.renderUI(victory);
        UIManager.winnerCelebration(victory);
        return;
    }
    
    if(victory.draw){
        UIManager.renderUI(victory);
        UIManager.drawCelebration();
        return;
    }
    gameState.playerTurn = gameState.playerTurn === 'X' ? 'O' : 'X';
    UIManager.renderUI(victory);
}

UIManager.createBoard();