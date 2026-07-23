export default function createAsyncHandlerTemplate(language) {
    if (language === "TypeScript") {
        return `import type { req, res, next } from "../types/express"

//@ts-ignore
const asyncHandler = (fn) => {
    return async (req: req, res: res, next: next) => {
        try {
            await fn(req, res, next);
        }
        catch (error) {
            next(error);
        }
    }
}

export default asyncHandler;`
    }

    return `const asyncHandler = (fn) => {
    return async () => {
        try {
            await fn(req, res, next);
        }
        catch (error) {
            next(error);
        }
    }
}

export default asyncHandler;`
}