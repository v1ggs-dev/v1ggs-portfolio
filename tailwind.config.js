/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            },
            colors: {
                dark: {
                    bg: '#020617', // slate-950
                    glass: 'rgba(2, 6, 23, 0.7)',
                    border: 'rgba(255, 255, 255, 0.1)',
                }
            },
            animation: {
                'aurora': 'aurora 20s linear infinite',
                'spotlight': 'spotlight 2s ease .75s 1 forwards',
            },
            keyframes: {
                aurora: {
                    '0%': { transform: 'rotate(0deg)' },
                    '100%': { transform: 'rotate(360deg)' },
                },
                spotlight: {
                    '0%': { opacity: 0, transform: 'translate(-72%, -62%) scale(0.5)' },
                    '100%': { opacity: 1, transform: 'translate(-50%,-40%) scale(1)' },
                }
            }
        },
    },
    plugins: [],
}
