import omit from 'just-omit';
import type { Config } from 'tailwindcss';
import colors from 'tailwindcss/colors';

// Used to remove deprecation warnings
const defaultColors = omit(colors, [
	'lightBlue',
	'warmGray',
	'trueGray',
	'blueGray',
	'coolGray',
]);

const config: Config = {
	content: ['./src/**/*.{js,ts,jsx,tsx,mdx}', './public/**/*.html'],
	theme: {
		colors: {
			...defaultColors,
			primary: {
				light: colors.slate[500],
				DEFAULT: colors.slate[800],
				dark: colors.slate[900],
			},
		},
	},
};

export default config;
