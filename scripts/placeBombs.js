export function placeBombs(gridSize) {
  console.log(gridSize);

  const bombs = [];
  for (let i = 0; i < Math.floor(gridSize * 0.1); i++) {
    const randNum = Math.floor(Math.random() * (gridSize * 0.1)* 10);

    if (bombs.includes(randNum)) {
        i--
    } else {
        bombs.push(randNum);
    }
  }
return bombs;

}
