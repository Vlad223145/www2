interface RawImgProps {
  image: string;
  alt?: string;
  decoding?: "async" | "sync" | "auto";
  className?: string;
  style?: React.CSSProperties;
}

export function RawImg({ image, alt = "", decoding = "async", className, style, ...props }: RawImgProps) {
  return (
    <img
      src={image}
      alt={alt}
      decoding={decoding}
      className={className}
      style={style}
      {...props}
    />
  );
}
