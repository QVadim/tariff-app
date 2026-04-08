/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        './app/**/*.{js,ts,jsx,tsx,mdx}',
        './src/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
        extend: {
            fontFamily: {
                'montserrat': ['Montserrat', 'sans-serif'],
                'gilroy': ['Gilroy', 'sans-serif'],
            },
            colors: {
                'brand-orange': '#FDB056',
                'brand-red': '#FD5656',
                'brand-green': '#81FE95',
                'gray-text': '#CDCDCD',
                'gray-dark': '#919191',
                'bg-dark': '#232829',
                'bg-card': '#191E1F',
                'bg-info': '#2D3233',
                'border-dark': '#484D4E',
                'checkbox-bg': '#606566',
                'checkbox-checked': '#424748',
            },
        },
    },
    plugins: [],
}