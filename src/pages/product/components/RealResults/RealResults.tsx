import { FiveStar } from "@/assets/svgs";
import Carousel, { CarouselItem } from "@/components/carousel/EmblaCarousel";
import SrcSetImage from "@/components/image/SrcSetImage";
import "@styles/realResult.css";

type AmbassadorReview = {
  avatar: string;
  video: string;
  poster: string;
  instagram: string;
  review: string;
};

const reviews: AmbassadorReview[] = [
  {
    avatar: "//im8health.com/cdn/shop/files/tjdefalco.jpg?v=1731306362",
    video:
      "//im8health.com/cdn/shop/videos/c/vp/e2c97673de604d8d9395afdda954e1d8/e2c97673de604d8d9395afdda954e1d8.SD-480p-0.9Mbps-39413319.mp4?v=0",
    poster:
      "//im8health.com/cdn/shop/files/preview_images/e2c97673de604d8d9395afdda954e1d8.thumbnail.0000000000.jpg?v=1733712921",
    instagram: "tjdefalco (274K)",
    review: `On the court, peak performance is non-negotiable. IM8 fuels my energy and mental clarity, helping me stay sharp and push my limits every day.`,
  },
  {
    avatar: "//im8health.com/cdn/shop/files/tjdefalco.jpg?v=1731306362",
    video:
      "//im8health.com/cdn/shop/videos/c/vp/e2c97673de604d8d9395afdda954e1d8/e2c97673de604d8d9395afdda954e1d8.SD-480p-0.9Mbps-39413319.mp4?v=0",
    poster:
      "//im8health.com/cdn/shop/files/preview_images/e2c97673de604d8d9395afdda954e1d8.thumbnail.0000000000.jpg?v=1733712921",
    instagram: "tjdefalco (274K)",
    review: `On the court, peak performance is non-negotiable. IM8 fuels my energy and mental clarity, helping me stay sharp and push my limits every day.`,
  },
  {
    avatar: "//im8health.com/cdn/shop/files/tjdefalco.jpg?v=1731306362",
    video:
      "//im8health.com/cdn/shop/videos/c/vp/e2c97673de604d8d9395afdda954e1d8/e2c97673de604d8d9395afdda954e1d8.SD-480p-0.9Mbps-39413319.mp4?v=0",
    poster:
      "//im8health.com/cdn/shop/files/preview_images/e2c97673de604d8d9395afdda954e1d8.thumbnail.0000000000.jpg?v=1733712921",
    instagram: "tjdefalco (274K)",
    review: `On the court, peak performance is non-negotiable. IM8 fuels my energy and mental clarity, helping me stay sharp and push my limits every day.`,
  },
  {
    avatar: "//im8health.com/cdn/shop/files/tjdefalco.jpg?v=1731306362",
    video:
      "//im8health.com/cdn/shop/videos/c/vp/e2c97673de604d8d9395afdda954e1d8/e2c97673de604d8d9395afdda954e1d8.SD-480p-0.9Mbps-39413319.mp4?v=0",
    poster:
      "//im8health.com/cdn/shop/files/preview_images/e2c97673de604d8d9395afdda954e1d8.thumbnail.0000000000.jpg?v=1733712921",
    instagram: "tjdefalco (274K)",
    review: `On the court, peak performance is non-negotiable. IM8 fuels my energy and mental clarity, helping me stay sharp and push my limits every day.`,
  },
  {
    avatar: "//im8health.com/cdn/shop/files/tjdefalco.jpg?v=1731306362",
    video:
      "//im8health.com/cdn/shop/videos/c/vp/e2c97673de604d8d9395afdda954e1d8/e2c97673de604d8d9395afdda954e1d8.SD-480p-0.9Mbps-39413319.mp4?v=0",
    poster:
      "//im8health.com/cdn/shop/files/preview_images/e2c97673de604d8d9395afdda954e1d8.thumbnail.0000000000.jpg?v=1733712921",
    instagram: "tjdefalco (274K)",
    review: `On the court, peak performance is non-negotiable. IM8 fuels my energy and mental clarity, helping me stay sharp and push my limits every day.`,
  },
  {
    avatar: "//im8health.com/cdn/shop/files/tjdefalco.jpg?v=1731306362",
    video:
      "//im8health.com/cdn/shop/videos/c/vp/e2c97673de604d8d9395afdda954e1d8/e2c97673de604d8d9395afdda954e1d8.SD-480p-0.9Mbps-39413319.mp4?v=0",
    poster:
      "//im8health.com/cdn/shop/files/preview_images/e2c97673de604d8d9395afdda954e1d8.thumbnail.0000000000.jpg?v=1733712921",
    instagram: "tjdefalco (274K)",
    review: `On the court, peak performance is non-negotiable. IM8 fuels my energy and mental clarity, helping me stay sharp and push my limits every day.`,
  },
  {
    avatar: "//im8health.com/cdn/shop/files/tjdefalco.jpg?v=1731306362",
    video:
      "//im8health.com/cdn/shop/videos/c/vp/e2c97673de604d8d9395afdda954e1d8/e2c97673de604d8d9395afdda954e1d8.SD-480p-0.9Mbps-39413319.mp4?v=0",
    poster:
      "//im8health.com/cdn/shop/files/preview_images/e2c97673de604d8d9395afdda954e1d8.thumbnail.0000000000.jpg?v=1733712921",
    instagram: "tjdefalco (274K)",
    review: `On the court, peak performance is non-negotiable. IM8 fuels my energy and mental clarity, helping me stay sharp and push my limits every day.`,
  },
  {
    avatar: "//im8health.com/cdn/shop/files/tjdefalco.jpg?v=1731306362",
    video:
      "//im8health.com/cdn/shop/videos/c/vp/e2c97673de604d8d9395afdda954e1d8/e2c97673de604d8d9395afdda954e1d8.SD-480p-0.9Mbps-39413319.mp4?v=0",
    poster:
      "//im8health.com/cdn/shop/files/preview_images/e2c97673de604d8d9395afdda954e1d8.thumbnail.0000000000.jpg?v=1733712921",
    instagram: "tjdefalco (274K)",
    review: `On the court, peak performance is non-negotiable. IM8 fuels my energy and mental clarity, helping me stay sharp and push my limits every day.`,
  },
  {
    avatar: "//im8health.com/cdn/shop/files/tjdefalco.jpg?v=1731306362",
    video:
      "//im8health.com/cdn/shop/videos/c/vp/e2c97673de604d8d9395afdda954e1d8/e2c97673de604d8d9395afdda954e1d8.SD-480p-0.9Mbps-39413319.mp4?v=0",
    poster:
      "//im8health.com/cdn/shop/files/preview_images/e2c97673de604d8d9395afdda954e1d8.thumbnail.0000000000.jpg?v=1733712921",
    instagram: "tjdefalco (274K)",
    review: `On the court, peak performance is non-negotiable. IM8 fuels my energy and mental clarity, helping me stay sharp and push my limits every day.`,
  },
  {
    avatar: "//im8health.com/cdn/shop/files/tjdefalco.jpg?v=1731306362",
    video:
      "//im8health.com/cdn/shop/videos/c/vp/e2c97673de604d8d9395afdda954e1d8/e2c97673de604d8d9395afdda954e1d8.SD-480p-0.9Mbps-39413319.mp4?v=0",
    poster:
      "//im8health.com/cdn/shop/files/preview_images/e2c97673de604d8d9395afdda954e1d8.thumbnail.0000000000.jpg?v=1733712921",
    instagram: "tjdefalco (274K)",
    review: `On the court, peak performance is non-negotiable. IM8 fuels my energy and mental clarity, helping me stay sharp and push my limits every day.`,
  },
];

