import { startProgram } from "../main";

export default function echo(userInput: string) {
    console.log(`${userInput.substring(5)}`);
    startProgram();
    return;
}