import {
	HeadingFeature,
	LexicalEditorProps,
} from "@payloadcms/richtext-lexical";
import { getPublicEnvVar } from "./utilities/getPublicEnvVar";

export const CLIENT_API_BASE_URL = `${getPublicEnvVar(
	"PAYLOAD_PUBLIC_CLIENT_BASE_URL",
)}/api`;

export const LEXICAL_EDITOR_DEFAULT_CONFIG: LexicalEditorProps = {
	features: ({ defaultFeatures }) => {
		return [
			...defaultFeatures,
			// Disabled h1
			HeadingFeature({
				enabledHeadingSizes: ["h2", "h3", "h4", "h5", "h6"],
			}),
		];
	},
};
