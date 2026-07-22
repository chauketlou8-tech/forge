export default function createHomeTemplate(styling) {
    if (styling === "Tailwind CSS") {
        return `export default function Home() {
      return (
        <main className="flex flex-col items-center justify-center min-h-screen bg-gray-50 bg-black text-white">
          <h1 className="text-4xl font-bold text-blue-600 mb-4">Welcome Home</h1>
          <p className="text-lg text-gray-700">
            This is your starter Home page created by Forge. Customize it to fit your app.
          </p>
        </main>
      );
    }`;
    }

    if (styling === "CSS") {
        return `import "./Home.css";

    export default function Home() {
      return (
        <main className="home-container">
          <h1 className="home-title">Welcome Home</h1>
          <p className="home-subtitle">
            This is your starter Home page created by Forge. Customize it to fit your app.
          </p>
        </main>
      );
    }`;
    }
}
