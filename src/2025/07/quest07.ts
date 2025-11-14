function parseInput(input: string) {
  let words = [] as string[];
  let rules = {} as Record<string, string[]>;
  let entries = input.split("\n\n");
  words = entries[0].split(",");
  for (let line of entries[1].split("\n")) {
    let [key, value] = line.split(" > ");
    rules[key] = value.split(",");
  }
  return { words, rules };
}

function part1(input: string) {
  let { words, rules } = parseInput(input);
  let result = words.filter((word) => {
    for (let i = 0; i < word.length - 1; i++) {
      let rule = rules[word[i]];
      if (!rule || !rule.includes(word[i + 1])) {
        return false;
      }
    }
    return true;
  })[0];
  console.log("part1:", result);
}

function part2(input: string) {
  let { words, rules } = parseInput(input);
  let results = words.filter((word) => {
    for (let i = 0; i < word.length - 1; i++) {
      let rule = rules[word[i]];
      if (!rule || !rule.includes(word[i + 1])) {
        return false;
      }
    }
    return true;
  });
  let result = 0;
  for (let i = 0; i < words.length; i++) {
    if (results.includes(words[i])) {
      result += i + 1;
    }
  }
  console.log("part2:", result);
}

function part3(input: string) {
  const { words: prefixes, rules } = parseInput(input);
  const minLength = 7;
  const maxLength = 11;
  const validNames = new Set<string>();
  const findNames = (currentName: string) => {
    if (currentName.length >= minLength) {
      validNames.add(currentName);
    }
    if (currentName.length === maxLength) {
      return;
    }
    const lastChar = currentName.at(-1)!;
    const possibleNextChars = rules[lastChar];
    if (possibleNextChars) {
      for (const nextChar of possibleNextChars) {
        findNames(currentName + nextChar);
      }
    }
  };
  for (const prefix of prefixes) {
    let isPrefixValid = true;
    for (let i = 0; i < prefix.length - 1; i++) {
      const char = prefix[i];
      const nextChar = prefix[i + 1];
      const rule = rules[char];
      if (!rule || !rule.includes(nextChar)) {
        isPrefixValid = false;
        break;
      }
    }
    if (isPrefixValid) {
      findNames(prefix);
    }
  }
  console.log("part3:", validNames.size);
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
