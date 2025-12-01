function parseInput(input: string) {
  return input.trim().split(",").map(Number);
}

function doesCut(cutSegment: [number, number], threadSegment: [number, number]): boolean {
  const [x, y] = cutSegment; // cutSegment = [x, y] with x < y
  const [a, b] = threadSegment; // threadSegment = [a, b] with a < b
  // Case 1: Identical segment. The cut *is* the thread.
  if (x === a && y === b) {
    return true;
  }
  // Case 2: Shared endpoint. They touch at a nail, but don't cross.
  // (This is skipped *unless* they are identical, which we already checked).
  if (x === a || x === b || y === a || y === b) {
    return false;
  }
  // Case 3: Crossing (interleaving).
  // Interleave 1: x < a < y < b
  const intersects1 = x < a && a < y && y < b;
  // Interleave 2: a < x < b < y
  const intersects2 = a < x && x < b && b < y;
  return intersects1 || intersects2;
}

function part1(input: string) {
  let nums = parseInput(input);
  let nails = 32;
  let result = nums.filter((num, i) => {
    if (i !== 0 && Math.abs(num - nums[i - 1]) === nails / 2) return true;
    return false;
  });
  console.log("part1:", result.length);
}

function part2(input: string) {
  const nums = parseInput(input);
  let totalKnots = 0;
  const segments: [number, number][] = [];
  for (let i = 1; i < nums.length; i++) {
    const p1 = nums[i - 1];
    const p2 = nums[i];
    // Normalize the new segment to [a, b] where a < b
    const a = Math.min(p1, p2);
    const b = Math.max(p1, p2);
    if (a === b) {
      continue;
    }
    const newSegment: [number, number] = [a, b];
    let knotsForThisStep = 0;
    for (const oldSegment of segments) {
      const [c, d] = oldSegment;
      // 1. Check for shared endpoints. If they share a nail,
      //    they "touch" but do not "cross".
      if (a === c || a === d || b === c || b === d) {
        continue;
      }
      // Check for intersection (interleaving endpoints)
      //    Condition 1: (a < c < b < d)
      const intersects1 = a < c && c < b && b < d;
      //    Condition 2: (c < a < d < b)
      const intersects2 = c < a && a < d && d < b;
      if (intersects1 || intersects2) {
        knotsForThisStep++;
      }
    }
    totalKnots += knotsForThisStep;
    segments.push(newSegment);
  }
  console.log("part2:", totalKnots);
}

function part3(input: string) {
  const nums = parseInput(input);
  const N = 256;
  const allSegments: [number, number][] = [];
  for (let i = 1; i < nums.length; i++) {
    const p1 = nums[i - 1];
    const p2 = nums[i];
    if (p1 === p2) continue;
    const a = Math.min(p1, p2);
    const b = Math.max(p1, p2);
    allSegments.push([a, b]);
  }
  let maxCuts = 0;
  for (let cutNail1 = 1; cutNail1 <= N; cutNail1++) {
    for (let cutNail2 = cutNail1 + 1; cutNail2 <= N; cutNail2++) {
      const cutSegment: [number, number] = [cutNail1, cutNail2];
      let currentCuts = 0;
      for (const threadSegment of allSegments) {
        if (doesCut(cutSegment, threadSegment)) {
          currentCuts++;
        }
      }
      if (currentCuts > maxCuts) {
        maxCuts = currentCuts;
      }
    }
  }
  console.log("part3:", maxCuts);
}

async function main() {
  let [year, quest] = import.meta.dir.split("/").slice(-2);
  let input: string;

  input = (await Bun.file(`everybody_codes_e${year}_q${quest}_p1.txt`).text()).trim();
  part1(input);

  input = (await Bun.file(`everybody_codes_e${year}_q${quest}_p2.txt`).text()).trim();
  part2(input);

  input = (await Bun.file(`everybody_codes_e${year}_q${quest}_p3.txt`).text()).trim();
  part3(input);
}

main();
