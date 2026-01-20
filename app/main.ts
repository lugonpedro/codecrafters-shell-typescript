import { spawn } from "child_process";
import { rl } from "./interface";
import { builtinCommands } from "./commands";
import exitCommand from "./commands/exit";
import echoCommand from "./commands/echo";
import typeCommand from "./commands/type";
import searchExecutableFiles from "./helpers/searchExecutableFiles";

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

export function startProgram() {
  rl.question("$ ", (userInput) => {
    if (userInput === builtinCommands[0]) {
      exitCommand();
    }

    if (userInput.startsWith(`${builtinCommands[1]} `)) {
      echoCommand(userInput);
    }

    if (userInput.startsWith(`${builtinCommands[2]} `)) {
      typeCommand(userInput);
    }

    runExternalCommand(userInput);
  });
}

startProgram();
