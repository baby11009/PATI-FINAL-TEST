type SrcSetImageProps = {
  src: string;
  alt?: string;
  className?: string;
  srcSet: number[];
  sizes?: string;
};

const SrcSetImage = ({
  src,
  alt,
  className,
  srcSet,
  sizes,
}: SrcSetImageProps) => {
  const sortedSrcSet = srcSet.sort((a, b) => a - b);

  const srcSetString = srcSet
    .map((width) => `${src}&width=${width} ${width}w`)
    .join(", ");

  return (
    <img
      className={className}
      src={`${src}&width=${sortedSrcSet[sortedSrcSet.length - 1]}`}
      srcSet={srcSetString}
      alt={alt}
      sizes={sizes}
      loading="lazy"
    />
  );
};

export default SrcSetImage;
