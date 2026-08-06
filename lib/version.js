import fs from "fs";

const version = fs.readFileSync(new URL("../FORGE_version", import.meta.url), "utf8").trim();

export default version;