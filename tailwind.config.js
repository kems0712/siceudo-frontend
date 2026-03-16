/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                raw: ['Inter', 'sans-serif'],
            },
            colors: {
                institutional: {
                    blue: '#1e40af',  // blue-800
                    orange: '#f97316', // orange-500
                }
            }
        },
    },
    plugins: [],
}
