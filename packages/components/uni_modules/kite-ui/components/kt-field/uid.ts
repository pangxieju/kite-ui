// Per-module monotonic counter for unique kt-field element ids (used by
// kt-form.scrollToField). Wrapped in an object so the module stays a singleton
// across component instances on every uni-app X platform.
const state = { seq: 0 }

export function nextKtFieldId(): number {
  state.seq = state.seq + 1
  return state.seq
}
