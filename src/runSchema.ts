import { StandardSchemaV1 } from "./types/standard-schema";

export function runSchema<TInput>(data: TInput) {
    return async (schema: StandardSchemaV1) => {
        return schema["~standard"].validate(data);
    }
}