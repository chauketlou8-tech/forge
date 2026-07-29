export default function createDotENVTemplate(database, orm) {
    if (orm === "Prisma") {
        return `PORT=3002
NODE_ENV="development"`
    }
    if (database === "Mysql") {
        return `PORT=3002
DB_USER="root"
# change to your own database details
DATABASE="databaseName"
DB_PASSWORD="password"
NODE_ENV="development"`
    }

    if (database === "Postgresql") {
        return `PORT=3002
# change to your own database details
DATABASE_URL="postgresql://postgres:password@localhost:serverPort/databaseName"
NODE_ENV="development"`
    }

    if (database === "MongoDB") {
        return `PORT=3002
# change to your own database details
DATABASE_URL="mongodb+srv://user:password@cluster0.h6kymkq.mongodb.net/databaseName?retryWrites=true&w=majority"
NODE_ENV="development"
`
    }
    return `PORT=3002
NODE_ENV="development"`
}