export default function createHTMLTemplate(pn, language) {
    const ext = language === "TypeScript" ? "tsx" : "jsx";
    return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${pn}</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="src/main.${ext}"></script>
  </body>
</html>`
}