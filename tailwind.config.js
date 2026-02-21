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
                primary: {
                    50: "#E8F5E9",
                    100: "#C8E6C9",
                    200: "#A5D6A7",
                    300: "#81C784",
                    400: "#66BB6A",
                    500: "#4CAF50",
                    600: "#43A047",
                    700: "#388E3C",
                    800: "#2E7D32",
                    900: "#1B5E20",
                },
                accent: {
                    50: "#E3F2FD",
                    100: "#BBDEFB",
                    200: "#90CAF9",
                    300: "#64B5F6",
                    400: "#42A5F5",
                    500: "#2196F3",
                    600: "#1E88E5",
                    700: "#1565C0",
                    800: "#0D47A1",
                    900: "#0A2472",
                },
                surface: {
                    light: "#FFFFFF",
                    dark: "#1A1A2E",
                },
                background: {
                    light: "#F5F7FA",
                    dark: "#0F0F23",
                },
            },
            fontFamily: {
                sans: ["Inter", "System"],
            },
        },
    },
    plugins: [],
};
