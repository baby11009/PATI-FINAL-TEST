import "@styles/experts.css";

import Carousel, { CarouselItem } from "@/components/carousel/EmblaCarousel";
import SrcSetImage from "@/components/image/SrcSetImage";

type ExpertReview = {
  avatar: string;
  instagram: string;
  detail: string;
  video: string;
  poster: string;
};

const expertReviews: ExpertReview[] = [
  {
    avatar: "https://im8health.com/cdn/shop/files/Ellipse_62.png?v=1727768801",
    video:
      "https://im8health.com/cdn/shop/videos/c/vp/18ce63f7f6154e888f2a48c2a478e480/18ce63f7f6154e888f2a48c2a478e480.HD-1080p-7.2Mbps-38131720.mp4?v=0",
    instagram: "drjamesdinic (3.2M)",
    detail: `<p>Dr. James Dinicolantonio<br>Cardiovascular Scientist &amp; Best-Selling Author on 12+ Books on Health</p>`,
    poster:
      "//im8health.com/cdn/shop/files/preview_images/18ce63f7f6154e888f2a48c2a478e480.thumbnail.0000000000.jpg?v=1731647937",
  },
  {
    avatar: "https://im8health.com/cdn/shop/files/Ellipse_62.png?v=1727768801",
    video:
      "https://im8health.com/cdn/shop/videos/c/vp/18ce63f7f6154e888f2a48c2a478e480/18ce63f7f6154e888f2a48c2a478e480.HD-1080p-7.2Mbps-38131720.mp4?v=0",
    instagram: "drjamesdinic (3.2M)",
    detail: `<p>Dr. James Dinicolantonio<br>Cardiovascular Scientist &amp; Best-Selling Author on 12+ Books on Health</p>`,
    poster:
      "//im8health.com/cdn/shop/files/preview_images/18ce63f7f6154e888f2a48c2a478e480.thumbnail.0000000000.jpg?v=1731647937",
  },
  {
    avatar: "https://im8health.com/cdn/shop/files/Ellipse_62.png?v=1727768801",
    video:
      "https://im8health.com/cdn/shop/videos/c/vp/18ce63f7f6154e888f2a48c2a478e480/18ce63f7f6154e888f2a48c2a478e480.HD-1080p-7.2Mbps-38131720.mp4?v=0",
    instagram: "drjamesdinic (3.2M)",
    detail: `<p>Dr. James Dinicolantonio<br>Cardiovascular Scientist &amp; Best-Selling Author on 12+ Books on Health</p>`,
    poster:
      "//im8health.com/cdn/shop/files/preview_images/18ce63f7f6154e888f2a48c2a478e480.thumbnail.0000000000.jpg?v=1731647937",
  },
  {
    avatar: "https://im8health.com/cdn/shop/files/Ellipse_62.png?v=1727768801",
    video:
      "https://im8health.com/cdn/shop/videos/c/vp/18ce63f7f6154e888f2a48c2a478e480/18ce63f7f6154e888f2a48c2a478e480.HD-1080p-7.2Mbps-38131720.mp4?v=0",
    instagram: "drjamesdinic (3.2M)",
    detail: `<p>Dr. James Dinicolantonio<br>Cardiovascular Scientist &amp; Best-Selling Author on 12+ Books on Health</p>`,
    poster:
      "//im8health.com/cdn/shop/files/preview_images/18ce63f7f6154e888f2a48c2a478e480.thumbnail.0000000000.jpg?v=1731647937",
  },
  {
    avatar: "https://im8health.com/cdn/shop/files/Ellipse_62.png?v=1727768801",
    video:
      "https://im8health.com/cdn/shop/videos/c/vp/18ce63f7f6154e888f2a48c2a478e480/18ce63f7f6154e888f2a48c2a478e480.HD-1080p-7.2Mbps-38131720.mp4?v=0",
    instagram: "drjamesdinic (3.2M)",
    detail: `<p>Dr. James Dinicolantonio<br>Cardiovascular Scientist &amp; Best-Selling Author on 12+ Books on Health</p>`,
    poster:
      "//im8health.com/cdn/shop/files/preview_images/18ce63f7f6154e888f2a48c2a478e480.thumbnail.0000000000.jpg?v=1731647937",
  },
  {
    avatar: "https://im8health.com/cdn/shop/files/Ellipse_62.png?v=1727768801",
    video:
      "https://im8health.com/cdn/shop/videos/c/vp/18ce63f7f6154e888f2a48c2a478e480/18ce63f7f6154e888f2a48c2a478e480.HD-1080p-7.2Mbps-38131720.mp4?v=0",
    instagram: "drjamesdinic (3.2M)",
    detail: `<p>Dr. James Dinicolantonio<br>Cardiovascular Scientist &amp; Best-Selling Author on 12+ Books on Health</p>`,
    poster:
      "//im8health.com/cdn/shop/files/preview_images/18ce63f7f6154e888f2a48c2a478e480.thumbnail.0000000000.jpg?v=1731647937",
  },
  {
    avatar: "https://im8health.com/cdn/shop/files/Ellipse_62.png?v=1727768801",
    video:
      "https://im8health.com/cdn/shop/videos/c/vp/18ce63f7f6154e888f2a48c2a478e480/18ce63f7f6154e888f2a48c2a478e480.HD-1080p-7.2Mbps-38131720.mp4?v=0",
    instagram: "drjamesdinic (3.2M)",
    detail: `<p>Dr. James Dinicolantonio<br>Cardiovascular Scientist &amp; Best-Selling Author on 12+ Books on Health</p>`,
    poster:
      "//im8health.com/cdn/shop/files/preview_images/18ce63f7f6154e888f2a48c2a478e480.thumbnail.0000000000.jpg?v=1731647937",
  },
  {
    avatar: "https://im8health.com/cdn/shop/files/Ellipse_62.png?v=1727768801",
    video:
      "https://im8health.com/cdn/shop/videos/c/vp/18ce63f7f6154e888f2a48c2a478e480/18ce63f7f6154e888f2a48c2a478e480.HD-1080p-7.2Mbps-38131720.mp4?v=0",
    instagram: "drjamesdinic (3.2M)",
    detail: `<p>Dr. James Dinicolantonio<br>Cardiovascular Scientist &amp; Best-Selling Author on 12+ Books on Health</p>`,
    poster:
      "//im8health.com/cdn/shop/files/preview_images/18ce63f7f6154e888f2a48c2a478e480.thumbnail.0000000000.jpg?v=1731647937",
  },
];

