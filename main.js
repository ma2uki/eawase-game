const emojis = ['🍎', '🍎', '🍊', '🍊', '🍋', '🍋', '🍌', '🍌', 
               '🍓', '🍓', '🍉', '🍉', '🍒', '🍒', '🍑', '🍑'];

let tiles = [];
let flipped = [];
let matched = [];
let score = 0;
let gameStarted = false;
let timerInterval = null;
let time = 0;

const gameBoard = document.getElementById('gameBoard');
const scoreDisplay = document.getElementById('score');
const timerDisplay = document.getElementById('timer');
const resetBtn = document.getElementById('resetBtn');
const resultDisplay = document.getElementById('result');

// ゲーム初期化
function initGame() {
    tiles = [...emojis].sort(() => Math.random() - 0.5);
    flipped = [];
    matched = [];
    score = 0;
    time = 0;
    gameStarted = true;
    scoreDisplay.textContent = score;
    timerDisplay.textContent = time;
    resultDisplay.textContent = '';
    
    clearInterval(timerInterval);
    timerInterval = setInterval(() => {
        time++;
        timerDisplay.textContent = time;
    }, 1000);

    renderBoard();
}

// ゲームボード描画
function renderBoard() {
    gameBoard.innerHTML = '';
    tiles.forEach((emoji, index) => {
        const tile = document.createElement('button');
        tile.className = 'tile';
        
        if (matched.includes(index)) {
            tile.classList.add('matched');
            tile.textContent = emoji;
            tile.disabled = true;
        } else if (flipped.includes(index)) {
            tile.classList.add('flipped');
            tile.textContent = emoji;
        } else {
            tile.textContent = '?';
        }
        
        tile.addEventListener('click', () => flipTile(index));
        gameBoard.appendChild(tile);
    });
}

// タイルをめくる
function flipTile(index) {
    if (!gameStarted || flipped.includes(index) || matched.includes(index) || flipped.length >= 2) {
        return;
    }
    
    flipped.push(index);
    renderBoard();
    
    if (flipped.length === 2) {
        checkMatch();
    }
}

// マッチチェック
function checkMatch() {
    const [first, second] = flipped;
    const isMatch = tiles[first] === tiles[second];
    
    setTimeout(() => {
        if (isMatch) {
            matched.push(first, second);
            score += 10;
            scoreDisplay.textContent = score;
            flipped = [];
            
            if (matched.length === tiles.length) {
                gameComplete();
            }
        } else {
            score = Math.max(0, score - 1);
            scoreDisplay.textContent = score;
            flipped = [];
        }
        renderBoard();
    }, 600);
}

// ゲーム完了
function gameComplete() {
    gameStarted = false;
    clearInterval(timerInterval);
    resultDisplay.textContent = `🎉 完成! スコア: ${score}点 (${time}秒)`;
}

// リセット
resetBtn.addEventListener('click', initGame);

// ゲーム開始
initGame();
