// A photo with the soft navy overlay and film grain we use until real field photos arrive.
export function Photo({
  src,
  alt,
  className = "",
  position = "center 30%",
  overlay = "linear-gradient(180deg,rgba(11,15,57,0.30) 0%,rgba(29,50,242,0.22) 45%,rgba(11,15,57,0.62) 100%)",
  eager = false,
}: {
  src: string;
  alt: string;
  className?: string;
  position?: string;
  overlay?: string;
  eager?: boolean;
}) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        className="photo-soft block h-full w-full object-cover"
        style={{ objectPosition: position }}
      />
      <div aria-hidden="true" className="absolute inset-0" style={{ background: overlay }} />
      <div aria-hidden="true" className="photo-grain" />
    </div>
  );
}
