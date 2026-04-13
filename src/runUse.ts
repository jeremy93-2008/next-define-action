import {createMiddleware} from "./createMiddleware";

export function runUse() {
    return (middlewareObject: ReturnType<(typeof createMiddleware)>) =>
        <TRawData, TCtx>(rawData: TRawData, ctx: TCtx) => {
            return middlewareObject().fn(rawData, ctx)
        }
}