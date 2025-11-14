function buildFishbone(numbers) {
  if (!numbers || numbers.length === 0) return 0;
  const spine = [{ value: numbers[0], left: null, right: null }];

  for (let i = 1; i < numbers.length; i++) {
    const num = numbers[i];
    let placed = false;
    for (const segment of spine) {
      if (num < segment.value && segment.left === null) {
        segment.left = num;
        placed = true;
        break;
      }
      if (num > segment.value && segment.right === null) {
        segment.right = num;
        placed = true;
        break;
      }
    }
    if (!placed) {
      spine.push({ value: num, left: null, right: null });
    }
  }
  const quality = spine.map((s) => s.value).join("");
  return Number(quality);
}

function buildFishboneLevels(numbers) {
  if (!numbers || numbers.length === 0) return { spine: [], levels: [] };
  const spine = [{ value: numbers[0], left: null, right: null }];
  for (let i = 1; i < numbers.length; i++) {
    const num = numbers[i];
    let placed = false;
    for (const segment of spine) {
      if (num < segment.value && segment.left === null) {
        segment.left = num;
        placed = true;
        break;
      }
      if (num > segment.value && segment.right === null) {
        segment.right = num;
        placed = true;
        break;
      }
    }
    if (!placed) {
      spine.push({ value: num, left: null, right: null });
    }
  }
  const levels = spine.map((seg) => {
    const parts: number[] = [];
    if (seg.left !== null) parts.push(seg.left);
    parts.push(seg.value);
    if (seg.right !== null) parts.push(seg.right);
    return Number(parts.join(""));
  });
  const quality = Number(spine.map((s) => s.value).join(""));
  return { spine, quality, levels };
}

function compareSwords(a, b) {
  // 1. Higher quality first
  if (a.quality !== b.quality) return b.quality - a.quality;
  // 2. Compare by levels (top to bottom)
  const maxLevels = Math.max(a.levels.length, b.levels.length);
  for (let i = 0; i < maxLevels; i++) {
    const la = a.levels[i] ?? 0;
    const lb = b.levels[i] ?? 0;
    if (la !== lb) return lb - la;
  }
  return b.id - a.id;
}

function part1(input: string) {
  let numbers = input.split(":")[1].split(",").map(Number);
  console.log("part1:", buildFishbone(numbers));
}

function part2(input: string) {
  const swords = input.split("\n").map((line) => {
    const [id, list] = line.split(":");
    const numbers = list.split(",").map(Number);
    return { id: Number(id), numbers };
  });

  const results = swords.map((sword) => ({
    id: sword.id,
    quality: buildFishbone(sword.numbers),
  }));

  const qualities = results.map((r) => r.quality);
  const minQ = Math.min(...qualities);
  const maxQ = Math.max(...qualities);
  const diff = maxQ - minQ;
  console.log(`part2: ${diff}`);
}

function part3(input: string) {
  const swords = input
    .trim()
    .split("\n")
    .map((line) => {
      const [id, list] = line.split(":");
      const numbers = list.split(",").map(Number);
      const { quality, levels } = buildFishboneLevels(numbers);
      return { id: Number(id), quality, levels };
    });
  swords.sort(compareSwords);
  const checksum = swords.reduce((sum, sword, idx) => sum + sword.id * (idx + 1), 0);
  // console.table(
  //   swords.map((s, i) => ({
  //     pos: i + 1,
  //     id: s.id,
  //     quality: s.quality,
  //     levels: s.levels.join(","),
  //   })),
  // );
  console.log(`part3: ${checksum}`);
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
