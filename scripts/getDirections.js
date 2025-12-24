export function getDirections(gridLocation, width) {
//   console.log("gridLocation: ", gridLocation);
//   console.log("width: ", width)

  const upperLeft = gridLocation - width + 1;
  const upper = gridLocation - width;
  const upperRight = gridLocation - width - 1;
  const left = gridLocation - 1;
  const right = gridLocation + 1;
  const bottomLeft = gridLocation + width - 1;
  const bottom = gridLocation + width;
  const bottomRight = gridLocation + width + 1;

  const directions = [
    upperLeft,
    upper,
    upperRight,
    left,
    right,
    bottomLeft,
    bottom,
    bottomRight,
  ];
  return directions;
}
