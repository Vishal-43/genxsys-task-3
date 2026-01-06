let board = ['', '', '', '', '', '', '', '', ''];
let currentPlayer = 'X';
let gameActive = true;
let playerscore = 0, aiscore = 0;

const winningConditions = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
];

function initboard(){
    const boarde1 = document.getElementById('board');
    boarde1.innerHTML = '';
    board.forEach((cell,index)=>{
        const celle1 = document.createElement('button');
        celle1.classList.add('cell');
        celle1.dataset.index = index;
        celle1.textContent = cell;
        if(cell === 'X') celle1.classList.add('x');  
        if(cell === 'O') celle1.classList.add('o');  
        celle1.addEventListener('click',handlecellclick);
        boarde1.appendChild(celle1);
    });
}

function handlecellclick(e){
    const index = e.target.dataset.index;
    if (board[index] !== '' || currentPlayer !== 'X' || !gameActive) return;

    board[index] = 'X';
    e.target.textContent = 'X';
    e.target.classList.add('x');
    e.target.removeEventListener('click',handlecellclick);

    if (checkWin('X')){  
        document.getElementById('status').textContent = 'You win!';  
        playerscore++;
        updatescore();
        gameActive = false;  
        return;
    }

    if (board.every(cell => cell !== '')){
        document.getElementById('status').textContent = 'Draw!';
        gameActive = false;
        return;
    }

    currentPlayer = 'O'; 
    document.getElementById('status').textContent = 'AI Thinking...';
    setTimeout(aiMove, 500);
}

function aiMove(){
    let bestMove = minimax(board, 'O').index; 
    board[bestMove] = 'O';

    const cells = document.querySelectorAll('.cell');
    cells[bestMove].textContent = 'O';  
    cells[bestMove].classList.add('o');  
    cells[bestMove].removeEventListener('click',handlecellclick);

    if(checkWin('O')){ 
        document.getElementById('status').textContent = 'AI wins!';
        aiscore++;
        updatescore();
        gameActive = false;
        return;
    }

    if(board.every(cell => cell !== '')){
        document.getElementById('status').textContent = 'Draw!';
        gameActive = false;
        return;
    }

    currentPlayer = 'X';
    document.getElementById('status').textContent = 'Your turn (X)';
}

function checkWin(player, testBoard = board){  
    return winningConditions.some(condition => 
        condition.every(index => testBoard[index] === player)
    );
}

function minimax(newboard, player){
    const availspots = newboard.map((s,i) => s === '' ? i : null).filter(v => v !== null);

    if (checkWin('X', newboard)) return {score: -10};
    if (checkWin('O', newboard)) return {score: 10};  
    if (availspots.length === 0) return {score: 0};

    let moves = [];
    for (let i of availspots){
        let move = {};
        move.index = i;
        newboard[i] = player;

        if (player === 'O'){  
            let result = minimax(newboard, 'X');
            move.score = result.score;
        } else {
            let result = minimax(newboard, 'O');
            move.score = result.score;
        }

        newboard[i] = '';
        moves.push(move);
    }
    
    let bestMove;
    if (player === 'O'){
        let bestscore = -Infinity;
        for (let i = 0; i < moves.length; i++){  
            if(moves[i].score > bestscore){  
                bestscore = moves[i].score;
                bestMove = i;
            }
        }
    } else {
        let bestscore = Infinity;
        for (let i = 0; i < moves.length; i++){  
            if (moves[i].score < bestscore){
                bestscore = moves[i].score;
                bestMove = i;
            }
        }
    }
    return moves[bestMove];
}

function updatescore(){
    document.getElementById('playerscore').textContent = playerscore;
    document.getElementById('aiScore').textContent = aiscore;  
}

function resetGame() {  
    board = ['', '', '', '', '', '', '', '', ''];
    currentPlayer = 'X';
    gameActive = true;
    document.getElementById('status').textContent = 'Your turn (X)';
    initboard();
}

initboard();
updatescore();  