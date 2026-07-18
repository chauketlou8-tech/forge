const inquirer = require("inquirer");

export default async function prompter(projectName) {
    let pn = projectName || "";

    if (!projectName) {
        const { projectName: name } = await inquirer.prompt([
            {
                type: "input",
                name: "projectName",
                message: "Project name:"
            }
        ]);

        pn = name;
    }

    const answers = await inquirer.prompt([
        {
            type: "list",
            name: "Language",
            message: "? Language",
            choices: ["JavaScript", "TypeScript"]
        },
        {
            type: "list",
            name: "Frontend",
            message: "? Frontend",
            choices: ["React", "Vite", "Angular", "None"]
        },
        {
            type: "list",
            name: "Backend",
            message: "? Backend",
            choices: ["express", "Rails", "FastApi", "None"]
        },
        {
            type: "list",
            name: "Database",
            message: "? Database",
            choices: ["Mysql", "Postgresql", "MongoDB", "None"]
        },
        {
            type: "list",
            name: "ORM",
            message: "? ORM",
            choices: ["Prisma", "Mongoose", "None"]
        },
        {
            type: "list",
            name: "styling",
            message: "? Styling",
            choices: ["CSS", "Tailwind CSS", "None"]
        }
    ]);

    return {
        projectName: pn,
        answers
    }
}