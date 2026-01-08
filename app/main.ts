import { createInterface } from "readline";

const rl = createInterface({
  input: process.stdin,
  output: process.stdout,
});

function showInitialInput() {
  rl.question("$ ", (command) => {
    showNotFound(command);
  });
}

function showNotFound(command: string) {
  console.log(`${command}: command not found`);
  showInitialInput();
}

showInitialInput();
