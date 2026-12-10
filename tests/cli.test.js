import { test } from "node:test";
import assert from "node:assert/strict";
import { run } from "../src/index.js";

function createTestStorage(initialNotes = []) {
  let notes = [...initialNotes];

  return {
    getNotes: async () => [...notes],
    saveNotes: async (updatedNotes) => {
      notes = [...updatedNotes];
    },
  };
}

async function captureOutput(args, storage = createTestStorage()) {
  const originalLog = console.log;
  const output = [];

  console.log = (...values) => {
    output.push(values.join(" "));
  };

  try {
    await run(args, storage);
  } finally {
    console.log = originalLog;
  }

  return output.join("\n");
}

// General CLI tests

test("run displays an error when no command is provided", async () => {
  const output = await captureOutput([]);

  assert.match(output, /Please provide a command/);
});

test("run displays an error for an unknown command", async () => {
  const output = await captureOutput(["update"]);

  assert.match(output, /Unknown command "update"/);
});

// Add command tests

test("add rejects an empty note", async () => {
  const output = await captureOutput(["add"]);

  assert.match(output, /Please provide a note/);
});

test("add rejects a note containing only spaces", async () => {
  const output = await captureOutput(["add", "     "]);

  assert.match(output, /Please provide a note/);
});

test("add removes unnecessary spaces around a note", async () => {
  const storage = createTestStorage();

  const output = await captureOutput(["add", "  Learn Node.js  "], storage);

  assert.match(output, /Note saved successfully/);

  const notes = await storage.getNotes();

  assert.equal(notes[0].text, "Learn Node.js");
});

// Remove command tests

test("remove rejects an invalid note number", async () => {
  const output = await captureOutput(["remove", "abc"], createTestStorage());

  assert.match(output, /valid positive note number/);
});

test("remove rejects a negative note number", async () => {
  const output = await captureOutput(["remove", "-2"], createTestStorage());

  assert.match(output, /valid positive note number/);
});

test("remove reports when a note does not exist", async () => {
  const output = await captureOutput(["remove", "999"], createTestStorage());

  assert.match(output, /Note number does not exist/);
});

// Edit command tests

test("edit updates an existing note", async () => {
  const storage = createTestStorage([{ id: 1, text: "Old note" }]);

  const output = await captureOutput(["edit", "1", "Updated note"], storage);

  assert.match(output, /Note updated successfully/);

  const notes = await storage.getNotes();

  assert.equal(notes[0].text, "Updated note");
});

test("edit rejects an invalid note number", async () => {
  const output = await captureOutput(
    ["edit", "abc", "Updated note"],
    createTestStorage(),
  );

  assert.match(output, /valid positive note number/);
});

test("edit rejects empty replacement text", async () => {
  const storage = createTestStorage([{ id: 1, text: "Original note" }]);

  const output = await captureOutput(["edit", "1", "   "], storage);

  assert.match(output, /provide replacement text/);
});

test("edit reports when a note does not exist", async () => {
  const output = await captureOutput(
    ["edit", "999", "Updated note"],
    createTestStorage(),
  );

  assert.match(output, /Note number does not exist/);
});

// Version command tests

test("version command displays the application version", async () => {
  const output = await captureOutput(["--version"]);

  assert.equal(output, "1.0.0");
});

test("short version command displays the application version", async () => {
  const output = await captureOutput(["-v"]);

  assert.equal(output, "1.0.0");
});
