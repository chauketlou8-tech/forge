export default function createDBTemplate(orm, database, language) {
    if (language === "TypeScript") {
        if (orm === "Prisma") {
            return `import { PrismaClient } from "@prisma/client";
        
export default new PrismaClient();`
        }

        if (database === "Postgresql") {
            return `import { Pool } from 'pg';

const connectDB = (url: string) => {
    return new Pool({
        connectionString: url,
        host: "localhost",
    });
}

export default connectDB;`
        }

        if (database === "Mysql") {
            return `import mysql from "mysql2/promise"

const connectDB = async (user: string, password: string, database: string) => {
    return mysql.createConnection({
        host: "localhost",
        user: user,
        password: password,
        database: database,
    });
}

export default connectDB;`
        }

        if (database === "MongoDB") {
            return `import mongoose from "mongoose";

const connectDB = (url: string) => {
    return mongoose.connect(url);
}

export default connectDB;`
        }
    }

    if (orm === "Prisma") {
        return `const { PrismaClient } = require("@prisma/client");
        
export default new PrismaClient();`
    }

    if (database === "MongoDB") {
        return `const mongoose = require('mongoose');

const connectDB = (url) => {
    return mongoose.connect(url);
}

module.exports = connectDB;`
    }

    if (database === "Postgresql") {
        return `const { Pool } = require('pg');

const connectDB = (url) => {
    return new Pool({
        connectionString: url,
        host: "localhost",
    });
}

module.exports = connectDB;`
    }

    if (database === "Mysql") {
        return `const mysql = require("mysql2/promise")

const connectDB = async (user, password, database) => {
    return mysql.createConnection({
        host: "localhost",
        user: user,
        password: password,
        database: database,
    });
}

module.exports = connectDB;`
    }
}