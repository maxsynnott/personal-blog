import axios from "axios";
import { PayloadRequest } from "payload/types";
import { CLIENT_API_BASE_URL } from "../constants";

export const invalidateClientCacheHook = async (args: {
	req: PayloadRequest;
}) => {
	if (args.req.query?.autosave === "true") return;

	// In the future these tags can be dynamically generated based on the content for more fine-grained invalidation
	const tags = ["cms"];

	try {
		await axios.post(
			`${CLIENT_API_BASE_URL}/revalidate`,
			{ tags },
			{
				headers: {
					authorization: `Bearer ${process.env.REVALIDATE_API_TOKEN}`,
				},
			},
		);
	} catch (error) {
		console.log("Error:");
	}
};
