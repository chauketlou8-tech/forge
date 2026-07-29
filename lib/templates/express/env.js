export default function createENVTemplate(orm, language, database) {
    if (language === "TypeScript") {
        if (orm === "Prisma") {
            return `import dotenv from "dotenv";
import path from "path"

dotenv.config({
    path: path.join(__dirname, "../../.env"),
});

const port = process.env.PORT || 3002;
const node_env = process.env.NODE_ENV;

if (!node_env) {
    throw new Error('Missing environment environment');
}
    
export {
    port,
    node_env,
}`
        }

        if (database === "MongoDB" || database === "Postgresql") {
            return `import dotenv from "dotenv";
import path from "path"

dotenv.config({
    path: path.join(__dirname, "../../.env"),
});

const port = process.env.PORT || 3002;
const node_env = process.env.NODE_ENV;
const db_url = process.env.DATABASE_URL;

if (!node_env) {
    throw new Error('Missing environment environment');
}

if (!db_url && node_env === "development") {
    throw new Error("Database URL missing");
}
    
export {
    port,
    node_env,
    db_url,
}`
        }

        if (database === "Mysql") {
            return `import dotenv from "dotenv";
import path from "path"

dotenv.config({
    path: path.join(__dirname, "../../.env"),
});

const port = process.env.PORT || 3002;
const db_user = process.env.DB_USER;
const db_password = process.env.DB_PASSWORD;
const database = process.env.DATABASE;
const node_env = process.env.NODE_ENV;

if (!node_env) {
    throw new Error('Missing environment environment');
}

if (!db_user && node_env === "development") {
    throw new Error('Database user is missing');
}

if (!db_password && node_env === "development") {
    throw new Error('Database password is missing');
}

if (!database && node_env === "development") {
    throw new Error('Database name is missing');
}
    
export {
    port,
    db_user as user,
    db_password as password,
    database,
    node_env,
}`
        }

        return `import dotenv from "dotenv";
import path from "path"

dotenv.config({
    path: path.join(__dirname, "../../.env"),
});

const port = process.env.PORT || 3002;
const node_env = process.env.NODE_ENV;

if (!node_env) {
    throw new Error('Missing environment environment');
}    
    
export {
    port,
    node_env,
}`
    }

    if (orm === "Prisma") {
        return `const path = require('path');
require('dotenv').config({
    path: path.join(__dirname, "../../.env")
});

const port = process.env.PORT || 3002;
const node_env = process.env.NODE_ENV;

if (!node_env) {
    throw new Error('Missing environment environment');
}
    
module.exports = {
    port,
    node_env,
}`
    }

    if (database === "MongoDB" || database === "Postgresql") {
        return `const path = require("path");
require("dotenv").config({
    path: path.join(__dirname, "../../.env"),
});


const port = process.env.PORT || 3002;
const node_env = process.env.NODE_ENV;
const db_url = process.env.DATABASE_URL;

if (!node_env) {
    throw new Error('Missing environment environment');
}

if (!db_url && node_env === "development") {
    throw new Error("Database URL missing");
}
    
module.exports = {
    port,
    node_env,
    db_url,
}`
    }

    if (database === "Mysql") {
        return `const path = require('path');
require('dotenv').config({
    path: path.join(__dirname, "../../.env")
});

const port = process.env.PORT || 3002;
const db_user = process.env.DB_USER;
const db_password = process.env.DB_PASSWORD;
const database = process.env.DATABASE;
const node_env = process.env.NODE_ENV;

if (!node_env) {
    throw new Error('Missing environment environment');
}

if (!db_user && node_env === "development") {
    throw new Error('Database user is missing');
}

if (!db_password && node_env === "development") {
    throw new Error('Database password is missing');
}

if (!database && node_env === "development") {
    throw new Error('Database name is missing');
}
    
module.exports = {
    port,
    db_user,
    db_password,
    database,
    node_env,
}`
    }

    return `import dotenv from "dotenv";
import path from "path"

dotenv.config({
    path: path.join(__dirname, "../../.env"),
});

const port = process.env.PORT || 3002;
const node_env = process.env.NODE_ENV;

if (!node_env) {
    throw new Error('Missing environment environment');
}    
    
export {
    port,
    node_env,
}`
}