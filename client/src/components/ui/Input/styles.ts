import { cva } from 'class-variance-authority';

export const styles = {
	input: cva([
		'bg-gray-50',
		'border',
		'border-gray-300',
		'text-gray-900',
		'text-sm',
		'rounded-lg',
		'focus:ring-primary',
		'focus:border-primary',
		'p-2.5',
	]),
};
