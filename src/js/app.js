import goblinImage from '../img/goblin.png';

// Настройки всё так же в константах
const BOARD_SIZE = 4;
const INTERVAL_MS = 1000;
const MAX_MISSES = 5;

// Класс для отрисовки поля
class GamePlay {
  constructor(container) {
    this.container = container;
    this.cells = [];
  }

  init() {
    for (let i = 0; i < BOARD_SIZE * BOARD_SIZE; i++) {
      const cell = document.createElement('div');
      cell.classList.add('cell');
      this.container.append(cell);
      this.cells.push(cell);
    }
  }

  get randomCellIndex() {
    return Math.floor(Math.random() * this.cells.length);
  }
}

// Класс для управления логикой игры
class GameController {
  constructor(gamePlay) {
    this.gamePlay = gamePlay;
    this.dead = 0;
    this.lost = 0;
    this.currentPosition = null;
    this.clickedInThisTurn = false;
    this.gameIntervalId = null;

    this.deadEl = document.getElementById('dead-count');
    this.lostEl = document.getElementById('lost-count');

    this.goblin = document.createElement('img');
    this.goblin.src = goblinImage;
    this.goblin.classList.add('goblin');
  }

  init() {
    this.gamePlay.init();
    this.goblin.addEventListener('click', (e) => this.onGoblinClick(e));
    this.start();
  }

  start() {
    this.gameIntervalId = setInterval(() => this.moveGoblin(), INTERVAL_MS);
    this.moveGoblin(); // первый прыжок сразу
  }

  moveGoblin() {
    // проверка промаха
    if (this.currentPosition !== null && !this.clickedInThisTurn) {
      this.lost++;
      if (this.lostEl) this.lostEl.textContent = this.lost;
    }

    if (this.lost >= MAX_MISSES) {
      this.stopGame();
      return;
    }

    this.clickedInThisTurn = false;
    let newPosition;
    do {
      newPosition = this.gamePlay.randomCellIndex;
    } while (newPosition === this.currentPosition);

    this.gamePlay.cells[newPosition].append(this.goblin);
    this.currentPosition = newPosition;
  }

  onGoblinClick(e) {
    if (!this.clickedInThisTurn) {
      this.dead++;
      if (this.deadEl) this.deadEl.textContent = this.dead;
      this.clickedInThisTurn = true;
      this.goblin.remove();
    }
    e.stopPropagation();
  }

  stopGame() {
    clearInterval(this.gameIntervalId);
    alert('Игра окончена! Гоблины победили.');
    location.reload();
  }
}

// Точка входа
document.addEventListener('DOMContentLoaded', () => {
  const container = document.querySelector('.game-container');
  if (!container) {
    throw new Error('Контейнер .game-container не найден');
  }

  const gamePlay = new GamePlay(container);
  const gameController = new GameController(gamePlay);
  
  gameController.init();
});