const ExpertCard = ({ data }: { data: ExpertReview }) => {
  return (
    <CarouselItem className="ml-4 expert-review-card">
      <div className="expert-review-card-infor">
        <div className="expert-review-card-infor-content">
          <div className="flex items-center">
            <div className="expert-review-card-infor-avatar">
              <SrcSetImage src={data.avatar} srcSet={[750, 900]} />
            </div>
            <div className="expert-review-card-infor-instagram ">
              {data.instagram}
            </div>
          </div>
        </div>
      </div>
      <div className="expert-review-card-video">
        <video src={data.video} loop preload="none" muted autoPlay></video>
      </div>
      <div className="expert-review-card-detail">
        <div
          className="expert-review-card-detail-wrapper"
          dangerouslySetInnerHTML={{ __html: data.detail }}
        ></div>
      </div>
    </CarouselItem>
  );
};

const Experts = () => {
  return (
    <div className="bg-[#f5eaea] maindetail relative">
      <div className="mainstatic ">
        <div className="innerstatic-imageVideo desktop-only">
          <SrcSetImage
            src="//im8health.com/cdn/shop/files/approvedby_bg.jpg?v=1727065114"
            srcSet={[750, 900, 1080, 1296, 1512, 1728, 1944, 2048]}
          />
        </div>

        <div className="innerstatic-imageVideo mobile-only">
          <SrcSetImage
            src="//im8health.com/cdn/shop/files/approvedby_mbg.jpg?v=1727065186"
            srcSet={[750]}
          />
        </div>
      </div>
      <div className="relative">
        <div className="page-width">
          <div className="common-title experts-list-main-title">
            <h2 className="text-center">
              Trusted by Physicians and Nutrition Experts
            </h2>
          </div>
        </div>

        <div className="mainloop">
          <div className="experts-list-slider">
            <Carousel options={{ align: "start" }}>
              {expertReviews.map((review, id) => (
                <ExpertCard key={id} data={review} />
              ))}
            </Carousel>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Experts;
