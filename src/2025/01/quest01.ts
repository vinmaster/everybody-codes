type Input = any[];

function part1(input: Input) {
  let index = 0;
  let maxIndex = input[0].length;
  for (let op of input[1]) {
    let length = parseInt((op as string).slice(1), 10);
    if (op[0] === "R") index += Math.min(length, maxIndex - index - 1);
    else index -= Math.min(length, index);
  }
  return input[0][index];
}

function part2(input: Input) {
  let index = 0;
  let maxIndex = input[0].length;
  for (let op of input[1]) {
    let length = parseInt((op as string).slice(1), 10);
    if (op[0] === "R") index = (index + length) % maxIndex;
    else index = (index - length + maxIndex) % maxIndex;
  }
  return input[0][index];
}

function part3(input: Input) {
  let list = input[0];
  let maxIndex = list.length;
  for (let op of input[1]) {
    let length = parseInt((op as string).slice(1), 10);
    if (op[0] === "R") {
      let index = length % maxIndex;
      [list[index], list[0]] = [list[0], list[index]];
    } else {
      let index = ((-length % maxIndex) + maxIndex) % maxIndex;
      [list[index], list[0]] = [list[0], list[index]];
    }
  }
  return list[0];
}

function parseInput(inputString: string): Input {
  let entries = inputString.trim().split("\n\n");

  return [entries[0].trim().split(","), entries[1].trim().split(",")];
}

function main() {
  let input = "";
  input = `
Oryaris,Rylarvash,Orahzyth,Maralendris,Gavtal,Raltal,Vyrzar,Vornrex,Drakdra,Tharkyris

L1,R5,L7,R3,L2,R6,L2,R8,L6,R6,L3
`;
  console.log("part1:", part1(parseInput(input)));

  input = `
Havcalyx,Ilmaraes,Fyndvalir,Haroryx,Grimmal,Mornophis,Mornynn,Nyrixaxar,Azmarnoris,Larmal,Talaes,Krynntal,Oryilor,Garfelix,Qyraelor,Yndxel,Brivfeth,Lornfelix,Kronthyn,Aureadarin

L10,R10,L7,R12,L12,R18,L15,R14,L13,R18,L5,R13,L5,R18,L5,R10,L5,R18,L5,R18,L10,R10,L13,R17,L13,R11,L14,R7,L5`;
  console.log("part2:", part2(parseInput(input)));

  input = `
Falzyph,Galthyn,Quenendris,Ullith,Lornsarix,Agnarmal,Saraxis,Fyrulrix,Pylargyth,Felndin,Zalmirath,Margoril,Brylzeth,Ignsyx,Eldenzal,Voraxdren,Xyrvash,Voraxtaril,Luthvel,Adaltyr,Seljorath,Nypyxis,Xendkynar,Hyralith,Yndmirix,Varinbryn,Glynnlar,Brynvel,Galyth,Rylarparth

L40,R5,L42,R39,L27,R19,L34,R22,L7,R6,L10,R30,L7,R45,L38,R35,L21,R27,L46,R12,L5,R15,L5,R16,L5,R36,L5,R28,L5,R31,L5,R42,L5,R34,L5,R5,L5,R20,L5,R14,L28,R34,L15,R39,L40,R13,L9,R29,L5,R16,L47,R49,L48,R34,L36,R16,L26,R33,L35`;
  console.log("part3:", part3(parseInput(input)));
}

main();
