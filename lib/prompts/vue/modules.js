import { execSync } from "child_process";

export default function moduleInstaller(language, output, styling) {
    execSync("npm install vue axios vue-router", { cwd: output, stdio: "inherit" });

    execSync("npm install -D vite @vitejs/plugin-vue",
        {
            cwd: output,
            stdio: "inherit"
        }
    );

    if (language === "TypeScript") {
        execSync("npm install -D typescript @types/node @vitejs/plugin-vue @vue/tsconfig vue-tsc",
            {
                cwd: output,
                stdio: "inherit"
            }
        );
    }

    if (styling === "Tailwind CSS") {
        execSync("npm install tailwindcss @tailwindcss/vite", {cwd: output, stdio: "inherit"});
    }
}