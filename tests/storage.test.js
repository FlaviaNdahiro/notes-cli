import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { getNotes, saveNotes } from "../src/storage.js";

test("getNotes returns an empty array when no file exists", async () => {
  const directory = await mkdtemp(join(tmpdir(), "notes-cli-"));

  try {
    const notes = await getNotes(join(directory, "notes.json"));
    assert.deepEqual(notes, []);
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
});

test("saveNotes stores notes and getNotes retrieves them", async () => {
  const directory = await mkdtemp(join(tmpdir(), "notes-cli-"));
  const filePath = join(directory, "notes.json");

  const sampleNotes = [
    {
      id: 1,
      text: "Learn Node.js testing",
      createdAt: new Date().toISOString(),
    },
  ];

  try {
    await saveNotes(sampleNotes, filePath);

    const notes = await getNotes(filePath);

    assert.deepEqual(notes, sampleNotes);
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
});

test("saveNotes updates existing notes", async () => {
  const directory = await mkdtemp(join(tmpdir(), "notes-cli-"));
  const filePath = join(directory, "notes.json");

  try {
    await saveNotes([{ id: 1, text: "First note" }], filePath);
    await saveNotes([{ id: 2, text: "Updated note" }], filePath);

    const notes = await getNotes(filePath);

    assert.equal(notes.length, 1);
    assert.equal(notes[0].text, "Updated note");
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
});
