export default function createTypeScriptLayoutTemplate(language) {
    if (language === "TypeScript") {
        return `
        import type { ReactNode } from "react";
                
        export default function PageLayout({ children }: { children: ReactNode }) {
            return (
                <div>
                    <main>{children}</main>
                </div>
            )
        }
        `
    }

    return `       
    export default function PageLayout({ children }) {
        return (
            <div>
                <main>{children}</main>
            </div>
        )
    }
    `
}