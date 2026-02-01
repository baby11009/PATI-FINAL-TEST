import ReviewStar from "@/assets/svgs/ReviewStar";
import { formatCount } from "@/utils/number";

export type ProductStatsProps = {
  rating: {
    point: number;
    count: number;
  };
  meta: {
    purchased: number;
    served: number;
  };
};

const ProductRating = ({ count, point }: ProductStatsProps["rating"]) => {
  return (
    <div className="flex items-center gap-1.5">
      <svg width="0" height="0" className="absolute pointer-events-none">
        <defs>
          <linearGradient
            id="star-gradient"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" style={{ stopColor: "#c41a2a" }}></stop>
            <stop offset="50%" style={{ stopColor: "#a40011" }}></stop>
            <stop offset="100%" style={{ stopColor: "#8a000e" }}></stop>
          </linearGradient>
        </defs>
      </svg>
      <div className="inline-flex gap-0.5 items-center ">
        {Array.from({ length: 5 }, (_, id) => (
          <ReviewStar key={id} />
        ))}
      </div>
      <span className="product-review-stats-rating">{point}</span>
      <span className="product-review-stats-reviews">
        from {count.toLocaleString("en-US")} Reviews
      </span>
    </div>
  );
};

const ProductMeta = ({ purchased, served }: ProductStatsProps["meta"]) => {
  return (
    <div>
      <span className="product-review-stats-separator">|</span>
      <span className="product-review-stats-purchases">
        {" "}
        {formatCount(purchased)} customer purchases
      </span>
      <span className="product-review-stats-separator">|</span>
      <span className="product-review-stats-servings">
        {" "}
        {formatCount(served)} servings
      </span>
    </div>
  );
};

const ProductStats = ({ data }: { data: ProductStatsProps }) => {
  return (
    <div className="product-review-stats mt-0! ">
      <ProductRating {...data.rating} />
      <ProductMeta {...data.meta} />
    </div>
  );
};
export default ProductStats;
