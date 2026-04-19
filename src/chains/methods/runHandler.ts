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
  ctx: TCtx,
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
    ) => IReturnServerAction<IData>,
  ) => {
    return async <IData>(data: unknown) => {
      hooks.onStart?.(ctx, metadata);
      middlewares
        .filter((mw) => mw.type === "use")
        .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
        .forEach((mw) => mw.fn(ctx, metadata));
      hooks.onBeforeSchema?.(ctx, metadata);
      let safeResult: StandardSchemaV1.Result<unknown> | null = null;
      if (schema) {
        safeResult = await schema["~standard"].validate(data);
      }
      hooks.onAfterSchema?.(ctx, metadata);
      middlewares
        .filter((mw) => mw.type === "useSafe")
        .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
        .forEach((mw) => mw.fn(ctx, metadata));
      hooks.onBeforeHandler?.(ctx, metadata);
      try {
        if (safeResult && safeResult.issues && safeResult.issues.length > 0) {
          hooks.onError?.(ctx, metadata);
          return {
            status: "failure",
            error: new Error(
              `Validation failed with issues: ${JSON.stringify(safeResult.issues)}`,
            ),
          };
        }

        const safeData: unknown =
          safeResult && safeResult.issues ? data : safeResult?.value;
        const result = handler(safeData as IData, ctx, metadata);

        if (result.status === "success") {
          hooks.onSuccess?.(ctx, metadata);
        } else {
          hooks.onError?.(ctx, metadata);
        }

        return result;
      } catch (error) {
        hooks.onError?.(ctx, metadata);
        return { status: "failure", error: error as Error };
      } finally {
        hooks.onFinally?.(ctx, metadata);
      }
    };
  };
}
