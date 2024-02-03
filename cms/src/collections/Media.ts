import { CollectionConfig } from "payload/types";
import { invalidateClientCacheHook } from "../hooks/invalidateClientCacheHook";

// TODO: This should be refactored to use an upload adapter

const Media: CollectionConfig = {
	slug: "media",
	fields: [
		{
			name: "alt",
			type: "text",
		},
	],
	upload: {
		staticURL: "/media",
		staticDir: "media",
		mimeTypes: ["image/*"],
		imageSizes: [
			{
				name: "thumbnail",
				width: 400,
				height: 300,
				position: "centre",
			},
		],
		crop: true,
		focalPoint: true,
		resizeOptions: {
			withoutEnlargement: false,
		},
		adminThumbnail: "thumbnail",
	},
	access: {
		// TODO: This should probably be tightened
		read: () => true,
	},
	hooks: {
		afterChange: [invalidateClientCacheHook],
		afterDelete: [invalidateClientCacheHook],
	},
};

export default Media;
