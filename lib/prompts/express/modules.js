import { execSync } from "child_process";
import path from "path";

import createFile from "../../utils/createFile.js";
import createDirectory from "../../utils/createDirectory.js";
import createExpressTypes from "../../templates/express/expressType.js";
import createPackage from "../../templates/express/package.js";

export default function moduleInstaller(language, backendRoot, srcRoot, database) {

    const expressTypesContent = createExpressTypes();
    const packageContent = createPackage(language);

    createFile(path.join(backendRoot,"package.json"), packageContent);
    execSync("npm install express dotenv cors winston uuid bcryptjs", {cwd: backendRoot, stdio: "inherit"});
    execSync("npm install -D nodemon", {cwd: backendRoot, stdio: "inherit"});
    execSync("npm install", {cwd: backendRoot, stdio: "inherit"});

    // install additional modules for typeScript
    if (language === "TypeScript") {
        execSync("npm install -D typescript tsx @types/node", {cwd: backendRoot, stdio: "inherit"});
        execSync("npm i --save-dev @types/express", {cwd: backendRoot, stdio: "inherit"});
        createDirectory(path.join(srcRoot, "types"));
        createFile(path.join(srcRoot, "types", "express.ts"), expressTypesContent);

        if (database === "Postgresql") {
            execSync("npm install -D @types/pg", {cwd: backendRoot, stdio: "inherit"});
        }
    }
}