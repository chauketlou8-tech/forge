import path from "path";
import frontendRoot from "./frontendRoot.js";

export default function srcRoot(root) {
    return path.join(frontendRoot(root), "src")
}