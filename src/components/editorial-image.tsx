import Image, { type ImageProps } from "next/image";

// These photographs are already encoded as 1536px WebP assets. Serve the source
// so portrait cover crops do not stretch a smaller, recompressed landscape image.
export function EditorialImage(props: Omit<ImageProps, "unoptimized" | "quality" | "loader">) {
  return <Image {...props} unoptimized />;
}
