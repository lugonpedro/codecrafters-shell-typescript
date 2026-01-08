import path from "path";
import fs from "fs";
import { createInterface } from "readline";

const rl = createInterface({
  input: process.stdin,
  output: process.stdout,
});

const builtinCommands: string[] = ["exit", "echo", "type"];

function showInitialInput() {
  rl.question("$ ", (command) => {
    if (command === builtinCommands[0]) {
      rl.close();
      return;
    }

    if (command.startsWith(`${builtinCommands[1]} `)) {
      console.log(`${command.substring(5)}`);
      showInitialInput();
      return;
    }

    if (command.startsWith(`${builtinCommands[2]} `)) {
      const cmd = command.substring(5);

      if (builtinCommands.includes(cmd)) {
        console.log(`${cmd} is a shell builtin`);
        showInitialInput();
        return;
      }

      searchExecutableFiles(cmd);
      showInitialInput();
      return;
    }

    showNotFound(command);
  });
}

function showNotFound(command: string) {
  console.log(`${command}: command not found`);
  showInitialInput();
}

function searchExecutableFiles(command: string) {
  const trimmedCommand = command.trim();

  if (!trimmedCommand) {
    return;
  }

  const dirs = process.env.PATH!.split(path.delimiter);

  for (const dir of dirs) {
    const fullPath = path.join(dir, command);

    if (fs.existsSync(fullPath)) {
      try {
        fs.accessSync(fullPath, fs.constants.X_OK);
        console.log(`${command} is ${fullPath}`);
        return;
      } catch {}
    }
  }

  console.log(`${command}: not found`);
}

showInitialInput();
