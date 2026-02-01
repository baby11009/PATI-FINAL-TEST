import "@/styles/productInfo.css";
import ProductGallery from "./gallery/ProductGallery";
import ProductInfo from "./info/ProductInfo";

const ProductDetail = () => {
  return (
    <div
      className="pt-8 pb-20"
      style={{
        background:
          "#fff url(//im8health.com/cdn/shop/files/Frame_1000004811-min.jpg?v=1727698766) no-repeat top center",
        backgroundSize: "100% auto",
      }}
    >
      <div className="page-width">
        <div className="product-container">
          <ProductGallery />
          <ProductInfo />
        </div>
      </div>
    </div>
  );
};
export default ProductDetail;
