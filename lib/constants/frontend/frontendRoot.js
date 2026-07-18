import path from "node:path";

export default function frontendRoot(root) {
    return path.join(root, "frontend");
}