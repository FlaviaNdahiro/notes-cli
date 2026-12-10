
# Notes CLI

A simple command-line application built with Node.js for managing personal notes.

## Features

- Add new notes.
- View all saved notes.
- Remove notes by their number.
- Display helpful error messages.
- Colorful terminal output using Chalk.
- Store notes locally in a JSON file.

## Technologies Used

- Node.js
- JavaScript (ES Modules)
- Chalk
- Prettier
- npm

## Requirements

- Node.js version 22 or higher.
- npm.

## Installation

Clone the repository:

```bash
git clone https://github.com/FlaviaNdahiro/notes-cli.git
```

Navigate into the project directory:

```bash
cd notes-cli
```

Install dependencies:

```bash
npm install
```

Register the CLI globally:

```bash
npm link
```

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

Remove a note by its number:

```bash
notes remove 1
```

You can also start the application without global registration:

```bash
npm start
```

## Available npm Scripts

| Command | Description |
|---|---|
| `npm start` | Start the Notes CLI |
| `npm run dev` | Start the CLI in watch mode |
| `npm run format` | Format source files and package.json |
| `npm install` | Install project dependencies |
| `npm ci` | Install exact locked dependencies |
| `npm audit` | Check for security vulnerabilities |
| `npm outdated` | Check for outdated dependencies |

## Dependencies

### Production Dependency

- **Chalk:** Adds colored terminal output for success messages, errors, and hints.

### Development Dependency

- **Prettier:** Formats the project's source code.

## Data Storage

Notes are stored locally in a `notes.json` file in the project root directory.

The `notes.json` file is included in `.gitignore` to prevent personal notes from being uploaded to GitHub.

## Semantic Versioning

This project uses the Semantic Versioning format:

`MAJOR.MINOR.PATCH`

- **MAJOR:** Breaking changes.
- **MINOR:** New backward-compatible features.
- **PATCH:** Backward-compatible bug fixes.

## Author

**Flavia Ndahiro**

GitHub: https://github.com/FlaviaNdahiro

## Repository

https://github.com/FlaviaNdahiro/notes-cli
