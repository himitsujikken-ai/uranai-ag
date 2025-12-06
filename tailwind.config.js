/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                background: '#0a0a1a', // Deep cosmic blue
                surface: '#12122a',
                primary: '#ffd700', // Gold
                secondary: '#a020f0', // Purple
                accent: '#00ffff', // Cyan
            },
            fontFamily: {
                sans: ['"Zen Kaku Gothic New"', 'sans-serif'],
                serif: ['"Zen Antique"', 'serif'],
            },
            backgroundImage: {
                'cosmic-gradient': 'linear-gradient(to bottom right, #0a0a1a, #1a0b2e)',
            }
        },
    },
    plugins: [],
}
