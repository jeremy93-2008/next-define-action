import {StandardJSONSchemaV1} from "./types/standard-schema";
import {runSchema} from "./runSchema";
import {runMetadata} from "./runMetadata";
import {runUse} from "./runUse";
import {runUseSchema} from "./runUseSchema";

export function createServerAction<TInput>() {

    return (data: TInput) => ({
        use: runUse(),
        schema: runSchema(data),
        useSchema: runUseSchema(),
        metadata: runMetadata(),
        handler: () => {},
        success: () => {},
        fail: () => {},
        hooks: {
            start: () => {},
            end: () => {},
            beforeSchema: () => {},
            afterSchema: () => {},
            beforeHandler: () => {},
            afterHandler: () => {},
        },
        execute: () => {}
    })
}
