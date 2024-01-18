import type { Config } from 'tailwindcss';
import colors from 'tailwindcss/colors';

const config: Config = {
	content: ['./src/**/*.{js,ts,jsx,tsx,mdx}', './public/**/*.html'],
	theme: {
		colors: {
			...colors,
			primary: {
				light: colors.slate[500],
				DEFAULT: colors.slate[800],
				dark: colors.slate[900],
			},
		},
	},
};

export default config;
