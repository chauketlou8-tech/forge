import { join } from "path";
import backendRoot from "./backendRoot"

export default function srcRoot(root) {
    return join(backendRoot(root), "src");
}