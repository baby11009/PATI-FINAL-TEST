import { Play } from "@/assets/svgs";
import Carousel, { CarouselItem } from "@/components/carousel/EmblaCarousel";

type ReviewVideo = {
  thumbnail: string;
  video: string;
};

const mockData: ReviewVideo[] = [
  {
    thumbnail:
      "https://im8health.com/cdn/shop/files/preview_images/thm-expert_robinB2.jpg?v=1731999065",
    video:
      "https://im8health.com/cdn/shop/videos/c/vp/12eb3b01fd54404d81ef22a20d415f15/12eb3b01fd54404d81ef22a20d415f15.HD-1080p-2.5Mbps-38313438.mp4?v=0",
  },

  {
    thumbnail:
      "https://im8health.com/cdn/shop/files/preview_images/influe-carou_bobbyRich2.jpg?v=1731863977",
    video:
      "https://im8health.com/cdn/shop/videos/c/vp/e83246a2555949139036fce9bc1359a2/e83246a2555949139036fce9bc1359a2.HD-1080p-3.3Mbps-38232086.mp4?v=0",
  },
  {
    thumbnail:
      "https://im8health.com/cdn/shop/files/preview_images/thm-expert_amyShah2.jpg?v=1731864964",
    video:
      "https://im8health.com/cdn/shop/videos/c/vp/f7f68153342f4566ad00f411e2fb407b/f7f68153342f4566ad00f411e2fb407b.HD-1080p-7.2Mbps-38222859.mp4?v=0",
  },
  {
    thumbnail:
      "https://im8health.com/cdn/shop/files/preview_images/thm-influ_dustinPoirier.jpg?v=1731833492",
    video:
      "https://im8health.com/cdn/shop/videos/c/vp/064b8beaa0b04a4fad25676155936d3a/064b8beaa0b04a4fad25676155936d3a.HD-1080p-2.5Mbps-38221672.mp4?v=0",
  },
  {
    thumbnail:
      "https://im8health.com/cdn/shop/files/preview_images/image_54.png?v=1731863088",
    video:
      "https://im8health.com/cdn/shop/videos/c/vp/809d17a1684d40058d499ecd9afe9e21/809d17a1684d40058d499ecd9afe9e21.HD-1080p-4.8Mbps-38222820.mp4?v=0",
  },
  {
    thumbnail:
      "https://im8health.com/cdn/shop/files/preview_images/1f4b2af008104c92a29f9d78814f1aa0.thumbnail.0000000000.jpg?v=1731860287",
    video:
      "https://im8health.com/cdn/shop/videos/c/vp/1f4b2af008104c92a29f9d78814f1aa0/1f4b2af008104c92a29f9d78814f1aa0.HD-1080p-3.3Mbps-38232121.mp4?v=0",
  },
];

const ReviewVideoCard = ({ data }: { data: ReviewVideo }) => {
  return (
    <CarouselItem className="w-26 ml-3">
      <div className="h-42 relative">
        <img src={data.thumbnail} alt="" className="reviews-video-img" />
        <div className="reviews-video-icon">
          <Play />
        </div>
      </div>
    </CarouselItem>
  );
};

const ReviewVideos = () => {
  return (
    <div className="pt-6">
      <div className="reviews-video-title">
        What our IM8 Ambassadors are saying
      </div>
      <div className="pt-4">
        <Carousel spaceBetweens={12}>
          {mockData.map((data, id) => (
            <ReviewVideoCard key={id} data={data} />
          ))}
        </Carousel>
      </div>
    </div>
  );
};
export default ReviewVideos;
