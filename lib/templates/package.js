export default function createPackageTemplate(pn, backend, frontend) {
    if (backend !== "None" && frontend !== "None") {
        return `{
  "name": "${pn}",
  "version": "1.0.0",
  "scripts": {
    "backend": "npm run dev --prefix backend",
    "frontend": "npm run dev --prefix frontend",
    "dev": "concurrently \\"npm run backend\\" \\"npm run frontend\\""
  },
  "devDependencies": {
    "concurrently": "^9.2.1"
  },
  "keywords": [],
  "author": "",
  "license": "MIT",
  "description": ""
}`
    }

    if (backend !== "None" && frontend === "None") {
        return `{
  "name": "${pn}",
  "version": "1.0.0",
  "scripts": {
    "backend": "npm run dev --prefix backend",
  },
  "keywords": [],
  "author": "",
  "license": "MIT",
  "description": ""
}`
    }

    return `{
  "name": "${pn}",
  "version": "1.0.0",
  "keywords": [],
  "author": "",
  "license": "MIT",
  "description": ""
}`
}