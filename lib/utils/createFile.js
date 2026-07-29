import { writeFileSync } from "fs";

export default function createFile(path, data = "", options) {
    return writeFileSync(path, data, options);
}