import { EnvironmentVariables } from "../schemas/EnvironmentVariables";

export const getEnvVar = <
	Key extends keyof EnvironmentVariables,
	ShouldThrow extends boolean = true,
>(
	key: Key,
	shouldThrow?: ShouldThrow,
): ShouldThrow extends true
	? EnvironmentVariables[Key]
	: EnvironmentVariables[Key] | undefined => {
	// Had some trouble with TS correctly setting the default to true
	const _shouldThrow = shouldThrow ?? true;

	// The || undefined is to convert empty strings to undefined
	const valueToParse: string | undefined = process.env[key] || undefined;

	const schema = EnvironmentVariables.shape[key];
	const value = _shouldThrow
		? schema.parse(valueToParse)
		: schema.optional().parse(valueToParse);

	// I tried many different methods to get ts to comply but couldn't quite get there
	// @ts-ignore
	return value;
};
