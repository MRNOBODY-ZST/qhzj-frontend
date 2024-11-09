/** @type {import('tailwindcss').Config} */
import { createRequire } from 'module'

const require = createRequire(import.meta.url)
export default {
    content: [
        './index.html',
        './src/**/*.{vue,js,ts,jsx,tsx}',
        './node_modules/@headlessui/vue/**/*.{js,ts,vue}'
    ],
    theme: {
        extend: {}
    },
    plugins: [
        require('@tailwindcss/forms'),
        require('@tailwindcss/typography'),
        require('@tailwindcss/aspect-ratio')
    ]
}
