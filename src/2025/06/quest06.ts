function part1(input: string) {
  input = input.trim();
  let result = 0;
  for (let i = 0; i < input.length; i++) {
    let letter = input[i];
    let lower = letter.toLowerCase();
    if (lower !== letter && letter === "A") {
      let pos = input.indexOf(lower, i);
      let count = 0;
      while (pos !== -1) {
        pos = input.indexOf(lower, pos + 1);
        count += 1;
      }
      result += count;
    }
  }
  console.log("part1:", result);
}

function part2(input: string) {
  input = input.trim();
  let result = 0;
  for (let i = 0; i < input.length; i++) {
    let letter = input[i];
    let lower = letter.toLowerCase();
    if (lower !== letter) {
      let pos = input.indexOf(lower, i);
      let count = 0;
      while (pos !== -1) {
        pos = input.indexOf(lower, pos + 1);
        count += 1;
      }
      result += count;
    }
  }
  console.log("part2:", result);
}

function part3(input: string) {
  let result = 0;
  let repeat = 1000;
  let limit = 1000;
  input = input.trim().repeat(repeat);
  for (let i = 0; i < input.length; i++) {
    let letter = input[i];
    let lower = letter.toLowerCase();
    if (lower === letter) {
      let count = 0;
      for (let left = Math.max(i - limit, 0); left <= Math.min(i + limit, input.length); left++) {
        if (input[left] === letter.toUpperCase()) count += 1;
      }
      result += count;
    }
  }
  console.log("part3:", result);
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
