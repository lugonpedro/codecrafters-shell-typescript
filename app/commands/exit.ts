import { rl } from "../interface";

export default function exit() {
  rl.close();
  return;
}
