/**
 * this is the entry point for the command line interface (CLI)
 * it handles the commands from the terminal e.g. forge create <project-name>
 **/

import scaffold from "./generators/scaffolder.js";

const [action, ...args] = process.argv.slice(2);

console.log(process.argv);

switch (action) {
    case "create": {
        const projectName = args[0];
        await scaffold(projectName);
        break;
    }
    default:
        console.log("Unknown command");
}
