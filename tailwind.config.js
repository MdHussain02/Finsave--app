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
                    blue: "#4A9EF7",
                    brand: "#1572F1",
                    light: "#F0FFF4",
                    cyan: "#E0F7FA",
                    card: "#D6F0FF",
                    red: "#EF4444",
                    dark: "#1A1A2E",
                },
                primary: {
                    50: "#EBF5FF",
                    100: "#D6EBFF",
                    200: "#ADD6FF",
                    300: "#85C2FF",
                    400: "#5CADFF",
                    500: "#4A9EF7",
                    600: "#1572F1",
                    700: "#0D5BD4",
                    800: "#0A47A8",
                    900: "#07337C",
                },
            },
            fontFamily: {
                sans: ["Inter", "System"],
            },
        },
    },
    plugins: [],
};
