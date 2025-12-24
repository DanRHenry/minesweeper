import { placeBombs } from "./placeBombs.js";
import { checkDirectionsAndTotalBombs } from "./checkDirectionsAndTotalBombs.js";
import { getDirections } from "./getDirections.js";

function buildGrid(height, width) {
  const bombObject = placeBombs(height * width);

  for (let i = 0; i < height * width; i++) {
    const box = document.createElement("div");
    box.id = i;
    box.className = "boxes";
    box.style.backgroundColor = "gray";
    document.getElementById("grid").append(box);

    box.addEventListener("click", () => {
      const boxes = document.getElementsByClassName("boxes");
      if (bombObject.includes(i)) {
        boxes[i].style.backgroundColor = "red";
        boxes[i].innerText = "!";
        console.log("Ka-boom!");
      } else {
        box.style.backgroundColor = "white";
        const boxes = document.getElementsByClassName("boxes");
        for (let i = 0; i < boxes.length; i++) {
          if (boxes[i].style.backgroundColor === "white") {
            boxes[i].textContent = "";
            const newDirections = checkDirectionsAndTotalBombs(
              bombObject,
              boxes[i],
              width,
            );
            if (newDirections) {
                console.log("newDirections: ",newDirections)

                for (let direction of newDirections){
                    if (direction >= 0 && direction < boxes.length) {
                        checkDirectionsAndTotalBombs(bombObject, boxes[direction], width)
                    }
                }
            }
          }
        }
      }
    });
    box.addEventListener("contextmenu", (e) => {
      e.preventDefault();
      box.textContent = "✓";
    });
  }

  document.getElementById(
    "grid"
  ).style.gridTemplateColumns = `repeat(${width}, 1fr)`;
  document.getElementById(
    "grid"
  ).style.gridTemplateRows = `repeat(${height}, 1fr)`;
}

buildGrid(20, 20);
