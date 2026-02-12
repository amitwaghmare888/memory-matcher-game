const grid = document.getElementById('game-grid');
const moveDisplay = document.getElementById('move-count');


const items = ['🚀', '🚀', '🐱', '🐱', '🌵', '🌵', '🎸', '🎸', '🍦', '🍦', '💎', '💎', '🧬', '🧬', '🎈', '🎈'];

let moves = 0;
let hasFlippedCard = false;
let lockBoard = false;
let firstCard, secondCard;

function initGame() {
    moves = 0;
    moveDisplay.innerText = moves;
    grid.innerHTML = '';
    hasFlippedCard = false;
    lockBoard = false;
    
   
    const shuffledItems = items.sort(() => 0.5 - Math.random());

   
    shuffledItems.forEach(item => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.dataset.value = item; 
        card.innerHTML = `
            <div class="card-inner">
                <div class="card-front">${item}</div>
                <div class="card-back">?</div>
            </div>
        `;

        card.addEventListener('click', flipCard);
        grid.appendChild(card);
    });
}

function flipCard() {
  
    if (lockBoard) return;
    if (this === firstCard) return;

    this.classList.add('flipped');

    if (!hasFlippedCard) {
     
        hasFlippedCard = true;
        firstCard = this;
        return;
    }

    secondCard = this;
    incrementMoves();
    checkForMatch();
}

function checkForMatch() {
   
    let isMatch = firstCard.dataset.value === secondCard.dataset.value;

    isMatch ? disableCards() : unflipCards();
}

function disableCards() {
   
    firstCard.removeEventListener('click', flipCard);
    secondCard.removeEventListener('click', flipCard);
    resetBoard();
}

function unflipCards() {
    lockBoard = true;
    
    setTimeout(() => {
        firstCard.classList.remove('flipped');
        secondCard.classList.remove('flipped');
        resetBoard();
    }, 1000); 
}

function resetBoard() {
    [hasFlippedCard, lockBoard] = [false, false];
    [firstCard, secondCard] = [null, null];
}

function incrementMoves() {
    moves++;
    moveDisplay.innerText = moves;
}

// Start game on load
initGame();