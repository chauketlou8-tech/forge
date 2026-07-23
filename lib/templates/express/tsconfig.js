export default function createTSConfigTemplate() {
    return `{
  "compilerOptions": {
    "target": "ES2020",
    "module": "CommonJS",
    "esModuleInterop": true,
    "moduleResolution": "node",
    "strict": true,
    "types": ["node"]
  }
}`
}