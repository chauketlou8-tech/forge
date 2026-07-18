import fs = require("fs");
import prompter from "../prompts/prompter";

export default function scaffold(projectName: string): void {

    if (fs.existsSync(projectName)) {
        console.log(`Folder "${projectName}" already exists.`);
        process.exit(1);
    }

    // Then prompt
    prompter(projectName);

    fs.mkdirSync(projectName);
}