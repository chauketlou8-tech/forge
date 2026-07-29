export default function createAppTemplate(language) {
    if (language === "TypeScript") {
        return `//main app logic

import express from "express";
import errorHandler from "./src/middleware/errorHandler";
import routes from "./src/routes";

const app = express();

//middleware
app.use(express.json());

//routes
app.use("/api/v1", routes);

//error handler
app.use(errorHandler);

export default app;`
    }
    return `//main app logic

const express = require("express");
const errorHandler = require("./src/middleware/errorHandler.js")
const routes = require("./src/routes/index.js");

const app = express();

//middleware
app.use(express.json());

//routes
app.use("/api/v1", routes);

//error handler
app.use(errorHandler);

module.exports = app;`
}