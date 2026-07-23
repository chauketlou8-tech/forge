/**
 * this is the entry point for the command line interface (CLI)
 * it handles the commands from the terminal e.g. forge create <project-name>
 **/

import scaffold from "./generators/scaffolder.js";
import { ExitPromptError } from "@inquirer/core";
import terminatePrompter from "./prompts/terminatePrompt.js";

const [action, ...args] = process.argv.slice(2);

try {
    switch (action) {
        case "create": {
            const projectName = args[0];
            await scaffold(projectName);
            break;
        }

        default:
            console.log("Unknown command");
    }
} catch (err) {
    const answer = await terminatePrompter();

    if (err instanceof ExitPromptError) {
        if (answer.toLowerCase() === "y") {
            console.log("\nOperation cancelled.");
            process.exit(0);
        }
    }

    process.exit(0);
}
