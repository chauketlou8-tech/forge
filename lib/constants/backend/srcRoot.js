import { join } from "path";
import backendRoot from "./backendRoot.js"

export default function srcRoot(root) {
    return join(backendRoot(root), "src");
}