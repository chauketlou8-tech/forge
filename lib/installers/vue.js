import { execSync } from "node:child_process";
import path from "path";
import fs from "fs";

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

export default function vueInstaller(language, backend, pn, root, styling) {
    const template = language === "TypeScript" ? "vue-ts" : "vue";
    const project = backend === "None" ? root : "frontend";
    const ext = language === "TypeScript" ? "ts" : "js";

    execSync(`npm create vite@latest ${project} -- --template ${template}`, { stdio: "inherit" });

    const srcRoot = getSrcRoot(root);
    const frontendRoot = getFrontendRoot(root);

    const output = backend === "None" ? root : frontendRoot;

    const appContent = createApp();
    const viteConfigContent = createViteConfigTemplate();
    const forgeContent = createForge();
    const routerContent = createRouter();
    const homeViewContent = createHomeView();
    const mainContent = createMain();

    execSync("npm install axios vue-router", {cwd: output, stdio: "inherit"});

    createFile(path.join(srcRoot, "App.vue"), appContent);
    createFile(path.join(srcRoot, "main." + ext), mainContent);

    fs.unlinkSync(path.join(srcRoot, "components", "HelloWorld.vue"));
    createFile(path.join(srcRoot, "components", "Forge.vue"), forgeContent);

    createDirectory(path.join(srcRoot, "router"));
    createDirectory(path.join(srcRoot, "views"));

    createFile(path.join(srcRoot, "router", "index." + ext), routerContent);
    createFile(path.join(srcRoot, "views", "HomeView.vue"), homeViewContent);

    if (styling === "Tailwind CSS") {
        execSync("npm install tailwindcss @tailwindcss/vite", {cwd: output, stdio: "inherit"});
        createFile(path.join(srcRoot, "style.css"), "@import \"tailwindcss\";")
        createFile(path.join(output, "vite.config." + ext), viteConfigContent)
    }

    execSync("npm install", {cwd: output, stdio: "inherit"});
}