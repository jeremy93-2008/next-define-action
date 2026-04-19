// execute inside builder
import {
  buildServerAction,
  IBuildServerHooks,
  IBuildServerMiddleware,
} from "../../buildServerAction";
import { StandardSchemaV1 } from "../../types/standard-schema";

export function runMetadata<TCtx, TPrevMetadata>(
  ctx: TCtx,
  prevMetadata: TPrevMetadata,
  schema: StandardSchemaV1 | null,
  middlewares: IBuildServerMiddleware[],
  hooks: IBuildServerHooks<TCtx, TPrevMetadata>,
) {
  // user by chain method
  return <TMetadata>(metadata: TMetadata) => {
    // from handler
    return buildServerAction(
      ctx,
      { ...prevMetadata, ...metadata },
      schema,
      middlewares,
      hooks as IBuildServerHooks<TCtx, TMetadata & TPrevMetadata>,
    );
  };
}
