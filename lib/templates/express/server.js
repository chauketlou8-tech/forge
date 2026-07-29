export default function createServerTemplate(orm, database, language) {
    if (language === "JavaScript") {
        if (orm === "Prisma") {
            return`const app = require("./app");
const { port } = require("./src/config/env.js");
const logger = require("./src/config/logger.js");

class Server {
    async start() {
        app.listen(port, () => {
            logger.info(\`Server listening on port \${port}...\`);
        });
    }
}

const server = new Server();
void server.start();`
        }

        if (database === "Mysql") {
            return `const app = require("./app");
const connectDB = require("./src/config/db");
const { port, password, user, database } = require("./src/config/env");
const logger = require("./src/config/logger");

class Server {
    async start() {
        try {
            await connectDB(user, password, database);
            logger.info("Database Connected");
    
            app.listen(port, () => {
                logger.info(\`Server listening on port \${port}...\`);
            });
        }
        catch (error) {
            logger.error("an error occurred while starting server", { error });
            process.exit(1);
        }
    }
}

const server = new Server();
void server.start();`
        }

        if (database === "MongoDB") {
            return `const app = require("./app");
const { db_url, port } = require("./src/config/env");
const logger = require("./src/config/logger");
const connectDB = require("./src/config/db");
const { MongoServerError } = require("mongodb");

class Server {
    async start() {
        try {
            await connectDB(db_url);

            logger.info("Connected to database");

            app.listen(port, () => {
                logger.info(\`Server started on port \${port}\`);
            });

        } catch (err) {
            if (err instanceof MongoServerError) {
                return logger.error("Error due to invalid credentials, config the database url in the env file.")
            }
            logger.error(\`Error connecting to DB: \${err}\`);
            process.exit(1);
        }
    }
}

const server = new Server();
void server.start();`
        }

        if (database === "None") {
            return `import app from "./app";
import { port } from "./src/config/env";
import { logger } from "./src/config/logger";

class Server {
    async start() {
        try {
            app.listen(port, () => {
                logger.info(\`Server started on port \${port}\`);
            });

        } catch (err) {
            logger.error(\`Error connecting to DB: \${err}\`);
            process.exit(1);
        }
    }
}

const server = new Server();
void server.start();`
        }

        return `const app = require("./app");
const { db_url, port } = require("./src/config/env");
const logger = require("./src/config/logger");
const connectDB = require("./src/config/db");

class Server {
    async start() {
        try {
            await connectDB(db_url);

            logger.info("Connected to database");

            app.listen(port, () => {
                logger.info(\`Server started on port \${port}\`);
            });

        } catch (err) {
            logger.error(\`Error connecting to DB: \${err}\`);
            process.exit(1);
        }
    }
}

const server = new Server();
void server.start();`
    }

    if (orm === "Prisma") {
        return`import app from "./app";
import { port } from "./src/config/env";
import { logger } from "./src/config/logger";

class Server {
    public async start() {
        app.listen(port, () => {
            logger.info(\`Server listening on port \${port}...\`);
        });
    }
}

const server = new Server();
void server.start();`
    }

    if (database === "Mysql") {
        return `import app from "./app";
import connectDB from "./src/config/db";
import { port, password, user, database } from "./src/config/env";
import { logger } from "./src/config/logger";

class Server {
    public async start() {
        try {
            await connectDB(user, password, database);
            logger.info("Database Connected");
    
            app.listen(port, () => {
                logger.info(\`Server listening on port \${port}...\`);
            });
        }
        catch (error) {
            logger.error("an error occurred while starting server", { error });
            process.exit(1);
        }
    }
}

const server = new Server();
void server.start();`
    }

    if (database === "None") {
        return `import app from "./app";
import { port } from "./src/config/env";
import { logger } from "./src/config/logger";

class Server {
    public async start() {
        try {
            app.listen(port, () => {
                logger.info(\`Server started on port \${port}\`);
            });

        } catch (err) {
            logger.error(\`Error connecting to DB: \${err}\`);
            process.exit(1);
        }
    }
}

const server = new Server();
void server.start();`
    }

    if (database === "MongoDB") {
        return `import app from "./app";
import { db_url, port } from "./src/config/env";
import { logger } from "./src/config/logger";
import connectDB from "./src/config/db";
import { MongoServerError } from "mongodb"

class Server {
    public async start() {
        try {
            await connectDB(db_url!);

            logger.info("Connected to database");

            app.listen(port, () => {
                logger.info(\`Server started on port \${port}\`);
            });

        } catch (err) {
            if (err instanceof MongoServerError) {
                return logger.error("Error due to invalid credentials, config the database url in the env file.")
            }
            logger.error(\`Error connecting to DB: \${err}\`);
            process.exit(1);
        }
    }
}

const server = new Server();
void server.start();`
    }

    return `import app from "./app";
import { db_url, port } from "./src/config/env";
import { logger } from "./src/config/logger";
import connectDB from "./src/config/db";

class Server {
    public async start() {
        try {
            connectDB(db_url!);

            logger.info("Connected to database");

            app.listen(port, () => {
                logger.info(\`Server started on port \${port}\`);
            });

        } catch (err) {
            logger.error(\`Error connecting to DB: \${err}\`);
            process.exit(1);
        }
    }
}

const server = new Server();
void server.start();`
}