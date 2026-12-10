import chalk from "chalk";
import { getNotes, saveNotes } from "./storage.js";

export async function run(
  args = process.argv.slice(2),
  storage = { getNotes, saveNotes },
) {
  const command = args[0];

  try {
    switch (command) {
      case "add":
        await addNote(args.slice(1).join(" "), storage);
        break;

      case "list":
        await listNotes(storage);
        break;

      case "remove":
        await removeNote(args[1], storage);
        break;

      case "help":
        showHelp();
        break;

      case undefined:
        console.log(chalk.red("Error: Please provide a command."));
        showHelp();
        break;

      default:
        console.log(chalk.red(`Error: Unknown command "${command}".`));
        showHelp();
    }
  } catch (error) {
    console.log(chalk.red(`Error: ${error.message}`));
  }
}

async function addNote(text, storage) {
  const trimmedText = text.trim();

  if (!trimmedText) {
    console.log(chalk.red("Error: Please provide a note."));
    return;
  }

  const notes = await storage.getNotes();

  notes.push({
    id: Date.now(),
    text: trimmedText,
    createdAt: new Date().toISOString(),
  });

  await storage.saveNotes(notes);

  console.log(chalk.green("Note saved successfully!"));
  console.log(chalk.dim(`Hint: You now have ${notes.length} note(s).`));
}

async function listNotes(storage) {
  const notes = await storage.getNotes();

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

async function removeNote(number, storage) {
  if (!number || !/^[1-9]\d*$/.test(number)) {
    console.log(chalk.red("Error: Enter a valid positive note number."));
    return;
  }

  const notes = await storage.getNotes();
  const index = Number(number) - 1;

  if (!Number.isSafeInteger(index) || index >= notes.length) {
    console.log(chalk.red("Error: Note number does not exist."));
    return;
  }

  const removed = notes.splice(index, 1)[0];

  await storage.saveNotes(notes);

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
