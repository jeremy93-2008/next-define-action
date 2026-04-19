import {
  IBuildServerHooks,
  IBuildServerMiddleware,
} from "../../buildServerAction";
import { StandardSchemaV1 } from "../../types/standard-schema";

type IReturnServerAction<IData> =
  | {
      status: "success";
      data: IData;
    }
  | {
      status: "failure";
      error: Error;
    };

export function runHandler<TCtx, TMetadata>(
  initialCtx: TCtx,
  metadata: TMetadata,
  schema: StandardSchemaV1 | null,
  middlewares: IBuildServerMiddleware[],
  hooks: IBuildServerHooks<TCtx, TMetadata>,
) {
  return (
    handler: <IData>(
      data: IData,
      ctx: TCtx,
      metadata: TMetadata,
    ) => IReturnServerAction<IData> | Promise<IReturnServerAction<IData>>,
  ) => {
    return async <IData>(data: unknown) => {
      let ctx = { ...initialCtx } as TCtx;

      hooks.onStart?.(ctx, metadata);

      // Run 'use' middlewares (before schema validation) with raw data
      const useMiddlewares = middlewares
        .filter((mw) => mw.type === "use")
        .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

      for (const mw of useMiddlewares) {
        const result = await mw.fn(data, ctx, metadata);
        if (result) {
          ctx = { ...ctx, ...result } as TCtx;
        }
      }

      hooks.onBeforeSchema?.(ctx, metadata);

      let validatedData: unknown = data;

      if (schema) {
        const safeResult = await schema["~standard"].validate(data);

        if (safeResult.issues && safeResult.issues.length > 0) {
          hooks.onAfterSchema?.(ctx, metadata);
          hooks.onError?.(ctx, metadata);
          hooks.onFinally?.(ctx, metadata);
          return {
            status: "failure" as const,
            error: new Error(
              `Validation failed with issues: ${JSON.stringify(safeResult.issues)}`,
            ),
          };
        }

        validatedData = "value" in safeResult ? safeResult.value : data;
      }

      hooks.onAfterSchema?.(ctx, metadata);

      // Run 'useSafe' middlewares (after schema validation) with validated data
      const useSafeMiddlewares = middlewares
        .filter((mw) => mw.type === "useSafe")
        .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

      for (const mw of useSafeMiddlewares) {
        const result = await mw.fn(validatedData, ctx, metadata);
        if (result) {
          ctx = { ...ctx, ...result } as TCtx;
        }
      }

      hooks.onBeforeHandler?.(ctx, metadata);

      try {
        const result = await handler(validatedData as IData, ctx, metadata);

        if (result.status === "success") {
          hooks.onSuccess?.(ctx, metadata);
        } else {
          hooks.onError?.(ctx, metadata);
        }

        return result;
      } catch (error) {
        hooks.onError?.(ctx, metadata);
        return { status: "failure" as const, error: error as Error };
      } finally {
        hooks.onFinally?.(ctx, metadata);
      }
    };
  };
}
