import path from "path";
import fs from "fs";

import getBackendRoot from "../constants/backend/backendRoot.ts";
import getSrcRoot from "../constants/backend/srcRoot.ts";
import folders from "../constants/backend/folders.ts";

import installPrisma from "./prisma.js";
import installDatabase from "./database.js";

import createApp from "../templates/express/app.js";
import createServer from "../templates/express/server.js";
import createENV from "../templates/express/env.js";
import createLogger from "../templates/express/logger.js";
import createAsyncHandler from "../templates/express/asyncHandler.js";
import createErrorHandler from "../templates/express/errorHandler.js";
import createRoutes from "../templates/express/routes.js";
import createDotENV from "../templates/express/dotenv.js";
import createAppError from "../templates/express/AppError.js";
import createHelpers from "../templates/express/helpers.js";
import createTSConfig from "../templates/express/tsconfig.js";

import installModules from "../prompts/express/modules.js"

import createFile from "../utils/createFile.js";
import createDirectory from "../utils/createDirectory.js";

export default function expressInstaller(root, language, database, orm) {
    const backendRoot = getBackendRoot(root);
    const srcRoot = getSrcRoot(root);

    createDirectory(backendRoot);
    createDirectory(srcRoot);

    const ext = language === "TypeScript" ? "ts" : "js";

    // make the base files
    createFile(path.join(backendRoot, "app." + ext), createApp(language));
    createFile(path.join(backendRoot, "server." + ext), createServer(orm, database, language));
    createFile(path.join(backendRoot, ".env"), createDotENV(database));

    // make the base folders
    folders.forEach(folder => {
        createDirectory(path.join(srcRoot, folder))
    });

    createFile(path.join(backendRoot, "tsconfig.json"), createTSConfig())

    installDatabase(database, orm, srcRoot, backendRoot, ext, language, root);
    // inject the folders with files
    createFile(path.join(srcRoot, "config", "env." + ext), createENV(orm, language, database));
    createFile(path.join(srcRoot, "config", "logger." + ext), createLogger(language));
    createFile(path.join(srcRoot, "errors", "index." + ext));
    createFile(path.join(srcRoot, "errors", "AppError." + ext), createAppError(language));
    createFile(path.join(srcRoot, "middleware", "asyncHandler." + ext), createAsyncHandler(language));
    createFile(path.join(srcRoot, "middleware", "errorHandler." + ext), createErrorHandler(language));
    createFile(path.join(srcRoot, "routes", "index." + ext), createRoutes(language));
    createFile(path.join(srcRoot, "utils", "helpers." + ext), createHelpers(language));

    switch (orm) {
        case "Prisma":
            installPrisma(backendRoot, database);
            break;

        case "Mongoose":
            if (!fs.existsSync(path.join(srcRoot, "models"))) {
                createDirectory(path.join(srcRoot, "models"));
            }
            break
    }

    installModules(language, backendRoot, srcRoot);
}