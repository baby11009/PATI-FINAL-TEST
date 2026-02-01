import { createGuardContext } from "@/helper/context";

export type ScrollPosition = "top" | "center" | "bottom";

interface ScrollPositionValue {
  position: ScrollPosition;
}

const { Context: useScrollPositionContext, Provider: ScrollPositionProvider } =
  createGuardContext<ScrollPositionValue>("ScrollPosition");

export { ScrollPositionProvider };

export default useScrollPositionContext;
