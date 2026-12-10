
# Notes CLI

A simple command-line application built with Node.js for managing personal notes directly from your terminal.

## Features

- Add new notes.
- View all saved notes.
- Edit existing notes.
- Remove notes by their number.
- Validate user input and display helpful error messages.
- Colorful terminal output using Chalk.
- Store notes locally in a JSON file.
- Automatically record note update timestamps.
- Cross-platform storage for Windows, macOS, and Linux.

## Requirements

- Node.js version 22 or higher.
- npm.

## Installation

Install Notes CLI globally using npm:

```bash
npm install -g @flavia_1/notes-cli
```

After installation, use the `notes` command from your terminal.

## Usage

Display available commands:

```bash
notes help
```

Add a new note:

```bash
notes add "Revise JavaScript"
```

List all saved notes:

```bash
notes list
```

Edit an existing note:

```bash
notes edit 1 "Learn advanced JavaScript"
```

Remove a note by its number:

```bash
notes remove 1
```

## Data Storage

Notes are stored locally in a JSON file in your operating system's application data directory.

- **Windows:** `%APPDATA%\notes-cli\notes.json`
- **macOS:** `~/Library/Application Support/notes-cli/notes.json`
- **Linux:** `$XDG_DATA_HOME/notes-cli/notes.json` or `~/.local/share/notes-cli/notes.json`

Your notes remain on your computer and are not uploaded to GitHub.

## Development Setup

To contribute or run the project locally, clone the repository:

```bash
git clone https://github.com/FlaviaNdahiro/notes-cli.git
cd notes-cli
npm install
npm link
```

Run the application:

```bash
notes help
```

## Available npm Scripts

| Command | Description |
|---|---|
| `npm start` | Start the Notes CLI |
| `npm test` | Run automated tests |
| `npm run dev` | Start the CLI in watch mode |
| `npm run format` | Format source files and package.json |

## Testing

Run the automated test suite:

```bash
npm test
```

The project uses the built-in Node.js test runner.

## Technologies Used

- Node.js
- JavaScript (ES Modules)
- Chalk
- Prettier
- npm

## License

MIT License.

## Author

**Flavia Ndahiro**

GitHub: https://github.com/FlaviaNdahiro

## Repository

https://github.com/FlaviaNdahiro/notes-cli
