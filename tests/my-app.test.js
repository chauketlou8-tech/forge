import fs from "fs";
import path from "path";
import { execSync } from "child_process";
import scaffold from "../lib/generators/scaffolder.js";

// mock dependencies
jest.mock("fs");
jest.mock("child_process");
jest.mock("../prompts/prompter.js", () => ({
    __esModule: true,
    default: jest.fn(() => Promise.resolve({
        pn: "TestProject",
        answers: {
            language: "JavaScript",
            frontend: "React",
            backend: "express",
            database: "None",
            orm: "None",
            styling: "CSS"
        }
    }))
}));

jest.mock("../utils/createDirectory.js", () => ({
    __esModule: true,
    default: jest.fn()
}));

jest.mock("../utils/createFile.js", () => ({
    __esModule: true,
    default: jest.fn()
}));

jest.mock("../installers/react.js", () => ({
    __esModule: true,
    default: jest.fn()
}));

jest.mock("../installers/express.js", () => ({
    __esModule: true,
    default: jest.fn()
}));

test("scaffold creates project structure", async () => {
    fs.existsSync.mockReturnValue(false); // pretend folder doesn't exist
    path.resolve = jest.fn(() => "/fake/path");

    await scaffold("TestProject");

    expect(fs.existsSync).toHaveBeenCalled();
    expect(execSync).toHaveBeenCalledWith("npm install");
});
