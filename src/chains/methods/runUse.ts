import { createMiddleware } from "../../createMiddleware";
import {
  buildServerAction,
  IBuildServerHooks,
  IBuildServerMiddleware,
} from "../../buildServerAction";
import { StandardSchemaV1 } from "../../types/standard-schema";

export function runUse<TCtx, TMetadata>(
  ctx: TCtx,
  metadata: TMetadata,
  schema: StandardSchemaV1 | null,
  middlewares: IBuildServerMiddleware[],
  hooks: IBuildServerHooks<TCtx, TMetadata>,
) {
  return (middlewareFnObject: ReturnType<typeof createMiddleware>) => {
    const singleMiddleware = middlewareFnObject();
    return buildServerAction(
      ctx,
      metadata,
      schema,
      [...middlewares, singleMiddleware],
      hooks,
    );
  };
}
