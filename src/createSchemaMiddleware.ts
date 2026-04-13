export function createSchemaMiddleware<TData, TCtx>(fn: (data: TData, ctx: TCtx) => Partial<TCtx>) {
    return () => ({
        type: "useSchema",
        fn
    })
}