export default class GamePlay {
  constructor(container, boardSize = 4) {
    this.container = container;
    this.boardSize = boardSize;
    this.cells = [];
    this.goblin = null;
  }

  drawUi() {
    for (let i = 0; i < this.boardSize * this.boardSize; i++) {
      const cell = document.createElement('div');
      cell.classList.add('cell');
      cell.dataset.id = i;
      this.container.appendChild(cell);
      this.cells.push(cell);
    }
    
    this.goblin = document.createElement('div');
    this.goblin.classList.add('goblin');
  }

  showGoblin(index) {
    this.cells[index].appendChild(this.goblin);
  }
}