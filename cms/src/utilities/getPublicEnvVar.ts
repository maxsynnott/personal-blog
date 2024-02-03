import { PublicEnvironmentVariables } from "../schemas/PublicEnvironmentVariables";

export const getPublicEnvVar = <
	Key extends keyof PublicEnvironmentVariables,
	ShouldThrow extends boolean = true,
>(
	key: Key,
	shouldThrow?: ShouldThrow,
): ShouldThrow extends true
	? PublicEnvironmentVariables[Key]
	: PublicEnvironmentVariables[Key] | undefined => {
	// Had some trouble with TS correctly setting the default to true
	const _shouldThrow = shouldThrow ?? true;

	// The || undefined is to convert empty strings to undefined
	const valueToParse: string | undefined = process.env[key] || undefined;

	const schema = PublicEnvironmentVariables.shape[key];
	const value = _shouldThrow
		? schema.parse(valueToParse)
		: schema.optional().parse(valueToParse);

	// I tried many different methods to get ts to comply but couldn't quite get there
	// @ts-ignore
	return value;
};
