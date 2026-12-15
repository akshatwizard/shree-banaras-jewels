import Image from "next/image";

// next/image with a sensible default `sizes`, so phones download small versions.
export default function Pic({ sizes = "(max-width: 900px) 100vw, 50vw", alt = "", ...props }) {
  return <Image sizes={sizes} alt={alt} {...props} />;
}
