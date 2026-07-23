import { join } from "path";

export default function srcRoot(output: string) {
    return join(output, "src");
}