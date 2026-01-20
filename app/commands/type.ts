import { startProgram } from "../main";
import { builtinCommands } from ".";
import searchExecutableFiles from "../helpers/searchExecutableFiles";

export default function type(userInput: string) {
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
