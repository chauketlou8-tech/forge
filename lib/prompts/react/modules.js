import { execSync } from "child_process";

export default function moduleInstaller(language, output, styling) {
    execSync("npm install react react-dom react-router-dom axios", { cwd: output, stdio: "inherit" });

    execSync("npm install -D vite @vitejs/plugin-react eslint @eslint/js eslint-plugin-react-hooks eslint-plugin-react-refresh globals",
        {
            cwd: output,
            stdio: "inherit"
        }
    );

    if (language === "TypeScript") {
        execSync("npm install -D typescript @types/react @types/react-dom typescript-eslint",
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