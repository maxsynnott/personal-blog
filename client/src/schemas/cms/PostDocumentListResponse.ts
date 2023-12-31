import { PostDocument } from './PostDocument';
import { createDocumentListResponseSchema } from './createDocumentListResponseSchema';

export const PostDocumentListResponse =
	createDocumentListResponseSchema(PostDocument);

export type PostDocumentListResponse = typeof PostDocumentListResponse;
