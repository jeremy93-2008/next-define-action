import {
    createSchemaMiddleware
} from "./createSchemaMiddleware";

export function runUseSchema() {
    return (middlewareSchemaObject: ReturnType<(typeof createSchemaMiddleware)>) =>
        <TParsedData, TCtx>(rawData: TParsedData, ctx: TCtx) => {
            return middlewareSchemaObject().fn(rawData, ctx)
        }
}