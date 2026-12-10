import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const NOTES_FILE = fileURLToPath(new URL("../notes.json", import.meta.url));

export async function getNotes() {
  try {
    const data = await readFile(NOTES_FILE, "utf-8");
    return JSON.parse(data);
  } catch (error) {
    if (error.code === "ENOENT") {
      return [];
    }

    throw error;
  }
}

export async function saveNotes(notes) {
  await writeFile(NOTES_FILE, JSON.stringify(notes, null, 2), "utf-8");
}
