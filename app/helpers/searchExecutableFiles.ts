import path from "path";
import fs from "fs";

export default function searchExecutableFiles(command: string): string | null {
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