import "@styles/howToEnjoy.css";

type EnjoyStep = {
  video: string;
  poster: string;
  label: string;
};

const enjoySteps: EnjoyStep[] = [
  {
    video:
      "https://im8health.com/cdn/shop/videos/c/vp/ce78e2bd331f47f79ac745c7ae51f01f/ce78e2bd331f47f79ac745c7ae51f01f.SD-480p-1.2Mbps-37195721.mp4?v=0",
    poster:
      "//im8health.com/cdn/shop/files/preview_images/ce78e2bd331f47f79ac745c7ae51f01f.thumbnail.0000000000.jpg?v=1730081912",
    label: "Scoop out one serving of Daily Ultimate Essentials",
  },
  {
    video:
      "//im8health.com/cdn/shop/videos/c/vp/c204aec03aad4763993ff1eda15f0501/c204aec03aad4763993ff1eda15f0501.SD-480p-1.2Mbps-37195734.mp4?v=0",
    poster:
      "//im8health.com/cdn/shop/files/preview_images/c204aec03aad4763993ff1eda15f0501.thumbnail.0000000000.jpg?v=1730081950",
    label: "Add 8 to 12oz of Water or Your Favorite Smoothie",
  },
  {
    video:
      "//im8health.com/cdn/shop/videos/c/vp/1f885d4f9245483d97e7efcfffb8a6be/1f885d4f9245483d97e7efcfffb8a6be.SD-480p-1.2Mbps-37107501.mp4?v=0",
    poster:
      "//im8health.com/cdn/shop/files/preview_images/1f885d4f9245483d97e7efcfffb8a6be.thumbnail.0000000000.jpg?v=1729902934",
    label: "Stir Well and Enjoy Daily",
  },
];

const EnjoyStepCard = ({ data, step }: { data: EnjoyStep; step: number }) => {
  return (
    <div className="product-enjoy-step-card">
      <div className="product-enjoy-step-card-video-container">
        <video src={data.video} poster={data.poster} muted autoPlay loop></video>
      </div>
      <div className="product-enjoy-step-card-label">
        <p>
          Step {step}: {data.label}
        </p>
      </div>
    </div>
  );
};

const HowToEnjoy = () => {
  return (
    <div className="product-enjoy-main">
      <div className="page-width">
        <div className="product-enjoy-title">
          <div className="common-title text-center">
            <h2>How to Enjoy</h2>
          </div>
        </div>
        <div className="product-enjoy-steps">
          {enjoySteps.map((step, id) => (
            <EnjoyStepCard key={id} step={id + 1} data={step} />
          ))}
        </div>
      </div>
    </div>
  );
};
export default HowToEnjoy;
