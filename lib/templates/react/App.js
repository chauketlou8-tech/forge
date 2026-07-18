export default function createAppTemplate(language) {
    if (language === "TypeScript") {
        return `
        import AppRoutes from "./routes/AppRoutes.tsx";
    
        function App() {
    
            return (
                <AppRoutes />
            )
        }
    
        export default App;
        `
    }

    return `
    import AppRoutes from "./routes/AppRoutes.jsx";
    
    function App() {

        return (
            <AppRoutes />
        )
    }
    
    export default App;
    `
}