export default function createAppErrorTemplate(language) {
    if (language === "TypeScript") {
        return `export default class AppError extends Error {
    public statusCode: number;

    constructor(message: string, statusCode: number) {
        super(message);
        this.statusCode = statusCode;

        Object.setPrototypeOf(this, AppError.prototype);
    }
}`
    }

    return `export default class AppError extends Error {
    constructor(message, statusCode) {
        super(message);
        this.statusCode = statusCode;
        
        Object.setPrototypeOf(this, AppError.prototype);
    }
}
    `
}