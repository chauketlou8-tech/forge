import inquirer from "inquirer";

export default async function terminatePrompter() {
    const { terminate } = await inquirer.prompt([
        {
            type: "input",
            name: "terminate",
            message: "Terminate operation (Y/N)?"
        }
    ]);

    return terminate;
}