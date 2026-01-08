import { createInterface } from "readline";

const rl = createInterface({
  input: process.stdin,
  output: process.stdout,
});

function showInitialInput() {
  rl.question("$ ", (command) => {
    if (command === "exit") {
      rl.close();
      return;
    }

    if(command.startsWith("echo ")) {
      console.log(`${command.substring(5)}`);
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
