
import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const NOTES_FILE = fileURLToPath(new URL("../notes.json", import.meta.url));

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
  await writeFile(filePath, JSON.stringify(notes, null, 2), "utf-8");
}
