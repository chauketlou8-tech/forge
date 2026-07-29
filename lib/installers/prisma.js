import { execSync } from "node:child_process";

export default function prismaInstaller(backendRoot, database) {
    execSync("npm install prisma@7.8.0  --save-dev", {cwd: backendRoot, stdio: "inherit"});
    execSync("npm install @prisma/client@7.8.0", {cwd: backendRoot, stdio: "inherit"});

    if (database === "Postgresql") {
        execSync("npm install @prisma/adapter-pg", {cwd: backendRoot, stdio: "inherit"});
    }

    execSync("npx prisma init", {cwd: backendRoot, stdio: "inherit"});
}