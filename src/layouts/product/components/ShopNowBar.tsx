import SrcSetImage from "@/components/image/SrcSetImage";
import "@styles/shopNowBar.css";

const ShopNowBar = ({}) => {
  return (
    <div className="shop-now-bar">
      <div className="page-width">
        <div className="main-grid page-width">
          <div className="shop_now_bar_left_new">
            <a href="#" className="flex" aria-label="Go to homepage">
              <SrcSetImage
                src="//im8health.com/cdn/shop/files/Header_White_logo.png?v=1731856481"
                srcSet={[352, 832, 1200, 1328]}
              />
            </a>
            <div className="shop_now_bar_details_new">
              <strong>2026 STARTS NOW:</strong> 35% OFF — Feel Like Yourself
              Again
            </div>
          </div>
          <div className="shop_now_bar_right_new">
            <a href="#" className="button block ">
              Get Started
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
export default ShopNowBar;
