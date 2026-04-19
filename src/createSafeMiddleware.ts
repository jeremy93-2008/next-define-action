export type IMiddlewareOptions = {
  order?: number;
};

export function createSafeMiddleware<TData, TCtx, TMetadata>(
  fn: (data: TData, ctx: TCtx, metadata: TMetadata) => Partial<TCtx>,
  opts?: IMiddlewareOptions,
) {
  return () => ({
    type: "useSafe",
    fn,
    order: opts?.order,
  });
}
