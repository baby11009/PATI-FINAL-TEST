import ProductLayout from "@/layouts/product/ProductLayout";
import ProductDetail from "./components/ProductDetail/ProductDetail";
import PercentStudies from "./components/PercentStudies/PercentStudies";
import ProductReviews from "./components/ProductReviews/ProductReviews";
import OrganSystem from "./components/OrganSystem/OrganSystem";
import BreakDown from "./components/Breakdown/BreakDown";
import ObjectTable from "./components/ObjectTable/ObjectTable";
// import PillarHealth from "./components/PillarHealth/PillarHealth";
import Experts from "./components/Experts/Experts";
import InsideProduct from "./components/InsideProduct/InsideProduct";
import HowToEnjoy from "./components/HowToEnjoy/HowToEnjoy";
import WelcomeKit from "./components/WelcomeKit/WelcomeKit";
import RealResults from "./components/RealResults/RealResults";
import Advisors from "./components/Advisors/Advisors";

const Product = () => {
  return (
    <ProductLayout>
      <ProductDetail />
      <PercentStudies />
      <ProductReviews />
      <OrganSystem />
      <BreakDown />
      <ObjectTable />
      {/* <PillarHealth/> */}
      <Experts />
      <InsideProduct />
      <HowToEnjoy />
      <WelcomeKit />
      <RealResults />
      <Advisors />
      <div className="h-screen"></div>
    </ProductLayout>
  );
};
export default Product;
