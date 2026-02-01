import type { EmblaCarouselType } from "embla-carousel";

import { useState, useEffect } from "react";
import Carousel, { CarouselItem } from "@/components/carousel/EmblaCarousel";
import SrcSetImage from "@/components/image/SrcSetImage";
import { ChevronDown } from "@/assets/svgs";

const galleryImgs = [
  "//im8health.com/cdn/shop/files/PDP_060fbac6-1883-4c53-aae5-f791c68056a5.jpg?v=1766566335",
  "//im8health.com/cdn/shop/files/pdp_essentials-sachet_carousel01.jpg?v=1761040602",
  "//im8health.com/cdn/shop/files/pdp_essentials-sachet_carousel02.jpg?v=1761042620",
  "//im8health.com/cdn/shop/files/pdp_essentials-sachet_carousel03.jpg?v=1761040602",
  "//im8health.com/cdn/shop/files/pdp_essentials-sachet_carousel04.jpg?v=1761040602",
  "//im8health.com/cdn/shop/files/pdp_essentials-sachet_carousel05.jpg?v=1761040601",
  "//im8health.com/cdn/shop/files/pdp_essentials-sachet_carousel06.jpg?v=1761040602",
  "//im8health.com/cdn/shop/files/pdp_essentials-sachet_carousel07.jpg?v=1761040602",
  "https://im8health.com/cdn/shop/files/pdp_essentials-jar_carousel02.jpg?v=1761040602",
  "https://im8health.com/cdn/shop/files/pdp_essentials-jar_carousel03.jpg?v=1761040601",
  "https://im8health.com/cdn/shop/files/pdp_essentials-jar_carousel04.jpg?v=1761040601",
  "https://im8health.com/cdn/shop/files/pdp_essentials-jar_carousel05.jpg?v=1761040601",
  "//im8health.com/cdn/shop/files/pdp_essentials-jar_carousel07.jpg?v=1761040602",
];

const ProductGallery = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const [thumbApi, setThumbApi] = useState<EmblaCarouselType | null>(null);

  const [galleryApi, setGalleryApi] = useState<EmblaCarouselType | null>(null);

  const handleSetActiveIndex = (index: number) => {
    if (!galleryApi) return;

    galleryApi.scrollTo(index);
  };

  const scrollPrev = () => {
    if (!thumbApi || activeIndex === 0) return;

    thumbApi.scrollPrev();
  };

  const scrollNext = () => {
    if (!thumbApi) return;

    thumbApi.scrollNext();
  };

  useEffect(() => {
    if (!galleryApi || !thumbApi) return;

    const onGallerySelect = () => {
      const index = galleryApi.selectedScrollSnap();
      setActiveIndex(index);
      thumbApi.scrollTo(index);
    };

    const onThumbSelect = () => {
      const index = thumbApi.selectedScrollSnap();
      setActiveIndex(index);
      galleryApi.scrollTo(index);
    };

    galleryApi.on("select", onGallerySelect);

    thumbApi.on("select", onGallerySelect);

    // gọi lần đầu để lấy index ban đầu
    onGallerySelect();

    onThumbSelect();

    return () => {
      galleryApi.off("select", onGallerySelect);

      thumbApi.off("select", onGallerySelect);
    };
  }, [galleryApi, thumbApi]);

  const [isSmallScreen, setIsSmallScreen] = useState(false);

  useEffect(() => {
    const checkWidth = () => {
      setIsSmallScreen(window.innerWidth < 920);
    };

    // chạy lần đầu
    checkWidth();

    // lắng nghe resize
    window.addEventListener("resize", checkWidth);

    return () => {
      window.removeEventListener("resize", checkWidth);
    };
  }, []);

  return (
    <div className="product-leftside">
      <div className="product-column-sticky">
        <div className="shrink-0 overflow-hidden relative thumbnail-list">
          {activeIndex > 0 && (
            <button className="button-prev" onClick={scrollPrev}>
              <div className="size-3 mx-auto">
                <ChevronDown />
              </div>
            </button>
          )}
          <Carousel
            setEmblaApi={setThumbApi}
            options={{
              axis: isSmallScreen ? "x" : "y",
              align: "center",
            }}
          >
            {galleryImgs.map((url, id) => (
              <CarouselItem
                onClick={() => handleSetActiveIndex(id)}
                className={`thumbnail-item ${isSmallScreen ? "ml-2" : "mt-4"}`}
                key={id}
                aria-current={activeIndex === id}
              >
                <SrcSetImage
                  className="rounded-3xl"
                  src={url}
                  srcSet={[
                    246, 493, 600, 713, 823, 990, 1100, 1206, 1346, 1426, 1646,
                    1946,
                  ]}
                  sizes="(min-width: 1500px) calc((770 - 4rem) / 4),
                        (min-width: 990px) calc((55.0vw - 4rem) / 4),
                        (min-width: 750px) calc((100vw - 15rem) / 8),
                        calc((100vw - 8rem) / 3)"
                />
              </CarouselItem>
            ))}
          </Carousel>
          <button className="button-next" onClick={scrollNext}>
            <div className="size-3 mx-auto">
              <ChevronDown />
            </div>
          </button>
        </div>

        <Carousel setEmblaApi={setGalleryApi}>
          {galleryImgs.map((url, id) => (
            <CarouselItem className="w-full" key={id}>
              <SrcSetImage
                className="rounded-3xl w-full aspect-square"
                src={url}
                srcSet={[
                  246, 493, 600, 713, 823, 990, 1100, 1206, 1346, 1426, 1646,
                  1946,
                ]}
                sizes="(min-width: 1500px) 770px, (min-width: 990px) calc(55.0vw - 10rem), (min-width: 750px) calc((100vw - 11.5rem) / 2), calc(100vw / 1 - 4rem)"
              />
            </CarouselItem>
          ))}
        </Carousel>
      </div>
    </div>
  );
};
export default ProductGallery;
