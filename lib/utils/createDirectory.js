import { mkdirSync } from "fs";

export default function createDirectory(path) {
    return mkdirSync(path, { recursive: true });
}