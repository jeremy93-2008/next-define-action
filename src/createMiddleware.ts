export type IMiddlewareOptions = {
  order?: number;
};
export function createMiddleware<TData, TCtx>(
  fn: (data: TData, ctx: TCtx) => Partial<TCtx>,
  opts?: IMiddlewareOptions,
) {
  return () => ({
    type: "use",
    fn,
    order: opts?.order,
  });
}
