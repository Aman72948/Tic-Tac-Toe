class TicTacToe {
    constructor() {
        this.board = Array(9).fill('');
        this.currentPlayer = 'X';
        this.gameActive = true;
        this.xWins = 0;
        this.oWins = 0;
        this.draws = 0;
        
        this.initializeGame();
        this.attachEventListeners();
    }
    
    initializeGame() {
        this.board = Array(9).fill('');
        this.currentPlayer = 'X';
        this.gameActive = true;
        this.updateStatus();
        this.renderBoard();
    }
    
    renderBoard() {
        const gameBoard = document.getElementById('gameBoard');
        gameBoard.innerHTML = '';
        
        this.board.forEach((cell, index) => {
            const cellElement = document.createElement('div');
            cellElement.className = `cell ${cell.toLowerCase()}`;
            cellElement.textContent = cell;
            cellElement.addEventListener('click', () => this.handleMove(index));
            gameBoard.appendChild(cellElement);
        });
    }
    
    handleMove(position) {
        if (!this.gameActive || this.board[position] !== '') {
            return;
        }
        
        this.board[position] = this.currentPlayer;
        this.renderBoard();
        
        if (this.checkWin()) {
            this.handleWin();
        } else if (this.isBoardFull()) {
            this.handleDraw();
        } else {
            this.switchPlayer();
            this.updateStatus();
        }
    }
    
    checkWin() {
        const winPatterns = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
            [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
            [0, 4, 8], [2, 4, 6]             // Diagonals
        ];
        
        return winPatterns.some(pattern => {
            const [a, b, c] = pattern;
            return this.board[a] !== '' && 
                   this.board[a] === this.board[b] && 
                   this.board[a] === this.board[c];
        });
    }
    
    getWinningCells() {
        const winPatterns = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8],
            [0, 3, 6], [1, 4, 7], [2, 5, 8],
            [0, 4, 8], [2, 4, 6]
        ];
        
        for (const pattern of winPatterns) {
            const [a, b, c] = pattern;
            if (this.board[a] !== '' && 
                this.board[a] === this.board[b] && 
                this.board[a] === this.board[c]) {
                return pattern;
            }
        }
        return [];
    }
    
    isBoardFull() {
        return this.board.every(cell => cell !== '');
    }
    
    handleWin() {
        this.gameActive = false;
        
        // Highlight winning cells
        const winningCells = this.getWinningCells();
        winningCells.forEach(index => {
            document.querySelectorAll('.cell')[index].classList.add('winning');
        });
        
        // Update scores
        if (this.currentPlayer === 'X') {
            this.xWins++;
            document.getElementById('xWins').textContent = this.xWins;
        } else {
            this.oWins++;
            document.getElementById('oWins').textContent = this.oWins;
        }
        
        this.updateStatus(`Player ${this.currentPlayer} Wins! 🎉`);
        
        // Auto reset after 3 seconds
        setTimeout(() => {
            this.initializeGame();
        }, 3000);
    }
    
    handleDraw() {
        this.gameActive = false;
        this.draws++;
        document.getElementById('draws').textContent = this.draws;
        this.updateStatus("It's a Draw! 🤝");
        
        // Auto reset after 3 seconds
        setTimeout(() => {
            this.initializeGame();
        }, 3000);
    }
    
    switchPlayer() {
        this.currentPlayer = this.currentPlayer === 'X' ? 'O' : 'X';
    }
    
    updateStatus(message = null) {
        const statusElement = document.getElementById('status');
        if (message) {
            statusElement.textContent = message;
        } else {
            statusElement.textContent = `Player ${this.currentPlayer}'s Turn`;
        }
    }
    
    attachEventListeners() {
        document.getElementById('resetBtn').addEventListener('click', () => {
            this.initializeGame();
        });
        
        document.getElementById('resetScoreBtn').addEventListener('click', () => {
            this.xWins = 0;
            this.oWins = 0;
            this.draws = 0;
            document.getElementById('xWins').textContent = '0';
            document.getElementById('oWins').textContent = '0';
            document.getElementById('draws').textContent = '0';
            this.initializeGame();
        });
    }
}

// Initialize the game when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new TicTacToe();
});