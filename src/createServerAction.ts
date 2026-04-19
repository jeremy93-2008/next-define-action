import { buildServerAction } from "./buildServerAction";

export function createServerAction() {
  return buildServerAction({}, new Map(), null, [], {
    onStart: null,
    onBeforeSchema: null,
    onAfterSchema: null,
    onBeforeHandler: null,
    onSuccess: null,
    onFailure: null,
    onFinally: null,
  });
}
