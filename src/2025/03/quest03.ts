function findMinSets(crateSizes: number[]): number {
  const counts = new Map<number, number>();
  for (const size of crateSizes) {
    const currentCount = counts.get(size) || 0;
    counts.set(size, currentCount + 1);
  }

  let maxFrequency = 0;
  for (const count of counts.values()) {
    if (count > maxFrequency) {
      maxFrequency = count;
    }
  }

  // This maximum frequency is the minimum number of sets needed.
  return maxFrequency;
}

function part1(input) {
  let numbers = input.split(",").map(Number);
  let uniqueCrates = [...new Set(numbers)];
  let maxSum = uniqueCrates.reduce((acc, cur) => acc + cur, 0);
  console.log("part1:", maxSum);
}

function part2(input) {
  let numbers = input.split(",").map(Number);
  let uniqueCrates = [...new Set(numbers)].sort((a, b) => a - b).slice(0, 20);
  let maxSum = uniqueCrates.reduce((acc, cur) => acc + cur, 0);
  console.log("part2:", maxSum);
}

function part3(input) {
  const knightNotes: number[] = input.split(",").map(Number);
  const minSets = findMinSets(knightNotes);
  console.log(`part3: ${minSets}`);
}

async function main() {
  let [year, quest] = import.meta.dir.split("/").slice(-2);
  let input;

  input = (
    await Bun.file(`everybody_codes_e${year}_q${quest}_p1.txt`).text()
  ).trim();
  part1(input);

  input = (
    await Bun.file(`everybody_codes_e${year}_q${quest}_p2.txt`).text()
  ).trim();
  part2(input);

  input = (
    await Bun.file(`everybody_codes_e${year}_q${quest}_p3.txt`).text()
  ).trim();
  part3(input);
}

main();
