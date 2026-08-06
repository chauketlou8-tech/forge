/**
 * this is the entry point for the command line interface (CLI)
 * it handles the commands from the terminal e.g. forge create <project-name>
 **/

import scaffold from "./generators/scaffolder.js";
import { ExitPromptError } from "@inquirer/core";
import version from "./version.js";

const [action, ...args] = process.argv.slice(2);

try {
    switch (action) {
        case "create":
            const projectName = args[0];
            await scaffold(projectName);
            break;

        case "version":
            console.log(`Forge@${version}`);
            break;

        case "-v":
            console.log(`Forge@${version}`);
            break;

        case "--version":
            console.log(`Forge@${version}`);
            break;

        case "help":
            showHelp();
            break;

        case "--help":
            showHelp();
            break;

        default:
            console.log(`Unknown command: ${action}`);
            console.log(`Run 'forge --help' for usage information.`);
    }
} catch (err) {

    if (err instanceof ExitPromptError) {
        console.log("\nOperation cancelled.");
        process.exit(0);
    }

    throw err;
}

function showHelp() {
    console.log(`
Forge CLI v${version}

Usage:
  forge <command> [options]

Commands:
  create <project-name>    Create a new project with interactive prompts
  version                  Display the current version
  help                     Show this help message

Options:
  -v, --version            Display the current version
  help, --help               Show this help message

Examples:
  forge create my-app      Create a new project called 'my-app'
  forge --version          Check the installed version
  forge --help             Show available commands
`);
}