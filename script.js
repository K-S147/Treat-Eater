        // Game variables
        let gameState = {
            player: {
                name: '',
                age: 0
            },
            game: {
                score: 0,
                speed: 1,
                smallTreatsEaten: 0,
                bigTreatsEaten: 0,
                snake: [],
                direction: 'right',
                nextDirection: 'right',
                treat: null,
                bigTreat: null,
                bigTreatTimer: null,
                isPaused: false,
                gameInterval: null,
                boardSize: 32,
                isGameOver: false
            },
            settings: {
                autoSave: false,
                theme: 'glass',
                bgColor: '#000000',
                snakeHeadColor: '#66fcf1',
                snakeBodyColor: '#45a29e',
                smallTreatColor: '#ff0055',
                bigTreatColor: '#ffaa00',
                headShape: 'square',
                bodyShape: 'square'
            }
        };
        const loginScreen = document.getElementById('login-screen');
        const mainMenuScreen = document.getElementById('main-menu-screen');
        const gameScreen = document.getElementById('game-screen');
        const savedGamesModal = document.getElementById('saved-games-modal');
        const savedGameActionModal = document.getElementById('saved-game-action-modal');
        const highScoreModal = document.getElementById('high-score-modal');
        const customizationModal = document.getElementById('customization-modal');
        const helpModal = document.getElementById('help-modal');
        const winAnimation = document.getElementById('win-animation');
        const mythicalAnimation = document.getElementById('mythical-animation');
        let currentSelectedSavedGameIndex = -1;
        
        document.addEventListener('DOMContentLoaded', function() {
            loadPlayerInfo();
            loadSettings();
            loadHighScores();
            initGameBoard();
            setupEventListeners();
        });

        function setupEventListeners() {
            document.getElementById('login-btn').addEventListener('click', handleLogin);
            document.getElementById('new-game-btn').addEventListener('click', startNewGame);
            document.getElementById('continue-btn').addEventListener('click', continueGame);
            document.getElementById('save-menu-btn').addEventListener('click', toggleSaveSubmenu);
            document.getElementById('save-game-btn').addEventListener('click', saveGame);
            document.getElementById('saved-games-btn').addEventListener('click', showSavedGames);
            document.getElementById('auto-save-btn').addEventListener('click', toggleAutoSave);
            document.getElementById('high-score-btn').addEventListener('click', showHighScores);
            document.getElementById('edit-btn').addEventListener('click', showCustomization);
            document.getElementById('help-btn').addEventListener('click', showHelp);
            document.getElementById('pause-btn').addEventListener('click', togglePause);
            document.getElementById('menu-btn').addEventListener('click', returnToMenu);
            document.getElementById('close-saved-games').addEventListener('click', () => savedGamesModal.classList.remove('active'));
            document.getElementById('close-saved-game-action').addEventListener('click', () => savedGameActionModal.classList.remove('active'));
            document.getElementById('play-saved-game-btn').addEventListener('click', () => {
                if (currentSelectedSavedGameIndex !== -1) {
                    loadSavedGame(currentSelectedSavedGameIndex);
                    savedGameActionModal.classList.remove('active');
                }
            });
            document.getElementById('delete-saved-game-btn').addEventListener('click', () => {
                if (currentSelectedSavedGameIndex !== -1) {
                    deleteSavedGame(currentSelectedSavedGameIndex);
                    savedGameActionModal.classList.remove('active');
                }
            });
            document.getElementById('close-high-scores').addEventListener('click', () => highScoreModal.classList.remove('active'));
            document.getElementById('close-customization').addEventListener('click', () => customizationModal.classList.remove('active'));
            document.getElementById('close-help').addEventListener('click', () => helpModal.classList.remove('active'));
            document.getElementById('apply-customization').addEventListener('click', applyCustomization);
            document.getElementById('continue-after-win').addEventListener('click', () => {
                winAnimation.classList.remove('active');
                showScreen(mainMenuScreen);
            });
            document.getElementById('continue-after-mythical').addEventListener('click', () => {
                mythicalAnimation.classList.remove('active');
                showScreen(mainMenuScreen);
            });
            document.addEventListener('keydown', handleKeyPress);
            setupColorSelection();
            setupShapeSelection();
            setupThemeSelection();
        }

        function setupColorSelection() {
            const bgColorOptions = document.querySelectorAll('#bg-color-options .color-option');
            bgColorOptions.forEach(option => {
                option.addEventListener('click', function() {
                    bgColorOptions.forEach(opt => opt.classList.remove('selected'));
                    this.classList.add('selected');
                });
            });
            const headColorOptions = document.querySelectorAll('#snake-head-options .color-option');
            headColorOptions.forEach(option => {
                option.addEventListener('click', function() {
                    headColorOptions.forEach(opt => opt.classList.remove('selected'));
                    this.classList.add('selected');
                });
            });
            const bodyColorOptions = document.querySelectorAll('#snake-body-options .color-option');
            bodyColorOptions.forEach(option => {
                option.addEventListener('click', function() {
                    bodyColorOptions.forEach(opt => opt.classList.remove('selected'));
                    this.classList.add('selected');
                });
            });
            const smallTreatOptions = document.querySelectorAll('#small-treat-options .color-option');
            smallTreatOptions.forEach(option => {
                option.addEventListener('click', function() {
                    smallTreatOptions.forEach(opt => opt.classList.remove('selected'));
                    this.classList.add('selected');
                });
            });
            const bigTreatOptions = document.querySelectorAll('#big-treat-options .color-option');
            bigTreatOptions.forEach(option => {
                option.addEventListener('click', function() {
                    bigTreatOptions.forEach(opt => opt.classList.remove('selected'));
                    this.classList.add('selected');
                });
            });
        }
        
        function setupShapeSelection() {
            const headShapeOptions = document.querySelectorAll('#head-shape-options .shape-option');
            headShapeOptions.forEach(option => {
                option.addEventListener('click', function() {
                    headShapeOptions.forEach(opt => opt.classList.remove('selected'));
                    this.classList.add('selected');
                });
            });
            const bodyShapeOptions = document.querySelectorAll('#body-shape-options .shape-option');
            bodyShapeOptions.forEach(option => {
                option.addEventListener('click', function() {
                    bodyShapeOptions.forEach(opt => opt.classList.remove('selected'));
                    this.classList.add('selected');
                });
            });
        }

        function setupThemeSelection() {
            const themeOptions = document.querySelectorAll('#game-theme-options .shape-option');
            themeOptions.forEach(option => {
                option.addEventListener('click', function() {
                    themeOptions.forEach(opt => opt.classList.remove('selected'));
                    this.classList.add('selected');
                });
            });
        }

        function handleLogin() {
            const username = document.getElementById('username').value.trim();
            const age = document.getElementById('age').value.trim();
            if (!username || !age) {
                alert('Please enter both username and age');
                return;
            }
            if (username.length > 60) {
                alert('Username must be a maximum of 60 characters');
                return;
            }
            if (!/^\d{1,3}$/.test(age)) {
                alert('Age must be a whole number up to 3 digits');
                return;
            }
            gameState.player.name = username;
            gameState.player.age = parseInt(age);
            savePlayerInfo();
            showScreen(mainMenuScreen);
            checkForSavedGame();
        }

        function showScreen(screen) {
            document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
            screen.classList.add('active');
        }

        function initGameBoard() {
            const gameBoard = document.getElementById('game-board');
            gameBoard.innerHTML = '';
            for (let i = 0; i < gameState.game.boardSize * gameState.game.boardSize; i++) {
                const cell = document.createElement('div');
                cell.className = 'cell';
                cell.id = `cell-${i}`;
                gameBoard.appendChild(cell);
            }
        }

        function startNewGame() {
            const savedGame = localStorage.getItem('treatEaterCurrentGame');
            if (savedGame) {
                if (confirm('There is a game in progress. Do you want to save it before starting a new game?')) {
                    saveGame();
                } else {
                    localStorage.removeItem('treatEaterCurrentGame');
                }
            }
            resetGame();
            showScreen(gameScreen);
            startGame();
        }

        function continueGame() {
            const savedGame = localStorage.getItem('treatEaterCurrentGame');
            if (savedGame) {
                gameState.game = JSON.parse(savedGame);
                updateGameDisplay();
                showScreen(gameScreen);
                startGame();
            }
        }

        function checkForSavedGame() {
            const savedGame = localStorage.getItem('treatEaterCurrentGame');
            const continueBtn = document.getElementById('continue-btn');
            if (savedGame) {
                continueBtn.disabled = false;
            } else {
                continueBtn.disabled = true;
            }
        }

        function resetGame() {
            gameState.game = {
                score: 0,
                speed: 1,
                smallTreatsEaten: 0,
                bigTreatsEaten: 0,
                snake: [
                    {x: 15, y: 15},
                    {x: 14, y: 15},
                    {x: 13, y: 15},
                    {x: 12, y: 15}
                ],
                direction: 'right',
                nextDirection: 'right',
                treat: null,
                bigTreat: null,
                bigTreatTimer: null,
                isPaused: false,
                gameInterval: null,
                boardSize: 32,
                isGameOver: false
            };
            generateTreat();
            updateGameDisplay();
        }

        function speedUp(force = false) {
            const score = gameState.game.score;

            const speedTiers = [
                { minScore: 0,   speed: 8,  levelName: '1' },
                { minScore: 32,  speed: 12, levelName: '2' },
                { minScore: 64,  speed: 16, levelName: '3' },
                { minScore: 128,  speed: 24, levelName: 'MAX' }
            ];


            let currentTier = speedTiers[0]; 
            for (let i = speedTiers.length - 1; i >= 0; i--) {
                if (score >= speedTiers[i].minScore) {
                    currentTier = speedTiers[i];
                    break;
                }
            }

            if (currentTier.speed !== gameState.game.speed || force) {
                gameState.game.speed = currentTier.speed;
                clearInterval(gameState.game.gameInterval);

                gameState.game.gameInterval = setInterval(gameLoop, 1000 / currentTier.speed);

                document.getElementById('speed-level').textContent = currentTier.levelName;
            }
    }

        function startGame() {
            speedUp(true);
            updateGameDisplay();
        }

        function gameLoop() {
            if (gameState.game.isPaused || gameState.game.isGameOver) return;
            gameState.game.direction = gameState.game.nextDirection;
            moveSnake();
            if (checkCollisions()) {
                gameOver();
                return;
            }
            checkTreatCollision();
            updateGameDisplay();
            
            speedUp();
            
            if (gameState.game.snake.length >= gameState.game.boardSize * gameState.game.boardSize) {
                winGame();
            }
            if (gameState.settings.autoSave) {
                saveCurrentGame();
            }
        }

        function moveSnake() {
            const head = {...gameState.game.snake[0]};
            switch (gameState.game.direction) {
                case 'up': head.y--; break;
                case 'down': head.y++; break;
                case 'left': head.x--; break;
                case 'right': head.x++; break;
            }
            if (head.x < 0) head.x = gameState.game.boardSize - 1;
            if (head.x >= gameState.game.boardSize) head.x = 0;
            if (head.y < 0) head.y = gameState.game.boardSize - 1;
            if (head.y >= gameState.game.boardSize) head.y = 0;
            gameState.game.snake.unshift(head);
            if (!gameState.game.justAte) {
                gameState.game.snake.pop();
            } else {
                gameState.game.justAte = false;
            }
        }

        function checkCollisions() {
            const head = gameState.game.snake[0];
            for (let i = 1; i < gameState.game.snake.length; i++) {
                if (head.x === gameState.game.snake[i].x && head.y === gameState.game.snake[i].y) {
                    return true;
                }
            }
            return false;
        }

        function checkTreatCollision() {
            const head = gameState.game.snake[0];
            if (gameState.game.treat && head.x === gameState.game.treat.x && head.y === gameState.game.treat.y) {
                playSound('eat');
                gameState.game.score += 5;
                gameState.game.smallTreatsEaten++;
                gameState.game.justAte = true;
                generateTreat();
                if (gameState.game.smallTreatsEaten % 10 === 0) {
                    spawnBigTreat();
                }
            }
            if (gameState.game.bigTreat && head.x === gameState.game.bigTreat.x && head.y === gameState.game.bigTreat.y) {
                playSound('big-eat');
                gameState.game.score += 10;
                gameState.game.bigTreatsEaten++;
                gameState.game.justAte = true;
                gameState.game.justAteBig = true;
                clearTimeout(gameState.game.bigTreatTimer);
                gameState.game.bigTreat = null;
            }
        }

        function generateTreat() {
            let treat;
            let attempts = 0;
            do {
                treat = {
                    x: Math.floor(Math.random() * gameState.game.boardSize),
                    y: Math.floor(Math.random() * gameState.game.boardSize)
                };
                attempts++;
            } while (isPositionOccupied(treat) && attempts < 100);
            
            gameState.game.treat = treat;
        }

        function spawnBigTreat() {
            let treat;
            let attempts = 0;
            do {
                treat = {
                    x: Math.floor(Math.random() * gameState.game.boardSize),
                    y: Math.floor(Math.random() * gameState.game.boardSize)
                };
                attempts++;
            } while (isPositionOccupied(treat) && attempts < 100);
            
            gameState.game.bigTreat = treat;
            gameState.game.bigTreatTimer = setTimeout(() => {
                if (gameState.game.bigTreat) {
                    gameState.game.bigTreat = null;
                    updateGameDisplay();
                }
            }, 10000);
        }

        function isPositionOccupied(position) {
            for (const segment of gameState.game.snake) {
                if (segment.x === position.x && segment.y === position.y) {
                    return true;
                }
            }
            if (gameState.game.treat && gameState.game.treat.x === position.x && gameState.game.treat.y === position.y) {
                return true;
            }
            if (gameState.game.bigTreat && gameState.game.bigTreat.x === position.x && gameState.game.bigTreat.y === position.y) {
                return true;
            }
            return false;
        }
        
        function getRotationFromDirection(direction) {
            switch(direction) {
                case 'up': return 'rotate(-90deg)';
                case 'down': return 'rotate(90deg)';
                case 'left': return 'rotate(180deg)';
                case 'right': return 'rotate(0deg)';
                default: return 'none';
            }
        }

        function updateGameDisplay() {
            const cells = document.querySelectorAll('.cell');
            cells.forEach(cell => {
                cell.className = 'cell';
                cell.style.backgroundColor = '';
                cell.style.transform = 'none';
            });
            gameState.game.snake.forEach((segment, index) => {
                const cellIndex = segment.y * gameState.game.boardSize + segment.x;
                const cell = document.getElementById(`cell-${cellIndex}`);
                if (index === 0) {
                    cell.classList.add('snake-head');
                    cell.classList.add(`shape-${gameState.settings.headShape}`);
                    cell.style.backgroundColor = gameState.settings.snakeHeadColor;
                    if (gameState.settings.headShape === 'arrow') {
                        cell.style.transform = getRotationFromDirection(gameState.game.direction);
                    }
                } else {
                    cell.classList.add('snake-body');
                    cell.classList.add(`shape-${gameState.settings.bodyShape}`);
                    cell.style.backgroundColor = gameState.settings.snakeBodyColor;
                }
            });
            if (gameState.game.treat) {
                const treatIndex = gameState.game.treat.y * gameState.game.boardSize + gameState.game.treat.x;
                const treatCell = document.getElementById(`cell-${treatIndex}`);
                treatCell.classList.add('small-treat');
                treatCell.style.backgroundColor = gameState.settings.smallTreatColor;
            }
            if (gameState.game.bigTreat) {
                const bigTreatIndex = gameState.game.bigTreat.y * gameState.game.boardSize + gameState.game.bigTreat.x;
                const bigTreatCell = document.getElementById(`cell-${bigTreatIndex}`);
                bigTreatCell.classList.add('big-treat');
                bigTreatCell.style.backgroundColor = gameState.settings.bigTreatColor;
            }
            document.getElementById('score').textContent = gameState.game.score;
            document.getElementById('small-treats').textContent = gameState.game.smallTreatsEaten;
        }

        function handleKeyPress(e) {
            if (gameScreen.classList.contains('active') && !gameState.game.isPaused) {
                switch (e.key) {
                    case 'ArrowUp':
                        if (gameState.game.direction !== 'down') {
                            gameState.game.nextDirection = 'up';
                        }
                        break;
                    case 'ArrowDown':
                        if (gameState.game.direction !== 'up') {
                            gameState.game.nextDirection = 'down';
                        }
                        break;
                    case 'ArrowLeft':
                        if (gameState.game.direction !== 'right') {
                            gameState.game.nextDirection = 'left';
                        }
                        break;
                    case 'ArrowRight':
                        if (gameState.game.direction !== 'left') {
                            gameState.game.nextDirection = 'right';
                        }
                        break;
                }
            }
        }

        function togglePause() {
            gameState.game.isPaused = !gameState.game.isPaused;
            document.getElementById('pause-btn').textContent = gameState.game.isPaused ? 'Resume' : 'Pause';
            
            if (gameState.game.isPaused) {
                clearInterval(gameState.game.gameInterval);
            } else {
                startGame();
            }
        }

        function returnToMenu() {
            if (gameState.game.gameInterval) {
                clearInterval(gameState.game.gameInterval);
            }
            if (!gameState.game.isGameOver) {
                if (confirm('Do you want to save your game before returning to the menu?')) {
                    saveGame();
                }
            }
            showScreen(mainMenuScreen);
            checkForSavedGame();
        }

        function gameOver() {
            gameState.game.isGameOver = true;
            clearInterval(gameState.game.gameInterval);
            addHighScore(gameState.game.score, false);
            alert(`Game Over! Your score: ${gameState.game.score}`);
            showScreen(mainMenuScreen);
        }

        function winGame() {
            gameState.game.isGameOver = true;
            clearInterval(gameState.game.gameInterval);
            const totalPossibleBigTreats = Math.floor(gameState.game.smallTreatsEaten / 10);
            const isPerfectGame = gameState.game.bigTreatsEaten === totalPossibleBigTreats;
            addHighScore(gameState.game.score, isPerfectGame);
            if (isPerfectGame) {
                document.getElementById('player-name-mythical').textContent = gameState.player.name;
                mythicalAnimation.classList.add('active');
            } else {
                document.getElementById('player-name-win').textContent = gameState.player.name;
                winAnimation.classList.add('active');
            }
        }

        function playSound(type) {
            console.log(`Playing ${type} sound`);
        }

        function toggleSaveSubmenu() {
            const submenu = document.getElementById('save-submenu');
            submenu.classList.toggle('active');
        }

        function saveGame() {
            saveCurrentGame();
            alert('Game saved successfully!');
            checkForSavedGame();
        }

        function saveCurrentGame() {
            localStorage.setItem('treatEaterCurrentGame', JSON.stringify(gameState.game));
            const savedGames = JSON.parse(localStorage.getItem('treatEaterSavedGames') || '[]');
            const saveData = {
                gameState: gameState.game,
                player: gameState.player,
                timestamp: new Date().toISOString(),
                score: gameState.game.score
            };
            savedGames.unshift(saveData);
            if (savedGames.length > 10) {
                savedGames.splice(10);
            }
            localStorage.setItem('treatEaterSavedGames', JSON.stringify(savedGames));
        }

        function showSavedGames() {
            const savedGames = JSON.parse(localStorage.getItem('treatEaterSavedGames') || '[]');
            const savedGamesList = document.getElementById('saved-games-list');
            savedGamesList.innerHTML = '';
            if (savedGames.length === 0) {
                savedGamesList.innerHTML = '<p>No saved games found.</p>';
            } else {
                savedGames.forEach((game, index) => {
                    const gameItem = document.createElement('div');
                    gameItem.className = 'saved-game-item';
                    gameItem.innerHTML = `
                        <div>Game ${index + 1}</div>
                        <div>Score: ${game.score}</div>
                        <div>${new Date(game.timestamp).toLocaleString()}</div>
                    `;
                    gameItem.addEventListener('click', () => showSavedGameActions(index));
                    savedGamesList.appendChild(gameItem);
                });
            }
            savedGamesModal.classList.add('active');
        }

        function loadSavedGame(index) {
            const savedGames = JSON.parse(localStorage.getItem('treatEaterSavedGames') || '[]');
            if (index >= 0 && index < savedGames.length) {
                gameState.game = savedGames[index].gameState;
                updateGameDisplay();
                showScreen(gameScreen);
                startGame();
                savedGamesModal.classList.remove('active');
            }
        }

        function showSavedGameActions(index) {
            currentSelectedSavedGameIndex = index;
            savedGameActionModal.classList.add('active');
        }

        function deleteSavedGame(index) {
            const savedGames = JSON.parse(localStorage.getItem('treatEaterSavedGames') || '[]');
            if (index >= 0 && index < savedGames.length) {
                savedGames.splice(index, 1);
                localStorage.setItem('treatEaterSavedGames', JSON.stringify(savedGames));
                showSavedGames(); 
            }
        }

        function toggleAutoSave() {
            gameState.settings.autoSave = !gameState.settings.autoSave;
            document.getElementById('auto-save-btn').textContent = 
                gameState.settings.autoSave ? 'Turn Off Auto Save' : 'Turn On Auto Save';
            saveSettings();
        }

        function showHighScores() {
            const highScores = JSON.parse(localStorage.getItem('treatEaterHighScores') || '[]');
            const highScoresList = document.getElementById('high-scores-list');
            highScoresList.innerHTML = '';
            if (highScores.length === 0) {
                highScoresList.innerHTML = '<p>No high scores yet. Play a game to get on the board!</p>';
            } else {
                highScores.forEach((score, index) => {
                    const scoreItem = document.createElement('div');
                    scoreItem.className = 'high-score-item';
                    scoreItem.innerHTML = `
                        <div>${index + 1}. ${score.playerName} - ${score.score}</div>
                        <div>${new Date(score.timestamp).toLocaleString()}</div>
                        ${score.isPerfect ? '<div>✨ Perfect Game!</div>' : ''}
                    `;
                    highScoresList.appendChild(scoreItem);
                });
            }
            highScoreModal.classList.add('active');
        }