const ReviewCard = ({ data }: { data: AmbassadorReview }) => {
  return (
    <CarouselItem className="real-results-review-card ml-4">
      <a href="#">
        <div className="real-results-review-card-header">
          <SrcSetImage
            src={data.avatar}
            srcSet={[750, 900, 1080, 1296, 1512, 1728, 1944, 2040]}
          />
          <div className="real-results-review-card-header-instagram">
            @{data.instagram}
          </div>
        </div>

        <div className="real-results-review-card-video">
          <video
            src={data.video}
            poster={data.poster}
            muted
            autoPlay
            preload="none"
          ></video>
        </div>

        <div className="real-results-review-card-detail">
          <FiveStar />
          <div className="real-results-review-card-detail-review">
            <p>{data.review}</p>
          </div>
        </div>
      </a>
    </CarouselItem>
  );
};

const RealResults = () => {
  return (
    <div className="bg-[#f5eaea] relative real-results">
      <div className="mainstatic">
        <div className="innerstatic-imageVideo desktop-only">
          <SrcSetImage
            src="//im8health.com/cdn/shop/files/testimonials.png?v=1727769423"
            srcSet={[750, 900, 1080, 1296, 1512, 1728, 1944, 2048]}
          />
        </div>

        <div className="innerstatic-imageVideo mobile-only">
          <SrcSetImage
            src="//im8health.com/cdn/shop/files/testimonials.png?v=1727769423"
            srcSet={[750, 900, 1080, 1296, 1512, 1728, 1944, 2048]}
          />
        </div>
      </div>
      <div className="maindetail">
        <div className="innerTexts">
          <div className="real-results-header-info">
            <FiveStar />
            Feel The Difference
          </div>
          <div className="common-title text-center">
            <h2>What Our IM8 Ambassadors Are Saying</h2>
          </div>
        </div>
        <div className="mainloop">
          <Carousel
            options={{ align: "start", loop: true }}
            autoScroll={{ speed: 1.3, stopOnMouseEnter: true }}
          >
            {reviews.map((review, id) => (
              <ReviewCard key={id} data={review} />
            ))}
          </Carousel>
        </div>
      </div>
    </div>
  );
};
export default RealResults;
