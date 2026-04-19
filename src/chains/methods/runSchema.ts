import { StandardSchemaV1 } from "../../types/standard-schema";
import {
  buildServerAction,
  IBuildServerHooks,
  IBuildServerMiddleware,
} from "../../buildServerAction";

export function runSchema<TCtx, TMetadata>(
  ctx: TCtx,
  metadata: TMetadata,
  middlewares: IBuildServerMiddleware[],
  hooks: IBuildServerHooks<TCtx, TMetadata>,
) {
  return async (schema: StandardSchemaV1) => {
    return buildServerAction(ctx, metadata, schema, middlewares, hooks);
  };
}
