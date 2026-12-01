// Stand-ins for the design tool's helpers that the components in src/code/
// import. Property controls only mean something inside the editor, so here
// they do nothing; the rest are small working versions.
import { useSyncExternalStore } from "react";

export function addPropertyControls() {}

/** ControlType.Color === "color", and so on. */
export const ControlType = new Proxy({}, { get: (_, key) => String(key).toLowerCase() });

/** Always false: this is the live site, never a static render. */
export const useIsStaticRenderer = () => false;

export const RenderTarget = {
  canvas: "CANVAS", export: "EXPORT", thumbnail: "THUMBNAIL", preview: "PREVIEW",
  current: () => "PREVIEW",
  hasRestrictions: () => false,
};

/** A tiny shared store: const useStore = createStore({...}); const [state, setState] = useStore(). */
export function createStore(initial) {
  let state = initial;
  const listeners = new Set();
  const set = (next) => {
    state = { ...state, ...(typeof next === "function" ? next(state) : next) };
    listeners.forEach((l) => l());
  };
  const subscribe = (l) => (listeners.add(l), () => listeners.delete(l));
  return function useStore() {
    return [useSyncExternalStore(subscribe, () => state, () => state), set];
  };
}

export const randomColor = () => "#" + Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, "0");
