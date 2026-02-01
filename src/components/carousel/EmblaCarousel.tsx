import type { EmblaOptionsType, EmblaCarouselType } from "embla-carousel";
import useEmblaCarousel from "embla-carousel-react";
import {
  useState,
  useEffect,
  useRef,
  type ReactNode,
  type RefObject,
  type Dispatch,
  type SetStateAction,
} from "react";
import Autoplay from "embla-carousel-autoplay";
import AutoScroll, {
  type AutoScrollOptionsType,
} from "embla-carousel-auto-scroll";

type CarouselProps = {
  children: ReactNode;
  options?: Partial<EmblaOptionsType>;
  spaceBetweens?: number;
  emblaApiRef?: RefObject<EmblaCarouselType | null>;
  setEmblaApi?: Dispatch<SetStateAction<EmblaCarouselType | null>>;
  className?: string;
  childContClassName?: string;
  autoplay?: boolean;
  autoplayDelay?: number;
  autoScroll?: AutoScrollOptionsType;
};

export const CarouselItem = ({
  children,
  className,
  ...props
}: {
  children: ReactNode;
} & React.HTMLAttributes<HTMLElement>) => {
  return (
    <div
      className={className + " embla__slide shrink-0 pointer-events-auto"}
      {...props}
    >
      {children}
    </div>
  );
};

const defaultOptions = {
  loop: false,
};

export default function Carousel({
  children,
  options = {},
  spaceBetweens = 0,
  emblaApiRef,
  setEmblaApi,
  className = "",
  childContClassName = "",
  autoplay,
  autoplayDelay = 0,
  autoScroll,
}: CarouselProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      ...defaultOptions,
      ...options,
    },

    [
      ...(autoplay
        ? [
            Autoplay({
              delay: autoplayDelay,
              stopOnInteraction: false,
              stopOnMouseEnter: true,
            }),
          ]
        : []),
      ...(autoScroll ? [AutoScroll(autoScroll)] : []),
    ],
  );

  const [isScrollable, setIsScrollable] = useState(false);

  const slideContainer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (emblaApi) {
      if (emblaApiRef) {
        emblaApiRef.current = emblaApi;
      }

      if (setEmblaApi) {
        setEmblaApi(emblaApi);
      }

      // auto detect scrollable
      const containerEl = slideContainer.current;

      if (containerEl) {
        const isVertical = options.axis === "y";
        let oldSize = 0;
        const root = emblaApi.rootNode();

        const observer = new ResizeObserver(() => {
          // Sử dụng scrollHeight cho axis Y, scrollWidth cho axis X
          const scrollSize = isVertical
            ? containerEl.scrollHeight
            : containerEl.scrollWidth;

          const rootSize = isVertical ? root.clientHeight : root.clientWidth;

          // size change must > 12px
          if (Math.round(Math.abs(scrollSize - oldSize)) > 12) {
            setIsScrollable(scrollSize > rootSize);
          }
          oldSize = scrollSize;
        });

        observer.observe(containerEl);

        return () => {
          observer.disconnect();
        };
      }
    }
  }, [emblaApi, options.axis]); // Thêm options.axis vào dependencies

  useEffect(() => {
    if (emblaApi) {
      emblaApi.reInit({ active: isScrollable });
    }
  }, [emblaApi, isScrollable]);

  return (
    <div
      className={`embla w-fit max-w-full h-full mx-auto overflow-hidden ${className}`}
      ref={emblaRef}
      style={{
        cursor: isScrollable ? "grab" : "default",
      }}
    >
      <div
        className={`embla__container flex ${options.axis === "y" ? "flex-col max-h-0" : ""} ${childContClassName}`}
        style={{
          [options.axis !== "y" ? "marginLeft" : "marginTop"]:
            -spaceBetweens + "px",
        }}
        ref={slideContainer}
      >
        {children}
      </div>
    </div>
  );
}
