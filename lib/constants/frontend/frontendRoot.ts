import { join } from "path";

export default function frontendRoot(root: string) {
    return join(root, "frontend");
}