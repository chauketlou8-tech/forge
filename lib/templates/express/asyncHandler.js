export default function createAsyncHandlerTemplate(language) {
    if (language === "TypeScript") {
        return `import type { req, res, next } from "../types/express"

//@ts-ignore
const asyncHandler = (fn) => {
    return async (req: req, res: res, next: next) => {
        try {
            await fn(req: req, res: res, next: next);
        }
        catch (error) {
            next(error);
        }
    }
}

export default asyncHandler;`
    }

    return `const asyncHandler = (fn) => {
    return async (req, res, next) => {
        try {
            await fn();
        }
        catch (error) {
            next(error);
        }
    }
}

module.exports = asyncHandler;`
}