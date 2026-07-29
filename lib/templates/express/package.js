export default function createPackageTemplate(language) {
    if (language === "TypeScript") {
        return `{
  "name": "backend",
  "version": "1.0.0",
  "main": "server.ts",
  "scripts": {
    "dev": "nodemon --exec tsx server.ts",
    "start": "nodemon --exec tsx server.ts"
  },
  "keywords": [],
  "author": "",
  "license": "MIT",
  "description": ""
}`
    }

    return `{
  "name": "backend",
  "version": "1.0.0",
  "type": "commonjs",
  "main": "server.js",
  "scripts": {
    "dev": "nodemon server.js",
    "start": "nodemon server.js"
  },
  "keywords": [],
  "author": "",
  "license": "MIT",
  "description": ""
}
`
}