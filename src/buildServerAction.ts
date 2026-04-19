import {runUse} from "./chains/methods/runUse";
import {runSchema} from "./chains/methods/runSchema";
import {runUseSafe} from "./chains/methods/runUseSafe";
import {runMetadata} from "./chains/methods/runMetadata";
import {StandardSchemaV1} from "./types/standard-schema";
import {createMiddleware} from "./createMiddleware";
import {createSafeMiddleware} from "./createSafeMiddleware";
import {runOnStart} from "./chains/lifecycles/runOnStart";
import {runOnBeforeSchema} from "./chains/lifecycles/runOnBeforeSchema";
import {runOnAfterSchema} from "./chains/lifecycles/runOnAfterSchema";
import {runOnBeforeHandler} from "./chains/lifecycles/runOnBeforeHandler";
import {runOnSuccess} from "./chains/lifecycles/runOnSuccess";
import {runOnError} from "./chains/lifecycles/runOnError";
import {runOnFinally} from "./chains/lifecycles/runOnFinally";
import {runHandler} from "./chains/methods/runHandler";

export type IBuildServerMiddleware = ReturnType<
  ReturnType<typeof createMiddleware | typeof createSafeMiddleware>
>;

export type IBuildServerHookFunction<TCtx, TMetadata> =
  | ((ctx: TCtx, metadata: TMetadata) => void)
  | null;

export type IBuildServerHooks<TCtx, TMetadata> = {
  onStart: IBuildServerHookFunction<TCtx, TMetadata>;
  onBeforeSchema: IBuildServerHookFunction<TCtx, TMetadata>;
  onAfterSchema: IBuildServerHookFunction<TCtx, TMetadata>;
  onBeforeHandler: IBuildServerHookFunction<TCtx, TMetadata>;
  onSuccess: IBuildServerHookFunction<TCtx, TMetadata>;
  onError: IBuildServerHookFunction<TCtx, TMetadata>;
  onFinally: IBuildServerHookFunction<TCtx, TMetadata>;
};

export function buildServerAction<TCtx, TMetadata>(
  ctx: TCtx,
  metadata: TMetadata,
  schema: StandardSchemaV1 | null,
  middlewares: IBuildServerMiddleware[],
  hooks: IBuildServerHooks<TCtx, TMetadata>,
) {
  return {
    use: runUse(ctx, metadata, schema, middlewares, hooks),
    schema: runSchema(ctx, metadata, middlewares, hooks),
    useSafe: runUseSafe(ctx, metadata, schema, middlewares, hooks),
    metadata: runMetadata(ctx, metadata, schema, middlewares, hooks),
    onStart: runOnStart(ctx, metadata, schema, middlewares, hooks),
    onBeforeSchema: runOnBeforeSchema(
      ctx,
      metadata,
      schema,
      middlewares,
      hooks,
    ),
    onAfterSchema: runOnAfterSchema(ctx, metadata, schema, middlewares, hooks),
    onBeforeHandler: runOnBeforeHandler(
      ctx,
      metadata,
      schema,
      middlewares,
      hooks,
    ),
    onSuccess: runOnSuccess(ctx, metadata, schema, middlewares, hooks),
    onError: runOnError(ctx, metadata, schema, middlewares, hooks),
    onFinally: runOnFinally(ctx, metadata, schema, middlewares, hooks),
    handler: runHandler(ctx, metadata, schema, middlewares, hooks),
  };
}