function addHighScore(score, isPerfect) {
    const highScores = JSON.parse(localStorage.getItem('treatEaterHighScores') || '[]');
    
    highScores.push({
        playerName: gameState.player.name,
        score: score,
        timestamp: new Date().toISOString(),
        isPerfect: isPerfect
    });
    
    highScores.sort((a, b) => {
        if (b.score !== a.score) {
            return b.score - a.score;
        }

        return new Date(b.timestamp) - new Date(a.timestamp);
    });
    
    if (highScores.length > 10) {
        highScores.splice(10);
    }
    
    localStorage.setItem('treatEaterHighScores', JSON.stringify(highScores));
}

        function showCustomization() {
            setThemeSelection('game-theme-options', gameState.settings.theme);
            setColorSelection('bg-color-options', gameState.settings.bgColor);
            setColorSelection('snake-head-options', gameState.settings.snakeHeadColor);
            setColorSelection('snake-body-options', gameState.settings.snakeBodyColor);
            setColorSelection('small-treat-options', gameState.settings.smallTreatColor);
            setColorSelection('big-treat-options', gameState.settings.bigTreatColor);
            setShapeSelection('head-shape-options', gameState.settings.headShape);
            setShapeSelection('body-shape-options', gameState.settings.bodyShape);
            customizationModal.classList.add('active');
        }

        function setColorSelection(containerId, color) {
            const options = document.querySelectorAll(`#${containerId} .color-option`);
            options.forEach(option => {
                if (option.getAttribute('data-color') === color) {
                    option.classList.add('selected');
                } else {
                    option.classList.remove('selected');
                }
            });
        }
        
        function setShapeSelection(containerId, shape) {
            const options = document.querySelectorAll(`#${containerId} .shape-option`);
            options.forEach(option => {
                if (option.getAttribute('data-shape') === shape) {
                    option.classList.add('selected');
                } else {
                    option.classList.remove('selected');
                }
            });
        }

        function setThemeSelection(containerId, theme) {
            const options = document.querySelectorAll(`#${containerId} .shape-option`);
            options.forEach(option => {
                if (option.getAttribute('data-theme') === theme) {
                    option.classList.add('selected');
                } else {
                    option.classList.remove('selected');
                }
            });
        }

        function applyCustomization() {
            gameState.settings.theme = getSelectedTheme('game-theme-options');
            gameState.settings.bgColor = getSelectedColor('bg-color-options');
            gameState.settings.snakeHeadColor = getSelectedColor('snake-head-options');
            gameState.settings.snakeBodyColor = getSelectedColor('snake-body-options');
            gameState.settings.smallTreatColor = getSelectedColor('small-treat-options');
            gameState.settings.bigTreatColor = getSelectedColor('big-treat-options');
            gameState.settings.headShape = getSelectedShape('head-shape-options');
            gameState.settings.bodyShape = getSelectedShape('body-shape-options');
            
            document.body.className = 'theme-' + gameState.settings.theme;
            
            document.documentElement.style.setProperty('--bg-color', gameState.settings.bgColor);
            document.documentElement.style.setProperty('--snake-head', gameState.settings.snakeHeadColor);
            document.documentElement.style.setProperty('--snake-body', gameState.settings.snakeBodyColor);
            document.documentElement.style.setProperty('--small-treat', gameState.settings.smallTreatColor);
            document.documentElement.style.setProperty('--big-treat', gameState.settings.bigTreatColor);
            saveSettings();
            if (gameScreen.classList.contains('active')) {
                updateGameDisplay();
            }
            customizationModal.classList.remove('active');
        }

        function getSelectedColor(containerId) {
            const selected = document.querySelector(`#${containerId} .color-option.selected`);
            return selected ? selected.getAttribute('data-color') : '#000000';
        }
        
        function getSelectedShape(containerId) {
            const selected = document.querySelector(`#${containerId} .shape-option.selected`);
            return selected ? selected.getAttribute('data-shape') : 'square';
        }

        function getSelectedTheme(containerId) {
            const selected = document.querySelector(`#${containerId} .shape-option.selected`);
            return selected ? selected.getAttribute('data-theme') : 'glass';
        }

        function showHelp() {
            helpModal.classList.add('active');
        }

        function loadPlayerInfo() {
            const savedPlayer = localStorage.getItem('treatEaterPlayer');
            if (savedPlayer) {
                gameState.player = JSON.parse(savedPlayer);
                document.getElementById('username').value = gameState.player.name;
                document.getElementById('age').value = gameState.player.age;
            }
        }

        function savePlayerInfo() {
            localStorage.setItem('treatEaterPlayer', JSON.stringify(gameState.player));
        }

        function loadSettings() {
            const savedSettings = localStorage.getItem('treatEaterSettings');
            if (savedSettings) {
                gameState.settings = {...gameState.settings, ...JSON.parse(savedSettings)};
                document.documentElement.style.setProperty('--bg-color', gameState.settings.bgColor);
                document.documentElement.style.setProperty('--snake-head', gameState.settings.snakeHeadColor);
                document.documentElement.style.setProperty('--snake-body', gameState.settings.snakeBodyColor);
                document.documentElement.style.setProperty('--small-treat', gameState.settings.smallTreatColor);
                document.documentElement.style.setProperty('--big-treat', gameState.settings.bigTreatColor);
                document.getElementById('auto-save-btn').textContent = 
                    gameState.settings.autoSave ? 'Turn Off Auto Save' : 'Turn On Auto Save';
            }
            document.body.className = 'theme-' + gameState.settings.theme;
        }

        function saveSettings() {
            localStorage.setItem('treatEaterSettings', JSON.stringify(gameState.settings));
        }

        function loadHighScores() {
            if (!localStorage.getItem('treatEaterHighScores')) {
                localStorage.setItem('treatEaterHighScores', '[]');
            }
        }
