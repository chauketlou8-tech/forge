# Forge

Forge is a modular command-line interface (CLI) for scaffolding modern applications and generating boilerplate code.

It automates repetitive setup tasks such as creating project structures, configuring frameworks, installing dependencies, and generating common files, allowing developers to focus on building software instead of configuring it.

Forge is designed to be fast, extensible, and framework-agnostic, making it suitable for both small personal projects and large-scale applications.

---

# Features

## Current

- Interactive project setup
- Project scaffolding
- Configurable project templates
- Automatic folder generation
- Component generation
- Page generation
- Route generation
- Middleware generation
- Validation generation
- Database and ORM/ODM templates
- Automatic README generation
- Environment file generation (`.env`)
- Plugin system

## Planned

- Controller generation
- Service generation
- Authentication templates
- License generation
- Docker support
- CI/CD templates
- Git repository creation
- GitHub repository integration
- Vercel deployment integration
- Railway deployment integration
- Render deployment integration
- Custom template support
- Configuration file (`forge.config.*`)

---

# Supported Technologies

Forge is designed to support a wide range of modern development tools.

## Languages

- JavaScript
- TypeScript

## Frontend

- React
- Vue
- HTML

## Backend

- Express

## Databases

- PostgreSQL
- MySQL
- MongoDB

## ORM / ODM

- Prisma
- Mongoose

## Styling

- CSS
- Tailwind CSS

---

# Installation

Install Forge globally:

```bash
npm install -g forgex-kit
```

Or install locally:

```bash
npm install forgex-kit
```

For development:

```bash
npm run dev
```

For production:

```bash
npm start
```

---

# Usage

Create a new project.

```bash
forge create
```

or

```bash
forge create my-app
```

Forge will guide you through an interactive setup process where you can choose:

- Programming language
- Frontend framework
- Backend framework
- Database
- ORM/ODM
- Styling solution
- Additional project options

---

# Example

```bash
forge create my-app

? Language: TypeScript
? Frontend: React
? Backend: Express
? Database: PostgreSQL
? ORM: Prisma
? Styling: Tailwind CSS

✔ Creating project...
✔ Installing dependencies...
✔ Generating project structure...
✔ Done!
```

---

# Project Structure

```text
forge/
│
├── bin/
├── src/
│   ├── prompts/
│   ├── constants/
│   ├── generators/
│   ├── installers/
│   ├── templates/
│   ├── utils/
│   ├── cli.js
│   └── index.ts
│
├── tests/
├── docs/
│
├── package.json
├── tsconfig.json
├── .gitignore
├── LICENSE
└── README.md
```

---

# Goals

Forge aims to:

- Reduce repetitive project setup
- Standardize project structures
- Improve developer productivity
- Generate clean starter code
- Support multiple frameworks and technologies
- Remain modular and easily extensible through plugins

---

# Technology Stack

- Node.js
- TypeScript
- JavaScript
- Inquirer
- npm

---

# Contributing

Contributions are welcome.

If you'd like to contribute, feel free to open an issue or submit a pull request.

---

# License

This project is licensed under the MIT License.

---

# Author

**Chauke Tlou Elvis**