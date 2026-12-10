import chalk from "chalk";
import { getNotes, saveNotes } from "./storage.js";

export async function run(args = process.argv.slice(2)) {
  const command = args[0];

  try {
    switch (command) {
      case "add":
        await addNote(args.slice(1).join(" "));
        break;

      case "list":
        await listNotes();
        break;

      case "remove":
        await removeNote(args[1]);
        break;

      case "help":
      case undefined:
        showHelp();
        break;

      default:
        console.log(chalk.red("Error: Unknown command."));
        showHelp();
    }
  } catch (error) {
    console.log(chalk.red(`Error: ${error.message}`));
  }
}

async function addNote(text) {
  if (!text.trim()) {
    console.log(chalk.red("Error: Please provide a note."));
    return;
  }

  const notes = await getNotes();

  notes.push({
    id: Date.now(),
    text,
    createdAt: new Date().toISOString(),
  });

  await saveNotes(notes);

  console.log(chalk.green("Note saved successfully!"));
  console.log(chalk.dim(`Hint: You now have ${notes.length} note(s).`));
}

async function listNotes() {
  const notes = await getNotes();

  if (notes.length === 0) {
    console.log(chalk.dim("No notes found. Add your first note!"));
    return;
  }

  console.log(chalk.bold("\nYour Notes:\n"));

  notes.forEach((note, index) => {
    console.log(`${index + 1}. ${note.text}`);
  });

  console.log(chalk.dim(`\nTotal: ${notes.length} note(s)`));
}

async function removeNote(number) {
  const notes = await getNotes();
  const index = Number(number) - 1;

  if (
    !number ||
    !Number.isInteger(Number(number)) ||
    index < 0 ||
    index >= notes.length
  ) {
    console.log(chalk.red("Error: Invalid note number."));
    return;
  }

  const removed = notes.splice(index, 1)[0];

  await saveNotes(notes);

  console.log(chalk.green(`Removed: ${removed.text}`));
}

function showHelp() {
  console.log(chalk.bold("\nNotes CLI - Help\n"));

  console.log("Commands:");
  console.log('  notes add "Your note"  Add a note');
  console.log("  notes list              View all notes");
  console.log("  notes remove 1          Remove note number 1");
  console.log("  notes help              Show help");
}
