import { cva } from 'class-variance-authority';

export const styles = {
	link: cva(['text-sm', 'font-medium', 'transition-colors'], {
		variants: {
			state: {
				active: ['text-primary'],
				inactive: ['hover:text-primary', 'text-muted-foreground'],
			},
		},
	}),
};
