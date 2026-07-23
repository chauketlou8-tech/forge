import { rmSync } from "fs";

export default function fail(message: string, root: string) {
    console.error(message);
    rmSync(root, { recursive: true, force: true });
    process.exit(1);
}