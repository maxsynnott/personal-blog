import { AnyZodObject, z } from 'zod';
import { DocumentListMetaData } from './DocumentListMetadata';

export const createDocumentListResponseSchema = <Document extends AnyZodObject>(
	document: Document,
) => {
	return DocumentListMetaData.extend({ docs: z.array(document) });
};
