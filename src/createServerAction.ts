import { buildServerAction } from "./buildServerAction";

export function createServerAction() {
  return buildServerAction({}, {}, null, [], {
    onStart: null,
    onBeforeSchema: null,
    onAfterSchema: null,
    onBeforeHandler: null,
    onSuccess: null,
    onError: null,
    onFinally: null,
  });
}
