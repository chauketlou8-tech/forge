import { join } from "path";
import backendRoot from "./backendRoot"

export default function srcRoot(root: string) {
    return join(backendRoot(root), "src");
}