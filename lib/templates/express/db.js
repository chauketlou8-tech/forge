export default function createDBTemplate(orm, database, language) {
    if (orm === "Prisma") {
        return `import { PrismaClient } from "prisma-client";
        
export default new PrismaClient();`
    }

    if (database === "Postgresql") {
        if (language === "JavaScript") {
            return `import { Pool } from 'pg';

const connectDB = (url) => {
    return new Pool({
        connectionString: url,
        host: "localhost",
    });
}

export default connectDB;`
        }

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
        if (language === "JavaScript") {
            return `import mysql from "mysql2/promise"

const connectDB = async (user, password, database) => {
    return mysql.createConnection({
        host: "localhost",
        user: user,
        password: password,
        database: database,
    });
}

export default connectDB;`
        }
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
        if (language === "JavaScript") {
            return `import mongoose from "mongoose";

const connectDB = (url) => {
    return mongoose.connect(url);
}

export default connectDB;`
        }

        return `import mongoose from "mongoose";

const connectDB = (url: string) => {
    return mongoose.connect(url);
}

export default connectDB;`
    }
}