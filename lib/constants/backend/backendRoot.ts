import { join } from "path";

export default function backendRoot(root: string) {
    return join(root, "backend");
}