import { createContext, useContext } from "react";

export function createGuardContext<T>(name: string) {
  const Ctx = createContext<T | null>(null);

  const Provider: React.FC<{
    value: T;
    children: React.ReactNode;
  }> = ({ value, children }) => {
    return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
  };

  const useGuard = (customMessage?: string): T => {
    const ctx = useContext(Ctx);
    if (ctx === null) {
      throw new Error(
        customMessage ||
          `${name} components must be used inside it <${name}Provider/>`,
      );
    }
    return ctx;
  };

  return { Provider, useGuard, Context: Ctx };
}
