import SrcSetImage from "@/components/image/SrcSetImage";

const InsideProduct = () => {
  return (
    <div className="w-full">
      <SrcSetImage
        src="https://im8health.com/cdn/shop/files/desktop_insidebanner_yes-sub_essential-std_f8477d9e-55d0-4e10-9af1-0ac759a41216.jpg?v=1760348439"
        srcSet={[352, 832, 1200, 1920, 2048]}
        className="desktop-only min-w-full"
      />
      <SrcSetImage
        src="//im8health.com/cdn/shop/files/mobile_insidebanner_yes-sub_essential-std_62c2a9d0-2a1a-4f43-b4e0-3a74c2af0b46.jpg?v=1760348442"
        srcSet={[352, 832, 1200]}
        className="mobile-only min-w-full"
      />
    </div>
  );
};
export default InsideProduct;
