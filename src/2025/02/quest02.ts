type Vector = [number, number];

// [X1,Y1] + [X2,Y2] = [X1 + X2, Y1 + Y2]
function add(x: Vector, y: Vector): Vector {
  return [x[0] + y[0], x[1] + y[1]];
}

// [X1,Y1] * [X2,Y2] = [X1 * X2 - Y1 * Y2, X1 * Y2 + Y1 * X2]
function multiply(x: Vector, y: Vector): Vector {
  return [
    x[0] * y[0] - x[1] * y[1], // New X
    x[0] * y[1] + x[1] * y[0], // New Y
  ];
}

// [X1,Y1] / [X2,Y2] = [X1 / X2, Y1 / Y2] (integer division/truncate)
function divide(x: Vector, y: Vector): Vector {
  return [Math.trunc(x[0] / y[0]), Math.trunc(x[1] / y[1])];
}

/**
 * Checks if a point P should be engraved based on the 100-cycle calculation.
 * @param P The coordinates of the point to check.
 * @returns true if the point should be engraved, false otherwise.
 */
function shouldEngrave(P: Vector): boolean {
  let result: Vector = [0, 0];
  const divider: Vector = [100000, 100000];
  const limit = 1000000;

  for (let i = 0; i < 100; i++) {
    result = multiply(result, result);
    result = divide(result, divider);
    result = add(result, P);

    // Check the limit *after* the addition for the current cycle
    if (
      result[0] > limit ||
      result[0] < -limit ||
      result[1] > limit ||
      result[1] < -limit
    ) {
      // Limit exceeded, do not engrave
      return false;
    }
  }

  return true;
}

function part1() {
  let inputString = `A=[160,50]`;
  let a = JSON.parse(inputString.substring(2));
  // let a: Vector =[25,9];
  let result: Vector = [0, 0];
  for (let i = 0; i < 3; i++) {
    result = multiply(result, result);
    result = divide(result, [10, 10]);
    result = add(result, a);
  }
  return JSON.stringify(result);
}

function part2() {
  // const A: Vector = [35300, -64910];
  const A: Vector = [-21703, 67997];

  let engravedCount = 0;
  const GRID_SIZE = 101; // 101x101 grid
  const STEP = 10; // 1000 / (101 - 1) = 10

  console.log(`Starting grid check from A=[${A[0]},${A[1]}]...`);
  console.log(`Checking ${GRID_SIZE * GRID_SIZE} points...`);

  for (let i = 0; i < GRID_SIZE; i++) {
    for (let j = 0; j < GRID_SIZE; j++) {
      const P: Vector = [A[0] + i * STEP, A[1] + j * STEP];
      if (shouldEngrave(P)) {
        engravedCount++;
      }
    }
  }
  return engravedCount;
}

function part3() {
  // const A: Vector = [35300, -64910]
  const A: Vector = [-21703, 67997];

  let engravedCount = 0;
  const GRID_SIZE = 1001; // 101x101 grid
  const STEP = 1; // 1000 / (1001 - 1) = 10

  console.log(`Starting grid check from A=[${A[0]},${A[1]}]...`);
  console.log(`Checking ${GRID_SIZE * GRID_SIZE} points...`);

  for (let i = 0; i < GRID_SIZE; i++) {
    for (let j = 0; j < GRID_SIZE; j++) {
      const P: Vector = [A[0] + i * STEP, A[1] + j * STEP];
      if (shouldEngrave(P)) {
        engravedCount++;
      }
    }
  }
  return engravedCount;
}

function main() {
  console.log("part1:", part1());
  console.log("part2:", part2());
  console.log("part3:", part3());
}

main();
