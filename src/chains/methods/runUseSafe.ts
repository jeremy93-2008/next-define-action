import { createSafeMiddleware } from "../../createSafeMiddleware";
import { StandardSchemaV1 } from "../../types/standard-schema";
import {
  buildServerAction,
  IBuildServerHooks,
  IBuildServerMiddleware,
} from "../../buildServerAction";

export function runUseSafe<TCtx, TMetadata>(
  ctx: TCtx,
  metadata: TMetadata,
  schema: StandardSchemaV1 | null,
  middlewares: IBuildServerMiddleware[],
  hooks: IBuildServerHooks<TCtx, TMetadata>,
) {
  return (middlewareSchemaObject: ReturnType<typeof createSafeMiddleware>) => {
    const singleMiddleware = middlewareSchemaObject();
    return buildServerAction(
      ctx,
      metadata,
      schema,
      [...middlewares, singleMiddleware],
      hooks,
    );
  };
}
