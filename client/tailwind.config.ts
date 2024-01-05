import type { Config } from 'tailwindcss';
import colors from 'tailwindcss/colors';
import flowbitePlugin from 'flowbite/plugin';

const config: Config = {
	content: ['./src/**/*.{js,ts,jsx,tsx,mdx}', './public/**/*.html'],
	theme: {
		colors: {
			primary: {
				light: colors.slate[500],
				DEFAULT: colors.slate[800],
				dark: colors.slate[900],
			},
		},
	},
	plugins: [flowbitePlugin],
};

export default config;
