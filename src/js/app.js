// импортим картинку, чтобы вебпак закинул её в сборку
import goblinImage from '../img/goblin.png';

document.addEventListener('DOMContentLoaded', () => {
    const container = document.querySelector('.game-container');
    const boardSize = 4;
    const cells = [];
    
    // генерим сетку игрового поля
    for (let i = 0; i < boardSize * boardSize; i++) {
        const cell = document.createElement('div');
        cell.classList.add('cell');
        container.appendChild(cell);
        cells.push(cell);
    }

    // создаем самого гоблина
    const goblin = document.createElement('img');
    goblin.src = goblinImage;
    goblin.classList.add('goblin');

    // спавним его в рандомной клетке на старте
    let currentPosition = Math.floor(Math.random() * cells.length);
    cells[currentPosition].appendChild(goblin);

    // запускаем прыжки
    setInterval(() => {
        let newPosition;
        
        // крутим рандом, пока не выпадет новая ячейка 
        // (чтобы гоблин не топтался на одном месте)
        do {
            newPosition = Math.floor(Math.random() * cells.length);
        } while (newPosition === currentPosition);

        // просто аппендим ноду в новую ячейку 
        // браузер сам вырвет её из старой, removeChild тут не нужен
        cells[newPosition].appendChild(goblin);
        
        // запоминаем, где он теперь сидит
        currentPosition = newPosition;
        
    }, 1000); 
});