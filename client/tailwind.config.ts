import type { Config } from 'tailwindcss';
import { radixThemePreset } from 'radix-themes-tw';

const config: Config = {
	content: ['./src/**/*.{js,ts,jsx,tsx,mdx}', './public/**/*.html'],
	presets: [radixThemePreset],
	theme: {
		extend: {
			borderRadius: {
				'0': '0px',
			},
		},
	},
};

export default config;
