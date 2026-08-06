/**
 * this is the entry point for the command line interface (CLI)
 * it handles the commands from the terminal e.g. forge create <project-name>
 **/

import scaffold from "./generators/scaffolder.js";
import { ExitPromptError } from "@inquirer/core";
import version from "./version";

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

        default:
            console.log("Unknown command");
    }
} catch (err) {

    if (err instanceof ExitPromptError) {
        console.log("\nOperation cancelled.");
        process.exit(0);
    }


    throw err;
}
