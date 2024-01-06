import { CollectionConfig } from 'payload/types';
import { defaultAccess } from '../access/defaultAccess';

// TODO: This should be refactored to use an upload adapter

const Media: CollectionConfig = {
	slug: 'media',
	fields: [
		{
			name: 'alt',
			type: 'text',
		},
	],
	upload: {
		staticURL: '/media',
		staticDir: 'media',
		mimeTypes: ['image/*'],
		imageSizes: [
			{
				name: 'thumbnail',
				width: 400,
				height: 300,
				position: 'centre',
			},
		],
		crop: true,
		focalPoint: true,
		resizeOptions: {
			withoutEnlargement: false,
		},
		adminThumbnail: 'thumbnail',
	},
	access: {
		...defaultAccess,
		// TODO: This should probably be tightened
		read: () => true,
	},
};

export default Media;
