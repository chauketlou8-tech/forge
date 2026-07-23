import path from "path";

import getSrcRoot from "../constants/frontend/srcRoot.ts";
import getFrontendRoot from "../constants/frontend/frontendRoot.ts";

import createAppRoutes from "../templates/react/AppRoutes.js";
import createHome from "../templates/react/Home.js";
import createLayout from "../templates/react/Layout.js";
import createApp from "../templates/react/App.js";
import createViteConfig from "../templates/react/viteConfig.js";
import createMain from "../templates/react/main.js";
import createESLintConfig from "../templates/react/eslintConfig.js";
import createHTML from "../templates/react/html.js";
import createPackage from "../templates/react/package.js";
import createTSConfigNode from "../templates/react/tsConfigNode.js";
import createTSConfig from "../templates/react/tsConfig.js";
import createTSConfigApp from "../templates/react/tsConfigApp.js";
import createStyling from "../templates/react/style.js";

import installModules from "../prompts/react/modules.js"

import createDirectory from "../utils/createDirectory.js";
import createFile from "../utils/createFile.js";

import folders from "../constants/frontend/folders.ts";

export default async function reactInstaller(root, language, styling, backend, pn) {
    const ext = language === "TypeScript" ? "tsx" : "jsx";
    const configExt = language === "TypeScript" ? "ts" : "js";

    const output = backend === "None" ? root : getFrontendRoot(root);

    createDirectory(output);

    const srcRoot = getSrcRoot(output);
    createDirectory(srcRoot);

    // content
    const appRoutesContent = createAppRoutes();
    const homeContent = createHome(styling);
    const layout = createLayout(language);
    const appContent = createApp(language);
    const viteConfigContent = createViteConfig(styling);
    const mainContent = createMain(language);

    // create the base files and directories for react
    createFile(path.join(output, "eslint.config." + configExt), createESLintConfig(language));
    createFile(path.join(output, "index.html"), createHTML(pn, language));
    createFile(path.join(output, "package.json"), createPackage(path.basename(output), pn, language));
    createFile(path.join(output, "vite.config." + configExt), viteConfigContent);

    createFile(path.join(srcRoot, "App." + ext), appContent, "utf8");
    createFile(path.join(srcRoot, "main." + ext), mainContent, "utf8");
    createFile(path.join(srcRoot, "index.css"), createStyling(styling));

    createDirectory(path.join(srcRoot, "assets"))

    if (language === "TypeScript") {
        createFile(path.join(output, "tsconfig.app.json"), createTSConfigApp());
        createFile(path.join(output, "tsconfig.json"), createTSConfig());
        createFile(path.join(output, "tsconfig.node.json"), createTSConfigNode());
    }

    // create the frontend folders
    folders.forEach(folder =>
        createDirectory(path.join(srcRoot, folder))
    );

    // inject them with files
    createFile(path.join(srcRoot, "routes", "AppRoutes." + ext), appRoutesContent)

    createDirectory(path.join(srcRoot, "pages", "Home"));
    createFile(path.join(srcRoot, "pages", "Home", "Home." + ext), homeContent);
    createFile(path.join(srcRoot, "pages", "Home", "index." + ext), "export { default } from \"./Home\"")

    createDirectory(path.join(srcRoot, "components", "layout"));
    createFile(path.join(srcRoot, "components", "layout", "PageLayout." + ext), layout);

    // install the modules
    installModules(language, output, styling);
}