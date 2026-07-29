import path from "path";

import getSrcRoot from "../constants/frontend/srcRoot.ts";
import getFrontendRoot from "../constants/frontend/frontendRoot.ts";

import createFile from "../utils/createFile.js";
import createDirectory from "../utils/createDirectory.js";

import createApp from "../templates/vue/App.js";
import createViteConfigTemplate from "../templates/vue/viteConfig.js";
import createForge from "../templates/vue/Forge.vue.js";
import createRouter from "../templates/vue/router.js";
import createHomeView from "../templates/vue/HomeView.js";
import createMain from "../templates/vue/main.js";
import createTSConfigApp from "../templates/vue/tsConfigApp.js";
import createTSConfig from "../templates/vue/tsConfig.js";
import createTSConfigNode from "../templates/vue/tsConfigNode.js";
import createHTML from "../templates/vue/html.js";
import createStyling from "../templates/vue/style.js";
import createPackage from "../templates/vue/package.js";

import installModules from "../prompts/vue/modules.js";


export default function vueInstaller(language, backend, pn, root, styling) {
    const ext = language === "TypeScript" ? "ts" : "js";

    const output = backend === "None" ? root : getFrontendRoot(root);

    createDirectory(output);

    const srcRoot = getSrcRoot(output);
    createDirectory(srcRoot);

    const appContent = createApp();
    const viteConfigContent = createViteConfigTemplate(styling);
    const forgeContent = createForge(styling);
    const routerContent = createRouter();
    const homeViewContent = createHomeView(styling);
    const mainContent = createMain();

    // create the base files and directories for vue
    createFile(path.join(output, "index.html"), createHTML(pn, language));
    createFile(path.join(srcRoot, "index.css"), createStyling(styling));
    createFile(path.join(output, "package.json"), createPackage(path.basename(output), pn, language));

    createFile(path.join(srcRoot, "App.vue"), appContent);
    createFile(path.join(srcRoot, "main." + ext), mainContent);

    createDirectory(path.join(srcRoot, "router"));
    createDirectory(path.join(srcRoot, "views"));
    createDirectory(path.join(srcRoot, "components"));

    createFile(path.join(srcRoot, "router", "index." + ext), routerContent);
    createFile(path.join(srcRoot, "views", "HomeView.vue"), homeViewContent);
    createFile(path.join(srcRoot, "components", "Forge.vue"), forgeContent);

    createFile(path.join(output, "vite.config." + ext), viteConfigContent);

    if (language === "TypeScript") {
        createFile(path.join(output, "tsconfig.app.json"), createTSConfigApp());
        createFile(path.join(output, "tsconfig.json"), createTSConfig());
        createFile(path.join(output, "tsconfig.node.json"), createTSConfigNode());
    }

    // install the modules
    installModules(language, output, styling);
}