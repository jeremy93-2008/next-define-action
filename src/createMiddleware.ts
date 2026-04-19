export type IMiddlewareOptions = {
  order?: number;
};
export function createMiddleware<TData, TCtx, TMetadata>(
  fn: (data: TData, ctx: TCtx, metadata: TMetadata) => Partial<TCtx>,
  opts?: IMiddlewareOptions,
) {
  return () => ({
    type: "use",
    fn,
    order: opts?.order,
  });
}
