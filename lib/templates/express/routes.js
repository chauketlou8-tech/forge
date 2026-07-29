export default function createRoutesTemplate(language) {
    if (language === "TypeScript") {
        return `//app logic for the routes

import { Router } from "express";

const router = Router();


export default router;`
    }

    return `//app logic for the routes

const { Router } = require("express");

const router = Router();


module.exports = router;`
}