import AddToCartBtn from "../../AddToCartBtn";
import Guarantee from "./Guarantee";
import Arccodians from "./Arccodians";
import ProductFormat from "./ProductFormat";
import ProductStats, { type ProductStatsProps } from "./ProductStats";
import ProductSubscribe from "./ProductSubscribe";
import ProvenResultsCard from "./ProvenResultsCard";
import TransformProgram from "./TransformProgram";
import ReviewVideos from "./ReviewVideos";

const prodStats: ProductStatsProps = {
  rating: {
    point: 4.8,
    count: 11825,
  },
  meta: {
    purchased: 620000,
    served: 19000000,
  },
};

const ProductInfo = () => {
  return (
    <div className="product-rightside">
      <ProductStats data={prodStats} />
      <div className="product-title">
        <h1>
          Daily Ultimate Essentials: <br />
          All-in-One Supplement
        </h1>
      </div>
      <div className="product-short-description">
        Engineered for peak absorption, this comprehensive formula replaces the
        need for 16 daily supplements with 92 nutrient-rich ingredients in one
        delicious drink.*
      </div>
      <ProvenResultsCard />
      <ProductFormat />
      <ProductSubscribe />
      <div className="mt-6 mb-3">
        <AddToCartBtn />
      </div>
      <TransformProgram />
      <Guarantee />
      <Arccodians />
      <ReviewVideos />
    </div>
  );
};
export default ProductInfo;
