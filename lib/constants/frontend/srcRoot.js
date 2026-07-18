import path from "path";
import frontendRoot from "./frontendRoot";

export default function srcRoot(root) {
    return path.join(frontendRoot(root), "src")
}