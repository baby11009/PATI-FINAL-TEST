import type { ReactNode } from "react";
import ProductContextProvider from "@/contexts/product/ProductContextProvider";
import AnnouncementBar from "./components/AnnouncementBar";
import Header from "./components/header/Header";
import ShopNowBar from "./components/ShopNowBar";
import ScrollDirectionContextProvider from "@/contexts/scrollPosition/ScrollPositionContextProvider";

const ProductLayout = ({ children }: { children: ReactNode }) => {
  return (
    <ProductContextProvider>
      <ScrollDirectionContextProvider>
        <AnnouncementBar />
        <ShopNowBar />
        <Header />
        {children}
      </ScrollDirectionContextProvider>
    </ProductContextProvider>
  );
};
export default ProductLayout;
