import path from "path";
import fs from "fs";
import { execSync } from "child_process";

import prompter from "../prompts/prompter.js";

import installReact from "../installers/react.js";
import installHTML from "../installers/html.js";
import installVue from "../installers/vue.js";

import installExpress from "../installers/express.js";

import createReadMe from "../templates/README.js";
import createGitIgnore from "../templates/.gitIgnore.js";
import createTSConfig from "../templates/express/tsconfig.js";

import createDirectory from "../utils/createDirectory.js";
import createFile from "../utils/createFile.js";
import createPackage from "../templates/package.js";

export default async function scaffold(projectName) {
    // prompt the user and get the answers
    const { pn, answers} = await prompter(projectName);

    try {
        //root folder
        const root = path.resolve(pn);

        if (fs.existsSync(root)) {
            console.log(`Folder "${pn}" already exists.`);
            process.exit(1);
        }

        // create the project
        createDirectory(root);

        const { language, frontend, backend, database, orm, styling } = answers;

        // add standard root files
        createFile(path.join(root, ".gitignore"), createGitIgnore(), "utf8");
        createFile(path.join(root, "README.md"), createReadMe(pn, language, frontend, backend, database, orm, styling), "utf8");
        createFile(path.join(root, "LICENSE"));
        createFile(path.join(root,"package.json"), createPackage(path.basename(pn), backend, frontend), "utf8");

        if (language === "TypeScript") {
            createFile(path.join(root, "tsconfig.json"), createTSConfig(), "utf8");
        }

        switch (frontend) {
            case "React":
                await installReact(root, language, styling, backend, pn);
                break;

            case "HTML":
                await installHTML(root, pn, language, backend, styling);
                break

            case "Vue":
                installVue(language, backend, pn, root, styling);
                break;

            default:
                return null;
        }

        switch (backend) {
            case "express":
                installExpress(root, language, database, orm);
                break;

            case "None":
                return null;
        }

        execSync("npm install");
    }

    catch (err){
        const root = path.resolve(pn);
        fs.rmSync(root, { recursive: true, force: true });
        console.log("process terminated");
        console.error(err.message);
        throw err;
        //process.exit(1);
    }
}