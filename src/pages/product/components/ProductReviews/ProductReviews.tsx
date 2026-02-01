import Carousel, { CarouselItem } from "@/components/carousel/EmblaCarousel";
import "@styles/reviews.css";

type Review = {
  quote: string;
  author: string;
  verified?: boolean;
};

const reviews: Review[] = [
  {
    quote: `"I am really feeling full of energy. After about 2 weeks of the IM8, my wife said 'What's got into you, would you slow down and just sit awhile' Thanks for your work!"`,
    author: "Charlie West",
    verified: true,
  },
  {
    quote: `"I am really feeling full of energy. After about 2 weeks of the IM8, my wife said 'What's got into you, would you slow down and just sit awhile' Thanks for your work!"`,
    author: "Charlie West",
    verified: true,
  },
  {
    quote: `"I am really feeling full of energy. After about 2 weeks of the IM8, my wife said 'What's got into you, would you slow down and just sit awhile' Thanks for your work!"`,
    author: "Charlie West",
    verified: true,
  },
  {
    quote: `"I am really feeling full of energy. After about 2 weeks of the IM8, my wife said 'What's got into you, would you slow down and just sit awhile' Thanks for your work!"`,
    author: "Charlie West",
    verified: true,
  },
  {
    quote: `"I am really feeling full of energy. After about 2 weeks of the IM8, my wife said 'What's got into you, would you slow down and just sit awhile' Thanks for your work!"`,
    author: "Charlie West",
    verified: true,
  },
  {
    quote: `"I am really feeling full of energy. After about 2 weeks of the IM8, my wife said 'What's got into you, would you slow down and just sit awhile' Thanks for your work!"`,
    author: "Charlie West",
    verified: true,
  },
  {
    quote: `"I am really feeling full of energy. After about 2 weeks of the IM8, my wife said 'What's got into you, would you slow down and just sit awhile' Thanks for your work!"`,
    author: "Charlie West",
    verified: true,
  },
  {
    quote: `"I am really feeling full of energy. After about 2 weeks of the IM8, my wife said 'What's got into you, would you slow down and just sit awhile' Thanks for your work!"`,
    author: "Charlie West",
    verified: true,
  },
  {
    quote: `"I am really feeling full of energy. After about 2 weeks of the IM8, my wife said 'What's got into you, would you slow down and just sit awhile' Thanks for your work!"`,
    author: "Charlie West",
    verified: true,
  },
  {
    quote: `"I am really feeling full of energy. After about 2 weeks of the IM8, my wife said 'What's got into you, would you slow down and just sit awhile' Thanks for your work!"`,
    author: "Charlie West",
    verified: true,
  },
  {
    quote: `"I am really feeling full of energy. After about 2 weeks of the IM8, my wife said 'What's got into you, would you slow down and just sit awhile' Thanks for your work!"`,
    author: "Charlie West",
    verified: true,
  },
  {
    quote: `"I am really feeling full of energy. After about 2 weeks of the IM8, my wife said 'What's got into you, would you slow down and just sit awhile' Thanks for your work!"`,
    author: "Charlie West",
    verified: true,
  },
];

const ReviewCard = ({ data }: { data: Review }) => {
  return (
    <CarouselItem className="review-card-container ml-5">
      <div className="review-card">
        <div className="static-reviews-stars">★★★★★</div>
        <div className="static-reviews-quote">{data.quote}</div>
        <div className="static-reviews-author">
          — {data.author}., {data.verified ? "Verified" : "unverified"} Customer
        </div>
      </div>
    </CarouselItem>
  );
};

const ReviewCarousel = () => {
  return (
    <div className="static-reviews-swiper w-full">
      <Carousel
        spaceBetweens={20}
        options={{ loop: true }}
        autoScroll={{
          speed: 2,
          stopOnInteraction: false,
          stopOnMouseEnter: true,
        }}
        className="pt-2 pb-4 mb-6"
      >
        {reviews.map((review, id) => (
          <ReviewCard key={id} data={review} />
        ))}
      </Carousel>
    </div>
  );
};

const ProductReviews = () => {
  return (
    <div className="static-reviews bg-[#f9f2ed]">
      <div className="static-reviews-inner page-width">
        <h2 className="static-reviews-heading">10,000+ 5 Star Reviews</h2>
        <p className="static-reviews-description">
          These are actual IM8 verified customers that have seen successful
          health outcomes with the consistent use of IM8 Daily Ultimate
          Essentials.
        </p>
      </div>
      <ReviewCarousel />
      <div className="static-reviews-stats">
        <strong>
          <span className="static-reviews-count">11,825</span> Reviews
        </strong>{" "}
        | Average Rating: 4.8/5
      </div>
    </div>
  );
};
export default ProductReviews;
