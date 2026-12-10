
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { homedir } from "node:os";
import { dirname, join } from "node:path";

function getNotesDirectory() {
  if (process.platform === "win32") {
    return join(
      process.env.APPDATA || join(homedir(), "AppData", "Roaming"),
      "notes-cli",
    );
  }

  if (process.platform === "darwin") {
    return join(
      homedir(),
      "Library",
      "Application Support",
      "notes-cli",
    );
  }

  return join(
    process.env.XDG_DATA_HOME || join(homedir(), ".local", "share"),
    "notes-cli",
  );
}

const NOTES_FILE = join(getNotesDirectory(), "notes.json");

export async function getNotes(filePath = NOTES_FILE) {
  try {
    const data = await readFile(filePath, "utf-8");
    const notes = JSON.parse(data);

    if (!Array.isArray(notes)) {
      throw new Error("Invalid notes file: expected an array.");
    }

    return notes;
  } catch (error) {
    if (error.code === "ENOENT") {
      return [];
    }

    throw error;
  }
}

export async function saveNotes(notes, filePath = NOTES_FILE) {
  await mkdir(dirname(filePath), { recursive: true });

  await writeFile(
    filePath,
    JSON.stringify(notes, null, 2),
    "utf-8",
  );
}
