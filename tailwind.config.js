/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./app/**/*.{js,jsx,ts,tsx}",
        "./components/**/*.{js,jsx,ts,tsx}",
        "./hooks/**/*.{js,jsx,ts,tsx}",
        "./constants/**/*.{js,jsx,ts,tsx}",
    ],
    presets: [require("nativewind/preset")],
    darkMode: "class",
    theme: {
        extend: {
            colors: {
                fin: {
                    "light-blue": "#D4F6FF",
                    "main-blue": "#559BFF",
                    "primary-blue": "#0068FF",
                    "danger-red": "#FF383C",
                    "fence-blue": "#091930",
                    "dark-blue": "#050B1E",
                },
            },
            fontFamily: {
                sans: ["Inter", "System"],
            },
        },
    },
    plugins: [],
};
