// execute inside builder
import {
  buildServerAction,
  IBuildServerHooks,
  IBuildServerMiddleware,
} from "../../buildServerAction";
import { StandardSchemaV1 } from "../../types/standard-schema";

export function runOnBeforeHandler<TCtx, TMetadata>(
  ctx: TCtx,
  metadata: TMetadata,
  schema: StandardSchemaV1 | null,
  middlewares: IBuildServerMiddleware[],
  hooks: IBuildServerHooks<TCtx, TMetadata>,
) {
  // user by chain method
  return (onBeforeHandlerFn: (ctx: TCtx, metadata: TMetadata) => void) => {
    // from handler
    return buildServerAction(ctx, metadata, schema, middlewares, {
      ...hooks,
      onBeforeHandler: onBeforeHandlerFn,
    });
  };
}
