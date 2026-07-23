import { writeFileSync } from "fs";

export default function createFile(path: string, data?: string, options?: any) {
    return writeFileSync(path, data ?? "", options ?? "");
}