export type IMiddlewareOptions = {
  order?: number;
};

export function createSafeMiddleware<TData, TCtx>(
  fn: (data: TData, ctx: TCtx) => Partial<TCtx>,
  opts?: IMiddlewareOptions,
) {
  return () => ({
    type: "useSchema",
    fn,
    order: opts?.order,
  });
}
