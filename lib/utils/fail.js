import { rmSync } from "fs";

export default function fail(message, root) {
    console.error(message);
    rmSync(root, { recursive: true, force: true });
    process.exit(1);
}