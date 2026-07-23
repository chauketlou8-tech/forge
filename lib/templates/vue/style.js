export default function createStylingTemplate(styling) {
    if (styling === "CSS") {
        return `* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

.forge-wrapper {
    min-height: 100vh;
    background: #0d1117;
    position: relative;
    overflow: hidden;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', sans-serif;
}

.forge-bg {
    position: absolute;
    top: -50%;
    left: -50%;
    width: 200%;
    height: 200%;
    background: 
        radial-gradient(circle at 30% 40%, rgba(31, 111, 235, 0.08) 0%, transparent 50%),
        radial-gradient(circle at 70% 60%, rgba(88, 166, 255, 0.05) 0%, transparent 50%);
    animation: rotateBg 40s linear infinite;
    pointer-events: none;
}

@keyframes rotateBg {
    0% {
        transform: rotate(0deg);
    }
    100% {
        transform: rotate(360deg);
    }
}

.forge-container {
    position: relative;
    z-index: 1;
    max-width: 1200px;
    margin: 0 auto;
    padding: 2rem;
    min-height: 100vh;
    display: flex;
    flex-direction: column;
}

.forge-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem 0 2rem 0;
    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
    animation: slideDown 0.6s ease-out;
}

@keyframes slideDown {
    from {
        opacity: 0;
        transform: translateY(-20px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.forge-logo {
    font-size: 1.5rem;
    font-weight: 700;
    color: #f0f6fc;
    width: 40px;
    height: 40px;
    background: linear-gradient(135deg, #1f6feb, #58a6ff);
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    animation: pulseGlow 3s ease-in-out infinite;
}

@keyframes pulseGlow {
    0%, 100% {
        box-shadow: 0 0 20px rgba(31, 111, 235, 0.3);
    }
    50% {
        box-shadow: 0 0 40px rgba(31, 111, 235, 0.6);
    }
}

.forge-header-right {
    display: flex;
    align-items: center;
    gap: 1.5rem;
}

.forge-version {
    font-size: 0.8rem;
    color: #8b949e;
    background: rgba(255, 255, 255, 0.05);
    padding: 0.25rem 0.75rem;
    border-radius: 12px;
    border: 1px solid rgba(255, 255, 255, 0.05);
}

.forge-status {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.8rem;
    color: #58a6ff;
    background: rgba(31, 111, 235, 0.1);
    padding: 0.25rem 0.75rem;
    border-radius: 12px;
    border: 1px solid rgba(31, 111, 235, 0.2);
}

.forge-status-dot {
    width: 6px;
    height: 6px;
    background: #58a6ff;
    border-radius: 50%;
    animation: blink 1.5s ease-in-out infinite;
}

@keyframes blink {
    0%, 100% {
        opacity: 1;
    }
    50% {
        opacity: 0.2;
    }
}

.forge-hero {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 4rem 0;
    animation: fadeUp 0.8s ease-out 0.2s both;
}

@keyframes fadeUp {
    from {
        opacity: 0;
        transform: translateY(30px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.forge-title {
    font-size: 4rem;
    font-weight: 700;
    color: #f0f6fc;
    margin: 0 0 0.5rem 0;
    letter-spacing: -1px;
    background: linear-gradient(135deg, #f0f6fc 0%, #8b949e 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
}

.forge-subtitle {
    font-size: 1.5rem;
    font-weight: 400;
    color: #c9d1d9;
    margin: 0 0 0.5rem 0;
}

.forge-description {
    font-size: 1.1rem;
    color: #8b949e;
    margin: 0 0 2rem 0;
    max-width: 500px;
}

.forge-actions {
    display: flex;
    gap: 1rem;
}

.forge-btn {
    padding: 0.75rem 2rem;
    border-radius: 8px;
    font-weight: 500;
    font-size: 1rem;
    cursor: pointer;
    transition: all 0.3s ease;
    border: none;
    position: relative;
    overflow: hidden;
}

.forge-btn-primary {
    background: #1f6feb;
    color: #ffffff;
    box-shadow: 0 4px 20px rgba(31, 111, 235, 0.3);
}

.forge-btn-primary:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 30px rgba(31, 111, 235, 0.5);
    background: #388bfd;
}

.forge-btn-primary:active {
    transform: translateY(0);
}

.forge-btn-secondary {
    background: transparent;
    color: #c9d1d9;
    border: 1px solid rgba(255, 255, 255, 0.1);
}

.forge-btn-secondary:hover {
    background: rgba(255, 255, 255, 0.05);
    border-color: rgba(255, 255, 255, 0.2);
    transform: translateY(-2px);
}

.forge-features {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 2rem;
    padding-top: 3rem;
    border-top: 1px solid rgba(255, 255, 255, 0.05);
    animation: fadeUp 0.8s ease-out 0.4s both;
}

.forge-feature {
    padding: 1.5rem;
    background: rgba(255, 255, 255, 0.02);
    border-radius: 12px;
    border: 1px solid rgba(255, 255, 255, 0.04);
    transition: all 0.3s ease;
}

.forge-feature:hover {
    transform: translateY(-4px);
    border-color: rgba(31, 111, 235, 0.2);
    box-shadow: 0 8px 30px rgba(0, 0, 0, 0.3);
}

.forge-feature-icon {
    font-size: 2rem;
    font-weight: 700;
    color: #58a6ff;
    margin-bottom: 0.75rem;
    display: block;
}

.forge-feature h4 {
    color: #f0f6fc;
    font-size: 1.1rem;
    margin: 0 0 0.25rem 0;
}

.forge-feature p {
    color: #8b949e;
    font-size: 0.9rem;
    margin: 0;
}

@media (max-width: 768px) {
    .forge-container {
        padding: 1.5rem;
    }
    
    .forge-title {
        font-size: 2.5rem;
    }
    
    .forge-subtitle {
        font-size: 1.2rem;
    }
    
    .forge-features {
        grid-template-columns: 1fr;
        gap: 1rem;
    }
    
    .forge-actions {
        flex-direction: column;
    }
    
    .forge-btn {
        width: 100%;
        text-align: center;
    }
}`
    }

    if (styling === "Tailwind CSS") {
        return `@import "tailwindcss";
        
@keyframes rotateBg {
    0% {
        transform: rotate(0deg);
    }
    100% {
        transform: rotate(360deg);
    }
}

@keyframes slideDown {
    from {
        opacity: 0;
        transform: translateY(-20px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@keyframes fadeUp {
    from {
        opacity: 0;
        transform: translateY(30px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@keyframes pulseGlow {
    0%, 100% {
        box-shadow: 0 0 20px rgba(31, 111, 235, 0.3);
    }
    50% {
        box-shadow: 0 0 40px rgba(31, 111, 235, 0.6);
    }
}

@keyframes blink {
    0%, 100% {
        opacity: 1;
    }
    50% {
        opacity: 0.2;
    }
}

.animate-rotateBg {
    animation: rotateBg 40s linear infinite;
}

.animate-slideDown {
    animation: slideDown 0.6s ease-out;
}

.animate-fadeUp {
    animation: fadeUp 0.8s ease-out both;
}

.animate-pulseGlow {
    animation: pulseGlow 3s ease-in-out infinite;
}

.animate-blink {
    animation: blink 1.5s ease-in-out infinite;
}`
    }
}