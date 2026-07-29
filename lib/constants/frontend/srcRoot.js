import { join } from "path";

export default function srcRoot(output) {
    return join(output, "src");
}