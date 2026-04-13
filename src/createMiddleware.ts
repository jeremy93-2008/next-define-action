export function createMiddleware<TData, TCtx>(fn: (data: TData, ctx: TCtx) => Partial<TCtx>) {
    return () => ({
        type: "use",
        fn
    })
}