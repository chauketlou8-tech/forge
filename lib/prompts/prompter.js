import inquirer from "inquirer";

export default async function prompter(projectName) {
    let pn = projectName || "";

    if (!projectName) {
        const { name } = await inquirer.prompt([
            {
                type: "input",
                name: "name",
                message: "Project name:"
            }
        ]);

        pn = name;
    }

    const answers = await inquirer.prompt([
        {
            type: "select",
            name: "language",
            message: "? Language",
            choices: ["JavaScript", "TypeScript"]
        },
        {
            type: "select",
            name: "frontend",
            message: "? Frontend",
            choices: ["React", "Vue", "HTML", "None"]
        },
        {
            type: "select",
            name: "backend",
            message: "? Backend",
            choices: ["express", "None"]
        },
        {
            type: "select",
            name: "database",
            message: "? Database",
            choices: ["Mysql", "Postgresql", "MongoDB", "None"]
        },
        {
            type: "select",
            name: "orm",
            message: "? ORM",
            choices: ["Prisma", "Mongoose", "None"]
        },
        {
            type: "select",
            name: "styling",
            message: "? Styling",
            choices: ["CSS", "Tailwind CSS", "None"]
        }
    ]);


    return {
        pn,
        answers
    }
}