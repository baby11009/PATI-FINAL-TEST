import type { ReactNode } from "react";

const ProductContextProvider = ({ children }: { children: ReactNode }) => {
  return <div>{children}</div>;
};
export default ProductContextProvider;
