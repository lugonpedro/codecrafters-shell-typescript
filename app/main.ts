import path from "path";
import fs from "fs";
import { createInterface } from "readline";
import { spawn } from "child_process";

const rl = createInterface({
  input: process.stdin,
  output: process.stdout,
});

const builtinCommands: string[] = ["exit", "echo", "type"];

function searchExecutableFiles(command: string): string | null {
  const trimmedCommand = command.trim();
  if (!trimmedCommand) return null;

  const dirs = process.env.PATH!.split(path.delimiter);

  for (const dir of dirs) {
    const fullPath = path.join(dir, trimmedCommand);

    if (fs.existsSync(fullPath)) {
      try {
        fs.accessSync(fullPath, fs.constants.X_OK);
        return fullPath;
      } catch {}
    }
  }

  return null;
}

async function runExternalCommand(input: string) {
  const parts = input.trim().split(/\s+/);
  const command = parts[0];
  const args = parts.slice(1);

  const executable = searchExecutableFiles(command);

  if (!executable) {
    console.log(`${command}: command not found`);
    startProgram();
    return;
  }

  await new Promise<void>((resolve) => {
    const child = spawn(executable, args, { stdio: "inherit", argv0: command });
    child.on("error", () => resolve());
    child.on("exit", () => resolve());
  });

  startProgram();
  return;
}

function startProgram() {
  rl.question("$ ", (userInput) => {
    if (userInput === builtinCommands[0]) {
      rl.close();
      return;
    }

    if (userInput.startsWith(`${builtinCommands[1]} `)) {
      console.log(`${userInput.substring(5)}`);
      startProgram();
      return;
    }

    if (userInput.startsWith(`${builtinCommands[2]} `)) {
      const command = userInput.substring(5);

      if (builtinCommands.includes(command)) {
        console.log(`${command} is a shell builtin`);
        startProgram();
        return;
      }

      const fullPath = searchExecutableFiles(command);
      if (!fullPath) {
        console.log(`${command}: not found`);
        startProgram();
        return;
      }

      console.log(`${command} is ${fullPath}`);
      startProgram();
      return;
    }

    runExternalCommand(userInput);
  });
}

startProgram();
