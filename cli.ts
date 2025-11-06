#!/usr/bin/env bun
import path from "path";
import crypto from "crypto";
import fs from "fs/promises";

const SETTINGS = {
  SEED: process.env.SEED,
  SESSION: process.env.SESSION,
  YEAR: "",
  QUEST: "",
  COMMAND: "",
};

function parseArgs(args: string[]) {
  args = args.slice(2);

  if (args.length < 2) {
    console.error("Error: This script requires at least 2 arguments.");
    console.error("Usage: bun run cli.ts <year> <quest>");
    console.error("\nExample: bun run cli.ts 2025 1");
    process.exit(1);
  }

  let [year, quest, command] = args;
  // Set default command to input
  command ??= "run";
  SETTINGS.YEAR = year;
  SETTINGS.QUEST = quest;
  SETTINGS.COMMAND = command;
  return { year, quest, command };
}

function checkSettings() {
  if (!SETTINGS.SEED) {
    console.error("Error: SEED environment variable is not set.");
    process.exit(1);
  }
  if (!SETTINGS.SESSION) {
    console.error("Error: SESSION environment variable is not set.");
    process.exit(1);
  }
}

async function fetchData(url: string) {
  const response = await fetch(url, {
    headers: {
      Cookie: `everybody-codes=${SETTINGS.SESSION}`,
    },
  });

  if (!response.ok) {
    console.error(`Error: Request failed with status ${response.status}`);
    console.error(await response.text());
    process.exit(1);
  }
  return await response.json();
}

function decrypt(text: string, key: string): string {
  try {
    const keyBuffer = Buffer.from(key, "utf8");
    const ivBuffer = Buffer.from(key.substring(0, 16), "utf8");
    const encryptedTextBuffer = Buffer.from(text, "hex");
    const keyLength = keyBuffer.length;
    let algorithm: string;
    if (keyLength === 16) {
      algorithm = "aes-128-cbc";
    } else if (keyLength === 24) {
      algorithm = "aes-192-cbc";
    } else if (keyLength === 32) {
      algorithm = "aes-256-cbc";
    } else {
      throw new Error(
        `Invalid key length: ${keyLength} bytes. Must be 16, 24, or 32.`,
      );
    }
    const decipher = crypto.createDecipheriv(algorithm, keyBuffer, ivBuffer);
    const decryptedBuffer = Buffer.concat([
      decipher.update(encryptedTextBuffer),
      decipher.final(),
    ]);

    return decryptedBuffer.toString("utf8");
  } catch (error: any) {
    console.error(`Decryption failed: ${error.message}`);
    return "";
  }
}

async function runSolution() {
  const paddedQuest = SETTINGS.QUEST.toString().padStart(2, "0");
  const questDir = path.join(
    process.cwd(),
    "src",
    SETTINGS.YEAR.toString(),
    paddedQuest,
  );
  const solutionScript = `quest${paddedQuest}.ts`;
  const solutionScriptPath = path.join(questDir, solutionScript);

  try {
    const doesFileExists = await Bun.file(solutionScriptPath).exists();

    if (doesFileExists) {
      console.log(`🚀 Running quest ${SETTINGS.QUEST}...`);
      // console.log(`   Script: ${solutionScript}`);
      console.log();

      console.time();
      // Spawn the bun process to run the solution script
      const proc = Bun.spawn(
        // Command: bun run <script_path> <input_path>
        ["bun", "run", solutionScriptPath],
        {
          stdout: "inherit", // Pipe the solution's output to this script's output
          stderr: "inherit", // Pipe any errors
          cwd: questDir, // Run the script as if we were in its directory
        },
      );

      // Wait for the process to finish
      const exitCode = await proc.exited;
      console.timeEnd();

      if (exitCode === 0) {
        console.log(`\n✅ Finished successfully.`);
      } else {
        console.warn(
          `\n⚠️ Solution for quest ${SETTINGS.QUEST} finished with exit code ${exitCode}.`,
        );
      }
    } else {
      console.log(
        `\n💡 Solution file not found at ${path.relative(process.cwd(), solutionScriptPath)}. Skipping execution.`,
      );
    }
  } catch (error: any) {
    console.error(
      `\n❌ Error while trying to run solution for quest ${SETTINGS.QUEST}: ${error.message}`,
    );
  }
}

async function download() {
  const keyUrl = `https://everybody.codes/api/event/${SETTINGS.YEAR}/quest/${SETTINGS.QUEST}`;
  const inputUrl = `https://everybody-codes.b-cdn.net/assets/${SETTINGS.YEAR}/${SETTINGS.QUEST}/input/${SETTINGS.SEED}.json`;
  const paddedQuest = SETTINGS.QUEST.toString().padStart(2, "0");
  const questDir = path.join(
    process.cwd(),
    "src",
    SETTINGS.YEAR.toString(),
    paddedQuest,
  );

  try {
    console.log(`Fetching keys from: ${keyUrl}`);
    const keysData = await fetchData(keyUrl);
    console.log(`Fetching inputs from: ${inputUrl}`);
    const inputsData = await fetchData(inputUrl);
    // Ensure directory exists
    await fs.mkdir(questDir, { recursive: true });

    for (let part = 1; part <= 3; part++) {
      const partStr = part.toString();
      const content = inputsData[partStr];

      if (!content) {
        console.log(`\n--- No content found for Part ${part} ---`);
        break; // Stop if no content for this part (e.g., part 3 doesn't exist)
      }

      console.log(`\n--- Processing Part ${part} ---`);
      const key = keysData["key" + partStr];

      if (!key) {
        console.log(`🔑 No key found for part ${part}. Skipping.`);
        continue;
      }

      const filename = `everybody_codes_e${SETTINGS.YEAR}_q${paddedQuest}_p${part}.txt`;
      const fullPath = path.join(questDir, filename);

      const fileExists = await Bun.file(fullPath).exists();
      if (fileExists) {
        console.log(`⚠️ Input file already exists. (Skip)`);
        continue; // Continue to the next part
      }

      // Decrypt the content
      const decryptedContent = decrypt(content, key);
      if (decryptedContent) {
        await Bun.write(fullPath, decryptedContent);
        console.log(`✅ Successfully decrypted part ${part}. (Saved)`);
      } else {
        console.error(`❌ Failed to decrypt part ${part}.`);
      }
    }
  } catch (error) {
    if (error instanceof Error) {
      console.error(`An unexpected error occurred: ${error.message}`);
    } else {
      console.error("An unknown error occurred.");
    }
    process.exit(1);
  }
}

async function main() {
  parseArgs(process.argv);
  checkSettings();
  switch (SETTINGS.COMMAND) {
    case "download":
      await download();
      break;
    case "run":
      await runSolution();
      break;
    default:
      console.error("Invalid command");
      break;
  }
}

main();
