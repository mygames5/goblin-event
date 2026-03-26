export default class GameController {
  constructor(gamePlay) {
    this.gamePlay = gamePlay;
    this.score = 0;
    this.missed = 0;
    this.currentIndex = null;
    this.active = false; // Был ли клик в текущем такте
  }

  init() {
    this.gamePlay.drawUi();
    this.gamePlay.container.addEventListener('click', (e) => this.onCellClick(e));
    this.nextTurn();
  }

  nextTurn() {
    if (this.missed >= 5) {
      alert(`Игра окончена! Ваш счет: ${this.score}`);
      location.reload(); // Простой способ рестарта
      return;
    }

    // Если гоблин был на поле и по нему не кликнули — засчитываем промах
    if (this.currentIndex !== null && !this.active) {
      this.missed++;
    }

    this.active = false;
    let nextIndex;
    do {
      nextIndex = Math.floor(Math.random() * this.gamePlay.cells.length);
    } while (nextIndex === this.currentIndex);

    this.currentIndex = nextIndex;
    this.gamePlay.showGoblin(this.currentIndex);

    setTimeout(() => this.nextTurn(), 1000);
  }

  onCellClick(e) {
    if (e.target.classList.contains('goblin')) {
      this.score++;
      this.active = true;
      e.target.remove(); // Убираем гоблина при попадании
      console.log(`Счет: ${this.score}`);
    }
  }
}