import { getDirections } from "./getDirections.js";

export function checkDirectionsAndTotalBombs(bombObject, box, width) {
  const directions = getDirections(Number(box.id), width);

  if (!bombObject.includes(box.id)) {
    box.style.backgroundColor = "white";
  }

  let collector = [];
  const boxes = document.getElementsByClassName("boxes");

//   console.log(directions);
  for (let direction of directions) {
    if (bombObject.includes(direction)) {
      if (!box.innerText) {
        box.innerText = 1;
      } else {
        box.innerText++;
      }
      collector.push(box.id);
    }
  }

  if (collector.length === 0) {
    box.style.backgroundColor = "white";
    console.log(directions);
    return directions;
    // const topLeft = directions[2]
    // const topCenter = directions[1]
    // const topRight = directions[0]
    // const left = directions[4]
    // const right = directions[5]
    // const bottomLeft = directions[6]
    // const bottom = directions[7]
    // const bottomRight = directions[8]

    // checkDirectionsAndTotalBombs(bombObject, boxes[topLeft], width)

    // for (let direction of directions) {
        // console.log(direction)
    //   checkDirectionsAndTotalBombs(bombObject, boxes[direction], width);
    // }
    // for (let direction of directions) {
    //     checkDirectionsAndTotalBombs(bombObject, boxes[direction], width)
    // }
  } else {
    box.innerText = collector.length;
  }
}
