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
      if(builtinCommands.includes(command.substring(5))) {
        console.log(`${command.substring(5)} is a shell builtin`);
      } else {
        console.log(`${command.substring(5)}: not found`);
      }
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

showInitialInput();
