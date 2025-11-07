function calculateLastGearTurns(gears, firstGearTurns = 2025) {
  if (gears.length < 2) throw new Error("Need at least two gears.");
  let ratio = 1;
  for (let i = 0; i < gears.length - 1; i++) {
    ratio *= gears[i] / gears[i + 1];
  }
  const lastGearTurns = firstGearTurns * ratio;
  return Math.floor(lastGearTurns);
}

function minFirstGearTurns(gears, targetLastTurns = 10_000_000_000_000) {
  if (gears.length < 2) throw new Error("Need at least two gears.");
  let ratio = 1;
  for (let i = 0; i < gears.length - 1; i++) {
    ratio *= gears[i] / gears[i + 1];
  }
  const firstGearTurns = targetLastTurns / ratio;
  return Math.ceil(firstGearTurns);
}

function calculateLastGearTurns2(gears, firstGearTurns = 100) {
  const parsed = gears.map((g) =>
    g.includes("|") ? g.split("|").map(Number) : [Number(g)],
  );
  let turns = firstGearTurns;
  for (let i = 0; i < parsed.length - 1; i++) {
    const current = parsed[i];
    const next = parsed[i + 1];
    const currentRight = current.length === 2 ? current[1] : current[0];
    const nextLeft = next.length === 2 ? next[0] : next[0];
    turns *= currentRight / nextLeft;
  }
  return Math.trunc(turns);
}

function part1(input: string) {
  let numbers = input.split("\n").map(Number);
  let result = calculateLastGearTurns(numbers);
  console.log("part1:", result);
}

function part2(input: string) {
  let numbers = input.split("\n").map(Number);
  let result = minFirstGearTurns(numbers, 10000000000000);
  console.log("part2:", result);
}

function part3(input: string) {
  let result = calculateLastGearTurns2(input.split("\n"), 100);
  console.log("part3:", result);
}

async function main() {
  let [year, quest] = import.meta.dir.split("/").slice(-2);
  let input: string;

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
