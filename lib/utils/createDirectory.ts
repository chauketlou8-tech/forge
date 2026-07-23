import { mkdirSync } from "fs";

export default function createDirectory(path: string) {
    return mkdirSync(path, { recursive: true });
}